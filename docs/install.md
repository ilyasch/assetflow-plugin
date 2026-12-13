# CLI installation

Install the skills by copying each folder from `skills/` into the user directory for your client. Restart the CLI or start a fresh session. The paths below are for macOS and Linux with default client directories.

| Client | User skill directory | macOS version checked | Production OAuth and read |
| --- | --- | --- | --- |
| Codex CLI | `~/.codex/skills/` | 0.174.0 | OAuth and reads passed |
| Claude Code | `~/.claude/skills/` | 2.1.332 | Pending registration and callback support |
| GitHub Copilot CLI | `~/.copilot/skills/` | 1.0.118 | Pending registration and callback qualification |
| OpenCode | `~/.config/opencode/skills/` | 2.2.7 | Pending registration |
| Cursor CLI | `~/.cursor/skills/` | 2026.11.13-eacade1 | Pending registration and callback qualification |

For GitHub Copilot CLI, you can also run the native installer from the downloaded source directory:

```sh
for skill in assetflow-find-assets assetflow-maintenance-brief assetflow-asset-review; do
  copilot skill add "./skills/$skill" || break
done
```

See [Copilot's skill installation reference](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills). To remove manually installed skills, remove only the three AssetFlow skill directories.

The production endpoint is `https://mcp.myassetsflow.app/mcp`. Sign in to My AssetsFlow in the browser, review the requested read access, and approve. The automatic enrollment instructions below are for the upcoming issuer release. The existing Codex public-client setup has passed production consent and reads.

## Codex CLI

```sh
codex mcp add my-assetsflow --url https://mcp.myassetsflow.app/mcp
codex mcp login my-assetsflow
```

Open a fresh Codex session after consent and use `/mcp` to check the connection. To uninstall, run `codex mcp logout my-assetsflow` and `codex mcp remove my-assetsflow`. [Codex MCP guide](https://learn.chatgpt.com/docs/extend/mcp)

## Claude Code

```sh
claude mcp add --transport http --scope user my-assetsflow https://mcp.myassetsflow.app/mcp
claude mcp login my-assetsflow
```

You can also sign in from `/mcp`. To uninstall, run `claude mcp remove --scope user my-assetsflow`. [Claude Code MCP guide](https://code.claude.com/docs/en/mcp)

## GitHub Copilot CLI

Your organization must allow third-party MCP servers. Merge the entry into `~/.copilot/mcp-config.json`, then run `/mcp auth my-assetsflow`. To uninstall, remove the entry through `/mcp` or from the file.

```json
{
  "mcpServers": {
    "my-assetsflow": {
      "type": "http",
      "url": "https://mcp.myassetsflow.app/mcp",
      "tools": ["list_assets", "get_asset", "list_tasks", "list_task_schedules"]
    }
  }
}
```

[Copilot CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#remote-server-configuration-fields)

## OpenCode

Merge the entry into your OpenCode v2 configuration and run `opencode mcp auth my-assetsflow`.

```json
{
  "mcp": {
    "servers": {
      "my-assetsflow": {
        "type": "remote",
        "url": "https://mcp.myassetsflow.app/mcp"
      }
    }
  }
}
```

To uninstall, run `opencode mcp logout my-assetsflow` and remove its key from the MCP configuration. [OpenCode MCP guide](https://opencode.ai/docs/mcp-servers/#client-registration)

## Cursor CLI

Merge the entry into `~/.cursor/mcp.json` and run `cursor-agent mcp login my-assetsflow`. To uninstall, remove the entry from the same file.

```json
{
  "mcpServers": {
    "my-assetsflow": {
      "url": "https://mcp.myassetsflow.app/mcp"
    }
  }
}
```

[Cursor MCP guide](https://cursor.com/guides/coding-agent-mcp)

## Web assistants

Use the same MCP URL. These setup paths also need hosted acceptance on the upcoming release.

- In ChatGPT, add the MCP URL to a custom app and choose client metadata document (CIMD) registration. [ChatGPT custom MCP guide](https://developers.openai.com/api/docs/guides/custom-mcp-server)
- In Claude, add a custom connector, choose OAuth, then select **Claude's OAuth client (CIMD)**. [Claude remote connectors guide](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- In Mistral Vibe Work, an administrator can use **Add Connector** and **Custom MCP Connector**. Vibe detects OAuth and starts consent. [Mistral MCP guide](https://docs.mistral.ai/vibe/work/web/connectors/mcp-connectors)

## After signing in

Ask “List up to three assets I've shared with this assistant.” Use an account with a shared asset to confirm the read. To revoke access, disconnect the assistant in My AssetsFlow settings. Local uninstall and server-side revocation are independent actions.

## Optional setup check

Run `sh scripts/check-setup.sh codex` from the downloaded repo. Substitute `claude`, `copilot`, `opencode`, or `cursor-agent` as needed. This checks for the CLI and the three skill files. For an opt-in Claude Code session hook, see [the hook example](../hooks/README.md).

## Troubleshooting

| Symptom | Action |
| --- | --- |
| Skills or tools are missing | Check the skill directory, inspect the client's MCP status, and start a fresh session. |
| Browser callback fails | Check the CLI version and exact registered callback. For a fixed local port, check whether another process is already using it. |
| Authorization expired | Reconnect using the client's browser login or MCP panel. |
| The list is empty | Confirm at least one asset is shared with external AI in My AssetsFlow and that you signed in to the intended account. |
| One asset is unavailable | Check that asset's sharing setting and your access to it in My AssetsFlow. |

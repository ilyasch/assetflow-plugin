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

The production endpoint is `https://mcp.myassetsflow.app/mcp`. The client needs an AssetFlow-approved public OAuth registration and must complete browser consent. Codex CLI passed browser consent and production reads of assets, tasks, and task schedules on macOS. Sharing-denial and post-revocation checks are pending. The other setup paths are candidates and require their own approved registrations and production reads.

## Codex CLI

Merge this entry into your user Codex configuration and run `codex mcp login my-assetsflow`. Use the callback and port for the approved Codex CLI client.

```toml
[mcp_servers.my-assetsflow]
url = "https://mcp.myassetsflow.app/mcp"
scopes = ["assets:read"]

[mcp_servers.my-assetsflow.oauth]
client_id = "e4bab2c1-4d1b-4365-b84e-a82b6086c59d"
callback_url = "http://127.0.0.1:8765/callback"
callback_port = 8765
```

Open a fresh Codex session after consent. To remove the entry, run `codex mcp logout my-assetsflow` followed by `codex mcp remove my-assetsflow`.

## Claude Code

[Claude Code's remote MCP guide](https://code.claude.com/docs/en/mcp) documents adding an HTTP server with a public client ID and fixed callback port. Once AssetFlow has qualified that registration, use the registered values with `claude mcp add --transport http --scope user --client-id CLIENT_ID --callback-port PORT my-assetsflow https://mcp.myassetsflow.app/mcp`. Sign in with `claude mcp login my-assetsflow` or the interactive `/mcp` panel. Remove the entry with `claude mcp remove --scope user my-assetsflow`.

## GitHub Copilot CLI

Once the callback and public client are qualified, merge this example into `~/.copilot/mcp-config.json` with the approved client ID and run `/mcp auth my-assetsflow`. To uninstall, remove the entry through `/mcp` or remove the `my-assetsflow` key from the user MCP configuration.

```json
{
  "mcpServers": {
    "my-assetsflow": {
      "type": "http",
      "url": "https://mcp.myassetsflow.app/mcp",
      "oauthClientId": "APPROVED_CLIENT_ID",
      "oauthPublicClient": true,
      "oauthScopes": ["assets:read"],
      "tools": ["list_assets", "get_asset", "list_tasks", "list_task_schedules"]
    }
  }
}
```

[Copilot CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)

## OpenCode

OpenCode 2.2.7 reached the production OAuth discovery endpoint from an isolated profile. URL-only setup stopped before browser consent because the issuer does not support dynamic client registration.

After AssetFlow approves a dedicated public client, merge the following example into `opencode.json`. Replace the OAuth client ID with the approved value. The loopback URL is a candidate and must match the registration exactly.

```json
{
  "mcp": {
    "servers": {
      "my-assetsflow": {
        "type": "remote",
        "url": "https://mcp.myassetsflow.app/mcp",
        "oauth": {
          "client_id": "APPROVED_CLIENT_ID",
          "scope": "assets:read",
          "callback_port": 19876,
          "redirect_uri": "http://127.0.0.1:19876/callback"
        }
      }
    }
  }
}
```

Run `opencode mcp auth my-assetsflow` to open browser consent. To uninstall, run `opencode mcp logout my-assetsflow` and remove its key from the MCP configuration. [OpenCode OAuth configuration](https://opencode.ai/docs/mcp-servers/#pre-registered-clients)

## Cursor CLI

The [Cursor MCP guide](https://cursor.com/guides/coding-agent-mcp) describes remote HTTP configuration in `~/.cursor/mcp.json`. The CLI's exact callback and public-client support are pending qualification. Use the CLI's MCP view to connect and remove the configuration key to uninstall once supported.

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

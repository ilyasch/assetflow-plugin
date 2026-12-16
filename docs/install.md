# Connect My AssetsFlow

You’ll need a [My AssetsFlow account](https://myassetsflow.app/) and an assistant account that allows remote MCP connections. The CLI steps use the assistant already installed and signed in on your computer.

1. In My AssetsFlow, edit an asset you’d like to use. Enable **Share this asset with connected assistants** and save. This setting applies to all assistants you connect.
2. Follow the steps for your assistant below. Use this server URL, including `/mcp`.

   ```text
   https://mcp.myassetsflow.app/mcp
   ```

3. When your browser opens My AssetsFlow, sign in to the account that owns or has access to the shared asset. Review the requested read access and approve the connection.

## ChatGPT web

**Marketplace listing — Work in progress.** You can create the plugin in ChatGPT today if your account permits custom connectors.

1. Open **Plugins**, select **+**, then choose **Add custom MCP server**.
2. Enter **My AssetsFlow** and the server URL. Choose **OAuth** and select **Client ID Metadata Document (CIMD)** if the registration options are shown.
3. Review the prompt, choose **Create as a plugin**, and complete the My AssetsFlow sign-in. Install the plugin in your workspace if prompted.
4. In a new chat, type `@` and select **My AssetsFlow**.

If the add option is missing, check your ChatGPT plan and workspace permissions. [ChatGPT custom MCP guide](https://developers.openai.com/api/docs/guides/custom-mcp-server)

## Claude web

**Connectors Directory listing — Work in progress.** You can add a custom connector from Claude if your account permits it.

1. Open **Connectors**, select **Add**, and choose **Add custom connector**.
2. Enter the server URL. Choose **OAuth** and select **Claude’s OAuth client (CIMD)**.
3. Click **Connect** and complete the My AssetsFlow sign-in. Enable the connector from the conversation’s **+** menu.

Free accounts can add one custom connector. In a managed workspace, ask an owner or authorized administrator to add the connector, then connect it from your own account. [Claude connectors guide](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

## Mistral Vibe Work

1. In [Vibe Work](https://chat.mistral.ai/work), open **Connectors**, choose **Add connector**, and select **Custom MCP Connector**.
2. Name the connector `MyAssetsFlow` and enter the server URL. Vibe detects **OAuth 2.1**. Add the connector and complete the My AssetsFlow sign-in.
3. Open the connector and choose **Try now**, or select it when starting a task.

If connector creation is restricted, ask your Vibe workspace admin to add it. [Mistral MCP guide](https://docs.mistral.ai/vibe/work/web/connectors/mcp-connectors)

## CLI setup

Choose the steps for your installed client. If you started from My AssetsFlow Settings, use the URL shown in that account’s setup panel.

[Codex CLI](#codex-cli) · [Claude Code](#claude-code) · [GitHub Copilot CLI](#github-copilot-cli) · [OpenCode](#opencode) · [Cursor CLI](#cursor-cli)

### Codex CLI

```sh
codex mcp add my-assetsflow --url https://mcp.myassetsflow.app/mcp
codex mcp login my-assetsflow
```

Complete the browser sign-in. Start a Codex session and use `/mcp` to see the connection. [Codex MCP guide](https://learn.chatgpt.com/docs/extend/mcp)

### Claude Code

Sign in to Claude Code with an account that includes Claude Code access. Your organization may also control which external connectors you can use.

```sh
claude mcp add --transport http --scope user my-assetsflow https://mcp.myassetsflow.app/mcp
claude mcp login my-assetsflow
```

Complete the My AssetsFlow sign-in in your browser. You can also sign in or check the connection through `/mcp` in Claude Code. [Claude Code MCP guide](https://code.claude.com/docs/en/mcp)

### GitHub Copilot CLI

Merge this entry into `~/.copilot/mcp-config.json`, keeping any other configured servers.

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

In an interactive Copilot CLI session, run `/mcp auth my-assetsflow` and complete the browser sign-in. If the server is disabled by your organization, ask your GitHub admin about third-party MCP access. [Copilot CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#remote-server-configuration-fields)

### OpenCode

From the project where you want to use My AssetsFlow, run the following in OpenCode v2. Add `--global` to the first command to make the connector available across your projects.

```sh
opencode mcp add my-assetsflow --url https://mcp.myassetsflow.app/mcp
opencode mcp auth my-assetsflow
opencode mcp list
```

You can also select the server from `/mcps` in an OpenCode session. Choose a model that supports tool calls. [OpenCode MCP guide](https://opencode.ai/docs/mcp-servers/#setup)

### Cursor CLI

Add the entry to `.cursor/mcp.json` for the current project or `~/.cursor/mcp.json` for all your projects.

```json
{
  "mcpServers": {
    "my-assetsflow": {
      "url": "https://mcp.myassetsflow.app/mcp"
    }
  }
}
```

```sh
cursor-agent mcp login my-assetsflow
cursor-agent mcp list-tools my-assetsflow
```

Use the `agent` command in place of `cursor-agent` if your installation uses that name. If Cursor asks you to enable the connection, choose My AssetsFlow in `/mcp list` inside Cursor CLI. [Cursor MCP guide](https://cursor.com/guides/coding-agent-mcp)

## Custom assistant

Your client needs remote MCP over Streamable HTTP and browser-based OAuth. In My AssetsFlow, open **Settings → External AI connections → Connect assistant → Custom assistant**.

1. If setup is available, add a remote MCP server in your client and paste the URL shown in Settings. Select OAuth. If your client asks for a preregistered public client ID, use the value shown alongside the URL.
2. Finish browser sign-in, review My AssetsFlow’s read access request, and approve it.
3. If setup is unavailable, [contact My AssetsFlow](mailto:contact@myassetsflow.com) with the client name and a link to its setup documentation. The client’s OAuth callback needs review before setup is offered.

## Check your connection

1. Return to **Settings → External AI connections** in the account you authorized. The assistant should appear as connected. If the setup panel is still open, choose **Check connection**.
2. Start a new assistant conversation and enable My AssetsFlow. Ask “List up to three assets I’ve shared with this assistant.” Compare the response with an asset you enabled in My AssetsFlow. You can also ask for upcoming tasks to check the maintenance tools.
3. If the assistant has access but the list is empty, confirm that you authorized the intended account and saved the asset’s sharing setting. If the terminal is still waiting, return to the browser sign-in it opened and finish consent there.

Settings confirms the authorization. The result in the assistant confirms that the connection could read the shared asset.

## Optional CLI skills

The MCP connection works on its own. The three optional [Agent Skills](https://agentskills.io/home) are Markdown folders your CLI can load for asset lookup, a maintenance brief, or an asset review.

1. In the [source repository](https://github.com/ilyasch/assetflow-plugin), choose **Code → Download ZIP** and extract it, or clone the repository. Use your file manager or terminal to copy the three folders from `skills/` into your client’s user skill directory. Keep each folder name and its `SKILL.md` together.
2. Start a new CLI session and ask, “Use the AssetFlow maintenance brief skill to show my upcoming maintenance.”

`~` refers to your user home directory. Use your client’s configured skill directory if you have customized it.

| Client | User skill directory |
| --- | --- |
| Codex CLI | `~/.codex/skills/` |
| Claude Code | `~/.claude/skills/` |
| GitHub Copilot CLI | `~/.copilot/skills/` |
| OpenCode | `~/.config/opencode/skills/` |
| Cursor CLI | `~/.cursor/skills/` |

### Optional setup check

From the downloaded source folder, use the command for your operating system to check for the CLI and the three skill files.

- macOS or Linux — `sh scripts/check-setup.sh codex`
- Windows PowerShell — `.\scripts\check-setup.ps1 codex`

Replace `codex` with `claude`, `copilot`, `opencode`, `cursor-agent`, or `agent` as needed. Claude Code users can also enable the [optional setup check hook](../hooks/README.md). Remove the three AssetFlow skill folders to uninstall them.

## Manage access

- **Change which records are shared.** Edit the asset in My AssetsFlow, change **Share this asset with connected assistants**, and save. This affects future reads by all connected assistants.
- **Reconnect.** Use the assistant’s **Connect** or **Reconnect** option or rerun its sign-in command above. Check that you’re using the intended My AssetsFlow account.
- **Disconnect.** In My AssetsFlow, open **Settings → External AI connections**, find the assistant, and choose **Disconnect**. To remove the connector from the assistant’s menu, also remove it from the assistant’s settings or local MCP configuration. Information already present in prior conversations remains there until managed in the assistant.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The add or connect option is missing | Check your assistant plan and ask your workspace admin whether custom connectors are available. |
| The browser signs in, but the terminal keeps waiting | Keep the CLI running and complete the sign-in in the browser it opened. If the client provides a sign-in prompt with instructions, follow them in that client. |
| The tools are missing from the conversation | Open a fresh session, check the MCP status, and select or enable the My AssetsFlow connection. |
| The list is empty or an asset is missing | Check the My AssetsFlow account you connected and confirm the asset’s sharing setting is enabled and saved. |
| A maintenance date or remaining-usage value is missing | Check the task schedule and the latest recorded reading in My AssetsFlow. |

[Product guide](https://myassetsflow.com/docs/en/connect-your-ai-assistant/) · [My AssetsFlow support](https://myassetsflow.com/)

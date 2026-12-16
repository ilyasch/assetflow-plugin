# My AssetsFlow for AI assistants

Find assets you’ve shared in My AssetsFlow, review their recorded details, and check upcoming maintenance from your assistant. The connection is read-only. You can change which assets are shared or disconnect an assistant at any time in My AssetsFlow.

## Connect your assistant

1. In [My AssetsFlow](https://myassetsflow.app/), open an asset, choose **Edit**, enable **Share this asset with connected assistants**, and save.
2. Follow the setup for your assistant below. When asked for the server URL, enter `https://mcp.myassetsflow.app/mcp`.
3. Sign in to My AssetsFlow in your browser and approve read access. Use the connection in a new conversation and ask, “List up to three assets I’ve shared with this assistant.”

**Web** · [ChatGPT](docs/install.md#chatgpt-web) · [Claude](docs/install.md#claude-web) · [Mistral Vibe Work](docs/install.md#mistral-vibe-work)

**Terminal** · [Codex CLI](docs/install.md#codex-cli) · [Claude Code](docs/install.md#claude-code) · [GitHub Copilot CLI](docs/install.md#github-copilot-cli) · [OpenCode](docs/install.md#opencode) · [Cursor CLI](docs/install.md#cursor-cli)

**Other clients** · [Custom assistant](docs/install.md#custom-assistant)

Your assistant account or workspace needs to allow remote MCP connections. The [setup guide](docs/install.md) covers each client’s requirements.

[Check your connection](docs/install.md#check-your-connection) after approving access.

## Try it

- “What maintenance is scheduled for my shared assets in the next 30 days?”
- “Summarize the recorded details and next service for my car. Tell me which details are missing.”
- “Show calendar deadlines and remaining usage separately for my lawn mower.”

The [optional CLI skills](docs/install.md#optional-cli-skills) follow the [Agent Skills standard](https://agentskills.io/specification). Copy the skill folders to give your assistant workflows for asset lookup, a maintenance brief, and an asset review. The [tool reference](docs/tools.md) describes the available data.

[Troubleshooting](docs/install.md#troubleshooting) · [Change sharing or disconnect](docs/install.md#manage-access) · [Downloads](docs/releases.md) · [Product support](https://myassetsflow.com/) · [Privacy](https://myassetsflow.app/privacy) · [Terms](https://myassetsflow.app/terms)

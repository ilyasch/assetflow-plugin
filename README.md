# My AssetsFlow for AI assistants

Use your AI CLI to find shared assets and check upcoming maintenance. My AssetsFlow asks you to approve read access in your browser. You can manage asset sharing and disconnect assistants in My AssetsFlow settings.

## 1. Install the skills

Download the source from a [CLI release](https://github.com/ilyasch/assetflow-plugin/releases) and copy the three folders from `skills/` into your client's user skills directory. The [install guide](docs/install.md) lists the directories and the optional setup check.

## 2. Connect your CLI

| Client | Setup |
| --- | --- |
| Codex CLI | [Configuration and browser sign-in](docs/install.md#codex-cli) |
| Claude Code | [Configuration and browser sign-in](docs/install.md#claude-code) |
| GitHub Copilot CLI | [Configuration and browser sign-in](docs/install.md#github-copilot-cli) |
| OpenCode | [Configuration and browser sign-in](docs/install.md#opencode) |
| Cursor CLI | [Configuration and browser sign-in](docs/install.md#cursor-cli) |

The install guide tracks which connections have passed a production read. For a connected client, try “List up to three assets I've shared with this assistant.” Then try “What maintenance is due in the next 30 days?”

See the [tool reference](docs/tools.md), [troubleshooting guide](docs/install.md#troubleshooting), and [release instructions](docs/releases.md).

[My AssetsFlow](https://myassetsflow.com/) · [Connection guide](https://myassetsflow.com/docs/en/connect-your-ai-assistant/) · [OpenAI review packages](https://github.com/ilyasch/assetflow-plugin/releases)

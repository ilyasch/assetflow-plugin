# Optional Claude Code setup hook

To enable the local setup check on session start, merge the example into your user Claude Code settings and replace the example path with the absolute path to the downloaded repo. Review the command before enabling it. Remove the hook entry to disable it.

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup",
        "hooks": [
          {
            "type": "command",
            "command": "sh '/absolute/path/to/assetflow-plugin/scripts/check-setup.sh' claude >&2 || true"
          }
        ]
      }
    ]
  }
}
```

The check reports local setup status and the hook always exits successfully. See [Claude Code hooks](https://code.claude.com/docs/en/hooks) for configuration details.

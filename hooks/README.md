# Optional Claude Code setup hook

To enable the local setup check on session start, merge the example for your operating system into your user Claude Code settings and replace the example path with the absolute path to the downloaded repo. Review the command before enabling it. Remove the hook entry to disable it.

## macOS and Linux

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

## Windows

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup",
        "hooks": [
          {
            "type": "command",
            "shell": "powershell",
            "command": "& 'C:/path/to/assetflow-plugin/scripts/check-setup.ps1' claude | ForEach-Object { [Console]::Error.WriteLine($_) }; exit 0"
          }
        ]
      }
    ]
  }
}
```

The check reports local setup status and lets the session continue. See [Claude Code hooks](https://code.claude.com/docs/en/hooks) for configuration details.

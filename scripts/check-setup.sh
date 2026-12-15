#!/bin/sh
set -eu

case "${1:-}" in
  codex) directory="${CODEX_HOME:-$HOME/.codex}/skills" ;;
  claude) directory="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills" ;;
  copilot) directory="${COPILOT_HOME:-$HOME/.copilot}/skills" ;;
  opencode) directory="${XDG_CONFIG_HOME:-$HOME/.config}/opencode/skills" ;;
  cursor-agent|agent) directory="$HOME/.cursor/skills" ;;
  *) printf '%s\n' 'Usage: check-setup.sh codex|claude|copilot|opencode|cursor-agent|agent' >&2; exit 2 ;;
esac
status=0
if ! command -v "$1" >/dev/null 2>&1; then
  printf '%s\n' "CLI is unavailable on PATH: $1"
  status=1
fi
for skill in assetflow-find-assets assetflow-maintenance-brief assetflow-asset-review; do
  if [ ! -f "$directory/$skill/SKILL.md" ]; then
    printf '%s\n' "Missing user skill: $skill"
    status=1
  fi
done
if [ "$status" -eq 0 ]; then
  printf '%s\n' 'CLI and user skill files found.'
fi
exit "$status"

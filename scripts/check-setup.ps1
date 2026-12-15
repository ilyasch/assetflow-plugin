param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('codex', 'claude', 'copilot', 'opencode', 'cursor-agent', 'agent')]
    [string]$Client
)

$skillDirectory = switch ($Client) {
    'codex' {
        if ($env:CODEX_HOME) { Join-Path $env:CODEX_HOME 'skills' }
        else { Join-Path $HOME '.codex/skills' }
    }
    'claude' {
        if ($env:CLAUDE_CONFIG_DIR) { Join-Path $env:CLAUDE_CONFIG_DIR 'skills' }
        else { Join-Path $HOME '.claude/skills' }
    }
    'copilot' {
        if ($env:COPILOT_HOME) { Join-Path $env:COPILOT_HOME 'skills' }
        else { Join-Path $HOME '.copilot/skills' }
    }
    'opencode' {
        if ($env:XDG_CONFIG_HOME) { Join-Path $env:XDG_CONFIG_HOME 'opencode/skills' }
        else { Join-Path $HOME '.config/opencode/skills' }
    }
    default { Join-Path $HOME '.cursor/skills' }
}

$status = 0
if (-not (Get-Command $Client -ErrorAction SilentlyContinue)) {
    Write-Output "CLI is unavailable on PATH: $Client"
    $status = 1
}

foreach ($skill in @('assetflow-find-assets', 'assetflow-maintenance-brief', 'assetflow-asset-review')) {
    if (-not (Test-Path -LiteralPath (Join-Path $skillDirectory "$skill/SKILL.md") -PathType Leaf)) {
        Write-Output "Missing user skill: $skill"
        $status = 1
    }
}

if ($status -eq 0) { Write-Output 'CLI and user skill files found.' }
exit $status

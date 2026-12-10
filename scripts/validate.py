"""Validate the public distribution without network access."""
import json
import os
import shutil
import re
import subprocess
import sys
import tempfile
import tomllib
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
SKILLS = {"assetflow-find-assets", "assetflow-maintenance-brief", "assetflow-asset-review"}


def main():
    paths = sorted(ROOT.glob("skills/*/SKILL.md"))
    assert {path.parent.name for path in paths} == SKILLS
    for path in paths:
        match = re.match(r"---\nname: ([a-z-]+)\ndescription: (.+)\n---\n", path.read_text())
        assert match and match[1] == path.parent.name and match[2].strip(), path
    for path in [ROOT / "README.md", *ROOT.glob("docs/*.md"), ROOT / "hooks/README.md"]:
        content = path.read_text()
        for link in re.findall(r"\[[^\]]+\]\(([^):]+)\)", content):
            if "#" in link:
                target, anchor = link.split("#", 1)
            else:
                target, anchor = link, ""
            destination = path.parent / target if target else path
            assert destination.is_file(), (path, link)
            if anchor:
                headings = re.findall(r"^#+ (.+)$", destination.read_text(), re.M)
                assert anchor in {heading.lower().replace(" ", "-") for heading in headings}, link
        for language, example in re.findall(r"```(json|toml)\n(.*?)\n```", content, re.S):
            (json.loads if language == "json" else tomllib.loads)(example)
    json.loads((ROOT / ".codex-plugin/plugin.json").read_text())
    mcp = json.loads((ROOT / ".mcp.json").read_text())
    assert mcp["mcpServers"]["my-assetsflow"]["url"] == "https://mcp.myassetsflow.app/mcp"
    with tempfile.TemporaryDirectory() as directory:
        output = Path(directory) / "review.zip"
        subprocess.run([sys.executable, ROOT / "scripts/review_package.py", output], check=True)
        with ZipFile(output) as archive:
            assert set(archive.namelist()) == {
                ".codex-plugin/plugin.json", ".mcp.json", "assets/assetflow.svg", "README.md"
            }
            config = archive.read(".mcp.json")
            assert b"secret" not in config and b"-dev." not in config
    subprocess.run(["sh", "-n", ROOT / "scripts/check-setup.sh"], check=True)
    with tempfile.TemporaryDirectory() as directory:
        profile = Path(directory)
        binary = profile / "codex"
        binary.write_text("#!/bin/sh\nexit 99\n")
        binary.chmod(0o755)
        env = {**os.environ, "CODEX_HOME": directory, "PATH": f"{directory}:/usr/bin:/bin"}
        command = ["sh", ROOT / "scripts/check-setup.sh", "codex"]
        missing = subprocess.run(command, env=env, capture_output=True, text=True)
        assert missing.returncode == 1 and "Missing user skill" in missing.stdout
        shutil.copytree(ROOT / "skills", profile / "skills")
        subprocess.run(command, env=env, check=True, capture_output=True)
    print("Validated skills, documentation, setup script, and review package.")


if __name__ == "__main__":
    main()

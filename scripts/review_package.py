"""Build the OpenAI review package from its explicit file list."""
import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
FILES = {
    ".codex-plugin/plugin.json": ".codex-plugin/plugin.json",
    ".mcp.json": ".mcp.json",
    "assets/assetflow.svg": "assets/assetflow.svg",
    "README.md": "docs/openai-review-readme.md",
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    with ZipFile(args.output, "x", ZIP_DEFLATED) as archive:
        for destination, source in FILES.items():
            archive.write(ROOT / source, destination)


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from pathlib import Path
from datetime import datetime
import hashlib

SOURCE_DIR = (
    Path.home()
    / "source/repo/uqns/data/assets"
)

OUTPUT_DIR = (
    Path.home()
    / "source/repo/mjportal/markdown/notes/2026.11.29"
)

OUTPUT_FILE = (
    OUTPUT_DIR
    / "uqns-assets-analysis.md"
)

HEAD_LINES = 60
TAIL_LINES = 40


# --------------------------------------------------
# SHA256
# --------------------------------------------------

def sha256sum(filepath):

    h = hashlib.sha256()

    with open(filepath, "rb") as f:

        while True:

            chunk = f.read(1024 * 1024)

            if not chunk:
                break

            h.update(chunk)

    return h.hexdigest()


# --------------------------------------------------
# Tree Builder
# --------------------------------------------------

def build_tree(root, prefix=""):

    lines = []

    items = sorted(
        root.iterdir(),
        key=lambda p: (p.is_file(), p.name.lower())
    )

    for i, item in enumerate(items):

        connector = (
            "└── "
            if i == len(items)-1
            else "├── "
        )

        lines.append(
            prefix + connector + item.name
        )

        if item.is_dir():

            extension = (
                "    "
                if i == len(items)-1
                else "│   "
            )

            lines.extend(
                build_tree(
                    item,
                    prefix + extension
                )
            )

    return lines


# --------------------------------------------------
# Text Reader
# --------------------------------------------------

def read_text_file(filepath):

    try:

        with open(
            filepath,
            "r",
            encoding="utf-8",
            errors="replace"
        ) as f:

            return f.read()

    except Exception as e:

        return f"ERROR: {e}"


# --------------------------------------------------
# Script Analysis
# --------------------------------------------------

def read_head_tail(filepath):

    try:

        with open(
            filepath,
            "r",
            encoding="utf-8",
            errors="replace"
        ) as f:

            lines = f.readlines()

        return (
            "".join(lines[:HEAD_LINES]),
            "".join(lines[-TAIL_LINES:])
        )

    except Exception as e:

        return (
            f"ERROR: {e}",
            ""
        )


# --------------------------------------------------
# Asset Metadata
# --------------------------------------------------

def asset_metadata(filepath):

    return {
        "path": str(filepath),
        "size_mb":
            filepath.stat().st_size
            / 1024
            / 1024,
        "sha256":
            sha256sum(filepath),
        "extension":
            filepath.suffix.lower()
    }


# --------------------------------------------------
# Main
# --------------------------------------------------

def main():

    OUTPUT_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    branding_dir = (
        SOURCE_DIR
        / "branding"
        / "logos"
    )

    guideline_dir = (
        branding_dir
        / "brand-guidelines"
    )

    manifest_dir = (
        branding_dir
        / "manifest"
    )

    script_dir = (
        branding_dir
        / "script"
    )

    all_files = list(
        branding_dir.rglob("*")
    )

    real_files = [
        f for f in all_files
        if f.is_file()
    ]

    total_size = sum(
        f.stat().st_size
        for f in real_files
    )

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as md:

        # --------------------------------------
        # Header
        # --------------------------------------

        md.write(
            "# UQNS Branding Asset Analysis\n\n"
        )

        md.write(
            f"Generated: {datetime.now()}\n\n"
        )

        md.write(
            "## Purpose\n\n"
        )

        md.write(
            "Documentation of UQNS Branding "
            "System, Design Assets, Brand "
            "Guidelines, PWA Assets and "
            "Asset Generation Pipeline.\n\n"
        )

        # --------------------------------------
        # Tree
        # --------------------------------------

        md.write(
            "## Directory Tree\n\n"
        )

        md.write(
            "```text\n"
        )

        md.write(
            "assets\n"
        )

        for line in build_tree(
            SOURCE_DIR
        ):

            md.write(
                line + "\n"
            )

        md.write(
            "```\n\n"
        )

        md.write("---\n\n")

        # --------------------------------------
        # Category Summary
        # --------------------------------------

        categories = sorted(
            [
                p.name
                for p in branding_dir.iterdir()
                if p.is_dir()
            ]
        )

        md.write(
            "## Asset Categories\n\n"
        )

        for cat in categories:

            md.write(
                f"- {cat}\n"
            )

        md.write("\n---\n\n")

        # --------------------------------------
        # Brand Guidelines
        # --------------------------------------

        md.write(
            "# Brand Guidelines\n\n"
        )

        for file in sorted(
            guideline_dir.glob("*")
        ):

            md.write(
                f"## {file.name}\n\n"
            )

            md.write(
                "```text\n"
            )

            md.write(
                read_text_file(file)
            )

            md.write(
                "\n```\n\n"
            )

        md.write("---\n\n")

        # --------------------------------------
        # Manifest Files
        # --------------------------------------

        md.write(
            "# PWA / Manifest Files\n\n"
        )

        for file in sorted(
            manifest_dir.glob("*")
        ):

            md.write(
                f"## {file.name}\n\n"
            )

            md.write(
                "```text\n"
            )

            md.write(
                read_text_file(file)
            )

            md.write(
                "\n```\n\n"
            )

        md.write("---\n\n")

        # --------------------------------------
        # Scripts
        # --------------------------------------

        md.write(
            "# Asset Generation Scripts\n\n"
        )

        for script in sorted(
            script_dir.glob("*.sh")
        ):

            head, tail = (
                read_head_tail(script)
            )

            md.write(
                f"## {script.name}\n\n"
            )

            md.write(
                "### First 60 Lines\n\n"
            )

            md.write(
                "```bash\n"
            )

            md.write(head)

            md.write(
                "\n```\n\n"
            )

            md.write(
                f"### Last {TAIL_LINES} Lines\n\n"
            )

            md.write(
                "```bash\n"
            )

            md.write(tail)

            md.write(
                "\n```\n\n"
            )

        md.write("---\n\n")

        # --------------------------------------
        # Binary / Design Assets
        # --------------------------------------

        md.write(
            "# Design Asset Metadata\n\n"
        )

        excluded_dirs = {
            guideline_dir,
            manifest_dir,
            script_dir
        }

        for file in sorted(real_files):

            if (
                file.parent in excluded_dirs
            ):
                continue

            info = asset_metadata(
                file
            )

            md.write(
                f"## {file.relative_to(SOURCE_DIR)}\n\n"
            )

            md.write(
                f"- Extension: "
                f"`{info['extension']}`\n"
            )

            md.write(
                f"- Size: "
                f"`{info['size_mb']:.2f} MB`\n"
            )

            md.write(
                f"- SHA256: "
                f"`{info['sha256']}`\n\n"
            )

        md.write("---\n\n")

        # --------------------------------------
        # Statistics
        # --------------------------------------

        md.write(
            "# Dataset Statistics\n\n"
        )

        md.write(
            f"- Total Files: "
            f"{len(real_files)}\n"
        )

        md.write(
            f"- Total Directories: "
            f"{len([d for d in SOURCE_DIR.rglob('*') if d.is_dir()])}\n"
        )

        md.write(
            f"- Total Size: "
            f"{total_size/1024/1024:.2f} MB\n\n"
        )

        # --------------------------------------
        # Enhancement Notes
        # --------------------------------------

        md.write(
            "# Enhancement-Oriented Notes\n\n"
        )

        md.write(
            "- Branding assets are centrally organized.\n"
        )

        md.write(
            "- SVG source assets exist for scalable rendering.\n"
        )

        md.write(
            "- Automated asset generation pipeline exists.\n"
        )

        md.write(
            "- PWA deployment assets are available.\n"
        )

        md.write(
            "- Social media distribution assets are available.\n"
        )

        md.write(
            "- Design source files (.ai/.eps/.fig/.pdf) are preserved.\n"
        )

        md.write(
            "- Dataset suitable for contributor onboarding.\n"
        )

    print(
        f"\nCreated:\n{OUTPUT_FILE}\n"
    )


if __name__ == "__main__":
    main()

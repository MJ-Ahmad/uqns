#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from pathlib import Path
from datetime import datetime
import hashlib

SOURCE_DIR = (
    Path.home()
    / "source/repo/uqns/tools/dataset-analysis"
)

OUTPUT_DIR = (
    Path.home()
    / "source/repo/mjportal/markdown/notes/uqns"
)

OUTPUT_FILE = (
    OUTPUT_DIR
    / "uqns-dataset-analysis-toolkit.md"
)


# -----------------------------------------------------
# SHA256
# -----------------------------------------------------

def sha256sum(filepath):

    h = hashlib.sha256()

    with open(filepath, "rb") as f:

        while True:

            chunk = f.read(1024 * 1024)

            if not chunk:
                break

            h.update(chunk)

    return h.hexdigest()


# -----------------------------------------------------
# TREE
# -----------------------------------------------------

def build_tree(root, prefix=""):

    output = []

    entries = sorted(
        root.iterdir(),
        key=lambda p: (p.is_file(), p.name.lower())
    )

    for i, entry in enumerate(entries):

        connector = (
            "└── "
            if i == len(entries)-1
            else "├── "
        )

        output.append(
            prefix + connector + entry.name
        )

        if entry.is_dir():

            extension = (
                "    "
                if i == len(entries)-1
                else "│   "
            )

            output.extend(
                build_tree(
                    entry,
                    prefix + extension
                )
            )

    return output


# -----------------------------------------------------
# DESCRIPTION
# -----------------------------------------------------

DESCRIPTIONS = {

    "analyze_quran_text.py":
        "Analyzes Quran text datasets and generates structural documentation.",

    "analyze_quran_translations.py":
        "Analyzes Quran translation datasets across supported languages.",

    "analyze_quran_metadata.py":
        "Analyzes metadata structures used throughout the Quran dataset.",

    "analyze_quran_fonts.py":
        "Analyzes Quran font assets, typography metadata and font inventory.",

    "analyze_quran_pages.py":
        "Analyzes page-based Mushaf datasets including AI, PDF and PNG assets.",

    "analyze_branding_assets.py":
        "Analyzes branding, design assets, logos and documentation resources.",

    "generate_all_reports.py":
        "Master orchestrator that runs all dataset analysis tools.",

    "README.md":
        "Documentation and operational guide for the Dataset Analysis Toolkit.",
}


# -----------------------------------------------------
# TEXT FILE
# -----------------------------------------------------

def read_file(filepath):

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


# -----------------------------------------------------
# METADATA
# -----------------------------------------------------

def metadata(filepath):

    content = read_file(filepath)

    return {
        "size_kb":
            filepath.stat().st_size / 1024,

        "lines":
            len(content.splitlines()),

        "sha256":
            sha256sum(filepath)
    }


# -----------------------------------------------------
# MAIN
# -----------------------------------------------------

def main():

    OUTPUT_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    files = sorted(
        [
            p for p in SOURCE_DIR.iterdir()
            if p.is_file()
        ]
    )

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as md:

        # ---------------------------------

        md.write(
            "# UQNS Dataset Analysis Toolkit Snapshot\n\n"
        )

        md.write(
            f"Generated: {datetime.now()}\n\n"
        )

        md.write(
            "## Purpose\n\n"
        )

        md.write(
            "This document preserves the complete state "
            "of the Dataset Analysis Toolkit at the time "
            "of generation. It is intended for long-term "
            "archive, review, onboarding, maintenance "
            "and enhancement planning.\n\n"
        )

        # ---------------------------------

        md.write(
            "## Source Directory\n\n"
        )

        md.write(
            f"`{SOURCE_DIR}`\n\n"
        )

        # ---------------------------------

        md.write(
            "## Directory Tree\n\n"
        )

        md.write(
            "```text\n"
        )

        md.write(
            "dataset-analysis\n"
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

        # ---------------------------------

        md.write(
            "# File Inventory\n\n"
        )

        for file in files:

            info = metadata(file)

            description = DESCRIPTIONS.get(
                file.name,
                "No description available."
            )

            md.write(
                f"## {file.name}\n\n"
            )

            md.write(
                f"**Purpose:** {description}\n\n"
            )

            md.write(
                "### Metadata\n\n"
            )

            md.write(
                f"- Filename: `{file.name}`\n"
            )

            md.write(
                f"- Size: `{info['size_kb']:.2f} KB`\n"
            )

            md.write(
                f"- Lines: `{info['lines']}`\n"
            )

            md.write(
                f"- SHA256: `{info['sha256']}`\n\n"
            )

            md.write(
                "### Full Content\n\n"
            )

            ext = file.suffix.lower()

            if ext == ".py":

                md.write(
                    "```python\n"
                )

            elif ext == ".md":

                md.write(
                    "```markdown\n"
                )

            else:

                md.write(
                    "```text\n"
                )

            md.write(
                read_file(file)
            )

            md.write(
                "\n```\n\n"
            )

            md.write(
                "---\n\n"
            )

        # ---------------------------------

        md.write(
            "# Summary\n\n"
        )

        md.write(
            f"- Total Files: {len(files)}\n"
        )

        md.write(
            "- Snapshot Type: Complete Toolkit Archive\n"
        )

        md.write(
            "- Repository: UQNS\n"
        )

        md.write(
            "- Category: Documentation / Dataset Analysis\n"
        )

        md.write(
            "- Preservation Goal: Long-Term Maintainability\n"
        )

    print(
        f"\nCreated:\n{OUTPUT_FILE}\n"
    )


if __name__ == "__main__":
    main()

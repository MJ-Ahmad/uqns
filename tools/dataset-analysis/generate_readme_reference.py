#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from pathlib import Path
from datetime import datetime
import hashlib

BASE_DIR = Path(__file__).resolve().parent

OUTPUT_FILE = (
    BASE_DIR
    / "README.reference.md"
)


PURPOSES = {

    "analyze_quran_text.py":
        "Analyze Quran text datasets.",

    "analyze_quran_translations.py":
        "Analyze Quran translation datasets.",

    "analyze_quran_metadata.py":
        "Analyze Quran metadata datasets.",

    "analyze_quran_fonts.py":
        "Analyze Quran font assets.",

    "analyze_quran_pages.py":
        "Analyze Quran Mushaf page assets.",

    "analyze_branding_assets.py":
        "Analyze branding and design assets.",

    "analyze_uqns_v1_snapshot.py":
        "Preserve and document historical UQNS V1 implementation.",

    "generate_all_reports.py":
        "Generate all dataset reports.",

    "generate_readme_reference.py":
        "Generate toolkit reference documentation.",
}


def sha256sum(filepath):

    h = hashlib.sha256()

    with open(filepath, "rb") as f:

        while True:

            chunk = f.read(1024 * 1024)

            if not chunk:
                break

            h.update(chunk)

    return h.hexdigest()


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


def count_lines(filepath):

    try:

        with open(
            filepath,
            "r",
            encoding="utf-8",
            errors="replace"
        ) as f:

            return len(
                f.readlines()
            )

    except Exception:

        return 0


def main():

    files = sorted(
        [
            f
            for f in BASE_DIR.glob("*")
            if f.is_file()
        ]
    )

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as md:

        md.write(
            "# Dataset Analysis Toolkit Reference\n\n"
        )

        md.write(
            f"Generated: {datetime.now()}\n\n"
        )

        md.write(
            "## Purpose\n\n"
        )

        md.write(
            "Auto-generated reference documentation "
            "for all toolkit files.\n\n"
        )

        md.write(
            "---\n\n"
        )

        md.write(
            "## Directory Tree\n\n"
        )

        md.write(
            "```text\n"
        )

        md.write(
            "dataset-analysis\n"
        )

        for line in build_tree(BASE_DIR):

            md.write(
                line + "\n"
            )

        md.write(
            "```\n\n"
        )

        md.write(
            "---\n\n"
        )

        md.write(
            "# Tool Inventory\n\n"
        )

        for file in files:

            size_kb = (
                file.stat().st_size
                / 1024
            )

            md.write(
                f"## {file.name}\n\n"
            )

            md.write(
                f"**Purpose:** "
                f"{PURPOSES.get(file.name, 'N/A')}\n\n"
            )

            md.write(
                f"- Size: {size_kb:.2f} KB\n"
            )

            md.write(
                f"- Lines: {count_lines(file)}\n"
            )

            md.write(
                f"- SHA256: `{sha256sum(file)}`\n\n"
            )

        md.write(
            "---\n\n"
        )

        md.write(
            "# Statistics\n\n"
        )

        md.write(
            f"- Total Files: {len(files)}\n"
        )

        py_count = len(
            list(BASE_DIR.glob("*.py"))
        )

        md.write(
            f"- Python Scripts: {py_count}\n"
        )

        md.write(
            "- Documentation Type: Auto-generated Reference\n"
        )

    print(
        f"\nCreated:\n{OUTPUT_FILE}\n"
    )


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
UQNS Quran Text Dataset Analyzer

Generates a comprehensive markdown report for:
~/source/repo/uqns/data/quran-metadata

Output:
~/source/repo/mjportal/markdown/notes/
"""

from pathlib import Path
from datetime import datetime
from collections import Counter
import hashlib
import os

SOURCE_DIR = Path.home() / "source/repo/uqns/data/quran-metadata"
OUTPUT_DIR = Path.home() / "source/repo/mjportal/markdown/notes"

HEAD_LINES = 150
TAIL_LINES = 100


# --------------------------------------------------
# Tree Builder
# --------------------------------------------------

def build_tree(root, prefix=""):
    output = []

    entries = sorted(
        root.iterdir(),
        key=lambda x: (x.is_file(), x.name.lower())
    )

    for i, entry in enumerate(entries):
        connector = "└── " if i == len(entries) - 1 else "├── "

        output.append(prefix + connector + entry.name)

        if entry.is_dir():
            extension = "    " if i == len(entries) - 1 else "│   "
            output.extend(
                build_tree(entry, prefix + extension)
            )

    return output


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
# Read head/tail
# --------------------------------------------------

def read_file_parts(filepath):

    try:
        with open(
            filepath,
            "r",
            encoding="utf-8",
            errors="replace"
        ) as f:
            lines = f.readlines()

        return {
            "head": "".join(lines[:HEAD_LINES]),
            "tail": "".join(lines[-TAIL_LINES:]),
            "line_count": len(lines)
        }

    except Exception as e:

        return {
            "head": f"ERROR: {e}",
            "tail": "",
            "line_count": 0
        }


# --------------------------------------------------
# Format Detector
# --------------------------------------------------

def detect_format(filepath):

    ext = filepath.suffix.lower()

    if ext == ".sql":
        return "SQL Dump"

    if ext == ".xml":
        return "XML"

    if ext == ".txt":
        return "Plain Text"

    return "Unknown"


# --------------------------------------------------
# Sample Line Analysis
# --------------------------------------------------

def sample_line(filepath):

    try:

        with open(
            filepath,
            "r",
            encoding="utf-8",
            errors="replace"
        ) as f:

            for line in f:

                line = line.strip()

                if line:
                    return line[:300]

    except Exception:
        pass

    return "N/A"


# --------------------------------------------------
# Main
# --------------------------------------------------

def main():

    OUTPUT_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    report_file = (
        OUTPUT_DIR /
        "uqns_quran-metadata_analysis.md"
    )

    files = sorted([
        p for p in SOURCE_DIR.rglob("*")
        if p.is_file()
    ])

    format_counter = Counter()

    total_size = 0

    with open(
        report_file,
        "w",
        encoding="utf-8"
    ) as md:

        md.write(
            "# UQNS Quran Text Dataset Analysis\n\n"
        )

        md.write(
            f"Generated: {datetime.now()}\n\n"
        )

        md.write(
            "## Source Directory\n\n"
        )

        md.write(
            f"`{SOURCE_DIR}`\n\n"
        )

        # --------------------------------------
        # TREE
        # --------------------------------------

        md.write(
            "## Directory Tree\n\n"
        )

        md.write("```text\n")
        md.write("quran-text\n")

        for line in build_tree(SOURCE_DIR):
            md.write(line + "\n")

        md.write("```\n\n")

        # --------------------------------------
        # DATASET SUMMARY
        # --------------------------------------

        md.write(
            "## Dataset Summary\n\n"
        )

        md.write(
            f"- Total Files: {len(files)}\n"
        )

        md.write(
            f"- Total Directories: "
            f"{len([x for x in SOURCE_DIR.rglob('*') if x.is_dir()])}\n\n"
        )

        md.write(
            "---\n\n"
        )

        # --------------------------------------
        # FILE ANALYSIS
        # --------------------------------------

        for idx, file_path in enumerate(files, start=1):

            relative = file_path.relative_to(
                SOURCE_DIR
            )

            size_bytes = file_path.stat().st_size
            total_size += size_bytes

            size_mb = (
                size_bytes / 1024 / 1024
            )

            format_name = detect_format(
                file_path
            )

            format_counter[
                format_name
            ] += 1

            parts = read_file_parts(
                file_path
            )

            sha = sha256sum(
                file_path
            )

            sample = sample_line(
                file_path
            )

            md.write(
                f"# {idx}. {relative}\n\n"
            )

            md.write(
                "## Metadata\n\n"
            )

            md.write(
                f"- File Name: `{file_path.name}`\n"
            )

            md.write(
                f"- Relative Path: `{relative}`\n"
            )

            md.write(
                f"- File Type: `{format_name}`\n"
            )

            md.write(
                f"- Size: `{size_mb:.2f} MB`\n"
            )

            md.write(
                f"- Line Count: `{parts['line_count']}`\n"
            )

            md.write(
                "- Encoding: `UTF-8 (assumed)`\n"
            )

            md.write(
                f"- SHA256: `{sha}`\n\n"
            )

            md.write(
                "## Sample Structure\n\n"
            )

            md.write(
                "```text\n"
            )

            md.write(
                sample + "\n"
            )

            md.write(
                "```\n\n"
            )

            md.write(
                 f"## First {HEAD_LINES} Lines\n\n"
            )

            md.write(
                "```\n"
            )

            md.write(
                parts["head"].strip()
            )

            md.write(
                "\n```\n\n"
            )

            md.write(
                f"## Last {TAIL_LINES} Lines\n\n"
            )

            md.write(
                "```\n"
            )

            md.write(
                parts["tail"].strip()
            )

            md.write(
                "\n```\n\n"
            )

            md.write(
                "---\n\n"
            )

        # --------------------------------------
        # FINAL SUMMARY
        # --------------------------------------

        md.write(
            "# Final Statistics\n\n"
        )

        md.write(
            f"- Total Files Analyzed: {len(files)}\n"
        )

        md.write(
            f"- Total Dataset Size: "
            f"{total_size / 1024 / 1024:.2f} MB\n\n"
        )

        md.write(
            "## File Type Distribution\n\n"
        )

        for fmt, count in sorted(
            format_counter.items()
        ):

            md.write(
                f"- {fmt}: {count}\n"
            )

        md.write("\n")

        md.write(
            "# Notes For Enhancement Request\n\n"
        )

        md.write(
            "- Dataset structure documented.\n"
        )

        md.write(
            "- File formats documented.\n"
        )

        md.write(
            "- Representative content samples included.\n"
        )

        md.write(
            "- Integrity hashes recorded.\n"
        )

        md.write(
            "- Ready for architecture review and enhancement planning.\n"
        )

    print(
        f"\nReport generated:\n{report_file}\n"
    )


if __name__ == "__main__":
    main()

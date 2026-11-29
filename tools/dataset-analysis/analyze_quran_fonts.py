#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from pathlib import Path
from collections import Counter
from datetime import datetime
from fontTools.ttLib import TTFont
import hashlib

SOURCE_DIR = Path.home() / "source/repo/uqns/data/quran-font"

OUTPUT_DIR = (
    Path.home()
    / "source/repo/mjportal/markdown/notes/2026.11.29"
)

OUTPUT_FILE = (
    OUTPUT_DIR
    / "uqns-quran-font-analysis.md"
)


# --------------------------------------------------
# utils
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
# tree
# --------------------------------------------------

def build_tree(root, prefix=""):

    output = []

    entries = sorted(
        root.iterdir(),
        key=lambda p: (p.is_file(), p.name.lower())
    )

    for i, entry in enumerate(entries):

        connector = (
            "└── "
            if i == len(entries) - 1
            else "├── "
        )

        output.append(
            prefix + connector + entry.name
        )

        if entry.is_dir():

            extension = (
                "    "
                if i == len(entries) - 1
                else "│   "
            )

            output.extend(
                build_tree(
                    entry,
                    prefix + extension
                )
            )

    return output


# --------------------------------------------------
# font metadata
# --------------------------------------------------

def get_name_record(font, name_id):

    try:

        names = font["name"].names

        for rec in names:

            if rec.nameID == name_id:

                try:
                    return rec.toUnicode()

                except Exception:
                    pass

    except Exception:
        pass

    return "N/A"


# --------------------------------------------------
# analyze font
# --------------------------------------------------

def analyze_font(font_path):

    data = {
        "family": "N/A",
        "subfamily": "N/A",
        "full_name": "N/A",
        "version": "N/A",
        "copyright": "N/A",
        "designer": "N/A",
        "tables": [],
        "glyphs": "N/A",
    }

    try:

        font = TTFont(
            str(font_path),
            lazy=True
        )

        data["family"] = get_name_record(
            font, 1
        )

        data["subfamily"] = get_name_record(
            font, 2
        )

        data["full_name"] = get_name_record(
            font, 4
        )

        data["version"] = get_name_record(
            font, 5
        )

        data["copyright"] = get_name_record(
            font, 0
        )

        data["designer"] = get_name_record(
            font, 9
        )

        data["tables"] = sorted(
            font.keys()
        )

        try:
            data["glyphs"] = len(
                font.getGlyphOrder()
            )
        except Exception:
            pass

        font.close()

    except Exception as e:

        data["error"] = str(e)

    return data


# --------------------------------------------------
# main
# --------------------------------------------------

def main():

    OUTPUT_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    files = sorted([
        p
        for p in SOURCE_DIR.rglob("*")
        if p.is_file()
    ])

    total_size = 0

    extension_counter = Counter()

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as md:

        md.write(
            "# UQNS Quran Font Dataset Analysis\n\n"
        )

        md.write(
            f"Generated: {datetime.now()}\n\n"
        )

        md.write(
            f"Source: `{SOURCE_DIR}`\n\n"
        )

        # --------------------------------------
        # tree
        # --------------------------------------

        md.write(
            "## Directory Tree\n\n"
        )

        md.write(
            "```text\n"
        )

        md.write(
            "quran-font\n"
        )

        for line in build_tree(SOURCE_DIR):

            md.write(
                line + "\n"
            )

        md.write(
            "```\n\n"
        )

        md.write(
            "---\n\n"
        )

        # --------------------------------------
        # font files
        # --------------------------------------

        for idx, file in enumerate(
            files,
            start=1
        ):

            size_mb = (
                file.stat().st_size
                / 1024
                / 1024
            )

            total_size += (
                file.stat().st_size
            )

            extension_counter[
                file.suffix.lower()
            ] += 1

            sha = sha256sum(file)

            metadata = analyze_font(file)

            relative = file.relative_to(
                SOURCE_DIR
            )

            md.write(
                f"# {idx}. {relative}\n\n"
            )

            md.write(
                "## File Information\n\n"
            )

            md.write(
                f"- Filename: `{file.name}`\n"
            )

            md.write(
                f"- Extension: `{file.suffix}`\n"
            )

            md.write(
                f"- Size: `{size_mb:.2f} MB`\n"
            )

            md.write(
                f"- SHA256: `{sha}`\n\n"
            )

            md.write(
                "## Font Metadata\n\n"
            )

            md.write(
                f"- Family: `{metadata['family']}`\n"
            )

            md.write(
                f"- Subfamily: `{metadata['subfamily']}`\n"
            )

            md.write(
                f"- Full Name: `{metadata['full_name']}`\n"
            )

            md.write(
                f"- Version: `{metadata['version']}`\n"
            )

            md.write(
                f"- Designer: `{metadata['designer']}`\n"
            )

            md.write(
                f"- Glyph Count: `{metadata['glyphs']}`\n"
            )

            md.write(
                f"- Copyright: `{metadata['copyright']}`\n\n"
            )

            md.write(
                "## OpenType Tables\n\n"
            )

            md.write(
                "```text\n"
            )

            for table in metadata["tables"]:

                md.write(
                    f"{table}\n"
                )

            md.write(
                "```\n\n"
            )

            md.write(
                "---\n\n"
            )

        # --------------------------------------
        # statistics
        # --------------------------------------

        md.write(
            "# Dataset Statistics\n\n"
        )

        md.write(
            f"- Total Font Files: {len(files)}\n"
        )

        md.write(
            f"- Total Size: "
            f"{total_size/1024/1024:.2f} MB\n\n"
        )

        md.write(
            "## Extension Distribution\n\n"
        )

        for ext, count in sorted(
            extension_counter.items()
        ):

            md.write(
                f"- {ext}: {count}\n"
            )

        md.write("\n")

        md.write(
            "# Notes\n\n"
        )

        md.write(
            "- Dataset contains Quranic script fonts.\n"
        )

        md.write(
            "- Includes Uthmani, Indopak and decorative assets.\n"
        )

        md.write(
            "- Metadata extracted directly from font files.\n"
        )

        md.write(
            "- Suitable for enhancement documentation and architecture review.\n"
        )

    print(
        f"\nCreated:\n{OUTPUT_FILE}\n"
    )


if __name__ == "__main__":
    main()

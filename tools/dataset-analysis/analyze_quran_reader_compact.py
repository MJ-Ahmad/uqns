#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from pathlib import Path
from datetime import datetime
import hashlib
import json

SOURCE_DIR = (
    Path.home()
    / "source/repo/uqns/src/test/quran-reader"
)

OUTPUT_DIR = (
    Path.home()
    / "source/repo/mjportal/markdown/notes/uqns"
)

OUTPUT_FILE = (
    OUTPUT_DIR
    / "quran-reader-compact.md"
)

HEAD_LINES = 60
TAIL_LINES = 50
MIDDLE_LINES = 10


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

        output.append(
            prefix + connector + item.name
        )

        if item.is_dir():

            extension = (
                "    "
                if i == len(items)-1
                else "│   "
            )

            output.extend(
                build_tree(
                    item,
                    prefix + extension
                )
            )

    return output


def read_text(filepath):

    try:

        return filepath.read_text(
            encoding="utf-8",
            errors="replace"
        )

    except Exception as e:

        return f"ERROR: {e}"


def pretty_json(filepath):

    with open(
        filepath,
        "r",
        encoding="utf-8"
    ) as f:

        data = json.load(f)

    return json.dumps(
        data,
        ensure_ascii=False,
        indent=2
    )


def json_preview(filepath):

    try:

        content = pretty_json(filepath)

        lines = content.splitlines()

        head = lines[:HEAD_LINES]

        middle_pos = len(lines) // 2

        middle = lines[
            max(
                0,
                middle_pos - MIDDLE_LINES // 2
            ):
            middle_pos + MIDDLE_LINES // 2
        ]

        tail = lines[-TAIL_LINES:]

        result = []

        result.append(
            "### First Section"
        )

        result.extend(head)

        result.append("")
        result.append(
            "... SNIPPED ..."
        )
        result.append("")

        result.append(
            "### Middle Section"
        )

        result.extend(middle)

        result.append("")
        result.append(
            "... SNIPPED ..."
        )
        result.append("")

        result.append(
            "### Last Section"
        )

        result.extend(tail)

        return "\n".join(result)

    except Exception as e:

        return f"ERROR: {e}"


def add_full_text(md, filepath, lang):

    md.write(
        f"## {filepath.relative_to(SOURCE_DIR)}\n\n"
    )

    md.write(
        f"- SHA256: `{sha256sum(filepath)}`\n\n"
    )

    md.write(
        f"```{lang}\n"
    )

    md.write(
        read_text(filepath)
    )

    md.write(
        "\n```\n\n---\n\n"
    )


def main():

    OUTPUT_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    html_files = list(
        SOURCE_DIR.glob("*.html")
    )

    css_files = list(
        SOURCE_DIR.rglob("*.css")
    )

    js_files = list(
        SOURCE_DIR.rglob("*.js")
    )

    json_files = list(
        SOURCE_DIR.rglob("*.json")
    )

    font_files = list(
        SOURCE_DIR.rglob("*.woff2")
    )

    all_files = [
        f
        for f in SOURCE_DIR.rglob("*")
        if f.is_file()
    ]

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as md:

        md.write(
            "# Quran Reader Documentation Snapshot\n\n"
        )

        md.write(
            f"Generated: {datetime.now()}\n\n"
        )

        md.write(
            "## Directory Tree\n\n"
        )

        md.write(
            "```text\n"
        )

        md.write(
            "quran-reader\n"
        )

        for line in build_tree(
            SOURCE_DIR
        ):

            md.write(
                line + "\n"
            )

        md.write(
            "```\n\n---\n\n"
        )

        md.write(
            "# Architecture Overview\n\n"
        )

        md.write(
            "- HTML Reader Interface\n"
        )

        md.write(
            "- Distributed CSS Runtime\n"
        )

        md.write(
            "- Distributed JS Runtime\n"
        )

        md.write(
            "- Multiple Mushaf Variants\n"
        )

        md.write(
            "- JSON Dataset Storage\n"
        )

        md.write(
            "- Embedded Quran Fonts\n\n"
        )

        md.write(
            "---\n\n"
        )

        md.write(
            "# index.html\n\n"
        )

        for file in html_files:

            add_full_text(
                md,
                file,
                "html"
            )

        md.write(
            "# CSS Files\n\n"
        )

        for file in sorted(css_files):

            add_full_text(
                md,
                file,
                "css"
            )

        md.write(
            "# JavaScript Files\n\n"
        )

        for file in sorted(js_files):

            add_full_text(
                md,
                file,
                "javascript"
            )

        md.write(
            "# Font Assets\n\n"
        )

        for file in sorted(font_files):

            size_kb = (
                file.stat().st_size
                / 1024
            )

            md.write(
                f"## {file.relative_to(SOURCE_DIR)}\n\n"
            )

            md.write(
                "- Type: Quran Rendering Web Font\n"
            )

            md.write(
                f"- Size: {size_kb:.2f} KB\n"
            )

            md.write(
                f"- SHA256: `{sha256sum(file)}`\n\n"
            )

        md.write(
            "# JSON Datasets\n\n"
        )

        for file in sorted(json_files):

            size_mb = (
                file.stat().st_size
                / 1024
                / 1024
            )

            md.write(
                f"## {file.relative_to(SOURCE_DIR)}\n\n"
            )

            md.write(
                f"- Size: {size_mb:.2f} MB\n"
            )

            md.write(
                f"- SHA256: `{sha256sum(file)}`\n\n"
            )

            md.write(
                "```json\n"
            )

            md.write(
                json_preview(file)
            )

            md.write(
                "\n```\n\n---\n\n"
            )

        total_size = sum(
            f.stat().st_size
            for f in all_files
        )

        md.write(
            "# Statistics\n\n"
        )

        md.write(
            f"- Total Files: {len(all_files)}\n"
        )

        md.write(
            f"- JSON Files: {len(json_files)}\n"
        )

        md.write(
            f"- Font Files: {len(font_files)}\n"
        )

        md.write(
            f"- Dataset Size: "
            f"{total_size/1024/1024:.2f} MB\n\n"
        )

        md.write(
            "# Notes\n\n"
        )

        md.write(
            "- JSON content shown in human readable form.\n"
        )

        md.write(
            "- Large JSON files are partially displayed.\n"
        )

        md.write(
            "- Suitable for architecture review and enhancement planning.\n"
        )

    print(
        f"\nCreated:\n{OUTPUT_FILE}\n"
    )


if __name__ == "__main__":
    main()

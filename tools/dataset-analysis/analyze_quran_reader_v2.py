#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from pathlib import Path
from datetime import datetime
import hashlib
import json

SOURCE_DIR = (
    Path.home()
    / "source/repo/uqns/src/test/quran-reader-v2"
)

OUTPUT_DIR = (
    Path.home()
    / "source/repo/mjportal/markdown/notes/uqns"
)

OUTPUT_FILE = (
    OUTPUT_DIR
    / "quran-reader-v2-snapshot.md"
)

JSON_FULL_LIMIT = 400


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

    lines = []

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

        lines.append(
            prefix + connector + entry.name
        )

        if entry.is_dir():

            extension = (
                "    "
                if i == len(entries)-1
                else "│   "
            )

            lines.extend(
                build_tree(
                    entry,
                    prefix + extension
                )
            )

    return lines


def read_text(filepath):

    try:

        return filepath.read_text(
            encoding="utf-8",
            errors="replace"
        )

    except Exception as e:

        return f"ERROR: {e}"


def pretty_json(filepath):

    try:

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

    except Exception as e:

        return f"JSON ERROR: {e}"


def smart_json(filepath):

    content = pretty_json(filepath)

    lines = content.splitlines()

    if len(lines) <= JSON_FULL_LIMIT:

        return content

    head = lines[:120]

    middle_start = (
        len(lines)//2 - 60
    )

    middle_end = (
        len(lines)//2 + 60
    )

    middle = lines[
        middle_start:middle_end
    ]

    tail = lines[-120:]

    result = []

    result.extend(head)

    result.append("")
    result.append("...")
    result.append("... MIDDLE SECTION ...")
    result.append("...")

    result.extend(middle)

    result.append("")
    result.append("...")
    result.append("... LAST SECTION ...")
    result.append("...")

    result.extend(tail)

    return "\n".join(result)


def file_metadata(filepath):

    return {

        "size_kb":
            filepath.stat().st_size
            / 1024,

        "sha256":
            sha256sum(filepath),

        "ext":
            filepath.suffix.lower()
    }


def add_text_file(md, filepath, lang):

    md.write(
        f"## {filepath.relative_to(SOURCE_DIR)}\n\n"
    )

    info = file_metadata(filepath)

    md.write(
        f"- Extension: `{info['ext']}`\n"
    )

    md.write(
        f"- Size: `{info['size_kb']:.2f} KB`\n"
    )

    md.write(
        f"- SHA256: `{info['sha256']}`\n\n"
    )

    md.write(
        "### Full Content\n\n"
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

    all_files = list(
        SOURCE_DIR.rglob("*")
    )

    real_files = [
        f for f in all_files
        if f.is_file()
    ]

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

    font_files = [
        f for f in real_files
        if f.suffix.lower() in {
            ".woff",
            ".woff2",
            ".ttf"
        }
    ]

    image_files = [
        f for f in real_files
        if f.suffix.lower() in {
            ".png",
            ".svg",
            ".jpg",
            ".jpeg",
            ".webp"
        }
    ]

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as md:

        md.write(
            "# Quran Reader V2 Snapshot\n\n"
        )

        md.write(
            f"Generated: {datetime.now()}\n\n"
        )

        md.write(
            "## Purpose\n\n"
        )

        md.write(
            "Historical and architectural snapshot "
            "of Quran Reader V2.\n\n"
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
            "quran-reader-v2\n"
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
            "# Architecture Summary\n\n"
        )

        md.write(
            "- Reader UI\n"
        )

        md.write(
            "- Multiple Mushaf Variants\n"
        )

        md.write(
            "- JSON-based Quran Database\n"
        )

        md.write(
            "- Web Font Rendering\n"
        )

        md.write(
            "- Distribution Runtime Assets\n"
        )

        md.write(
            "- Juz-based Navigation\n"
        )

        md.write(
            "- Offline Deployable Structure\n\n"
        )

        md.write(
            "---\n\n"
        )

        md.write(
            "# HTML Files\n\n"
        )

        for file in sorted(html_files):

            add_text_file(
                md,
                file,
                "html"
            )

        md.write(
            "# CSS Files\n\n"
        )

        for file in sorted(css_files):

            add_text_file(
                md,
                file,
                "css"
            )

        md.write(
            "# JavaScript Files\n\n"
        )

        for file in sorted(js_files):

            add_text_file(
                md,
                file,
                "javascript"
            )

        md.write(
            "# JSON Datasets\n\n"
        )

        for file in sorted(json_files):

            info = file_metadata(
                file
            )

            md.write(
                f"## {file.relative_to(SOURCE_DIR)}\n\n"
            )

            md.write(
                f"- Size: `{info['size_kb']:.2f} KB`\n"
            )

            md.write(
                f"- SHA256: `{info['sha256']}`\n\n"
            )

            md.write(
                "```json\n"
            )

            md.write(
                smart_json(file)
            )

            md.write(
                "\n```\n\n---\n\n"
            )

        md.write(
            "# Font Assets\n\n"
        )

        for file in sorted(font_files):

            info = file_metadata(
                file
            )

            md.write(
                f"## {file.relative_to(SOURCE_DIR)}\n\n"
            )

            md.write(
                f"- Extension: `{info['ext']}`\n"
            )

            md.write(
                f"- Size: `{info['size_kb']:.2f} KB`\n"
            )

            md.write(
                f"- SHA256: `{info['sha256']}`\n\n"
            )

        md.write(
            "# Image Assets\n\n"
        )

        for file in sorted(image_files):

            info = file_metadata(
                file
            )

            md.write(
                f"## {file.relative_to(SOURCE_DIR)}\n\n"
            )

            md.write(
                f"- Extension: `{info['ext']}`\n"
            )

            md.write(
                f"- Size: `{info['size_kb']:.2f} KB`\n"
            )

            md.write(
                f"- SHA256: `{info['sha256']}`\n\n"
            )

        total_size = sum(
            f.stat().st_size
            for f in real_files
        )

        md.write(
            "# Statistics\n\n"
        )

        md.write(
            f"- Total Files: {len(real_files)}\n"
        )

        md.write(
            f"- HTML Files: {len(html_files)}\n"
        )

        md.write(
            f"- CSS Files: {len(css_files)}\n"
        )

        md.write(
            f"- JavaScript Files: {len(js_files)}\n"
        )

        md.write(
            f"- JSON Files: {len(json_files)}\n"
        )

        md.write(
            f"- Font Files: {len(font_files)}\n"
        )

        md.write(
            f"- Image Files: {len(image_files)}\n"
        )

        md.write(
            f"- Dataset Size: "
            f"{total_size/1024/1024:.2f} MB\n\n"
        )

        md.write(
            "# Architecture Notes\n\n"
        )

        md.write(
            "- Supports three Mushaf variants.\n"
        )

        md.write(
            "- Dataset organized by Juz.\n"
        )

        md.write(
            "- JSON data readable for humans.\n"
        )

        md.write(
            "- Suitable for migration and enhancement studies.\n"
        )

    print(
        f"\nCreated:\n{OUTPUT_FILE}\n"
    )


if __name__ == "__main__":
    main()

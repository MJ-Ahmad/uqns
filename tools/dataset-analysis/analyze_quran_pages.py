#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from pathlib import Path
from datetime import datetime
import hashlib

try:
    from PIL import Image
    PIL_AVAILABLE = True
except ImportError:
    PIL_AVAILABLE = False


SOURCE_DIR = Path.home() / "source/repo/uqns/data/quran-pages"

OUTPUT_DIR = (
    Path.home()
    / "source/repo/mjportal/markdown/notes/2026.11.29"
)

OUTPUT_FILE = (
    OUTPUT_DIR
    / "uqns-quran-pages-analysis.md"
)

SAMPLE_PAGES = [
    "001",
    "002",
    "003",
    "302",
    "303",
    "304",
    "602",
    "603",
    "604",
]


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

    lines = []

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

        lines.append(
            prefix + connector + entry.name
        )

        if entry.is_dir():

            extension = (
                "    "
                if i == len(entries) - 1
                else "│   "
            )

            lines.extend(
                build_tree(
                    entry,
                    prefix + extension
                )
            )

    return lines


# --------------------------------------------------
# png info
# --------------------------------------------------

def get_png_info(filepath):

    if not PIL_AVAILABLE:
        return "Unknown"

    try:

        with Image.open(filepath) as img:

            return f"{img.width} × {img.height}"

    except Exception:

        return "Unknown"


# --------------------------------------------------
# sample files
# --------------------------------------------------

def locate_sample(page_no):

    result = {}

    formats = {
        "AI": (
            SOURCE_DIR
            / "quran-pages.ai"
            / f"{page_no}___Hafs39__DM.ai"
        ),
        "PDF": (
            SOURCE_DIR
            / "quran-pages.pdf"
            / f"{page_no}___Hafs39__DM.pdf"
        ),
        "PNG": (
            SOURCE_DIR
            / "quran-pages.png"
            / f"{page_no}___Hafs39__DM.png"
        ),
    }

    return formats


# --------------------------------------------------
# main
# --------------------------------------------------

def main():

    OUTPUT_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    ai_dir = SOURCE_DIR / "quran-pages.ai"
    pdf_dir = SOURCE_DIR / "quran-pages.pdf"
    png_dir = SOURCE_DIR / "quran-pages.png"

    ai_files = list(ai_dir.glob("*.ai"))
    pdf_files = list(pdf_dir.glob("*.pdf"))
    png_files = list(png_dir.glob("*.png"))

    total_size = 0

    for f in (
        ai_files
        + pdf_files
        + png_files
    ):
        total_size += f.stat().st_size

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as md:

        md.write(
            "# UQNS Quran Pages Dataset Analysis\n\n"
        )

        md.write(
            f"Generated: {datetime.now()}\n\n"
        )

        md.write(
            "## Purpose\n\n"
        )

        md.write(
            "This dataset contains page-based Mushaf assets "
            "for all 604 pages of the Quran.\n\n"
        )

        md.write(
            "- Adobe Illustrator (.ai)\n"
        )

        md.write(
            "- PDF (.pdf)\n"
        )

        md.write(
            "- PNG (.png)\n\n"
        )

        md.write(
            "---\n\n"
        )

        # -----------------------------------------

        md.write(
            "## Directory Structure\n\n"
        )

        md.write(
            "```text\n"
        )

        md.write(
            "quran-pages\n"
        )

        for line in build_tree(SOURCE_DIR):

            md.write(line + "\n")

        md.write(
            "```\n\n"
        )

        md.write(
            "---\n\n"
        )

        # -----------------------------------------

        md.write(
            "## Naming Convention\n\n"
        )

        md.write(
            "Example:\n\n"
        )

        md.write(
            "```text\n"
        )

        md.write(
            "001___Hafs39__DM.ai\n"
        )

        md.write(
            "001___Hafs39__DM.pdf\n"
        )

        md.write(
            "001___Hafs39__DM.png\n"
        )

        md.write(
            "```\n\n"
        )

        md.write(
            "Pattern:\n\n"
        )

        md.write(
            "```text\n"
        )

        md.write(
            "{PAGE_NO}___{MUSHAF_VERSION}__{SOURCE}.{EXT}\n"
        )

        md.write(
            "```\n\n"
        )

        md.write(
            "---\n\n"
        )

        # -----------------------------------------

        md.write(
            "## Consistency Verification\n\n"
        )

        md.write(
            f"- AI Files: {len(ai_files)}\n"
        )

        md.write(
            f"- PDF Files: {len(pdf_files)}\n"
        )

        md.write(
            f"- PNG Files: {len(png_files)}\n\n"
        )

        ok = (
            len(ai_files)
            == len(pdf_files)
            == len(png_files)
        )

        md.write(
            f"- Consistency Status: "
            f"{'PASS' if ok else 'CHECK REQUIRED'}\n\n"
        )

        md.write(
            "---\n\n"
        )

        # -----------------------------------------

        md.write(
            "# Sample Page Analysis\n\n"
        )

        for page in SAMPLE_PAGES:

            md.write(
                f"## Page {page}\n\n"
            )

            samples = locate_sample(page)

            for typ, file in samples.items():

                if not file.exists():
                    continue

                size_mb = (
                    file.stat().st_size
                    / 1024
                    / 1024
                )

                md.write(
                    f"### {typ}\n\n"
                )

                md.write(
                    f"- File: `{file.name}`\n"
                )

                md.write(
                    f"- Size: `{size_mb:.2f} MB`\n"
                )

                md.write(
                    f"- SHA256: `{sha256sum(file)}`\n"
                )

                if typ == "PNG":

                    md.write(
                        f"- Dimensions: "
                        f"`{get_png_info(file)}`\n"
                    )

                md.write("\n")

            md.write(
                "---\n\n"
            )

        # -----------------------------------------

        md.write(
            "# Dataset Statistics\n\n"
        )

        md.write(
            f"- Total Pages: 604\n"
        )

        md.write(
            f"- Total Assets: "
            f"{len(ai_files)+len(pdf_files)+len(png_files)}\n"
        )

        md.write(
            f"- Combined Size: "
            f"{total_size/1024/1024/1024:.2f} GB\n\n"
        )

        # -----------------------------------------

        md.write(
            "# Enhancement-Oriented Notes\n\n"
        )

        md.write(
            "- Suitable for Mushaf Viewer.\n"
        )

        md.write(
            "- Suitable for Page Navigation.\n"
        )

        md.write(
            "- Suitable for Thumbnail Generation.\n"
        )

        md.write(
            "- Suitable for OCR Projects.\n"
        )

        md.write(
            "- Suitable for Verse Mapping Systems.\n"
        )

        md.write(
            "- Suitable for Print-Ready Rendering.\n"
        )

    print(
        f"\nCreated:\n{OUTPUT_FILE}\n"
    )


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from pathlib import Path
import shutil
import json

SOURCE_DIR = (
    Path.home()
    / "source/repo/uqns/src/test/quran-reader-v2"
)

ASSETS_DIR = SOURCE_DIR / "assets"

COPY_DIR = SOURCE_DIR / "assets_copy"


def pretty_json(filepath):

    try:

        with open(
            filepath,
            "r",
            encoding="utf-8"
        ) as f:

            data = json.load(f)

        with open(
            filepath,
            "w",
            encoding="utf-8"
        ) as f:

            json.dump(
                data,
                f,
                ensure_ascii=False,
                indent=2
            )

        return True

    except Exception as e:

        print(
            f"[ERROR] {filepath}: {e}"
        )

        return False


def main():

    print(
        "\nPreparing Quran Reader V2 Snapshot\n"
    )

    if COPY_DIR.exists():

        print(
            f"Removing existing:\n{COPY_DIR}"
        )

        shutil.rmtree(COPY_DIR)

    print(
        "\nCopying assets directory..."
    )

    shutil.copytree(
        ASSETS_DIR,
        COPY_DIR
    )

    json_files = list(
        COPY_DIR.rglob("*.json")
    )

    success = 0

    for file in json_files:

        if pretty_json(file):

            success += 1

    print()

    print(
        f"JSON Files Found: {len(json_files)}"
    )

    print(
        f"JSON Files Processed: {success}"
    )

    print(
        f"\nCreated:\n{COPY_DIR}\n"
    )


if __name__ == "__main__":
    main()

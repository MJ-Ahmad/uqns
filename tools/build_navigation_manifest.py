#!/usr/bin/env python3
"""Validate UQNS navigation metadata and configured Mushaf layouts."""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "data" / "navigation-manifest.json"


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def main() -> int:
    if not MANIFEST.exists():
        fail(f"missing {MANIFEST.relative_to(ROOT)}")

    try:
        with MANIFEST.open("r", encoding="utf-8") as handle:
            manifest = json.load(handle)
    except (OSError, json.JSONDecodeError) as error:
        fail(f"cannot read navigation manifest: {error}")

    expected_entities = {
        "surah": 114,
        "juz": 30,
        "hizb": 60,
        "rub": 240,
        "page": 604,
        "manzil": 7,
        "ayah": 6236,
    }
    entities = manifest.get("entities", {})
    for name, expected in expected_entities.items():
        actual = entities.get(name, {}).get("count")
        if actual != expected:
            fail(f"{name}: expected {expected}, got {actual}")

    layouts = manifest.get("layouts", [])
    if not layouts:
        fail("no Mushaf layouts configured")

    for layout in layouts:
        relative = layout.get("manifest")
        expected_pages = layout.get("pages")
        if not relative or not isinstance(expected_pages, int):
            fail(f"invalid layout entry: {layout!r}")

        path = ROOT / relative
        if not path.is_file():
            fail(f"missing layout manifest: {relative}")

        try:
            with path.open("r", encoding="utf-8") as handle:
                data = json.load(handle)
        except (OSError, json.JSONDecodeError) as error:
            fail(f"cannot read {relative}: {error}")

        actual_pages = data.get("n_pages")
        if actual_pages != expected_pages:
            fail(f"{layout.get('id')}: manifest declares {expected_pages} pages, dataset has {actual_pages}")
        if data.get("layout") != layout.get("id"):
            fail(f"{relative}: layout id does not match {layout.get('id')}")

    print("UQNS navigation manifest: OK")
    print("Surahs: 114 | Juz: 30 | Hizb: 60 | Rub: 240 | Madinah pages: 604 | Ayahs: 6236")
    print("Layouts: " + ", ".join(f"{item['id']} ({item['pages']} pages)" for item in layouts))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

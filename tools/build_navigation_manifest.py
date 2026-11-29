#!/usr/bin/env python3
"""Validate UQNS navigation manifests and report canonical entity counts."""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "data" / "navigation-manifest.json"
LAYOUT_ROOT = ROOT / "quran-reader" / "assets" / "db"


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def main() -> int:
    if not MANIFEST.exists():
        fail(f"missing {MANIFEST.relative_to(ROOT)}")

    with MANIFEST.open("r", encoding="utf-8") as handle:
        manifest = json.load(handle)

    entities = manifest.get("entities", {})
    expected = {
        "surah": 114,
        "juz": 30,
        "hizb": 60,
        "rub": 240,
        "page": 604,
        "manzil": 7,
        "ayah": 6236,
    }

    for name, count in expected.items():
        actual = entities.get(name, {}).get("count")
        if actual != count:
            fail(f"{name}: expected {count}, got {actual}")

    for layout in manifest.get("layouts", []):
        relative = layout["manifest"]
        path = ROOT / relative
        if not path.exists():
            fail(f"missing layout manifest: {relative}")

        with path.open("r", encoding="utf-8") as handle:
            data = json.load(handle)

        pages = data.get("n_pages")
        if pages != 604:
            fail(f"{layout['id']}: expected 604 pages, got {pages}")

    print("UQNS navigation manifest: OK")
    print("Surahs: 114 | Juz: 30 | Hizb: 60 | Rub: 240 | Pages: 604 | Ayahs: 6236")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

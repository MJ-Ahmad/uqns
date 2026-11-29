#!/usr/bin/env python3

from pathlib import Path

README = Path("../README.md").resolve()

required = [

    "Overview",
    "Directory Structure",
    "Dataset Coverage",
    "Application Snapshot Coverage",
    "Individual Analysis Tools",
    "Master Execution",
    "Output Location",
    "Design Principles",
    "Long-Term Preservation Goal",
    "Documentation Categories",
]

content = README.read_text(
    encoding="utf-8"
)

missing = []

for item in required:

    if item not in content:

        missing.append(item)

if missing:

    print(
        "\nMissing Sections:\n"
    )

    for s in missing:
        print("-", s)

else:

    print(
        "\nREADME validation passed.\n"
    )

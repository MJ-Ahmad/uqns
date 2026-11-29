#!/usr/bin/env python3

import subprocess

scripts = [
    "analyze_quran_text.py",
    "analyze_quran_translations.py",
    "analyze_quran_metadata.py",
    "analyze_quran_fonts.py",
    "analyze_quran_pages.py",
    "analyze_branding_assets.py",
]

for script in scripts:

    print(f"\nRunning {script}\n")

    subprocess.run(
        ["python3", script],
        check=False
    )

print("\nAll reports generated.\n")

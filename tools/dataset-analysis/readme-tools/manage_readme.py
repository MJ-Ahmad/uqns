#!/usr/bin/env python3

from pathlib import Path
from datetime import datetime
import shutil

BASE = Path("..").resolve()

README = BASE / "README.md"

stamp = datetime.now().strftime(
    "%Y%m%d-%H%M%S"
)

backup = (
    BASE /
    f"README.backup.{stamp}.md"
)

shutil.copy2(
    README,
    backup
)

print(
    f"Backup created: {backup}"
)

files = sorted(
    [
        f.name
        for f in BASE.glob("*.py")
    ]
)

content = README.read_text(
    encoding="utf-8"
)

marker = (
    "# Directory Structure"
)

if marker in content:

    index = content.find(marker)

tool_block = (
    "\n\n"
    "## Toolkit Inventory\n\n"
)

for f in files:

    tool_block += (
        f"- {f}\n"
    )

tool_block += "\n"

if "## Toolkit Inventory" not in content:

    content += tool_block

footer = f"""

---

# README Management

Last Toolkit Scan:

{datetime.now()}

Total Analysis Scripts:

{len(files)}

"""

if (
    "# README Management"
    in content
):

    before = content.split(
        "# README Management"
    )[0]

    content = (
        before +
        footer
    )

else:

    content += footer

README.write_text(
    content,
    encoding="utf-8"
)

print(
    "\nREADME updated."
)

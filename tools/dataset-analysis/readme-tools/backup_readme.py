#!/usr/bin/env python3

from pathlib import Path
from datetime import datetime
import shutil

README = Path("../README.md").resolve()

stamp = datetime.now().strftime("%Y%m%d-%H%M%S")

backup = README.parent / (
    f"README.backup.{stamp}.md"
)

shutil.copy2(
    README,
    backup
)

print(
    f"Backup created:\n{backup}"
)

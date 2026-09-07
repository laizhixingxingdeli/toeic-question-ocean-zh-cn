#!/usr/bin/env python3
"""Convert Traditional Chinese text in project files to Simplified Chinese."""
from __future__ import annotations

import re
from pathlib import Path

from opencc import OpenCC

ROOT = Path(__file__).resolve().parents[1]
cc = OpenCC("t2s")
EXTS = {".html", ".js", ".json", ".md", ".css", ".cjs"}
SKIP_PARTS = {".git", "node_modules", "tests/__screenshots__", "t2s_convert.py"}


def main() -> None:
    converted: list[str] = []
    scanned = 0
    for path in ROOT.rglob("*"):
        if not path.is_file():
            continue
        if path.suffix.lower() not in EXTS:
            continue
        rel = path.relative_to(ROOT).as_posix()
        if any(part in rel for part in SKIP_PARTS):
            continue
        raw = path.read_text(encoding="utf-8")
        if not re.search(r"[\u4e00-\u9fff]", raw):
            continue
        scanned += 1
        out = cc.convert(raw)
        if out != raw:
            # Normalize to LF so git diffs stay clean on Windows
            path.write_text(out, encoding="utf-8", newline="\n")
            converted.append(rel)

    print(f"scanned_cjk_files={scanned}")
    print(f"converted={len(converted)}")
    for item in converted:
        print(item)


if __name__ == "__main__":
    main()

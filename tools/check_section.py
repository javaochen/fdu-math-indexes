#!/usr/bin/env python
"""Check one section file of a book before it is committed.

Usage:
    python tools/check_section.py content/tongji/03-03-极大似然估计.md "84–95"

Checks: front matter, entry headers (build.TYPE_RE / build.TYPES), section
headings (build.HEADING_RE), entry page numbers inside the declared range,
odd/even $ delimiters, duplicate \\tag numbers. Prints one line per issue and
a short summary; exit code 1 when issues were found.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import build  # noqa: E402

TAG_RE = re.compile(r"\\tag\{([^}]+)\}")


def parse_range(text: str) -> tuple[int, int]:
    parts = re.split(r"[–\-—]", text.strip())
    if len(parts) != 2:
        raise SystemExit(f"无法解析页码范围：{text!r}")
    return int(parts[0]), int(parts[1])


def main() -> int:
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    path = Path(sys.argv[1])
    if not path.is_absolute():
        path = ROOT / path
    lo, hi = parse_range(sys.argv[2])
    text = path.read_text(encoding="utf-8")
    lines = text.splitlines()
    issues: list[str] = []

    # front matter
    fm: dict[str, str] = {}
    if lines and lines[0].strip() == "---":
        for ln in lines[1:]:
            if ln.strip() == "---":
                break
            if ":" in ln:
                k, v = ln.split(":", 1)
                fm[k.strip()] = v.strip().strip('"')
    else:
        issues.append("缺少 front matter")
    section = fm.get("section", "")

    entries = headings = 0
    tags: list[str] = []
    in_block = False
    for no, ln in enumerate(lines, 1):
        stripped = ln.strip()
        if stripped.startswith("$$"):
            if stripped.count("$$") == 1:
                in_block = not in_block
            continue
        if not in_block:
            dollars = len(re.findall(r"(?<!\\)\$", ln))
            if dollars % 2:
                issues.append(f"L{no}: 行内 $ 不成对")
        if ln.startswith("### "):
            entries += 1
            m = build.TYPE_RE.match(ln)
            if not m:
                issues.append(f"L{no}: 条目头无法解析 -> {ln}")
                continue
            typ = m.group("type")
            if typ not in build.TYPES:
                issues.append(f"L{no}: 未知类型 {typ}")
            page = int(m.group("page"))
            if not lo <= page <= hi:
                issues.append(f"L{no}: 页码 {page} 超出 {lo}–{hi}")
        elif ln.startswith("## "):
            headings += 1
            m = build.HEADING_RE.match(ln)
            if not m:
                issues.append(f"L{no}: 小标题无法解析 -> {ln}")
                continue
            if m.group("page") and not lo <= int(m.group("page")) <= hi:
                issues.append(f"L{no}: 小标题页码超出范围 -> {ln}")
        for t in TAG_RE.findall(ln):
            tags.append(t)
            if section:
                prefix = section + "." if "." in section else section.split(".")[0] + "."
                if not t.startswith(prefix):
                    issues.append(f"L{no}: 公式编号 ({t}) 与本节 {section} 不符")
    dup = {t for t in tags if tags.count(t) > 1}
    for t in sorted(dup):
        issues.append(f"公式编号 ({t}) 重复")

    for msg in issues:
        print(msg)
    print(f"[{path.name}] 条目 {entries}，小标题 {headings}，公式编号 {len(tags)}，问题 {len(issues)}")
    return 1 if issues else 0


if __name__ == "__main__":
    raise SystemExit(main())

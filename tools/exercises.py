"""读取节/章习题 Markdown 与章内主题分组；来源只使用书内印刷页码。"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HEAD_RE = re.compile(r"^###\s+习题\s+(?P<number>[0-9A-Za-z]+(?:[.\-][0-9A-Za-z]+)*\*?)\s*(?:[（(](?P<title>.*)[）)])?\s*@(?P<page>\d+)\s*$")


def group_number(item: dict) -> int | str:
    if "groupNumber" in item:
        return item["groupNumber"]
    return int(item["number"].rstrip("*"))


def summary(section: dict | None) -> dict:
    if section is None:
        return {"status": "unrecorded", "count": 0, "pages": ""}
    result = {key: section[key] for key in ("status", "count", "pages")}
    if section.get("scope") == "chapter":
        result.update({"scope": "chapter", "chapter": section["chapter"],
                       "id": "chapter-" + section["chapter"], "groups": section["groups"]})
        if section.get("mixed"):
            result["mixed"] = True
    return result


def chapter_groups(config: object, chapter: str, items: list[dict], where: str,
                   chapter_sections: dict[str, list[str]] | None = None) -> list[dict]:
    """主题仅引用原题号；不复制题目，也不改变原题顺序。

    ``sections`` 可选，把主题关联到本章正文节；只做导航，不移动题目。
    """
    order = {sid: i for i, sid in enumerate((chapter_sections or {}).get(chapter, []))}
    if not isinstance(config, list) or not config:
        raise ValueError(f"{where}: 第 {chapter} 章必须有非空主题分组")
    known = {group_number(item) for item in items}
    seen_numbers, seen_ids, groups = set(), set(), []
    for group in config:
        if not isinstance(group, dict):
            raise ValueError(f"{where}: 第 {chapter} 章主题必须为对象")
        gid, title, numbers = group.get("id"), group.get("title"), group.get("numbers")
        if not isinstance(gid, str) or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]*", gid):
            raise ValueError(f"{where}: 第 {chapter} 章主题 id 格式无效")
        if gid in seen_ids:
            raise ValueError(f"{where}: 第 {chapter} 章重复主题 id {gid}")
        seen_ids.add(gid)
        if not isinstance(title, str) or not title.strip():
            raise ValueError(f"{where}: 第 {chapter} 章主题 {gid} 标题为空")
        if not isinstance(numbers, list) or not numbers:
            raise ValueError(f"{where}: 第 {chapter} 章主题 {gid} 不能是空组")
        for number in numbers:
            if type(number) not in (int, str) or number not in known:
                raise ValueError(f"{where}: 第 {chapter} 章主题 {gid} 引用未知题号 {number!r}")
            if number in seen_numbers:
                raise ValueError(f"{where}: 第 {chapter} 章题号 {number} 重复分组")
            seen_numbers.add(number)
        sections = group.get("sections")
        if sections is not None:
            if not isinstance(sections, list) or not sections:
                raise ValueError(f"{where}: 第 {chapter} 章主题 {gid} 的 sections 必须为非空数组")
            for sid in sections:
                if not isinstance(sid, str) or sid not in order:
                    raise ValueError(f"{where}: 第 {chapter} 章主题 {gid} 引用未知小节 {sid!r}")
            if len(set(sections)) != len(sections):
                raise ValueError(f"{where}: 第 {chapter} 章主题 {gid} 的 sections 有重复")
            sections = sorted(sections, key=order.__getitem__)
        groups.append({"id": gid, "title": title.strip(), "numbers": sorted(numbers),
                       "count": len(numbers), **({"sections": sections} if sections else {})})
    missing = sorted(known - seen_numbers)
    if missing:
        raise ValueError(f"{where}: 第 {chapter} 章主题分组未覆盖题号 {missing}")
    return groups


def build_data(book_id: str, section_ids: set[str], chapter_ids: set[str] | None = None,
               chapter_sections: dict[str, list[str]] | None = None) -> dict | None:
    import build

    directory = ROOT / "exercises" / book_id
    files = sorted(directory.glob("*.md"))
    groups_path = directory / "_groups.json"
    if not files:
        if groups_path.exists():
            raise ValueError(f"{groups_path.relative_to(ROOT)}: 分组配置没有对应的章习题")
        return None
    sections = {}
    for path in files:
        fm, body = build.parse_front(path.read_text(encoding="utf-8"))
        sid, chapter = fm.get("section", ""), fm.get("chapter", "")
        status, pages = fm.get("status", ""), fm.get("pages", "")
        where = str(path.relative_to(ROOT))
        if bool(sid) == bool(chapter):
            raise ValueError(f"{where}: 必须且只能填写 section 或 chapter")
        extra = {}
        if chapter:
            if not re.fullmatch(r"[\w.-]+", chapter) or chapter_ids is not None and chapter not in chapter_ids:
                raise ValueError(f"{where}: 找不到对应正文章 {chapter!r}")
            sid = "chapter-" + chapter
            if sid in section_ids:
                raise ValueError(f"{where}: 章习题 id {sid} 与正文节冲突")
            extra = {"scope": "chapter", "chapter": chapter, "groups": []}
        elif sid not in section_ids:
            raise ValueError(f"{where}: 找不到对应正文节 {sid!r}")
        if sid in sections:
            raise ValueError(f"{where}: 重复的习题节 {sid}")
        if status not in {"ready", "none"}:
            raise ValueError(f"{where}: status 只能为 ready 或 none；未录入请省略文件")
        if status == "none":
            if body.strip() or pages:
                raise ValueError(f"{where}: 无独立习题的正文与页码必须为空")
            sections[sid] = {"status": status, "count": 0, "pages": "", "items": [], **extra}
            continue
        match = re.fullmatch(r"(\d+)(?:[–-](\d+))?", pages)
        if not match:
            raise ValueError(f"{where}: pages 必须为书内印刷页码或范围")
        lo, hi = int(match[1]), int(match[2] or match[1])
        if lo > hi:
            raise ValueError(f"{where}: 印刷页码范围倒置")
        first_no = int(fm.get("start") or 1)
        grouped = bool(chapter) and fm.get("numbering") == "grouped"
        lines = body.splitlines()
        heads = []
        for i, line in enumerate(lines):
            if line.startswith("### "):
                head = HEAD_RE.fullmatch(line)
                if not head:
                    raise ValueError(f"{where}: 无法解析习题头 {line}")
                heads.append((i, head))
        if not heads or "\n".join(lines[:heads[0][0]]).strip():
            raise ValueError(f"{where}: 必须有题目，且必要定义应放入对应题干")
        items, previous, seen_numbers = [], lo, set()
        for n, (start, head) in enumerate(heads):
            number, title, page = head["number"], (head["title"] or "").strip(), int(head["page"])
            if number in seen_numbers:
                raise ValueError(f"{where}: 题号 {number} 重复")
            seen_numbers.add(number)
            stem = number.rstrip("*")
            item_number = number
            group_fields = {}
            if grouped:
                if not re.fullmatch(r"[1-9]\d*-[1-9]\d*", stem):
                    raise ValueError(f"{where}: 分组题号须为组号-原题号，实际 {number}")
                item_number = number.split("-", 1)[1]
                group_fields["groupNumber"] = stem
            if stem.isdigit() and int(stem) != first_no + n:
                raise ValueError(f"{where}: 题号缺漏或重复，期望 {first_no+n}，实际 {number}")
            if not (previous <= page <= hi):
                raise ValueError(f"{where}: 习题 {number} 印刷页码越界或倒退")
            previous = page
            end = heads[n+1][0] if n+1 < len(heads) else len(lines)
            paras = build.to_paragraphs("\n".join(lines[start+1:end]))
            if not paras:
                raise ValueError(f"{where}: 习题 {number} 题干为空")
            src = "\n\n".join(paras)
            problems = []
            build.check_math(src, f"{where} 习题 {number}", problems)
            if problems:
                raise ValueError("；".join(problems))
            if re.search(r"!\[|<img\b|pdf_page|assets/exercises", src):
                raise ValueError(f"{where}: 习题应为文字与公式，来源只保留书内页码")
            items.append({"type": "习题", "number": item_number, "title": title, "page": page,
                          **group_fields,
                          "anchor": "习题-" + number.replace("*", "-star"),
                          "src": src, "html": "".join(f"<p>{build.inline(p)}</p>" for p in paras)})
        sections[sid] = {"status": status, "count": len(items), "pages": pages, "items": items, **extra}
    config = json.loads(groups_path.read_text(encoding="utf-8")) if groups_path.exists() else {}
    group_where = str(groups_path.relative_to(ROOT))
    if not isinstance(config, dict):
        raise ValueError(f"{group_where}: 顶层必须是按章编号索引的对象")
    ready_chapters = {record["chapter"]: record for record in sections.values()
                      if record.get("scope") == "chapter" and record["status"] == "ready"}

    # 可选的按题归节表：{章: {"题号": "小节 id"}}。归节题从章习题中移出，
    # 在对应小节生成独立习题记录；未列出的题留在章级“综合”页。
    section_map_path = directory / "_sections.json"
    if section_map_path.exists():
        mapping = json.loads(section_map_path.read_text(encoding="utf-8"))
        map_where = str(section_map_path.relative_to(ROOT))
        if not isinstance(mapping, dict):
            raise ValueError(f"{map_where}: 顶层必须是按章编号索引的对象")
        for chapter, numbers in mapping.items():
            record = ready_chapters.get(chapter)
            if record is None:
                raise ValueError(f"{map_where}: 第 {chapter} 章没有对应的已录入章习题")
            if not isinstance(numbers, dict):
                raise ValueError(f"{map_where}: 第 {chapter} 章必须为题号到小节的映射")
            known = {group_number(item) for item in record["items"]}
            valid = set((chapter_sections or {}).get(chapter, []))
            assigned: dict[str, set[int]] = {}
            for number, sid in numbers.items():
                try:
                    num = int(number)
                except ValueError:
                    raise ValueError(f"{map_where}: 第 {chapter} 章题号 {number!r} 无效")
                if num not in known:
                    raise ValueError(f"{map_where}: 第 {chapter} 章没有题号 {num}")
                if sid not in valid:
                    raise ValueError(f"{map_where}: 第 {chapter} 章题号 {num} 指向未知小节 {sid!r}")
                assigned.setdefault(sid, set()).add(num)
            for sid, nums in assigned.items():
                if sid in sections:
                    raise ValueError(f"{map_where}: 小节 {sid} 已有独立习题，不能再从章习题归入")
                moved = [item for item in record["items"]
                         if group_number(item) in nums]
                pages = [item["page"] for item in moved]
                sections[sid] = {
                    "status": "ready", "count": len(moved),
                    "pages": f"{min(pages)}–{max(pages)}" if min(pages) != max(pages) else str(min(pages)),
                    "items": moved,
                }
            moved_numbers = {n for nums in assigned.values() for n in nums}
            record["items"] = [item for item in record["items"]
                               if group_number(item) not in moved_numbers]
            record["count"] = len(record["items"])
            left_pages = [item["page"] for item in record["items"]]
            if left_pages:
                record["pages"] = (f"{min(left_pages)}–{max(left_pages)}"
                                   if min(left_pages) != max(left_pages) else str(min(left_pages)))
            if moved_numbers:
                record["mixed"] = True
            if not record["items"]:
                record["status"] = "none"
                record["count"] = 0
                record["groups"] = []
                record.pop("mixed", None)

    for chapter in config:
        if chapter not in ready_chapters:
            raise ValueError(f"{group_where}: 第 {chapter} 章分组没有对应的已录入章习题")
    for chapter, record in ready_chapters.items():
        if record.get("status") != "ready":
            continue
        record["groups"] = chapter_groups(config.get(chapter), chapter, record["items"], group_where,
                                          chapter_sections)
    return {"book": book_id, "sections": sections}

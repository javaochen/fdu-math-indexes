#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 content/<书>/*.md 解析成站点数据（按书拆分，避免首屏加载全量）。

输出（site/data/）：
    books.json       目录元数据：书、章、节、条目数（不含正文）
    <book>.json      单本书的全部章节与条目（含渲染 HTML 与 Markdown 源码）
    search.json      全库检索索引（兼容旧链接）
    search/<book>.json  按书拆分的检索索引，书页搜索先读这一份

content/<书>/_book.md：

    ---
    id: fanhan
    title: 泛函分析
    short: 泛函          # 侧栏短名，可省
    author: 王凯
    source: 泛函王凯.pdf
    note: 书页说明，可省
    order: 1
    ---

节文件 front matter：chapter / chapter_title / section / section_title / pages。
条目头：### 类型 [编号] [(标题)] @书页码。
小标题：## [编号] 标题 [@书页码]（页码可省；兼容旧写法 ####）。

用法：
    python tools/build.py
"""
from __future__ import annotations

import html as html_lib
import json
import re
import sys
from pathlib import Path

import exercises

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
DATA = ROOT / "site" / "data"

TYPE_RE = re.compile(
    r"^###\s+(?P<type>\S+?)\s*(?P<number>(?:[A-Z]\.)?\d+(?:\.\d+)*(?:[′'])?)?\s*(?:[（(](?P<title>.*)[）)])?\s*@(?P<page>\d+)\s*$"
)
# 小标题（原书三级标题）：## 1.3.1 标题 [@书页码]，页码可省。
# 兼容早期写法 ####；不做全局替换，以免影响正文中的普通 #。
HEADING_RE = re.compile(r"^(?:##|####)\s+(?P<title>.+?)(?:\s+@(?P<page>\d+))?\s*$")
HEADING_NUM_RE = re.compile(
    r"^(?P<number>"
    r"[A-Z](?:\.(?:[IVX]+|\d+))?(?=\s)"  # A / A.I / A.1，单字母后须有空白
    r"|\d+(?:\.\d+)*"                    # 1 / 1.2 / 1.2.3
    r"|[一二三四五六七八九十]+、"          # 一、
    r")\s*(?P<title>.+)$"
)
TYPES = {"定义", "定理", "命题", "引理", "推论", "例", "另解", "反例", "注", "构造", "算法", "公理", "附录", "思考题"}
BIG_NUM = {"一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9, "十": 10}


def parse_front(text: str) -> tuple[dict, str]:
    if not text.startswith("---"):
        return {}, text
    _, fm, body = text.split("---", 2)
    meta = {}
    for line in fm.strip().splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        k, _, v = line.partition(":")
        meta[k.strip()] = v.strip().strip('"').strip("'")
    return meta, body


def escape_html(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def inline(s: str) -> str:
    """仅支持正文中的 **粗体**；公式内部原样保留，避免把 $X^{**}$ 的 ** 当成粗体。"""
    parts = re.split(r"(\$\$[\s\S]*?\$\$|\$[^$]*\$)", s)
    out = []
    for i, part in enumerate(parts):
        if i % 2:
            out.append(escape_html(part))
        else:
            out.append(re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", escape_html(part)))
    return "".join(out)


def src_from_html(html: str) -> str:
    """从渲染 HTML 还原 Markdown/LaTeX 源码，须与 site/assets/app.js 的同名函数一致。"""
    paras = re.findall(r"<p>(.*?)</p>", html, flags=re.S)
    text = (p.replace("<strong>", "**").replace("</strong>", "**") for p in paras)
    return "\n\n".join(html_lib.unescape(p) for p in text)


MATH_DELIM_RE = re.compile(r"\$\$|\$")


def math_open(text: str) -> bool:
    """当前累计文本是否停在未闭合的 $...$ / $$...$$ 内。"""
    return len(MATH_DELIM_RE.findall(text)) % 2 == 1


def to_paragraphs(body: str) -> list[str]:
    paras, cur = [], []
    for raw in body.splitlines():
        line = raw.rstrip()
        if not line.strip():
            if cur:
                paras.append("".join(cur).strip())
                cur = []
            continue
        text = line.strip()
        # 中文正文换行不补空格；公式内换行是 TeX 的空白，必须保留，
        # 否则 \qquad 会与下一行变量粘成 \qquadx。
        cur.append((" " if cur and math_open("".join(cur)) else "") + text)
    if cur:
        paras.append("".join(cur).strip())
    return [p for p in paras if p]


def slugify(item: dict) -> str:
    base = f"{item['type']}-{item['number']}" if item["number"] else f"{item['type']}-{item['title'] or 'x'}"
    return re.sub(r"[^\w\u4e00-\u9fff.′]+", "-", base).strip("-")


def plain_text(html: str, limit: int = 240, strip_math: bool = True) -> str:
    t = re.sub(r"<[^>]+>", " ", html)
    t = html_lib.unescape(t)
    if strip_math:
        # 摘要里只去掉块级公式，行内公式保留并在页面渲染
        t = re.sub(r"\$\$.*?\$\$", " ⋯ ", t, flags=re.S)
    t = re.sub(r"\s+", " ", t).strip()
    if len(t) > limit:
        t = t[:limit]
        if t.count("$") % 2:          # 截断落在公式中间时，退回到公式开头
            t = t[:t.rfind("$")].rstrip() + " …"
    return t


def search_key(*parts: str, limit: int | None = 2000) -> str:
    value = re.sub(r"\s+", " ", " ".join(parts).lower().replace("\\", "").replace("$", " ")).strip()
    return value[:limit] if limit is not None else value


def check_math(text: str, where: str, problems: list[str]) -> None:
    if text.count("$$") % 2:
        problems.append(f"{where}: 块级公式 $$ 不成对")
    stripped = re.sub(r"\$\$.*?\$\$", "", text, flags=re.S)
    if stripped.count("$") % 2:
        problems.append(f"{where}: 行内公式 $ 不成对")


def sort_key(section_id: str) -> list[int]:
    return [int(x) for x in re.findall(r"\d+", section_id)] or [0]


def md_item_head(it: dict) -> str:
    h = f"### {it['type']}"
    if it.get("number"):
        h += f" {it['number']}"
    if it.get("title"):
        h += f" ({it['title']})"
    if it.get("page"):
        h += f" @{it['page']}"
    return h


def load_groups(text: str, book: dict, exercises_data: dict, problems: list[str]) -> dict | None:
    """解析 _groups.md：## 大类 / ### 子组 / - 引用；或 ## 独立组 / - 引用（无大类）。"""
    sections = {}
    for ch in book["chapters"]:
        for sec in ch["sections"]:
            sections[sec["id"]] = sec
    ex_sections = exercises_data.get("sections", {}) if exercises_data else {}
    groups: list[dict] = []
    category = ""
    pending = None
    group = None

    def resolve(raw: str) -> dict | None:
        m = re.match(r"^(正文|习题)\s+(\S+)\s+(.+)$", raw.strip())
        if not m:
            problems.append(f"{book['id']} 题组：无法解析引用「{raw}」")
            return None
        kind, sec_id, rest = m.groups()
        if kind == "正文":
            sec = sections.get(sec_id)
            if not sec:
                problems.append(f"{book['id']} 题组：未知节 {sec_id}（{raw}）")
                return None
            parts = rest.split(None, 1)
            if len(parts) != 2:
                problems.append(f"{book['id']} 题组：正文引用缺类型或编号/标题（{raw}）")
                return None
            typ, ident = parts
            ident = ident.strip()
            matches = [it for it in sec["items"]
                       if it["type"] == typ and (it.get("number") == ident or it.get("title") == ident)]
            if len(matches) != 1:
                problems.append(f"{book['id']} 题组：{sec_id} {typ}「{ident}」匹配到 {len(matches)} 条（{raw}）")
                return None
            it = matches[0]
            body = it.get("src") or src_from_html(it["html"])
        else:
            record = ex_sections.get(sec_id)
            if not record:
                problems.append(f"{book['id']} 题组：未知习题节 {sec_id}（{raw}）")
                return None
            ident = rest.strip()
            matches = [it for it in record.get("items", []) if str(it.get("number")) == ident]
            if not matches:
                matches = [it for it in record.get("items", []) if str(it.get("number")).rstrip("*") == ident.rstrip("*")]
            if len(matches) != 1:
                problems.append(f"{book['id']} 题组：习题 {sec_id} {ident} 匹配到 {len(matches)} 条（{raw}）")
                return None
            it = matches[0]
            typ = it.get("type", "习题")
            body = it.get("src") or src_from_html(it["html"])
        return {
            "key": f"{book['id']}/{sec_id}/{('exercises/' if kind == '习题' else '')}{it['anchor']}",
            "kind": "exercise" if kind == "习题" else "text",
            "type": typ,
            "number": it.get("number", ""),
            "title": it.get("title", ""),
            "page": str(it.get("page", "")),
            "source": md_item_head(it) + "\n\n" + body,
        }

    def start_group(title: str, cat: str) -> dict:
        item = {"category": cat, "title": title, "items": []}
        groups.append(item)
        return item

    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith("# "):
            continue
        if line.startswith("## "):
            if pending is not None:
                problems.append(f"{book['id']} 题组：大类或组「{pending}」为空")
            pending = line[3:].strip()
            category = ""
            group = None
        elif line.startswith("### "):
            if pending is not None:
                category = pending
                pending = None
            if not category:
                problems.append(f"{book['id']} 题组：子组「{line[4:].strip()}」缺少 ## 大类")
                group = None
            else:
                group = start_group(line[4:].strip(), category)
        elif line.startswith("- "):
            if pending is not None:
                category = ""
                group = start_group(pending, "")
                pending = None
            if group is None:
                problems.append(f"{book['id']} 题组：条目「{line[:40]}」不在组中")
                continue
            item = resolve(line[2:])
            if item:
                group["items"].append(item)
        else:
            problems.append(f"{book['id']} 题组：无法解析行「{line[:60]}」")
    if pending is not None:
        problems.append(f"{book['id']} 题组：大类或组「{pending}」为空")
    if not groups:
        problems.append(f"{book['id']} 题组：没有 ## 大类或独立组")
        return None
    for grp in groups:
        if not grp["items"]:
            label = f"{grp['category']} / {grp['title']}" if grp["category"] else grp["title"]
            problems.append(f"{book['id']} 题组：「{label}」没有条目")
    return {"id": book["id"], "groups": groups}


def load_selftest(book_dir: Path, book_id: str, problems: list[str]) -> dict | None:
    """快速自测：## 板块标题，### 章标题（第N章 章名），章下段落压缩为 html。"""
    path = book_dir / "_selftest.md"
    if not path.exists():
        return None
    blocks: list[dict] = []
    block = None
    chapter = None
    buf: list[str] = []

    def flush() -> None:
        nonlocal chapter, buf
        if chapter is None:
            return
        paras = to_paragraphs("\n".join(buf))
        html = "".join(f"<p>{inline(p)}</p>" for p in paras)
        if not html:
            problems.append(f"{path.name}: {block['title']} / {chapter['label']} 正文为空")
        check_math(html, f"{path.name} {block['title']} {chapter['label']}", problems)
        for p in paras:
            if re.search(r"(?:提示|答案|解答|略解|Hint)\s*[：:]|[（(]\s*(?:提示|答案|解答|略解|Hint)", p):
                problems.append(f"{path.name} {block['title']} {chapter['label']}: 含多余提示")
        chapter["html"] = html
        block["chapters"].append(chapter)
        chapter = None
        buf = []

    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.rstrip()
        if line.startswith("## "):
            flush()
            block = {"title": line[3:].strip(), "chapters": []}
            blocks.append(block)
        elif line.startswith("### "):
            flush()
            if block is None:
                problems.append(f"{path.name}: 章标题出现在板块标题之前")
                continue
            label = line[4:].strip()
            m = re.match(r"^第(?P<no>[^章\s]+)章\s*(?P<title>.*)$", label)
            chapter = {
                "no": m.group("no") if m else "",
                "title": (m.group("title").strip() if m else label),
                "label": label,
            }
            buf = []
        elif block is not None and chapter is not None:
            buf.append(raw)
    flush()
    if not blocks:
        problems.append(f"{path.name}: 没有 ## 板块标题")
        return None
    for item in blocks:
        if not item["chapters"]:
            problems.append(f"{path.name}: 板块「{item['title']}」没有章段落")
    return {"id": book_id, "title": "全书快速自测", "blocks": blocks}


def load_book(book_dir: Path, problems: list[str]) -> dict | None:
    meta_path = book_dir / "_book.md"
    if meta_path.exists():
        meta, _ = parse_front(meta_path.read_text(encoding="utf-8"))
    else:
        meta = {}
    book = {
        "id": meta.get("id") or book_dir.name,
        "title": meta.get("title") or book_dir.name,
        "short": meta.get("short") or meta.get("title") or book_dir.name,
        "author": meta.get("author", ""),
        "author_img": meta.get("author_img", ""),
        "source": meta.get("source", ""),
        "note": meta.get("note", ""),
        "order": int(meta["order"]) if str(meta.get("order", "")).strip() else 99,
        "chapters": [],
    }

    selftest = load_selftest(book_dir, book["id"], problems)
    if selftest:
        book["selftest"] = selftest
    groups_path = book_dir / "_groups.md"
    if groups_path.exists():
        book["_groups_text"] = groups_path.read_text(encoding="utf-8")

    files = [p for p in sorted(book_dir.glob("*.md")) if not p.name.startswith("_")]
    if not files:
        print(f"注意 {book['id']}：还没有节文件，将在站点中显示为“待录入”")
        book["empty"] = True
        return book

    chapters: dict[str, dict] = {}
    for path in files:
        fm, body = parse_front(path.read_text(encoding="utf-8"))
        ch_no = fm.get("chapter", "?")
        sec_id = fm.get("section", path.stem)
        ch = chapters.setdefault(
            ch_no, {"no": ch_no, "title": fm.get("chapter_title", ""), "sections": []}
        )

        lines = body.split("\n")
        heads = []
        subheads = []
        for i, l in enumerate(lines):
            if l.startswith("####") or l.startswith("## "):
                m = HEADING_RE.match(l)
                if m:
                    subheads.append((i, m))
                else:
                    problems.append(f"{path.name}: 小标题无法解析「{l[:48]}」")
                continue
            if not l.startswith("### "):
                continue
            m = TYPE_RE.match(l)
            if m:
                heads.append((i, m))
            else:
                problems.append(f"{path.name}: 条目头无法解析「{l[:48]}」")
        if not heads:
            problems.append(f"{path.name}: 没有识别到任何条目头")
            continue

        # 条目与小标题共同切分正文：条目正文遇到下一个小标题即结束。
        events = [(idx, "item", n) for n, (idx, _) in enumerate(heads)]
        events += [(idx, "heading", n) for n, (idx, _) in enumerate(subheads)]
        events.sort(key=lambda e: e[0])
        item_ends = {}
        for k, (idx, kind, n) in enumerate(events):
            if kind == "item":
                item_ends[n] = events[k + 1][0] if k + 1 < len(events) else len(lines)

        section = {
            "id": sec_id,
            "title": fm.get("section_title", ""),
            "pages": fm.get("pages", ""),
            "items": [],
        }
        used_anchors: dict[str, int] = {}
        for n, (idx, m) in enumerate(heads):
            end = item_ends[n]
            body_txt = "\n".join(lines[idx + 1:end])
            typ = m.group("type")
            if typ not in TYPES:
                problems.append(f"{path.name}: 未知类型“{typ}”")
            item = {
                "type": typ,
                "number": m.group("number") or "",
                "title": (m.group("title") or "").strip(),
                "page": int(m.group("page")),
            }
            paras = to_paragraphs(body_txt)
            html = "".join(f"<p>{inline(p)}</p>" for p in paras)
            if not html:
                problems.append(f"{path.name}: {typ} {item['number'] or item['title']} 正文为空")
            item["html"] = html
            src = "\n\n".join(paras)
            # src 可由 html 精确还原时不再重复存储；还原不了才保留原文，避免信息丢失。
            if src_from_html(html) != src:
                item["src"] = src
            check_math(html, f"{path.name} {typ} {item['number'] or item['title']}", problems)
            base = slugify(item)
            k = used_anchors.get(base, 0) + 1
            used_anchors[base] = k
            item["anchor"] = base if k == 1 else f"{base}-{k}"
            section["items"].append(item)

        def prose_block(text: str) -> dict | None:
            paras = to_paragraphs(text)
            if not paras:
                return None
            html = "".join(f"<p>{inline(p)}</p>" for p in paras)
            check_math(html, f"{path.name} 节首/小标题导语", problems)
            return {"kind": "prose", "html": html}

        blocks = []
        first = events[0][0] if events else len(lines)
        pre = prose_block("\n".join(lines[:first]))
        if pre:
            pre["before"] = 0
            blocks.append(pre)

        if subheads:
            items_before = 0
            for k, (idx, kind, n) in enumerate(events):
                nxt = events[k + 1][0] if k + 1 < len(events) else len(lines)
                if kind == "heading":
                    m = subheads[n][1]
                    raw = m.group("title").strip()
                    hm = HEADING_NUM_RE.match(raw)
                    number = hm.group("number") if hm else ""
                    title = hm.group("title").strip() if hm else raw
                    block = {
                        "kind": "heading",
                        "number": number,
                        "title": title,
                        "html_title": inline(title),
                        "before": items_before,
                    }
                    if m.group("page"):
                        block["page"] = int(m.group("page"))
                    blocks.append(block)
                    post = prose_block("\n".join(lines[idx + 1:nxt]))
                    if post:
                        post["before"] = items_before
                        blocks.append(post)
                else:
                    items_before += 1
        if blocks:
            section["blocks"] = blocks

        ch["sections"].append(section)

    book["chapters"] = [
        {**c, "sections": sorted(c["sections"], key=lambda s: sort_key(s["id"]))}
        for c in sorted(
            chapters.values(),
            key=lambda c: (BIG_NUM.get(str(c["no"]), 0), int(c["no"]) if str(c["no"]).isdigit() else 99),
        )
    ]
    book["empty"] = not book["chapters"]
    return book


def md_item(it: dict) -> list[str]:
    name = f"{it['type']} {it['number']}".strip()
    if it.get("title"):
        name += f" ({it['title']})"
    body = it.get("src") or src_from_html(it.get("html", ""))
    return [f"**{name}** @{it['page']}", ""] + ([body, ""] if body else [])


def md_block(block: dict) -> list[str]:
    if block.get("kind") == "heading":
        label = " ".join(x for x in (block.get("number", ""), block.get("title", "")) if x)
        page = f" @{block['page']}" if block.get("page") else ""
        return [f"#### {label}{page}", ""]
    body = src_from_html(block.get("html", ""))
    return [body, ""] if body else []


def md_exercise(it: dict) -> list[str]:
    name = f"习题 {it['number']}"
    if it.get("title"):
        name += f" ({it['title']})"
    return [f"**{name}** @{it['page']}", "", it.get("src", ""), ""]


def write_bundle(book: dict, exercises: dict | None, path: Path) -> int:
    """整本书的单一 Markdown 全文包：正文陈述 + 已录入习题，便于直接交给 AI。"""
    lines: list[str] = [f"# {book['title']}", ""]
    if book.get("author"):
        lines += [f"作者：{book['author']}", ""]
    if book.get("source"):
        lines += [f"源文件：{book['source']}", ""]
    if book.get("note"):
        lines += [f"> {book['note']}", ""]
    lines += [
        "> 本文件由数学命题索引自动生成，包含正文陈述与已录入习题；习题可能尚未完全录入。",
        "",
    ]
    ready = exercises["sections"] if exercises else {}
    any_exercise = False

    for ch in book.get("chapters", []):
        lines += [f"## 第{ch['no']}章 {ch['title']}", ""]
        for sec in ch.get("sections", []):
            lines += [f"### {sec['id']} {sec['title']}（p{sec['pages']}）", ""]
            items = sec.get("items", [])
            blocks = sec.get("blocks") or []
            if blocks:
                grouped: dict[int, list[dict]] = {}
                for block in blocks:
                    grouped.setdefault(int(block.get("before", 0)), []).append(block)
                for i in range(len(items) + 1):
                    for block in grouped.get(i, []):
                        lines += md_block(block)
                    if i < len(items):
                        lines += md_item(items[i])
            else:
                for it in items:
                    lines += md_item(it)
            record = ready.get(sec["id"])
            if record and record.get("status") == "ready" and record.get("items"):
                any_exercise = True
                lines += [f"#### 习题（p{record['pages']}）", ""]
                for it in record["items"]:
                    lines += md_exercise(it)
        record = ready.get("chapter-" + str(ch["no"]))
        if record and record.get("status") == "ready" and record.get("items"):
            any_exercise = True
            lines += [f"### 第{ch['no']}章 习题（p{record['pages']}）", ""]
            group_titles = {number: group["title"] for group in record.get("groups", [])
                            for number in group["numbers"] if isinstance(number, str)}
            previous_title = ""
            for it in record["items"]:
                title = group_titles.get(it.get("groupNumber"), "")
                if title and title != previous_title:
                    lines += [f"#### {title}", ""]
                previous_title = title
                lines += md_exercise(it)

    if not any_exercise:
        lines += ["> 本书尚未录入习题。", ""]
    path.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8", newline="\n")
    return path.stat().st_size


def write_json(path: Path, obj) -> int:
    path.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    return path.stat().st_size


def main() -> int:
    if not CONTENT.is_dir():
        print("没有 content/ 目录", file=sys.stderr)
        return 1

    problems: list[str] = []
    books: list[dict] = []
    for d in sorted(CONTENT.iterdir()):
        if not d.is_dir():
            continue
        b = load_book(d, problems)
        if b:
            books.append(b)
    books.sort(key=lambda b: (b["order"], b["title"]))

    # 习题独立存储，不混入正文条目或随机自测。
    exercise_books = {}
    for b in books:
        ids = {s["id"] for c in b["chapters"] for s in c["sections"]}
        try:
            data = exercises.build_data(
                b["id"], ids, {str(c["no"]) for c in b["chapters"]},
                {str(c["no"]): [s["id"] for s in c["sections"]] for c in b["chapters"]})
        except (ValueError, OSError, KeyError, TypeError) as err:
            print(f"习题校验失败：{err}", file=sys.stderr)
            return 1
        exercise_books[b["id"]] = data
        for c in b["chapters"]:
            chapter_id = "chapter-" + str(c["no"])
            chapter_record = data["sections"].get(chapter_id) if data else None
            c["exercises"] = exercises.summary(chapter_record)
            for s in c["sections"]:
                record = data["sections"].get(s["id"]) if data else None
                s["exercises"] = exercises.summary(record)
                if (chapter_record is not None and chapter_record.get("status") == "ready"
                        and (record is None or record.get("status") != "ready")):
                    s["exercises"]["chapter_id"] = chapter_id

    group_books = {}
    for b in books:
        if "_groups_text" in b:
            group_books[b["id"]] = load_groups(b["_groups_text"], b, exercise_books.get(b["id"]), problems)

    seen: dict[str, str] = {}
    total = 0
    for b in books:
        for ch in b["chapters"]:
            for s in ch["sections"]:
                for it in s["items"]:
                    key = f"{b['id']}/{s['id']}/{it['anchor']}"
                    if key in seen:
                        problems.append(f"重复锚点 {key}（{seen[key]}）")
                    seen[key] = s["id"]
                    total += 1

    if problems:
        print("构建校验失败，未写入站点数据：", file=sys.stderr)
        for problem in problems:
            print(f"  - {problem}", file=sys.stderr)
        return 1

    DATA.mkdir(parents=True, exist_ok=True)
    stale = DATA / "index.json"
    if stale.exists():
        stale.unlink()

    search: list[list] = []
    search_dir = DATA / "search"
    search_dir.mkdir(parents=True, exist_ok=True)
    for old in search_dir.glob("*.json"):
        old.unlink()
    meta_books: list[dict] = []
    for b in books:
        count = 0
        chapters_meta = []
        for ch in b["chapters"]:
            secs = []
            for s in ch["sections"]:
                for it in s["items"]:
                    disp = plain_text(it["html"], 180)
                    if len(disp) < 24:
                        disp = plain_text(it["html"], 180, strip_math=False)
                    search.append([
                        b["id"], s["id"], it["anchor"], it["type"],
                        it["number"], it["title"], disp,
                        search_key(it["type"], it["number"], it["title"],
                                   plain_text(it["html"], 1200, strip_math=False)),
                    ])
                    count += 1
                secs.append({"id": s["id"], "title": s["title"], "pages": s["pages"], "count": len(s["items"]),
                             "exercises": s["exercises"]})
            chapters_meta.append({"no": ch["no"], "title": ch["title"], "sections": secs,
                                  "exercises": ch["exercises"]})
        size = write_json(DATA / f"{b['id']}.json", {"id": b["id"], "chapters": b["chapters"]})
        selftest = b.get("selftest")
        if selftest:
            write_json(DATA / f"{b['id']}-selftest.json", selftest)
        else:
            (DATA / f"{b['id']}-selftest.json").unlink(missing_ok=True)
        groups = group_books.get(b["id"])
        if groups:
            write_json(DATA / f"{b['id']}-groups.json", groups)
        else:
            (DATA / f"{b['id']}-groups.json").unlink(missing_ok=True)
        ex_data = exercise_books[b["id"]]
        if ex_data is not None:
            write_json(DATA / f"{b['id']}-exercises.json", ex_data)
            for sid, record in ex_data["sections"].items():
                for it in record["items"]:
                    search.append([
                        b["id"], sid, "exercises/" + it["anchor"], "习题", it["number"], it["title"],
                        plain_text(it["html"], 180), search_key("习题", it["number"], it["title"], it["src"], limit=None),
                    ])
        else:
            (DATA / f"{b['id']}-exercises.json").unlink(missing_ok=True)
        write_json(search_dir / f"{b['id']}.json", [e for e in search if e[0] == b["id"]])
        write_bundle(b, ex_data, DATA / f"{b['id']}.md")
        meta_books.append({
            "id": b["id"], "title": b["title"], "short": b["short"], "author": b["author"],
        "author_img": b["author_img"],
            "note": b["note"], "order": b["order"], "count": count, "chapters": chapters_meta,
            "size": size, "selftest": bool(selftest), "groups": bool(groups),
            "exercise_count": sum(record["count"] for record in ex_data["sections"].values()) if ex_data else 0,
        })

    books_size = write_json(DATA / "books.json", {
        "site": {"title": "数学命题索引", "subtitle": "教材命题 · 只含陈述，自己证"},
        "books": meta_books,
        "count": total,
    })
    search_size = write_json(DATA / "search.json", search)

    print(f"书 {len(books)} 本，条目 {total} 个 → {DATA.relative_to(ROOT)}")
    print(f"  books.json {books_size // 1024} KB，search.json {search_size // 1024} KB")
    for b in meta_books:
        print(f"  {b['id']:12s} {b['title']:12s} {b['count']:4d} 条  {b['size'] // 1024:4d} KB")
    if problems:
        print(f"\n发现问题 {len(problems)} 处：")
        for p in problems:
            print("  -", p)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

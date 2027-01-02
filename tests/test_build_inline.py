"""Math-mode stars must not be turned into bold HTML by inline()."""
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import build


class InlineMathTest(unittest.TestCase):
    def test_double_star_superscript_is_not_bold(self):
        html = build.inline(r"$X^{**}$ 与 $(c_0)^{**}=l^\infty$")
        self.assertNotIn("<strong>", html)
        self.assertEqual(html.count("$"), 4)

    def test_bold_outside_math_still_works(self):
        html = build.inline(r"**重点** 是 $X^{**}$")
        self.assertIn("<strong>重点</strong>", html)
        self.assertIn("$X^{**}$", html)

    def test_quadruple_star_superscript(self):
        html = build.inline(r"$X^{****}$")
        self.assertNotIn("<strong>", html)


class SectionPreambleTest(unittest.TestCase):
    def test_text_before_first_item_is_kept_as_lead_block(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "_book.md").write_text(
                "---\nid: sample\ntitle: 样本\norder: 1\n---\n", encoding="utf-8")
            (root / "01-01.md").write_text(
                '---\nchapter: 1\nchapter_title: 章\nsection: "1.1"\nsection_title: 节\npages: "1–2"\n---\n'
                "\n节首导语，含公式 $x+y$。\n\n### 定理 1.1 @1\n\n陈述。\n", encoding="utf-8")
            problems = []
            book = build.load_book(root, problems)
            self.assertEqual(problems, [])
            section = book["chapters"][0]["sections"][0]
            self.assertEqual(len(section["items"]), 1)
            self.assertEqual(section["blocks"][0]["before"], 0)
            self.assertIn("节首导语", section["blocks"][0]["html"])
            self.assertIn("$x+y$", section["blocks"][0]["html"])


class SelftestTest(unittest.TestCase):
    def test_selftest_blocks_and_chapters(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "_book.md").write_text(
                "---\nid: sample\ntitle: 样本\norder: 1\n---\n", encoding="utf-8")
            (root / "01-01.md").write_text(
                '---\nchapter: 1\nchapter_title: 章\nsection: "1.1"\nsection_title: 节\npages: "1–2"\n---\n'
                "### 定理 1.1 @1\n\n陈述。\n", encoding="utf-8")
            (root / "_selftest.md").write_text(
                "## 定义\n\n### 第1章 集合与映射\n\n集合、$x$。\n\n"
                "## 习题\n\n### 第1章 集合与映射\n\n求解 $x^2=1$。\n", encoding="utf-8")
            problems = []
            book = build.load_book(root, problems)
            self.assertEqual(problems, [])
            blocks = book["selftest"]["blocks"]
            self.assertEqual([item["title"] for item in blocks], ["定义", "习题"])
            chapter = blocks[0]["chapters"][0]
            self.assertEqual(chapter["no"], "1")
            self.assertEqual(chapter["title"], "集合与映射")
            self.assertIn("<p>集合、$x$。</p>", chapter["html"])

    def test_selftest_rejects_explicit_hint_markers(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "_book.md").write_text(
                "---\nid: sample\ntitle: 样本\norder: 1\n---\n", encoding="utf-8")
            (root / "01-01.md").write_text(
                '---\nchapter: 1\nchapter_title: 章\nsection: "1.1"\nsection_title: 节\npages: "1–2"\n---\n'
                "### 定理 1.1 @1\n\n陈述。\n", encoding="utf-8")
            (root / "_selftest.md").write_text(
                "## 定义\n\n### 第1章 集合与映射\n\n集合。（提示：这里要用选择公理）\n", encoding="utf-8")
            problems = []
            build.load_book(root, problems)
            self.assertTrue(any("多余提示" in p for p in problems))


class GroupsTest(unittest.TestCase):
    def test_flat_and_categorical_groups(self):
        book = {"id": "sample", "chapters": [{"no": "1", "title": "章", "sections": [{
            "id": "1.1", "items": [
                {"type": "定义", "number": "", "title": "集合", "page": 2,
                 "anchor": "定义-集合", "html": "<p>集合的定义。</p>"},
            ],
        }]}]}
        exercises = {"sections": {"1.1": {"items": [
            {"type": "习题", "number": "1", "title": "", "page": 3,
             "anchor": "习题-1", "src": "证明结论。", "html": "<p>证明结论。</p>"},
        ]}}}
        text = (
            "## 独立组\n\n"
            "- 正文 1.1 定义 集合\n"
            "- 习题 1.1 1\n\n"
            "## 大类\n\n"
            "### 子组\n\n"
            "- 习题 1.1 1\n"
        )
        problems = []
        data = build.load_groups(text, book, exercises, problems)
        self.assertEqual(problems, [])
        self.assertEqual(len(data["groups"]), 2)
        flat, nested = data["groups"]
        self.assertEqual(flat["category"], "")
        self.assertEqual(flat["title"], "独立组")
        self.assertEqual(len(flat["items"]), 2)
        self.assertTrue(flat["items"][0]["source"].startswith("### 定义 (集合) @2\n\n"))
        self.assertIn("证明结论。", flat["items"][1]["source"])
        self.assertEqual(nested["category"], "大类")
        self.assertEqual(nested["title"], "子组")
        self.assertEqual(nested["items"][0]["key"], "sample/1.1/exercises/习题-1")


if __name__ == "__main__":
    unittest.main()

/* Run: node tests/study_groups.cjs
 * Checks the personal-index groups view (study-marks.js) against a small DOM stub:
 * mode switch, grouped rendering, filtering, and group/category copy.
 */
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "site/assets/study-marks.js"), "utf8");

class El {
  constructor(name = "") {
    this.name = name;
    this.listeners = {};
    this.dataset = {};
    this.attributes = new Map();
    this.style = {};
    this.isConnected = true;
    this.hidden = false;
    this.disabled = false;
    this.textContent = "";
    this.value = "";
    this.innerHTML = "";
    this.classList = { add() {}, remove() {}, toggle() {}, contains() { return false; } };
  }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  removeEventListener() {}
  setAttribute(k, v) { this.attributes.set(k, String(v)); }
  getAttribute(k) { return this.attributes.has(k) ? this.attributes.get(k) : null; }
  removeAttribute(k) { this.attributes.delete(k); }
  toggleAttribute(k, on) { if (on) this.attributes.set(k, ""); else this.attributes.delete(k); }
  hasAttribute(k) { return this.attributes.has(k); }
  closest() { return null; }
  focus() {}
}

function clickTarget(closestMap, dataset) {
  const target = { dataset, textContent: "", classList: { add() {}, remove() {} }, closest: (selector) => closestMap[selector] ? target : null };
  return target;
}

class FakeFormData {
  constructor(form) {
    this.entries = Object.entries(form.elements || {}).map(([name, field]) => [name, field.value]);
  }
  [Symbol.iterator]() { return this.entries[Symbol.iterator](); }
}

function makeEnv() {
  const elements = new Map();
  const get = (id) => {
    if (!elements.has(id)) elements.set(id, new El(id));
    return elements.get(id);
  };
  for (const id of ["study-index-btn", "study-dialog", "study-content", "study-pick", "study-pick-cancel"]) {
    get(id);
  }
  const quick = get("study-quick");
  quick.querySelectorAll = () => [];
  quick.contains = () => false;

  const fields = new El("form");
  fields.elements = {
    book: { value: "gailv", tag: "select" },
    range: { value: "", tag: "select", disabled: false, innerHTML: "" },
    kind: { value: "", tag: "select" },
    level: { value: "", tag: "select" },
    priority: { value: "", tag: "select" },
    intent: { value: "", tag: "select" },
  };
  const status = new El("status");
  const nav = new El("nav");
  const prev = new El("prev");
  const next = new El("next");
  const cards = new El("cards");
  const batch = new El("batch");
  const viewButtons = ["items", "groups"].map((view) => {
    const button = new El(`view-${view}`);
    button.dataset.indexView = view;
    return button;
  });
  const panel = new El("panel");
  panel.querySelector = (selector) => ({
    "form": fields,
    "[role=status]": status,
    ".study-index-nav": nav,
    "[data-index-prev]": prev,
    "[data-index-next]": next,
    ".study-index-cards": cards,
    "[data-index-batch]": batch,
  })[selector] || null;
  panel.querySelectorAll = (selector) => selector === "[data-index-view]" ? viewButtons : [];

  const view = get("view");
  view.firstElementChild = panel;

  const doc = {
    documentElement: { clientWidth: 1024, clientHeight: 768 },
    body: new El("body"),
    getElementById: (id) => elements.get(id) || new El(id),
    querySelectorAll: () => [],
    addEventListener() {},
    createElement: () => new El("textarea"),
  };
  const win = { addEventListener() {} };
  const storage = new Map();
  const localStorage = {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  };
  const clipboard = [];
  const navigator = { clipboard: { writeText: async (text) => { clipboard.push(text); } } };
  let stamp = 0;
  const setTimeoutFake = () => ++stamp;
  const clearTimeoutFake = () => {};
  class MutationObserver { observe() {} }
  const context = {
    window: win, document: doc, localStorage, navigator, FormData: FakeFormData,
    setTimeout: setTimeoutFake, clearTimeout: clearTimeoutFake, MutationObserver,
    URLSearchParams, URL, Map, Set, console,
  };
  vm.runInNewContext(source, context, { filename: "site/assets/study-marks.js" });
  return { window: win, document: doc, elements, clipboard, viewButtons, panel, fields, status, nav, cards, batch };
}

const settle = async () => { for (let i = 0; i < 60; i++) await new Promise((r) => setImmediate(r)); };

(async () => {
  const env = makeEnv();
  const books = [{
    id: "gailv", title: "概率论", short: "概率论", count: 10, exercise_count: 2,
    chapters: [{ no: 1, title: "初等概率论", sections: [{ id: "1.2", title: "计数" }] }],
  }];
  env.window.StudyMarks.setBooks(books);

  const groupsData = {
    id: "gailv",
    groups: [
      { category: "计数与古典概率", title: "计数原理", items: [
        { key: "gailv/1.2/例-1.2.1", kind: "text", type: "例", number: "1.2.1", title: "骰子与扑克牌", page: "2", source: "### 例 1.2.1 (骰子与扑克牌) @2\n\n源一" },
        { key: "gailv/1.2/exercises/习题-1", kind: "exercise", type: "习题", number: "1", title: "", page: "25", source: "### 习题 1 @25\n\n源二" },
      ] },
      { category: "", title: "独立题组", items: [
        { key: "gailv/1.2/exercises/习题-2", kind: "exercise", type: "习题", number: "2", title: "", page: "25", source: "### 习题 2 @25\n\n源三" },
      ] },
    ],
  };
  const requests = [];
  let onBookValue = null;
  const cardCalls = [];
  await env.window.StudyMarks.mountIndex({
    book: "gailv", range: "", back: "#/", load: async (meta) => {
      requests.push(meta.id);
      return [{ key: "gailv/1.2/例-1.2.1", item: { type: "例", number: "1.2.1", title: "骰子与扑克牌", page: "2" } }];
    },
    loadGroups: async (id) => { requests.push(`groups:${id}`); return groupsData; },
    card: async (row) => { cardCalls.push(row.key); return "<article class='item'>卡片</article>"; },
    rendered: () => {}, onBook: (id) => { onBookValue = id; }, onPage: () => {},
  });
  await settle();
  assert.equal(env.viewButtons[0].getAttribute("aria-pressed"), "true");
  assert.equal(env.status.textContent.trim(), "1 条 · 第 1 / 1 页");

  // Switch to groups view.
  const viewTarget = clickTarget({ "[data-index-view]": true }, { indexView: "groups" });
  await env.panel.listeners.click[0]({ target: viewTarget });
  await settle();
  assert.equal(env.viewButtons[1].getAttribute("aria-pressed"), "true");
  assert.ok(requests.includes("groups:gailv"));
  assert.equal(env.status.textContent, "2 组 · 3 条");
  assert.equal(env.nav.hidden, true);
  assert.match(env.cards.innerHTML, /data-copy-group-category="qc-0"/);
  assert.equal((env.cards.innerHTML.match(/data-copy-group="qg-\d+"/g) || []).length, 2);
  assert.match(env.cards.innerHTML, /<h2>计数与古典概率<\/h2>/);
  assert.match(env.cards.innerHTML, /独立题组/);
  assert.match(env.cards.innerHTML, /gailv\/1\.2\/exercises\/习题-1/);
  assert.match(env.cards.innerHTML, /data-study-key="gailv\/1\.2\/例-1\.2\.1"/);

  // Copy a single group: Markdown includes heading and every item source.
  const groupCopy = clickTarget({ "[data-copy-group]": true }, { copyGroup: "qg-0" });
  await env.panel.listeners.click[0]({ target: groupCopy });
  await settle();
  assert.match(env.clipboard.at(-1), /^## 计数原理\n\n### 例 1\.2\.1/);
  assert.match(env.clipboard.at(-1), /源一/);
  assert.match(env.clipboard.at(-1), /### 习题 1 @25\n\n源二/);

  // Copy a whole category: groups are nested under the category.
  const categoryCopy = clickTarget({ "[data-copy-group-category]": true }, { copyGroupCategory: "qc-0" });
  await env.panel.listeners.click[0]({ target: categoryCopy });
  await settle();
  assert.match(env.clipboard.at(-1), /^# 计数与古典概率\n\n## 计数原理/);
  assert.ok(env.clipboard.at(-1).includes("源二"));

  // Filters apply to group items: exercises only leaves only groups containing exercises.
  env.fields.elements.kind.value = "exercises";
  env.fields.listeners.change[0]({ target: env.fields.elements.kind });
  await settle();
  assert.equal(env.status.textContent, "2 组 · 2 条");
  assert.ok(!env.cards.innerHTML.includes("gailv/1.2/例-1.2.1"));
  assert.ok(env.cards.innerHTML.includes("gailv/1.2/exercises/习题-1"));
  const exerciseCopy = clickTarget({ "[data-copy-group]": true }, { copyGroup: "qg-0" });
  await env.panel.listeners.click[0]({ target: exerciseCopy });
  await settle();
  assert.ok(!env.clipboard.at(-1).includes("源一"), "Copy follows the active filter");
  assert.ok(env.clipboard.at(-1).includes("源二"));

  // Back to items view restores pagination nav and cards.
  env.fields.elements.kind.value = "";
  const itemsTarget = clickTarget({ "[data-index-view]": true }, { indexView: "items" });
  await env.panel.listeners.click[0]({ target: itemsTarget });
  await settle();
  assert.equal(env.nav.hidden, false);
  assert.ok(env.cards.innerHTML.includes("卡片"));
  assert.equal(onBookValue, "gailv");

  console.log("PASS: personal index groups view switches, filters, renders flat and categorized groups, and copies groups/categories.");
})().catch((error) => { console.error(error); process.exitCode = 1; });

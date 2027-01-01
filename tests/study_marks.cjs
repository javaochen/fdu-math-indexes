/* Run: node tests/study_marks.cjs
 * Loads site/assets/study-marks.js against a minimal DOM and fake timers.
 * Covers level migration, hover-to-apply for the four-level mark track, and click fallback.
 */
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../site/assets/study-marks.js"), "utf8");

class FakeElement {
  constructor(name = "") {
    this.name = name;
    this.listeners = {};
    this.attributes = new Map();
    this.dataset = {};
    this.style = {};
    this.hidden = false;
    this.disabled = false;
    this.textContent = "";
    this.innerHTML = "";
    this.offsetWidth = 220;
    this.offsetHeight = 40;
    this.isConnected = true;
    this.previousElementSibling = null;
  }
  addEventListener(type, listener) { (this.listeners[type] ||= []).push(listener); }
  removeEventListener() {}
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  getAttribute(name) { return this.attributes.has(name) ? this.attributes.get(name) : null; }
  removeAttribute(name) { this.attributes.delete(name); }
  hasAttribute(name) { return this.attributes.has(name); }
  toggleAttribute(name, force) {
    if (force) this.attributes.set(name, "");
    else this.attributes.delete(name);
  }
  focus() {}
  contains(node) { return node === this; }
  getBoundingClientRect() { return { left: 20, right: 80, top: 20, bottom: 40 }; }
  closest(selector) {
    if (selector === "[data-study-key]" && this.dataset.studyKey) return this;
    if (selector === "button" && this.isButton) return this;
    if (selector === '[data-study-field="level"]' && this.dataset.studyField === "level") return this;
    return null;
  }
  fire(type, event = {}) {
    const payload = { target: this, preventDefault() {}, stopPropagation() {}, ...event };
    for (const listener of this.listeners[type] || []) listener(payload);
    return payload;
  }
}

function levelChoice(value, label) {
  const button = new FakeElement(`level:${value}`);
  button.isButton = true;
  button.dataset = { studyField: "level", studyValue: value };
  button.label = label;
  return button;
}

function start(initialRecords = []) {
  const storage = new Map();
  if (initialRecords.length) storage.set("fa.studyMarks.v1", JSON.stringify(initialRecords));
  const elements = new Map();
  for (const id of ["study-index-btn", "study-dialog", "study-content", "study-pick",
    "study-pick-cancel", "view", "study-quick"]) {
    elements.set(id, new FakeElement(id));
  }
  const choices = [
    levelChoice("unknown", "不会"),
    levelChoice("seen", "看懂标准解"),
    levelChoice("derived", "推过"),
    levelChoice("recall", "能回忆到"),
    levelChoice("fluent", "能速推"),
  ];
  const quick = elements.get("study-quick");
  quick.querySelectorAll = (selector) => selector === "[data-study-field]" ? choices : [];
  quick.contains = (node) => choices.includes(node);
  for (const button of choices) button.setAttribute("aria-pressed", "false");

  const document = {
    documentElement: { clientWidth: 1024, clientHeight: 768 },
    getElementById: (id) => elements.get(id) || null,
    querySelectorAll: () => [],
    addEventListener() {},
  };
  const window = { addEventListener() {} };
  const localStorage = {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  };
  let now = 0;
  let nextTimer = 1;
  const timers = new Map();
  const setTimeout = (callback, delay = 0) => {
    const id = nextTimer++;
    timers.set(id, { callback, at: now + delay });
    return id;
  };
  const clearTimeout = (id) => timers.delete(id);
  const advance = (ms) => {
    const end = now + ms;
    for (const [id, timer] of [...timers].sort((a, b) => a[1].at - b[1].at)) {
      if (timer.at > end) break;
      timers.delete(id);
      now = timer.at;
      timer.callback();
    }
    now = end;
  };
  class MutationObserver {
    observe() {}
  }
  const context = {
    window, document, localStorage, setTimeout, clearTimeout, MutationObserver, console,
  };
  vm.runInNewContext(source, context, { filename: "site/assets/study-marks.js" });
  const markKey = "fanhan/1.1/定理-1";
  const anchor = new FakeElement("anchor");
  anchor.dataset = {
    studyKey: markKey, studyLabel: "定理 1.1 极限", studyPage: "3",
  };
  const records = () => JSON.parse(storage.get("fa.studyMarks.v1") || "[]");
  const levelOf = () => records().find(([key]) => key === markKey)?.[1]?.level || "";
  const view = elements.get("view");
  const openQuick = () => view.fire("pointerover", { pointerType: "mouse", target: anchor });
  const hover = (choice) => quick.fire("pointerover", { pointerType: "mouse", target: choice });
  const leave = (choice, relatedTarget = null) => quick.fire("pointerout", {
    pointerType: "mouse", target: choice, relatedTarget,
  });
  const click = (choice) => quick.fire("click", { target: choice });
  return {
    window, localStorage, storage, quick, choices, records, levelOf, advance, markKey,
    openQuick, hover, leave, click,
  };
}

function buttonText(html) {
  return html.match(/>([^<>]+)<\/button>/)?.[1] || "";
}

// 1. Legacy records migrate into the five-step scale.
{
  const legacy = [["unfamiliar", "看懂标准解"], ["stuck", "看懂标准解"], ["partial", "看懂标准解"], ["independent", "能回忆到"]];
  const migrations = legacy.map(([level], i) => [
    `fanhan/1.1/定理-${i + 1}`,
    { key: `fanhan/1.1/定理-${i + 1}`, label: `定理 ${i + 1}`, page: 3, priority: "", intent: "", level, blockers: [] },
  ]);
  const app = start(migrations);
  migrations.forEach(([key, record], i) => {
    const html = app.window.StudyMarks.button(key, record);
    assert.equal(buttonText(html), legacy[i][1], `legacy level ${legacy[i][0]} migrates to ${legacy[i][1]}`);
  });
  const unmarkedHtml = app.window.StudyMarks.button("fanhan/1.1/定理-99", { label: "定理 99", page: 9 }, true);
  assert.ok(unmarkedHtml.includes("不会") && unmarkedHtml.includes("标记"));
}

// 2. Hovering a level button applies after the dwell delay; leaving cancels.
{
  const app = start();
  app.openQuick();
  assert.equal(app.quick.hidden, false);
  const [unknown, seen, derived, recall, fluent] = app.choices;
  assert.equal(app.levelOf(), "");
  assert.equal(unknown.getAttribute("aria-pressed"), "true");

  app.hover(seen);
  assert.ok(seen.hasAttribute("data-study-hover"));
  app.advance(300);
  assert.equal(app.levelOf(), "", "no change before the hover delay");
  app.advance(200);
  assert.equal(app.levelOf(), "seen");
  assert.equal(seen.getAttribute("aria-pressed"), "true");
  assert.equal(seen.hasAttribute("data-study-hover"), false);

  app.hover(derived);
  app.advance(200);
  app.leave(derived);
  app.advance(500);
  assert.equal(app.levelOf(), "seen", "leaving before the delay cancels the upgrade");
  assert.equal(derived.getAttribute("aria-pressed"), "false");

  app.hover(derived);
  app.advance(450);
  assert.equal(app.levelOf(), "derived", "hovering a higher level upgrades");
  app.hover(recall);
  app.advance(450);
  assert.equal(app.levelOf(), "recall", "hovering 能回忆到 upgrades past 推过");
  app.hover(fluent);
  app.advance(450);
  assert.equal(app.levelOf(), "fluent", "hovering 能速推 upgrades");
  app.hover(seen);
  app.advance(450);
  assert.equal(app.levelOf(), "seen", "hovering a lower level downgrades");

  app.hover(fluent);
  app.advance(450);
  app.hover(unknown);
  app.advance(450);
  assert.equal(app.levelOf(), "", "hovering 不会 clears the level");

  app.hover(unknown);
  app.advance(450);
  const untouched = app.quick.fire("pointerover", { pointerType: "touch", target: seen });
  app.advance(500);
  assert.equal(app.levelOf(), "", "non-mouse pointers do not auto-apply");
  assert.equal(untouched.target.getAttribute("aria-pressed"), "false");
}

// 3. Clicking still applies immediately without waiting for the hover delay.
{
  const app = start();
  app.openQuick();
  const [, seen, derived] = app.choices;
  app.click(derived);
  assert.equal(app.levelOf(), "derived");
  app.hover(seen);
  app.click(seen);
  assert.equal(app.levelOf(), "seen");
  app.advance(500);
  assert.equal(app.levelOf(), "seen");
  app.click(seen);
  assert.equal(app.levelOf(), "", "clicking the current level toggles it off, as before");
  app.click(seen);
  assert.equal(app.levelOf(), "seen");
}

console.log("PASS: study mark level migration, hover-to-upgrade/downgrade with cancel, and click fallback.");

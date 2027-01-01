/* Run: node tests/exercises_frontend.cjs
 * Uses the generated site data and a small DOM stub; no browser dependencies.
 * This checks routing/state/data contracts, not CSS layout or image legibility.
 */
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const site = path.join(root, "site");
const readJSON = (name) => JSON.parse(fs.readFileSync(path.join(site, "data", name), "utf8"));
const bookData = readJSON("books.json");
const fanhan = bookData.books.find((book) => book.id === "fanhan");
const records = readJSON("fanhan-exercises.json").sections;
const sections = fanhan.chapters.flatMap((chapter) => chapter.sections);
const ready = sections.filter((section) => section.exercises.status === "ready");
const source = fs.readFileSync(path.join(site, "assets", "app.js"), "utf8");

class Element {
  constructor() {
    this.innerHTML = "";
    this.dataset = {};
    this.events = {};
    this.attributes = {};
    this.hidden = false;
    this.isConnected = true;
    this.disabled = false;
    this.value = "";
    this.scrollTop = 0;
    this.clientHeight = 800;
    const names = new Set();
    this.classList = {
      add: (...xs) => xs.forEach((x) => names.add(x)),
      remove: (...xs) => xs.forEach((x) => names.delete(x)),
      contains: (x) => names.has(x),
      toggle: (x, force) => {
        const on = force === undefined ? !names.has(x) : force;
        if (on) names.add(x); else names.delete(x);
        return on;
      },
    };
  }
  addEventListener(name, callback) { this.events[name] = callback; }
  setAttribute(name, value) { this.attributes[name] = value; }
  getAttribute(name) { return this.attributes[name]; }
  querySelectorAll() { return []; }
  blur() {}
  focus() {}
  scrollIntoView() {}
}

async function settle() {
  for (let i = 0; i < 10; i++) await new Promise((resolve) => setImmediate(resolve));
}

function studyClock() {
  let time = 0;
  let id = 0;
  const tasks = new Map();
  return {
    now: () => time,
    set(callback, delay) {
      tasks.set(++id, { callback, at: time + delay });
      return id;
    },
    clear: (key) => tasks.delete(key),
    pending: () => tasks.size,
    advance(delay) {
      const end = time + delay;
      while (tasks.size) {
        const [key, task] = [...tasks].sort((a, b) => a[1].at - b[1].at)[0];
        if (task.at > end) break;
        time = task.at;
        tasks.delete(key);
        task.callback();
      }
      time = end;
    },
  };
}

function checkTouchReadingFog() {
  const clock = studyClock();
  const cards = [new Element(), new Element()];
  for (const card of cards) card.closest = () => card;
  let attached = cards;
  let centered = cards[0];
  let observe;
  const view = {
    getBoundingClientRect: () => ({ left: 0, right: 390 }),
    contains: (card) => attached.includes(card),
    querySelector: () => attached[0] || null,
  };
  const events = {};
  const context = {
    $: () => view,
    window: {
      matchMedia: () => ({ matches: true }),
      innerWidth: 390,
      innerHeight: 844,
      addEventListener(name, callback) { events[name] = callback; },
    },
    document: { elementFromPoint: () => centered },
    MutationObserver: class {
      constructor(callback) { observe = callback; }
      observe() {}
    },
    setTimeout: clock.set,
    clearTimeout: clock.clear,
  };
  const body = source.slice(source.indexOf("  function watchReadingFog()"), source.indexOf("  function itemHtml("));
  vm.runInNewContext(body + "\nwatchReadingFog();", context);
  observe();
  clock.advance(100);
  assert.ok(cards[0].classList.contains("reading-fog-open"));
  centered = cards[1];
  events.scroll();
  clock.advance(60);
  events.scroll();
  clock.advance(60);
  assert.ok(cards[0].classList.contains("reading-fog-open"), "The current card stays open while scrolling");
  clock.advance(40);
  assert.ok(!cards[0].classList.contains("reading-fog-open"));
  assert.ok(cards[1].classList.contains("reading-fog-open"));
  events.scroll();
  attached = [];
  observe();
  assert.equal(clock.pending(), 0, "Leaving the reading page cancels the pending reveal");
}

async function checkReadingScene() {
  const frames = [], idle = [], requests = [], math = [];
  const atlasRequests = [];
  const wide = { matches: true };
  const location = { hash: "#/fanhan/1.1" };
  let resolveFonts, resolveDecode, resolveAtlas, formulasEntered, motif;
  const image = {
    hidden: true,
    getAttribute: () => requests.at(-1),
    set src(url) { requests.push(url); },
    decode: () => new Promise((resolve) => { resolveDecode = resolve; }),
  };
  const cards = Array.from({ length: 7 }, () => new Element());
  const context = {
    $: () => motif,
    location,
    navigator: { connection: { saveData: false } },
    window: {
      matchMedia: (query) => query === "(forced-colors: active)" ? { matches: false } : wide,
      CSS: { supports: () => true },
      Image: class {
        set src(url) { atlasRequests.push({ url, priority: this.fetchPriority }); }
        decode() { return new Promise((resolve) => { resolveAtlas = resolve; }); }
      },
      renderMathInElement() {},
      requestAnimationFrame: (callback) => frames.push(callback),
      requestIdleCallback: (callback) => idle.push(callback),
    },
    document: {
      addEventListener() {},
      documentElement: new Element(),
      fonts: { ready: new Promise((resolve) => { resolveFonts = resolve; }) },
    },
    IntersectionObserver: class {
      constructor(callback) {
        formulasEntered = () => callback([{ target: cards.at(-1), isIntersecting: true }], this);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    },
    typeset: (card) => math.push(card),
    image,
  };
  const body = source.slice(source.indexOf("  function typesetLazy("), source.indexOf("  function copyText("));
  const { ready, schedule, atlas } = vm.runInNewContext(
    "let mathObserver, fogAtlasRequested = false;" + body +
    "({ ready: typesetLazy, schedule: createReadingScene(image), atlas: scheduleFogAtlas });", context);
  const first = new Element();
  ready({ querySelectorAll: () => cards }, ".item", () => schedule(first, location.hash));
  assert.equal(math.length, 6);
  assert.equal(frames.length, 0, "The background waits for the first lazy formula pass");
  formulasEntered();
  assert.equal(math.length, 7);
  frames.shift()();
  frames.shift()();
  await settle();
  assert.equal(idle.length, 0, "The background waits for formula fonts");
  resolveFonts();
  await settle();
  assert.equal(idle.length, 1);
  location.hash = "#/fanhan/1.2";
  idle.shift()();
  assert.deepEqual(requests, [], "A stale page cannot start a request");

  const second = new Element();
  wide.matches = false;
  schedule(second, location.hash);
  assert.equal(frames.length, 0, "A narrow viewport skips the image");
  wide.matches = true;
  context.navigator.connection.saveData = true;
  schedule(second, location.hash);
  assert.equal(frames.length, 0, "Data saver skips the image");
  context.navigator.connection.saveData = false;
  schedule(second, location.hash);
  frames.shift()();
  frames.shift()();
  await settle();
  idle.shift()();
  assert.deepEqual(requests, ["assets/bg/library-reading-room.webp"]);
  assert.equal(image.hidden, true);
  resolveDecode();
  await settle();
  assert.equal(image.hidden, false);
  schedule(new Element(), "#/fanhan/1.2");
  assert.equal(frames.length, 0, "Subsequent sections reuse the decoded image");
  atlas();
  assert.equal(frames.length, 0, "A page with only radial highlights skips the atlas");
  motif = new Element();
  atlas();
  frames.shift()();
  frames.shift()();
  await settle();
  assert.equal(atlasRequests.length, 0, "The atlas waits for an idle callback");
  idle.shift()();
  assert.deepEqual(atlasRequests, [{ url: "assets/fog-fractals.webp?v=7", priority: "low" }]);
  assert.ok(!context.document.documentElement.classList.contains("fog-atlas-ready"));
  resolveAtlas();
  await settle();
  assert.ok(context.document.documentElement.classList.contains("fog-atlas-ready"));
  atlas();
  assert.equal(frames.length, 0, "The decoded atlas is reused");
}

async function start({ hash = "#/fanhan/1.1/exercises", search = "", random = null, storage = new Map(), clock = null, mountStudyIndex = null, waitForRequest = null } = {}) {
  const elements = new Map();
  const element = (selector) => {
    if (!elements.has(selector)) elements.set(selector, new Element());
    return elements.get(selector);
  };
  const chapterContent = element("#chapter-content");
  chapterContent.children = [];
  chapterContent.insertAdjacentHTML = (_position, html) => { chapterContent.innerHTML += html; };
  const view = element("#view");
  let markup = "";
  Object.defineProperty(view, "innerHTML", {
    get: () => markup.replace('<div id="chapter-content"></div>', `<div id="chapter-content">${chapterContent.innerHTML}</div>`),
    set: (html) => { markup = html; chapterContent.innerHTML = ""; },
  });
  const modes = ["read", "card", "random"].map((mode) => {
    const el = new Element(); el.dataset.mode = mode; return el;
  });
  const src = element("#src-btn");
  element("#modal").hidden = true;
  const jumps = [];
  const document = {
    body: new Element(), documentElement: new Element(), events: {}, listeners: {},
    querySelector(selector) { return selector === "dialog[open]" ? null : element(selector); },
    querySelectorAll(selector) {
      if (selector === ".mode" || selector === ".mode[data-mode]") return modes;
      if (selector === ".mode, #src-btn") return [...modes, src];
      if (selector === "[data-decoration]") return ["noFog", "noFogArt", "noStars", "noRoom", "noExerciseLight"].map((key) => {
        const input = element(`[data-decoration="${key}"]`);
        input.dataset.decoration = key;
        return input;
      });
      return [];
    },
    addEventListener(name, callback) {
      (this.listeners[name] ||= []).push(callback);
      this.events[name] = (event) => Promise.all(this.listeners[name].map((listener) => listener(event)));
    },
    removeEventListener(name, callback) {
      this.listeners[name] = this.listeners[name]?.filter((listener) => listener !== callback) || [];
    },
    getElementById(id) {
      if (id === "data-btn") return element("#data-btn");
      const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (!new RegExp(`id="${escaped}"`).test(element("#view").innerHTML)) return null;
      const el = new Element(); el.scrollIntoView = () => jumps.push(id); return el;
    },
  };
  const timing = { key: null, show(key) { this.key = key; }, clear() { this.key = null; }, wait() {} };
  const window = {
    StudyTimer: timing,
    events: {}, addEventListener(name, callback) { this.events[name] = callback; },
    removeEventListener(name, callback) { if (this.events[name] === callback) delete this.events[name]; },
    scrollY: 0,
    scrollTo({ top }) { this.scrollY = top; },
    isSecureContext: true,
  };
  if (mountStudyIndex) window.StudyMarks = {
    setBooks() {},
    button() { return ""; },
    mountIndex: (options) => mountStudyIndex(options, element("#view")),
  };
  const location = { hash, search, href: `http://localhost/${search}${hash}` };
  const history = {
    state: null,
    replaceState(state, _title, url) {
      this.state = state;
      const next = new URL(url, location.href);
      Object.assign(location, { hash: next.hash, search: next.search, href: next.href });
    },
    pushState(state, title, url) { this.replaceState(state, title, url); },
  };
  const requests = [];
  const clipboard = [];
  const math = Object.create(Math);
  if (random !== null) math.random = () => random;
  const context = {
    document, window, location, URLSearchParams, URL, Map, Set, console, Math: math, Date: clock || Date,
    // Execute the search debounce without sleeping for wall-clock time.
    setTimeout(callback, delay) {
      if (clock && delay >= 5000) return clock.set(callback, delay);
      queueMicrotask(callback);
      return 0;
    },
    clearTimeout(id) { clock?.clear(id); },
    localStorage: { getItem(key) { return storage.get(key) ?? null; }, setItem(key, value) { storage.set(key, value); } },
    navigator: { clipboard: { async writeText(text) { clipboard.push(text); } } },
    history,
    async fetch(url) {
      requests.push(url);
      if (waitForRequest) await waitForRequest(url);
      const target = path.resolve(site, url.split("?")[0]);
      assert.ok(target.startsWith(site + path.sep), `Unexpected fetch path: ${url}`);
      const exists = fs.existsSync(target);
      return { ok: exists, json: async () => JSON.parse(fs.readFileSync(target, "utf8")) };
    },
  };
  vm.runInNewContext(fs.readFileSync(path.join(site, 'assets/probability-network.js'), 'utf8'), context,
    { filename: 'site/assets/probability-network.js' });
  vm.runInNewContext(fs.readFileSync(path.join(site, "assets/section-figures.js"), "utf8"), context);
  vm.runInNewContext(source, context, { filename: "site/assets/app.js" });
  await settle();
  return {
    element, modes, src, document, window, location, requests, jumps, clipboard, timing,
    html: () => element("#view").innerHTML,
    async navigate(hash) {
      history.replaceState(null, "", hash);
      window.events.hashchange();
      await settle();
    },
    async search(value) { element("#search").value = value; element("#search").events.input(); await settle(); },
    async key(key, { shiftKey = false, input = false, target = { matches: () => input, closest: () => null } } = {}) {
      await document.events.keydown({ key, shiftKey, target, preventDefault() {} });
      await settle();
    },
    async copy(key) {
      const button = new Element(); button.dataset.copySrc = key;
      button.closest = (selector) => selector === "[data-copy-src]" || selector === "button" ? button : null;
      await document.events.click({ target: button }); await settle();
    },
    async copySearch() {
      const button = new Element(); button.dataset.copySearch = "";
      button.closest = (selector) => selector === "[data-copy-search]" || selector === "button" ? button : null;
      await document.events.click({ target: button }); await settle();
    },
  };
}

async function checkSearchBookPriority() {
  let release;
  const pending = new Promise((resolve) => { release = resolve; });
  const app = await start({
    hash: "#/fanhan/1.1",
    waitForRequest: (url) => url.startsWith("data/search/") && url !== "data/search/fanhan.json" ? pending : undefined,
  });
  const resultBooks = () => [...app.html().matchAll(/class="hit" href="#\/([^/]+)\//g)].map((match) => match[1]);
  await app.search("极限");
  assert.ok(resultBooks().length > 0 && resultBooks().every((id) => id === "fanhan"));
  assert.match(app.location.hash, /\?book=fanhan$/);
  const fanhanSearch = app.location.hash;

  const all = new Element();
  all.closest = (selector) => selector === "[data-search-all]" || selector === "button" ? all : null;
  const includingOtherBooks = app.document.events.click({ target: all });
  release();
  await includingOtherBooks;
  await settle();
  const localCount = resultBooks().filter((id) => id === "fanhan").length;
  assert.ok(localCount > 0 && localCount < resultBooks().length);
  assert.ok(resultBooks().slice(0, localCount).every((id) => id === "fanhan"));
  await app.copySearch();
  assert.equal(app.clipboard.at(-1).match(/^  #\/([^/]+)\//m)?.[1], "fanhan");

  await app.search("定理");
  assert.equal(resultBooks().length, 40);
  assert.ok(resultBooks().every((id) => id === "fanhan"), "The result limit must be applied after prioritizing the book");
  await app.navigate("#/gailv/2.1");
  await app.search("极限");
  assert.equal(resultBooks()[0], "gailv");
  await app.navigate(fanhanSearch);
  assert.equal(resultBooks()[0], "fanhan");
  await app.navigate("#/");
  await app.search("极限");
  assert.equal(resultBooks()[0], "loufenxi", "A fresh global search follows the catalog order");
  await app.search("一致 收敛");
  const firstTitle = app.html().match(/class="hit-title">([\s\S]*?)<\/span>/)[1].replace(/<[^>]+>/g, "");
  assert.ok(firstTitle.includes("一致") && firstTitle.includes("收敛"),
    "Multi-term search ranks a title containing all terms first");
  assert.match(app.html(), /按匹配度排序/);
}

async function main() {
  const figured = await start({ hash: "#/fanhan/2.3" });
  assert.doesNotMatch(figured.html(), /assets\/section-figures\//);
  await figured.navigate("#/fanhan/2.2");
  assert.doesNotMatch(figured.html(), /assets\/section-figures\//);
  await figured.navigate("#/fanhan/1.1");
  assert.doesNotMatch(figured.html(), /class="section-figures"/);
  await figured.navigate("#/fanhan/chapter-4");
  assert.doesNotMatch(figured.html(), /assets\/section-figures\//);
  await figured.navigate("#/fanhan");
  const fanhanGallery = figured.element("#bh-figures").innerHTML;
  assert.ok(fanhanGallery.indexOf("/fanhan-1.1.webp") < fanhanGallery.indexOf("/fanhan-1.webp"));
  assert.match(fanhanGallery, /class="figure-section-link" href="#\/fanhan\/1\.6"/);
  assert.match(fanhanGallery, /class="bh-figure-supplement"/);
  assert.match(fanhanGallery, /assets\/section-figures\/fanhan-3\.1\.webp/);
  assert.match(fanhanGallery, /class="figure-section-link" href="#\/fanhan\/4\.6"/);
  assert.match(fanhanGallery, /loading="lazy"/);
  await figured.navigate("#/gailv");
  const probabilityGallery = figured.element("#bh-figures").innerHTML;
  const probabilitySections = [...probabilityGallery.matchAll(/class="figure-section-link" href="#\/gailv\/([\d.]+)"/g)]
    .map(([, id]) => id);
  const probabilityBook = readJSON("books.json").books.find(({ id }) => id === "gailv");
  assert.deepEqual(probabilitySections, probabilityBook.chapters.flatMap(({ sections }) => sections.map(({ id }) => id)));
  for (const id of probabilitySections) {
    assert.ok(fs.statSync(path.join(site, "assets/section-figures", `gailv-${id}.webp`)).size < 60000);
  }
  for (const bookId of ["shibian", "gaodai"]) {
    const request = `data/${bookId}-figures.json?v=1`;
    await figured.navigate(`#/${bookId}/1.1`);
    assert.ok(!figured.requests.includes(request));
    await figured.navigate(`#/${bookId}`);
    assert.equal(figured.requests.filter(url => url === request).length, 1);
    const gallery = figured.element("#bh-figures").innerHTML;
    const links = [...gallery.matchAll(/class="figure-section-link" href="([^"]+)"/g)].map(([, href]) => href);
    const book = readJSON("books.json").books.find(({ id }) => id === bookId);
    const ids = book.chapters.flatMap(({ sections }) => sections.map(({ id }) => id));
    assert.deepEqual(links, ids.map(id => `#/${bookId}/${id}`));
    assert.ok((gallery.match(/loading="lazy"/g) || []).length >= ids.length);
    for (const id of ids) {
      assert.ok(fs.statSync(path.join(site, "assets/section-figures", `${bookId}-${id}.webp`)).size < 40000);
    }
  }
  const preferences = new Map([["fduMath.decoration.noStars", "off"]]);
  const decor = await start({ storage: preferences });
  assert.equal(decor.element('[data-decoration="noStars"]').checked, false);
  assert.equal(decor.document.documentElement.dataset.noStars, "");
  const fogControl = decor.element('[data-decoration="noFog"]');
  assert.equal(fogControl.checked, true);
  fogControl.checked = false;
  fogControl.events.change();
  assert.equal(preferences.get("fduMath.decoration.noFog"), "off");
  assert.equal(decor.document.documentElement.dataset.noFog, "");
  assert.equal(decor.document.documentElement.dataset.noFogArt, undefined);
  const lightStyle = new Map();
  const light = {
    isConnected: true,
    parentElement: { querySelector: () => ({ children: [
      { offsetTop: 100, offsetHeight: 100 },
      { offsetTop: 200, offsetHeight: 100 },
    ] }) },
    style: { setProperty: (name, value) => lightStyle.set(name, value) },
  };
  let now = 0;
  let tick;
  const document = {
    hidden: false,
    addEventListener: (_type, listener) => { document.visibility = listener; },
    removeEventListener: () => {},
  };
  const lightCode = source.slice(source.indexOf("  function startExerciseLight("), source.indexOf("  function renderChapterPractice("));
  vm.runInNewContext(`let stopExerciseLight; ${lightCode} startExerciseLight();`, {
    $: () => light, document, window: {}, performance: { now: () => now },
    setInterval: (callback) => { tick = callback; }, clearInterval: () => { tick = null; },
  });
  assert.equal(lightStyle.get("--exercise-light-y"), "114px");
  const firstHue = lightStyle.get("--exercise-light-hue");
  const firstEdge = Number(lightStyle.get("--exercise-edge-strength"));
  assert.ok(Number(firstHue) >= 0 && Number(firstHue) < 360);
  now = 90000;
  tick();
  assert.equal(lightStyle.get("--exercise-light-y"), "150px");
  assert.equal(lightStyle.get("--exercise-light-hue"), firstHue);
  document.hidden = true;
  document.visibility();
  assert.equal(tick, null);
  now += 250000;
  document.hidden = false;
  document.visibility();
  assert.equal(lightStyle.get("--exercise-light-y"), "150px");
  now += 80000;
  tick();
  assert.ok(Number(lightStyle.get("--exercise-edge-strength")) > firstEdge);
  now += 10000;
  tick();
  assert.equal(lightStyle.get("--exercise-light-y"), "214px");
  assert.notEqual(lightStyle.get("--exercise-light-hue"), firstHue);
  assert.equal(Number(lightStyle.get("--exercise-edge-strength")), firstEdge);
  checkTouchReadingFog();
  await checkReadingScene();
  await checkSearchBookPriority();
  const paged = await start({ hash: "#/search/习题" });
  const hitLinks = () => [...paged.html().matchAll(/class="hit" href="([^"]+)"/g)].map(match => match[1]);
  const firstHits = hitLinks();
  assert.equal(firstHits.length, 40);
  const nextHits = new Element();
  nextHits.dataset.searchPage = "1";
  nextHits.closest = (selector) => selector === "[data-search-page]" ? nextHits : null;
  const loaded = paged.requests.length;
  for (let i = 0; i < 5; i++) await paged.document.events.click({ target: nextHits });
  assert.equal(hitLinks().length, 40);
  assert.ok(!hitLinks().some(link => firstHits.includes(link)));
  assert.match(paged.html(), /201–240 条/);
  assert.equal(paged.requests.length, loaded);
  paged.element("#search-page-size").onchange({ target: { value: "20" } });
  assert.equal(hitLinks().length, 20);
  assert.match(paged.html(), /201–220 条/);
  const gallery = readJSON("book-figures.json");
  const catalogIds = new Set(bookData.books.map((book) => book.id));
  for (const [id, figures] of Object.entries(gallery)) {
    assert.ok(catalogIds.has(id), `Unknown book in illustration gallery: ${id}`);
    assert.ok(Array.isArray(figures) && figures.length, `Empty illustration gallery: ${id}`);
    for (const [index, pair] of figures.entries()) {
      assert.ok(pair.title.trim() && pair.description.trim());
      const byteBudget = id === "fanhan" ? 52000 : 25000;
      assert.ok(fs.statSync(path.join(site, "assets/book-figures", `${id}-${index+1}.webp`)).size < byteBudget);
    }
  }
  const appearanceHTML = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
  const bookIds = bookData.books.map((book) => book.id);
  assert.equal(bookIds.indexOf("gailv") + 1, bookIds.indexOf("shibian"));
  assert.equal(bookIds.indexOf("tongji") + 1, bookIds.indexOf("fanhan"));
  assert.equal(bookData.books.find((book) => book.id === "shufen").short, "陈纪修");
  assert.match(appearanceHTML, /id="reading-scene"[^>]*\bfetchpriority="low"[^>]*\bhidden/);
  assert.doesNotMatch(appearanceHTML, /id="reading-scene"[^>]*\bsrc=/);
  assert.ok(!/data-accent-opt|class="swatch"/.test(appearanceHTML), 'Retired accent controls must not appear');
  const legacyPalette = await start({search:'?accent=plum&theme=dark'});
  assert.equal(legacyPalette.document.documentElement.dataset.theme, 'dark');
  assert.equal(legacyPalette.document.documentElement.dataset.accent, undefined,
    'Old accent parameters must not re-enable retired palettes');
  assert.equal(ready.length, 24, "Expected all 24 exercise groups in Functional Analysis");
  assert.equal(ready.reduce((sum, section) => sum + section.exercises.count, 0), 315);
  assert.equal(readJSON("search.json").filter((entry) => entry[0] === 'fanhan' && entry[3] === '习题').length, 315);
  for (const [id, count] of [["C", 5], ["D", 3], ["E", 11]]) {
    assert.equal(records[id].status, "ready");
    assert.equal(records[id].count, count);
  }
  for (const section of ready) {
    const record = records[section.id];
    assert.equal(record.count, section.exercises.count);
    assert.equal(record.pages, section.exercises.pages);
    assert.equal(record.items.length, record.count);
    assert.ok(!('scans' in record));
    for (const item of record.items) {
      assert.ok(item.src && item.html && item.page > 0);
      assert.ok(!/assets\/exercises|<img|pdf_page/.test(item.src));
    }
  }

  const app = await start();
  assert.match(app.element('#toc').innerHTML, /class="toc-section-row"><a[\s\S]*?href="#\/fanhan\/1\.1"[\s\S]*?<\/a><a class="sec-link toc-exercises toc-exercises-inline"/,
    'Section exercises must be a sibling link beside the section title');
  assert.match(app.html(), /class="exercise-items"/);
  assert.match(app.html(), /class="exercise-paper"/);
  assert.match(app.html(), /class="recall-draft">默写板<textarea rows="3"/);
  const exerciseSearch = app.html().match(/class="item-search" href="([^"]+)"/);
  assert.ok(exerciseSearch);
  const searchURL = new URL(exerciseSearch[1]);
  assert.equal(searchURL.origin + searchURL.pathname, "https://www.google.com/search");
  assert.ok(searchURL.searchParams.get("q").length > 10);
  assert.doesNotMatch(app.html(), /data-src-toggle/);
  assert.match(app.html(), /data-copy-src=/);
  const imgSrcs = [...app.html().matchAll(/<img[^>]+src="([^"]*)"/g)].map((m) => m[1]);
  assert.ok(imgSrcs.every((src) => src.startsWith("assets/authors/")), "Only author avatars may appear on exercise pages");
  assert.ok(!/查看原图|扫描图/.test(app.html()));
  assert.match(app.html(), /class="sec-body"/);
  assert.match(app.html(), /class="sec-avatar"/, "Exercise pages must show the same author avatar as section pages");
  assert.ok(app.document.body.classList.contains("exercise-mode"));
  assert.ok(app.modes.every((el) => el.disabled === (el.dataset.mode !== "random")) && app.src.disabled);
  assert.deepEqual(app.requests, ["data/books.json", "data/fanhan-exercises.json"]);
  await app.key("r");
  assert.match(app.html(), /class="random-paper"/);
  await app.navigate("#/fanhan/1.1/exercises/p9");
  assert.ok(app.jumps.some((id) => id.startsWith("i-fanhan-1.1/exercises-")));
  await app.navigate("#/fanhan/1.1/exercises/习题-2");
  assert.ok(app.jumps.includes("i-fanhan-1.1/exercises-习题-2"));

  for (const section of ready) {
    await app.navigate(`#/fanhan/${section.id}/exercises`);
    assert.equal((app.html().match(/class="item(?:\s|")/g) || []).length, records[section.id].items.length);
    assert.ok(app.document.body.classList.contains("exercise-mode"));
  }
  assert.equal(app.requests.filter((url) => url === "data/fanhan-exercises.json").length, 1);

  await app.navigate("#/fanhan/A/exercises");
  assert.match(app.html(), /\u5df2\u6838\u5bf9\u539f\u4e66/);
  const hasUnrecordedExercises = ({ exercises }) =>
    exercises.status === "unrecorded" && !exercises.chapter_id;
  const unrecordedBook = bookData.books.find((book) => book.chapters.some((chapter) =>
    chapter.sections.some(hasUnrecordedExercises)));
  const unrecorded = unrecordedBook.chapters.flatMap((chapter) => chapter.sections)
    .find(hasUnrecordedExercises);
  await app.navigate(`#/${unrecordedBook.id}/${unrecorded.id}/exercises`);
  assert.match(app.html(), /\u5c1a\u672a\u5f55\u5165/);
  assert.ok(!app.requests.includes(`data/${unrecordedBook.id}-exercises.json`));

  await app.navigate("#/fanhan/1.1/exercises");
  const searchEntry = readJSON("search.json").find((entry) => entry[0] === "fanhan" && entry[5]);
  await app.search(searchEntry[5]);
  assert.ok(app.requests.includes("data/search/fanhan.json"),
    "Searching from a book should load that book's search index first");
  assert.match(app.html(), /class="hit"/);
  assert.match(app.html(), /data-copy-search/);
  await app.copySearch();
  assert.ok(app.clipboard.at(-1).startsWith("# 搜索："), "Copy all search must include a Markdown header");
  assert.ok(app.clipboard.at(-1).includes(searchEntry[5].slice(0, 8)), "Copy all search must include hit titles");
  assert.ok(!app.document.body.classList.contains("exercise-mode"));
  assert.ok(app.modes.every((el) => !el.disabled) && !app.src.disabled);
  await app.search("");
  assert.match(app.html(), /class="exercise-items"/);
  assert.ok(app.document.body.classList.contains("exercise-mode"));
  await app.search(searchEntry[5]);
  await app.navigate(`#/${searchEntry[0]}/${searchEntry[1]}/${searchEntry[2]}`);
  assert.match(app.html(), /class="item/);
  assert.ok(app.html().includes("返回搜索"), "Section page opened from search must offer a way back");
  assert.ok(!app.document.body.classList.contains("exercise-mode"));
  await app.navigate(`#/search/${encodeURIComponent(searchEntry[5])}`);
  assert.match(app.html(), /class="hit"/);
  assert.ok(app.html().includes("data-copy-search"));
  await app.navigate("#/fanhan/1.1");
  assert.match(app.html(), /class="section-tabs"/);
  assert.match(app.html(), /class="item/);
  await app.navigate("#/fanhan");
  assert.match(app.html(), /开始做题/);
  assert.match(app.html(), /全书一览/);
  assert.doesNotMatch(app.html(), /class="bh-secs"/);
  assert.match(app.element("#bh-resources").innerHTML, /泛函分析课件/);
  const overview = app.html().match(/<section class="bh-contents"[\s\S]*?<\/section>/)[0];
  for (const chapter of fanhan.chapters) {
    const href = `#/fanhan/chapter-${chapter.no}`;
    assert.ok(overview.includes(`href="${href}"`));
    if (chapter.sections.some((sec) => sec.exercises.status === "ready")) {
      assert.ok(overview.includes(`href="${href}/exercises"`));
    }
  }
  const figuresHTML = app.element("#bh-figures").innerHTML;
  for (let index = 1; index <= 5; index++) {
    assert.ok(figuresHTML.includes(`assets/book-figures/fanhan-${index}.webp?v=2" loading="lazy"`));
  }
  assert.match(figuresHTML, /谱点的累积方向/);
  assert.match(figuresHTML, /Volterra/);
  assert.equal((figuresHTML.match(/class="bh-motif-sample"/g) || []).length, 16);
  assert.ok(figuresHTML.indexOf("条目雾面素材") > figuresHTML.indexOf("fanhan-5.webp"));

  // Regression: the prior card preference must not render a lightweight,
  // empty exercise section after searching and pressing Escape outside input.
  const cardApp = await start({ search: "?mode=card" });
  await cardApp.search(searchEntry[5]);
  await cardApp.key("Escape");
  assert.ok(!/class="empty"/.test(cardApp.html()),
    "Escape after searching from exercises rendered an empty statement section (current.items was empty)");

  const timerApp = await start({ hash: "#/fanhan/1.1", search: "?mode=card" });
  assert.match(timerApp.timing.key, /^card\/fanhan\/1\.1\//);
  assert.match(timerApp.html(), /<article[^>]*data-reading-fog tabindex="0"/);
  assert.doesNotMatch(timerApp.html(), /data-foldable|fold-hint/);
  assert.match(appearanceHTML, /id="study-timer"/);
  assert.doesNotMatch(timerApp.html(), /data-card-timer/);
  await timerApp.navigate("#/fanhan/1.1/exercises");
  assert.equal(timerApp.timing.key, "exercises/fanhan/1.1");
  await timerApp.navigate("#/");
  assert.equal(timerApp.timing.key, null);

  // 多选复制：开启多选 → 选一条 → 复制选中。
  const pickApp = await start({ hash: "#/fanhan/1.1" });
  const fanhanData = readJSON("fanhan.json");
  const firstItem = fanhanData.chapters
    .flatMap((chapter) => chapter.sections)
    .find((section) => section.id === "1.1").items[0];
  const firstKey = `fanhan/1.1/${firstItem.anchor}`;
  assert.ok(pickApp.html().includes(`data-pick="${firstKey}"`));
  assert.doesNotMatch(pickApp.html(), /data-select-mode/);
  const pickBtn = new Element(); pickBtn.dataset.pick = firstKey; pickBtn.dataset.pickSection = "1.1";
  pickBtn.closest = (selector) => selector === "[data-pick]" ? pickBtn : null;
  await pickApp.document.events.click({ target: pickBtn });
  await settle();
  assert.equal(pickApp.element("[data-pick-count]").textContent, "1");
  assert.equal(pickApp.element("[data-pick-bar]").hidden, false);
  const pickCopy = new Element(); pickCopy.dataset.pickCopy = "";
  pickCopy.closest = (selector) => selector === "[data-pick-copy]" ? pickCopy : null;
  await pickApp.document.events.click({ target: pickCopy });
  await settle();
  assert.ok(pickApp.clipboard.at(-1).startsWith("### "), "Multi-select copy must include item headings");
  assert.ok(pickApp.clipboard.at(-1).includes(firstItem.title || firstItem.type));

  // 习题页也接同一套多选复制。
  const exPickApp = await start({ hash: "#/gailv/chapter-4/exercises" });
  const exItem = readJSON("gailv-exercises.json").sections["chapter-4"].items[0];
  const exKey = `gailv/chapter-4/exercises/${exItem.anchor}`;
  const exPick = new Element(); exPick.dataset.pick = exKey;
  exPick.closest = (selector) => selector === "[data-pick]" ? exPick : null;
  await exPickApp.document.events.click({ target: exPick });
  const exCopy = new Element(); exCopy.dataset.pickCopy = "";
  exCopy.closest = (selector) => selector === "[data-pick-copy]" ? exCopy : null;
  await exPickApp.document.events.click({ target: exCopy });
  await settle();
  assert.ok(exPickApp.clipboard.at(-1).startsWith("### 习题"), "Exercise pages must support multi-select copy");
  await exPickApp.document.events.click({ target: exPick });
  assert.equal(exPickApp.element("[data-pick-count]").textContent, "0");
  assert.equal(exPickApp.element("[data-pick-bar]").hidden, true);
  await exPickApp.document.events.click({ target: exPick });
  await exPickApp.document.events.click({ target: exCopy });
  assert.equal(exPickApp.clipboard.length, 2, "Copy must still work after deselecting and reselecting");
  assert.equal(exPickApp.clipboard[1], exPickApp.clipboard[0]);

  // 拆到小节后，“题号”仍列整章题目，并默认展开。
  const qApp = await start({ hash: "#/gailv/1.3/exercises" });
  assert.match(qApp.html(), /class="question-jump" open/);
  const qLinks = qApp.html().match(/class="exercise-question-links"[\s\S]*?<\/nav>/)[0];
  assert.equal((qLinks.match(/<a /g) || []).length, 33, "Question number row must cover the whole chapter");

  const exerciseHit = readJSON("search.json").find((entry) => entry[3] === "习题" && entry[5]);
  assert.ok(exerciseHit, 'Exercises must be searchable');
  await app.search(exerciseHit[5]);
  assert.ok(app.html().includes(`href="#/${exerciseHit[0]}/${exerciseHit[1]}/${exerciseHit[2]}"`),
    'Searching an exercise title should link to its independent exercise page');
  await app.navigate(`#/${exerciseHit[0]}/${exerciseHit[1]}/${exerciseHit[2]}`);
  assert.match(app.html(), /class="exercise-items"/);
  assert.ok(app.jumps.some((id) => id.endsWith(exerciseHit[2].split('/').pop())));
  // A saved round covers the whole book and can be reopened at the same group.
  const storage = new Map();
  const randomOptions = { hash: "#/fanhan/1.1", search: "?mode=random", random: 0.999, storage };
  const randomApp = await start(randomOptions);
  assert.match(randomApp.html(), /class="random-paper"/);
  assert.match(randomApp.html(), /<h1 class="section-title">随机自测<\/h1>/);
  assert.match(randomApp.html(), /本书共 \d+ 个条目（含 315 道习题）/);
  assert.match(randomApp.html(), /id="random-count"[^>]*value="10"/);
  assert.match(randomApp.html(), /id="again"[^>]*>抽一套<\/button>/);
  assert.match(randomApp.html(), /id="random-pool-count"[^>]*>可选 454 条<\/span>/);
  const typeBoxes = () => [...randomApp.html().matchAll(/<input type="checkbox" id="(random-type-\d+)" value="([^"]+)"( checked)?>/g)]
    .map((match) => ({ selector: `#${match[1]}`, type: match[2], checked: Boolean(match[3]) }));
  const renderedTypes = () => [...randomApp.html().matchAll(/data-type="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(typeBoxes().map((box) => box.type).slice(0, 2), ["定理", "习题"]);
  assert.deepEqual(typeBoxes().filter((box) => box.checked).map((box) => box.type), ["定理", "习题"]);
  assert.doesNotMatch(randomApp.html(), /id="random-multi"[^>]*checked/);
  assert.ok(randomApp.requests.includes("data/fanhan-exercises.json"));
  const storageKey = "fa.randomGroups.v1.fanhan";
  const drawnKeys = (app = randomApp) => [...app.html().matchAll(/data-key="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(drawnKeys(), []);
  assert.equal(storage.has(storageKey), false, "Entering the mode must not reshuffle");
  const draw = async (n, app = randomApp) => {
    app.element("#random-count").valueAsNumber = n;
    await app.element("#random-draw").onsubmit({ preventDefault() {} });
  };
  const jumpGroup = async (n, app = randomApp) => {
    app.element("#random-group-number").valueAsNumber = n;
    await app.element("#random-group").onsubmit({ preventDefault() {} });
  };
  const poolSize = fanhan.count + fanhan.exercise_count;
  // Default: one light paper, drawn only from 定理 and 习题.
  await draw(10);
  assert.match(randomApp.html(), /id="again"[^>]*>重新抽一套<\/button>/);
  assert.doesNotMatch(randomApp.html(), /id="random-walk"/);
  const singleRound = JSON.parse(storage.get(storageKey));
  assert.equal(singleRound.keys.length, 10);
  assert.equal(singleRound.size, 10);
  assert.equal(singleRound.single, true);
  assert.deepEqual(singleRound.types, ["定理", "习题"]);
  assert.deepEqual(drawnKeys(), singleRound.keys);
  assert.equal(new Set(singleRound.keys).size, 10);
  assert.ok(renderedTypes().length === 10 && renderedTypes().every((type) => type === "定理" || type === "习题"));
  const reopenedSingle = await start(randomOptions);
  assert.match(reopenedSingle.html(), /id="again"[^>]*>重新抽一套<\/button>/);
  assert.deepEqual(drawnKeys(reopenedSingle), singleRound.keys);
  // Narrowing the type filter draws from the remaining types only.
  randomApp.element(typeBoxes().find((box) => box.type === "习题").selector).checked = false;
  await draw(5);
  const onlyTheory = JSON.parse(storage.get(storageKey));
  assert.equal(onlyTheory.keys.length, 5);
  assert.deepEqual(onlyTheory.types, ["定理"]);
  assert.ok(renderedTypes().every((type) => type === "定理"));
  assert.match(randomApp.html(), /id="random-pool-count"[^>]*>可选 139 条<\/span>/);
  // Opt into multiple papers over every type for the rest of the flow.
  for (const box of typeBoxes()) randomApp.element(box.selector).checked = true;
  randomApp.element("#random-multi").checked = true;
  await draw(10);
  assert.match(randomApp.html(), /id="again"[^>]*>重新分试卷<\/button>/);
  assert.match(randomApp.html(), /<h1 class="section-title">第 1 卷<\/h1>/);
  assert.match(randomApp.html(), /class="sr-src book-entry-source" href="#\/fanhan\//);
  const round = JSON.parse(storage.get(storageKey));
  assert.equal(round.keys.length, poolSize);
  assert.equal(new Set(round.keys).size, poolSize);
  assert.equal(round.keys.filter((key) => key.includes("/exercises/")).length, fanhan.exercise_count);
  assert.deepEqual(drawnKeys(), round.keys.slice(0, 10));
  assert.match(randomApp.html(), /<ol class="random-items"/);
  assert.deepEqual([...randomApp.html().matchAll(/class="random-number" aria-hidden="true">(\d+)\.<\/span>/g)]
    .map((match) => Number(match[1])), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.match(randomApp.html(), /class="stmt hidden-stmt"/);
  await randomApp.key("ArrowLeft");
  assert.deepEqual(drawnKeys(), round.keys.slice(0, 10));
  await randomApp.key("ArrowRight");
  assert.deepEqual(drawnKeys(), round.keys.slice(10, 20));
  assert.match(randomApp.html(), /<h1 class="section-title">第 2 卷<\/h1>/);
  await randomApp.key("r");
  assert.deepEqual(drawnKeys(), round.keys.slice(10, 20), "Entering random again must keep the current group");
  const reopened = await start(randomOptions);
  assert.deepEqual(drawnKeys(reopened), drawnKeys());
  await reopened.key("k");
  assert.deepEqual(drawnKeys(reopened), round.keys.slice(0, 10));
  const exerciseGroup = Math.floor(round.keys.findIndex((key) => key.includes("/exercises/")) / 10) + 1;
  await jumpGroup(exerciseGroup);
  assert.match(randomApp.html(), /data-type="习题"/);
  assert.equal(randomApp.element("#copy-btn").textContent, "复制本卷");
  randomApp.element("#copy-btn").onclick();
  assert.equal(randomApp.clipboard.at(-1).split("\n").filter((line) => line.startsWith("### ")).length, 10);
  assert.match(randomApp.clipboard.at(-1), /泛函分析 · /);
  const finalGroup = Math.ceil(poolSize / 10);
  await jumpGroup(finalGroup);
  assert.deepEqual(drawnKeys(), round.keys.slice((finalGroup - 1) * 10));
  await randomApp.key("ArrowRight");
  assert.deepEqual(drawnKeys(), round.keys.slice((finalGroup - 1) * 10));

  const clock = studyClock();
  const walkStorage = new Map([[storageKey, JSON.stringify({ ...round, page: 0 })]]);
  const walkApp = await start({ hash: "#/fanhan/random", random: 0, storage: walkStorage, clock });
  const visibilityListeners = walkApp.document.listeners.visibilitychange.length;
  const walk = () => walkApp.element("#random-walk").onclick();
  assert.equal(clock.pending(), 0, "Automatic turns must be opt-in");
  walk();
  await walkApp.navigate("#/fanhan/random"); // The second routing notification must keep the current view alive.
  assert.equal(clock.pending(), 1);
  walkApp.document.activeElement = { matches: () => true };
  clock.advance(30000);
  assert.deepEqual(drawnKeys(walkApp), round.keys.slice(0, 10), "Typing must suspend turns");
  walkApp.document.activeElement = null;
  walkApp.window.scrollY = 240;
  clock.advance(5000);
  assert.deepEqual(drawnKeys(walkApp), round.keys.slice(10, 20));
  assert.equal(JSON.parse(walkStorage.get(storageKey)).page, 0, "Automatic turns must preserve the saved page");
  assert.match(walkApp.html(), /回到第 1 卷/);
  walkApp.element("#random-walk-back").onclick();
  assert.equal(walkApp.window.scrollY, 240);
  await jumpGroup(2, walkApp);
  await jumpGroup(3, walkApp);
  clock.advance(30000);
  assert.deepEqual(drawnKeys(walkApp), round.keys.slice(0, 10), "Earlier papers can return after intervening papers");
  assert.equal(JSON.parse(walkStorage.get(storageKey)).page, 2);
  walkApp.document.hidden = true;
  await walkApp.document.events.visibilitychange();
  assert.equal(clock.pending(), 0);
  clock.advance(60000);
  assert.deepEqual(drawnKeys(walkApp), round.keys.slice(0, 10));
  walkApp.document.hidden = false;
  await walkApp.document.events.visibilitychange();
  assert.equal(clock.pending(), 1);
  walk();
  assert.equal(clock.pending(), 0);
  walk();
  await walkApp.navigate("#/fanhan/1.1");
  assert.equal(clock.pending(), 0, "Leaving the route must clear the walk timer");
  assert.equal(walkApp.document.listeners.visibilitychange.length, visibilityListeners);
  clock.advance(60000);
  assert.doesNotMatch(walkApp.html(), /class="random-paper"/);

  // A grouping saved before type/multi fields existed keeps its all-type papers.
  const legacyStorage = new Map([[storageKey, JSON.stringify({ keys: round.keys, size: round.size, page: 0 })]]);
  const legacyApp = await start({ hash: "#/fanhan/random", random: 0.999, storage: legacyStorage });
  assert.match(legacyApp.html(), /id="again"[^>]*>重新分试卷<\/button>/);
  assert.deepEqual(drawnKeys(legacyApp), round.keys.slice(0, 10));
  const legacyChecks = legacyApp.html().match(/id="random-type-\d+"/g) || [];
  assert.ok(legacyChecks.length > 0
    && (legacyApp.html().match(/<input type="checkbox" id="random-type-\d+" value="[^"]+" checked>/g) || []).length === legacyChecks.length);

  const explore = await start({ hash: "#/gailv/1.2", random: 0 });
  assert.match(explore.html(), /随机题 · 第2章/);
  assert.ok(!explore.requests.includes("data/gailv-exercises.json"));
  explore.window.scrollY = 420;
  await explore.element("#reading-draw").onclick();
  assert.match(explore.location.hash, /^#\/gailv\/2\.1\/exercises\/.+/);
  await explore.navigate(explore.location.hash);
  assert.match(explore.html(), /class="reading-return" href="#\/gailv\/1\.2"/);
  assert.ok(explore.jumps.length > 0, "The random entry must scroll to the chosen exercise");
  await explore.navigate("#/gailv/1.2");
  assert.equal(explore.window.scrollY, 420);
  assert.match(explore.html(), /随机题 · 第3章/);
  assert.equal(explore.requests.filter((url) => url === "data/gailv-exercises.json").length, 1);

  const readingClock = studyClock();
  const readingApp = await start({ hash: "#/fanhan/1.1", clock: readingClock });
  assert.match(readingApp.html(), /data-reading-section/);
  assert.match(readingApp.html(), /class="recall-draft">默写板<textarea rows="3"/);
  assert.match(readingApp.html(), /class="item-search" href="https:\/\/www\.google\.com\/search\?q=/);
  assert.doesNotMatch(readingApp.html(), /data-src-toggle/);
  assert.doesNotMatch(randomApp.html(), /data-reading-section/);
  const sectionItems = readJSON("fanhan.json").chapters[0].sections[0].items;
  const coveredTypes = [...readingApp.html().matchAll(/<article[^>]*data-reading-fog tabindex="0"[^>]*data-type="([^"]+)"/g)]
    .map((match) => match[1]);
  assert.deepEqual(coveredTypes, sectionItems.map((item) => item.type));
  assert.ok(coveredTypes.includes("定义"));
  const fogStyles = () => [...readingApp.html().matchAll(/--fog-hue:(\d+);--fog-x:(\d+%);--fog-y:(\d+%);--fog-width:(\d+%);--fog-height:(\d+px)/g)]
    .map((match) => match.slice(1));
  const styles = fogStyles();
  assert.equal(styles.length, coveredTypes.length);
  const shapes = [...readingApp.html().matchAll(/data-fog-shape="([0-3])"/g)].map((match) => match[1]);
  assert.equal(shapes.length, coveredTypes.length);
  assert.ok(new Set(shapes).size >= 3, "Neighboring entries vary the glow outline");
  assert.ok(styles.every((style) => parseInt(style[4], 10) >= 42));
  for (const property of [0, 1, 2, 3, 4]) {
    assert.ok(new Set(styles.map((style) => style[property])).size >= 3);
  }
  const motifs = () => [...readingApp.html().matchAll(/data-fog-fractal="(\d+)"/g)].map((match) => Number(match[1]));
  const variants = motifs();
  assert.ok(variants.some((variant) => variant < 29), "Reading should still draw from the previous shared motifs");
  assert.ok(variants.some((variant) => variant >= 136) && variants.every((variant) => variant < 152));
  assert.ok(variants.length > styles.length / 2 && variants.length < styles.length, "Motifs should outnumber regular spots");
  const heights = styles.map(([, , y]) => parseInt(y, 10));
  assert.ok(heights.some((height) => height <= 30));
  assert.ok(heights.some((height) => height >= 40 && height <= 60));
  assert.ok(heights.some((height) => height >= 70), "Highlights should reach the lower part of the entries");
  await readingApp.navigate("#/fanhan/1.1");
  assert.deepEqual(fogStyles(), styles, "Rendering the same items must preserve their highlights");
  assert.deepEqual(motifs(), variants, "Rendering the same items must preserve their motif selections");
  assert.doesNotMatch(readingApp.html(), /data-foldable|fold-hint/);
  const reveal = readingApp.element("#reveal-reading");
  reveal.closest = (selector) => selector === "button" || selector === "#reveal-reading" ? reveal : null;
  const revealed = () => readingApp.element("#view").classList.contains("reading-unveiled");
  const readingHTML = readingApp.html();
  await readingApp.document.events.click({ target: reveal });
  assert.equal(reveal.getAttribute("aria-pressed"), "true");
  assert.ok(revealed());
  assert.equal(readingApp.html(), readingHTML, "Revealing a section must avoid rebuilding the reading page");
  await readingApp.navigate("#/fanhan/3.1");
  assert.match(readingApp.html(), /class="prose" data-reading-fog[^>]*><div class="prose-content">/);
  assert.ok(!revealed(), "The next section defaults to covered");
  await readingApp.navigate("#/fanhan/1.1");
  readingClock.advance(89999);
  assert.ok(revealed());
  readingClock.advance(1);
  assert.ok(!revealed(), "The section is covered again at 90 seconds");
  assert.equal(reveal.getAttribute("aria-pressed"), "false");
  await readingApp.document.events.click({ target: reveal });
  await readingApp.document.events.click({ target: reveal });
  assert.ok(!revealed());
  assert.equal(readingClock.pending(), 0, "Covering a section early cancels the timer");
  const focusedFog = new Element();
  focusedFog.closest = (selector) => selector === "[data-reading-fog]" ? focusedFog : null;
  focusedFog.matches = () => false;
  await readingApp.key(" ", { target: focusedFog });
  assert.ok(focusedFog.classList.contains("reading-fog-pinned"));
  await readingApp.key(" ", { target: focusedFog });
  assert.ok(!focusedFog.classList.contains("reading-fog-pinned"));
  assert.doesNotMatch(app.html(), /data-reading-fog/);
  assert.doesNotMatch(randomApp.html(), /data-reading-fog/);
  let selectIndexBook;
  const indexApp = await start({
    hash: "#/index/fanhan",
    async mountStudyIndex({ card, rendered, onBook, onPage }, view) {
      const exercise = records["1.1"].items[0];
      const key = `fanhan/1.1/exercises/${exercise.anchor}`;
      selectIndexBook = onBook;
      onBook("fanhan");
      view.innerHTML = await card({ key, item: exercise });
      rendered();
      onPage([key]);
    },
  });
  assert.match(indexApp.html(), /<article[^>]*data-reading-fog[^>]*data-type="习题"/);
  assert.equal(indexApp.element("#data-btn").href, "data/fanhan.md");
  selectIndexBook("gailv");
  assert.equal(indexApp.element("#data-btn").href, "data/gailv.md");
  selectIndexBook("");
  assert.equal(indexApp.element("#data-btn").href, "data/books.json");
  assert.doesNotMatch(indexApp.html(), /data-foldable|fold-hint/);
  await readingApp.key("ArrowRight");
  assert.equal(readingApp.location.hash, "#/fanhan/1.1/exercises");
  const batch = drawnKeys();
  for (const invalid of [0, 2.5, NaN, poolSize + 1]) await draw(invalid);
  assert.deepEqual(drawnKeys(), batch);
  await draw(12);
  const nextRound = JSON.parse(storage.get(storageKey));
  assert.equal(nextRound.size, 12);
  assert.equal(nextRound.page, 0);
  assert.deepEqual(drawnKeys(), nextRound.keys.slice(0, 12));
  // A stale tab can finish its current round without overwriting a new one.
  await reopened.key("ArrowRight");
  assert.deepEqual(JSON.parse(storage.get(storageKey)), nextRound);

  const changed = { ...nextRound, keys: ["fanhan/no-longer-present", ...nextRound.keys.slice(1)] };
  storage.set(storageKey, JSON.stringify(changed));
  const updated = await start(randomOptions);
  assert.deepEqual(drawnKeys(updated), changed.keys.slice(1, 12));
  assert.match(updated.html(), /本卷有 1 条已无法定位/);
  await updated.key("ArrowRight");
  assert.deepEqual(drawnKeys(updated), changed.keys.slice(12, 24));

  const gailvRandom = await start({ hash: "#/gailv/1.2", search: "?mode=random", random: 0.999, storage });
  assert.match(gailvRandom.html(), /（含 278 道习题）/);
  for (const match of gailvRandom.html().matchAll(/<input type="checkbox" id="(random-type-\d+)" value="[^"]+"/g)) {
    gailvRandom.element(`#${match[1]}`).checked = true;
  }
  gailvRandom.element("#random-multi").checked = true;
  await draw(10, gailvRandom);
  const gailvRound = JSON.parse(storage.get("fa.randomGroups.v1.gailv"));
  assert.ok(gailvRound.keys.some((key) => /^gailv\/chapter-\d+\/exercises\//.test(key)));
  assert.deepEqual(JSON.parse(storage.get(storageKey)).keys, changed.keys);
  await gailvRandom.navigate("#/gailv/1.3");
  assert.match(gailvRandom.html(), /class="section-tabs"/);
  assert.doesNotMatch(gailvRandom.html(), /class="random-paper"/);

  // Whole-book quick self-test page and the command entry (陈纪修 draft).
  await app.navigate("#/shufen/1.1");
  const selftestButton = app.element("#selftest-btn");
  assert.equal(selftestButton.hidden, false, "Books with a selftest expose the command");
  assert.equal(selftestButton.textContent, "全书快速自测");
  assert.equal(typeof selftestButton.onclick, "function");
  selftestButton.onclick();
  assert.equal(app.location.hash, "#/shufen/selftest");
  await app.navigate("#/shufen/selftest");
  assert.ok(app.requests.includes("data/shufen-selftest.json"));
  const selftestHtml = app.html();
  assert.match(selftestHtml, /<h1 class="section-title">全书快速自测<\/h1>/);
  assert.equal((selftestHtml.match(/class="selftest-block"/g) || []).length, 4);
  assert.equal((selftestHtml.match(/class="selftest-chapter"/g) || []).length, 64);
  for (const blockTitle of ["定义", "定理叙述", "例子", "习题"]) {
    assert.ok(selftestHtml.includes(`>${blockTitle}</h2>`), `selftest must include the ${blockTitle} block`);
  }
  assert.ok(selftestHtml.includes("第1章 集合与映射") && selftestHtml.includes("第16章 Fourier 级数"));
  assert.equal(app.element("#selftest-btn").hidden, true, "The command hides on the selftest page itself");
  await app.navigate("#/gaodai/1.1");
  assert.equal(app.element("#selftest-btn").hidden, true, "Books without a selftest hide the command");
  await app.navigate("#/fanhan/selftest");
  assert.equal((app.html().match(/class="selftest-chapter"/g) || []).length, 16);
  assert.ok(app.html().includes("第4章 谱理论初步"));
  await app.navigate("#/gailv/selftest");
  assert.equal((app.html().match(/class="selftest-chapter"/g) || []).length, 40);
  assert.ok(app.html().includes("第10章 单调类方法与条件期望"));

  await checkProbabilityChapters();
  const probabilityTotal = bookData.books.find((book) => book.id === "gailv").exercise_count;
  console.log(`PASS: Functional Analysis 315 questions; Probability ${probabilityTotal} questions in 10 chapters; exercise routes, search/copy, lazy loading, reading draws, timed paper walks, controls and card-mode regression.`);
}

async function checkProbabilityChapters() {
  const probability = bookData.books.find((book) => book.id === "gailv");
  const data = readJSON("gailv-exercises.json").sections;
  const chapters = probability.chapters.filter((chapter) => chapter.exercises && chapter.exercises.scope === "chapter");
  assert.equal(chapters.length, 10);
  assert.equal(fanhan.exercise_count, 315);
  const total = Object.values(data)
    .filter((record) => record.status === "ready")
    .reduce((sum, record) => sum + record.count, 0);
  assert.equal(probability.exercise_count, total);
  assert.equal(chapters.reduce((sum, chapter) => sum + chapter.exercises.groups.length, 0), 5);
  assert.equal(readJSON("search.json").filter((entry) => entry[0] === "gailv" && entry[3] === "习题").length, total);
  const bundle = fs.readFileSync(path.join(site, "data", "gailv.md"), "utf8");
  assert.ok(bundle.includes("# 概率论"), "Book bundle must start with the title");
  assert.ok(bundle.includes("**习题 1**"), "Book bundle must contain exercises");
  assert.ok(bundle.includes("## 第2章"), "Book bundle must keep chapter order");

  const app = await start({ hash: "#/gailv/chapter-4/exercises" });
  assert.deepEqual(app.requests, ["data/books.json", "data/gailv-exercises.json"]);
  const itemAnchors = () => Array.from(app.html().matchAll(/data-anchor="([^"]+)"/g), (match) => match[1]);
  for (const chapter of chapters) {
    const info = chapter.exercises;
    const record = data[info.id];
    assert.equal(record.count, info.count);
    assert.deepEqual(record.groups, info.groups);
    assert.equal(record.items.length, info.count);
    assert.ok(!chapter.sections.some((section) => section.id === info.id), "Chapter exercises must not create a fake statement section");
    for (const section of chapter.sections) {
      if (section.exercises.status === "ready") assert.ok(!section.exercises.chapter_id,
        "Section-level exercises must not fall back to the chapter page");
      else if (section.exercises.chapter_id) assert.equal(section.exercises.chapter_id, info.id);
    }
    const numbers = record.groups.flatMap((group) => group.numbers);
    assert.equal(new Set(numbers).size, record.count, "Each question must belong to exactly one topic");
    assert.deepEqual([...numbers].sort((a, b) => a - b), record.items.map((item) => parseInt(item.number, 10)));
    for (const group of record.groups) {
      if (!group.sections) {
        assert.equal(group.id, "mixed", "Only the unassigned comprehensive group may omit sections");
        continue;
      }
      assert.ok(group.sections.length, `${group.id} must link to at least one section`);
      for (const sid of group.sections) {
        assert.ok(chapter.sections.some((section) => section.id === sid), `${group.id} links to unknown section ${sid}`);
      }
    }

    // Entirely section-assigned chapters still expose an aggregate chapter page.
    if (info.status !== "ready") {
      for (const sec of chapter.sections) {
        if (sec.exercises.status !== "ready") continue;
        await app.navigate(`#/gailv/${sec.id}`);
        assert.ok(app.html().includes(`href="#/gailv/${sec.id}/exercises\"`));
        assert.ok(app.html().includes(`习题 ${sec.exercises.count} 题`));
        await app.navigate(`#/gailv/${sec.id}/exercises`);
        assert.equal(app.location.hash, `#/gailv/${sec.id}/exercises`);
        assert.equal(itemAnchors().length, sec.exercises.count);
      }
      continue;
    }

    await app.navigate(`#/gailv/${info.id}/exercises`);
    assert.match(app.html(), /章习题<\/h1>/);
    assert.match(app.html(), /class="exercise-paper"/);
    const all = [...chapter.sections.flatMap((sec) => data[sec.id]?.items || []), ...record.items]
      .sort((a, b) => a.page - b.page || parseInt(a.number, 10) - parseInt(b.number, 10));
    assert.deepEqual(itemAnchors(), all.slice(0, 12).map((it) => it.anchor));
    while (!app.element("#chapter-more").hidden) app.element("#chapter-more").onclick();
    assert.deepEqual(itemAnchors(), all.map((item) => item.anchor));
    assert.equal((app.html().match(/class="exercise-section-heading"/g) || []).length,
      chapter.sections.filter((sec) => sec.exercises.status === "ready").length);
    if (info.mixed) assert.match(app.html(), /class="item revealed comprehensive-exercise"/);
    const jumpId = `i-gailv-${info.id}/exercises-${record.items.at(-1).anchor}`;
    await app.navigate(`#/gailv/${info.id}/exercises/${info.id}~${record.items.at(-1).anchor}`);
    assert.ok(app.jumps.includes(jumpId), "A shared chapter question link mounts its target before scrolling");
    for (const [i, group] of record.groups.entries()) {
      await app.navigate(`#/gailv/${info.id}/exercises/topic-${group.id}`);
      const expected = record.items.filter((item) => group.numbers.includes(parseInt(item.number, 10)));
      assert.equal(expected.length, group.count);
      assert.deepEqual(itemAnchors(), expected.map((item) => item.anchor));
      assert.ok(app.html().includes(`第${chapter.no}章 · ${group.title} · 习题`));
      assert.match(app.html(), /class="exercise-paper"/);
      assert.equal((app.html().match(/class="in-topic"/g) || []).length, group.count);
      for (const item of record.items) assert.ok(app.html().includes(`/exercises/${item.anchor}\"`), "All chapter question numbers remain navigable");
      assert.ok(app.html().includes(`href="#/gailv/${info.id}\">返回本章`));
      if (i) assert.ok(app.html().includes(`/exercises/topic-${record.groups[i - 1].id}\"`));
      if (i + 1 < record.groups.length) assert.ok(app.html().includes(`/exercises/topic-${record.groups[i + 1].id}\"`));
    }
    for (const item of record.items) {
      await app.navigate(`#/gailv/${info.id}/exercises/${item.anchor}`);
      const group = record.groups.find((group) => group.numbers.includes(parseInt(item.number, 10)));
      assert.ok(app.html().includes(`第${chapter.no}章 · ${group.title} · 习题`));
      assert.ok(app.jumps.includes(`i-gailv-${info.id}/exercises-${item.anchor}`));
      assert.deepEqual(itemAnchors(), record.items.filter((it) => group.numbers.includes(parseInt(it.number, 10))).map((it) => it.anchor));
    }

    const lastItem = record.items[record.items.length - 1];
    await app.copy(`gailv/${info.id}/exercises/${lastItem.anchor}`);
    assert.equal(app.clipboard.at(-1), lastItem.src, "Copy must use original Markdown/LaTeX after topic switching");
    await app.navigate(`#/gailv/${info.id}`);
    assert.match(app.html(), /id="chapter-content"/);
    assert.match(app.html(), /class="chapter-section-head"/);
    assert.ok(app.html().includes(`#/gailv/${info.id}/exercises`), "Chapter text links to the chapter exercise page");

    const related = record.groups.find((group) => group.sections && group.sections.length);
    const section = related
      ? chapter.sections.find((sec) => related.sections.includes(sec.id))
      : chapter.sections.find((sec) => sec.exercises.status === "ready");
    assert.ok(section, "Each chapter needs a section with its own or linked exercises");
    await app.navigate(`#/gailv/${section.id}`);
    if (related) {
      assert.ok(app.html().includes(`href="#/gailv/${info.id}/exercises\"`));
      const total = chapter.sections.reduce((sum, sec) => sum + sec.exercises.count, info.count);
      assert.ok(app.html().includes(`本章习题 ${total} 题`));
      assert.match(app.html(), /class="tab-topic"/);
      assert.ok(app.html().includes(`#/gailv/${info.id}/exercises/topic-${related.id}"`),
        "Section page must link to its related chapter topic");
      await app.navigate(`#/gailv/${info.id}/exercises/topic-${related.id}`);
      assert.ok(app.html().includes("对应小节："));
      assert.ok(app.html().includes(`href="#/gailv/${section.id}"`),
        "Topic page must link back to its related section");
    } else {
      assert.ok(section.exercises.count > 0);
      assert.ok(app.html().includes(`href="#/gailv/${section.id}/exercises\"`));
      assert.ok(app.html().includes(`习题 ${section.exercises.count} 题`));
    }
    await app.navigate(`#/gailv/${section.id}/exercises`);
    assert.equal(app.location.hash, related
      ? `#/gailv/${info.id}/exercises`
      : `#/gailv/${section.id}/exercises`);
    assert.match(app.html(), /class="exercise-items"/);
  }

  const chapterRead = await start({ hash: "#/fanhan/chapter-1" });
  const firstChapter = readJSON("fanhan.json").chapters[0];
  const chapterItems = firstChapter.sections.flatMap((sec) => sec.items.map((it) => `fanhan/${sec.id}/${it.anchor}`));
  const visibleItems = () => [...chapterRead.html().matchAll(/data-key="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(chapterRead.requests, ["data/books.json", "data/fanhan.json"]);
  assert.ok(visibleItems().length > 0 && visibleItems().length < chapterItems.length);
  while (!chapterRead.element("#chapter-more").hidden) chapterRead.element("#chapter-more").onclick();
  assert.deepEqual(visibleItems(), chapterItems);
  assert.equal(chapterRead.timing.key, "read/fanhan/chapter-1");
  assert.match(chapterRead.element("#toc").innerHTML, /class="chap-title">[\s\S]*?href="#\/fanhan\/chapter-1"[\s\S]*?href="#\/fanhan\/chapter-1\/exercises"[\s\S]*?<\/div><div class="chap-secs"/);

  // Section 5.3 contains nonconsecutive original numbers after per-question assignment.
  const density = data["5.3"];
  assert.ok(density.items.some((item, i) => i && parseInt(item.number, 10) !== parseInt(density.items[i - 1].number, 10) + 1));
  await app.navigate("#/gailv/5.3/exercises");
  assert.deepEqual(itemAnchors(), density.items.map((item) => item.anchor));
  assert.equal(itemAnchors().length, 11, "Density section keeps all assigned questions");

  const hit = readJSON("search.json").find((entry) => entry[0] === "gailv" && entry[1] === "chapter-4" && entry[4] === "22");
  assert.ok(hit);
  await app.navigate("#/gailv/chapter-4/exercises/topic-mixed");
  const searchTerm = hit[7].slice(-50);
  await app.search(searchTerm);
  assert.ok(app.html().includes(`href="#/${hit[0]}/${hit[1]}/${hit[2]}\"`));
  const sourceLabels = Array.from(app.html().matchAll(/<span class="hit-src">([^<]*)<\/span>/g), (match) => match[1]);
  assert.ok(sourceLabels.some((label) => label.includes("第4章")));
  assert.ok(sourceLabels.every((label) => !label.includes("chapter-")), "Search results must display chapter names, not technical route IDs");
  await app.navigate(`#/${hit[0]}/${hit[1]}/${hit[2]}`);
  assert.ok(app.html().includes("/exercises/topic-mixed\" aria-current=\"page\""));
  assert.ok(app.jumps.includes("i-gailv-chapter-4/exercises-习题-22"));
  await app.search(searchTerm);
  await app.search("");
  assert.ok(app.html().includes("/exercises/topic-mixed\" aria-current=\"page\""));
  assert.ok(app.document.body.classList.contains("exercise-mode"));
  await app.key("r");
  assert.match(app.html(), /class="random-paper"/);
  await app.navigate("#/gailv");
  assert.match(app.html(), /href="#\/gailv\/network"/);
  assert.match(app.element("#bh-resources").innerHTML, /BV19LAUz7E4T/);
  assert.ok(app.html().includes(`习题 ${probability.exercise_count} 题`));
  assert.equal(app.element("#data-btn").href, "data/gailv.md", "Footer data link must use the published book data");
  assert.ok(!app.html().includes("习题 138 题"), "Chapter summaries must not be counted once per section");
  await app.navigate("#/gailv/network");
  assert.match(app.html(), /class="pn-home"/);
  assert.ok(app.html().includes('href="#/gailv">概率论首页</a>'));
  await app.navigate("#/");
  assert.equal(app.element("#data-btn").href, "data/books.json", "Home must fall back to the catalog data");
  const expectedTotal = bookData.books.reduce((sum, book) => sum + (book.exercise_count || 0), 0);
  assert.ok(app.html().includes(`${expectedTotal} 道习题`));

  const references = readJSON("xiehuimin-exercises.json").sections["chapter-14"];
  const first = references.items.find((item) => item.groupNumber === "1-1");
  const second = references.items.find((item) => item.groupNumber === "2-1");
  assert.equal(first.number, "1");
  assert.equal(second.number, "1");
  assert.notEqual(first.anchor, second.anchor);
  await app.navigate(`#/xiehuimin/chapter-14/exercises/${second.anchor}`);
  assert.match(app.html(), /topic-reference-2" aria-current="page"/);
  assert.ok(app.jumps.includes(`i-xiehuimin-chapter-14/exercises-${second.anchor}`));
  await app.navigate("#/xiehuimin/14.3.2");
  assert.match(app.html(), /思考题/);
  assert.doesNotMatch(app.html(), /class="exercise-items"/);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });

/* 个人标记按原条目的既有锚点保存，仅使用本地存储。 */
(function () {
  "use strict";

  const storageKey = "fa.studyMarks.v1";
  const priorities = { important: "重要", secondary: "次要" };
  const levels = {
    unknown: "不会",
    seen: "看懂标准解",
    derived: "推过",
    recall: "能回忆到",
    fluent: "能速推",
  };
  const intents = { wanted: "想做" };
  const markFields = { priority: priorities, intent: intents, level: levels };
  const $ = (id) => document.getElementById(id);
  const esc = (text) => String(text).replace(/[&<>"]/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
  function copyText(text, button) {
    const done = () => {
      const old = button.textContent;
      button.textContent = "已复制";
      button.classList.add("copied");
      setTimeout(() => { button.textContent = old; button.classList.remove("copied"); }, 1400);
    };
    const fallback = () => {
      const area = document.createElement("textarea");
      area.value = text; area.style.position = "fixed"; area.style.opacity = "0";
      document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); done(); } catch (_) { /* 保留文字 */ }
      area.remove();
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done).catch(fallback);
    else fallback();
  }
  const trigger = $("study-index-btn");
  const dialog = $("study-dialog");
  const content = $("study-content");
  const pickBar = $("study-pick");
  const view = $("view");
  const quick = $("study-quick");
  const choices = quick.querySelectorAll("[data-study-field]");
  let quickAnchor = null;
  let quickPinned = false;
  let closeTimer;
  let levelHoverTimer = null;
  let levelHoverChoice = null;
  const levelHoverDelay = 450;
  let mountedIndex;
  const indexPageSize = 4;
  const catalogues = new Map();
  let books = new Map();
  let bookDetails = [];
  const chaptersBySection = new Map();
  let records = new Map();
  let picking = null;
  let editing = null;
  const removedBlockers = new Set();
  let opener = null;
  let storageError = false;
  const scopedFilters = {
    saved: { book: "", range: "", priority: "", intent: "", level: "" },
    page: { priority: "", intent: "", level: "" },
  };
  let scope = "saved";
  let filters = scopedFilters[scope];

  function readRecords() {
    const saved = new Map(JSON.parse(localStorage.getItem(storageKey) || "[]").filter(([key, record]) =>
      typeof key === "string" && key.includes("/") && record?.key === key && Array.isArray(record.blockers)));
    for (const record of saved.values()) {
      // 旧三档迁移：不会保持默认；不熟归入“看懂标准解”；能默写归入“能回忆到”。
      if (record.level === "stuck" || record.level === "partial" || record.level === "unfamiliar") record.level = "seen";
      else if (record.level === "independent") record.level = "recall";
    }
    return saved;
  }

  try { records = readRecords(); }
  catch (_) { storageError = true; }

  function updateRecord(item, change) {
    updateRecords([item], change);
  }

  function updateRecords(items, change) {
    // Read the latest records before changing one, so edits to other items in another tab survive.
    if (!storageError) {
      try { records = readRecords(); }
      catch (_) { storageError = true; }
    }
    for (const { key, label, page } of items) {
      const record = { key, label, page, priority: "", intent: "", level: "", blockers: [], ...records.get(key) };
      change(record);
      if (record.priority || record.intent || record.level || record.blockers.length) records.set(key, record);
      else records.delete(key);
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify([...records]));
      storageError = false;
    } catch (_) { storageError = true; }
    refreshButtons();
    refreshIndex(true);
  }

  function itemHref(key) {
    return "#/" + key.split("/").map(encodeURIComponent).join("/");
  }

  function sourceLabel(key) {
    const [book, section, kind] = key.split("/");
    const range = section.startsWith("chapter-") ? `第${section.slice(8)}章` : section;
    return `${books.get(book) || book} · ${range}${kind === "exercises" ? " 习题" : ""}`;
  }

  function labels(record) {
    return record ? [priorities[record.priority], intents[record.intent], levels[record.level]].filter(Boolean).join(" · ") : "";
  }

  function levelOf(record) {
    const level = record?.level;
    return Object.hasOwn(levels, level) ? level : "unknown";
  }

  function matchesTags(record, filters) {
    return (!filters.priority || filters.priority === record?.priority)
      && (!filters.intent || filters.intent === record?.intent)
      && (!filters.level || filters.level === levelOf(record));
  }

  function buttonText(key, showTags) {
    if (picking && picking.key !== key) return "设为卡点";
    const record = records.get(key);
    return (!showTags && (priorities[record?.priority] || intents[record?.intent] || levels[record?.level]
      || (record?.blockers.length ? "有卡点" : ""))) || "标记";
  }

  function buttonLabel(key, label, text, showTags) {
    return `${label}：${!picking && !showTags ? labels(records.get(key)) || text : text}`;
  }

  function studyTags(record) {
    return [
      { label: priorities[record?.priority] },
      { label: intents[record?.intent] },
      { label: levels[levelOf(record)], defaultLevel: levelOf(record) === "unknown" },
    ].filter(({ label }) => label);
  }

  function inlineTags(key) {
    const record = records.get(key);
    const tags = studyTags(record);
    if (record?.blockers.length) tags.push({ label: "有卡点" });
    return tags.map(({ label, defaultLevel }) =>
      `<span class="study-read-tag${defaultLevel ? " study-read-tag-default" : ""}">${esc(label)}</span>`).join("");
  }

  function button(key, item, showTags = false) {
    const label = [item.type, item.number, item.title].filter(Boolean).join(" ") || item.anchor;
    const text = buttonText(key, showTags);
    const tags = showTags ? `<span class="study-read-tags"${picking ? " hidden" : ""}>${inlineTags(key)}</span>` : "";
    return `<span class="study-mark-controls">${tags}<button class="src-copy study-mark" type="button"
      data-study-key="${esc(key)}" data-study-label="${esc(label)}" data-study-page="${esc(item.page || "")}"
      aria-label="${esc(buttonLabel(key, label, text, showTags))}" aria-controls="study-quick" aria-expanded="false"${!showTags && !picking && records.has(key) ? " data-marked" : ""}
      ${picking?.key === key ? "disabled" : ""}>${esc(text)}</button></span>`;
  }

  function refreshButtons() {
    document.querySelectorAll("[data-study-key]").forEach((node) => {
      const key = node.dataset.studyKey;
      const tags = node.previousElementSibling;
      const showTags = !!tags;
      const text = buttonText(key, showTags);
      node.textContent = text;
      node.disabled = picking?.key === key;
      node.setAttribute("aria-label", buttonLabel(key, node.dataset.studyLabel, text, showTags));
      node.toggleAttribute("data-marked", !showTags && !picking && records.has(key));
      if (tags) {
        tags.hidden = !!picking;
        tags.innerHTML = inlineTags(key);
      }
    });
    if (quickAnchor) {
      refreshQuick();
      positionQuick();
    }
  }

  function refreshQuick() {
    const record = records.get(quickAnchor.dataset.studyKey);
    choices.forEach((choice) => {
      const field = choice.dataset.studyField;
      const value = field === "level" ? levelOf(record) : record?.[field];
      choice.setAttribute("aria-pressed", String(value === choice.dataset.studyValue));
    });
  }

  function positionQuick() {
    const rect = quickAnchor.getBoundingClientRect();
    const { clientWidth, clientHeight } = document.documentElement;
    const left = Math.max(8, Math.min(rect.left - 4, clientWidth - quick.offsetWidth - 8));
    const top = rect.bottom + quick.offsetHeight <= clientHeight - 8 ? rect.bottom : rect.top - quick.offsetHeight;
    quick.style.left = left + "px";
    quick.style.top = Math.max(4, top) + "px";
  }

  function cancelLevelHover() {
    if (levelHoverTimer !== null) clearTimeout(levelHoverTimer);
    levelHoverTimer = null;
    if (levelHoverChoice) levelHoverChoice.removeAttribute("data-study-hover");
    levelHoverChoice = null;
  }

  function hideQuick(restoreFocus = false) {
    clearTimeout(closeTimer);
    cancelLevelHover();
    if (!quickAnchor) return;
    const anchor = quickAnchor;
    quickAnchor = null;
    quickPinned = false;
    anchor.setAttribute("aria-expanded", "false");
    quick.hidden = true;
    if (restoreFocus && anchor.isConnected) anchor.focus({ preventScroll: true });
    refreshIndex();
  }

  function showQuick(anchor, pinned = false) {
    clearTimeout(closeTimer);
    cancelLevelHover();
    if (quickAnchor !== anchor) hideQuick();
    quickAnchor = anchor;
    quickPinned ||= pinned;
    anchor.setAttribute("aria-expanded", "true");
    quick.setAttribute("aria-label", anchor.dataset.studyLabel + "的快速标记");
    quick.hidden = false;
    refreshQuick();
    positionQuick();
  }

  function scheduleQuickClose(event) {
    if (quickPinned || !quickAnchor || quickAnchor.contains(event.relatedTarget) || quick.contains(event.relatedTarget)) return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => hideQuick(quick.contains(document.activeElement)), 140);
  }

  function itemLink(item) {
    return `<a href="${esc(itemHref(item.key))}">${esc(item.label)}</a>
      <small>${esc(sourceLabel(item.key))}${item.page ? ` · p.${esc(item.page)}` : ""}</small>`;
  }

  function options(values, selected, first) {
    return `<option value="">${esc(first)}</option>` + Object.entries(values).map(([value, label]) =>
      `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`).join("");
  }

  function warning() {
    return storageError ? '<p class="study-notice" role="alert">浏览器无法保存记录。当前改动只保留在此页面中。</p>' : "";
  }

  function itemRanges(key) {
    const range = key.split("/").slice(0, 2).join("/");
    const chapter = chaptersBySection.get(range);
    return chapter ? [chapter, range] : [range];
  }

  function itemFromButton(button) {
    const { studyKey: key, studyLabel: label, studyPage: page } = button.dataset;
    return { key, label, page };
  }

  function rangeOptions(book) {
    const ranges = {};
    for (const chapter of book?.chapters || []) {
      ranges[`chapter-${chapter.no}`] = `第 ${chapter.no} 章　${chapter.title}`;
      for (const section of chapter.sections) ranges[section.id] = `${section.id}　${section.title}`;
    }
    return ranges;
  }

  function cardTags(record) {
    return studyTags(record).map(({ label }) => `<span>${esc(label)}</span>`).join("");
  }

  async function paintIndex(state) {
    state.viewButtons?.forEach((button) => {
      const on = button.dataset.indexView === state.view;
      button.classList.toggle("active", on);
      button.setAttribute("aria-pressed", String(on));
    });
    if (state.view === "groups") return paintGroups(state);
    if (state.nav) state.nav.hidden = false;
    state.cards.classList.remove("groups-mode");
    state.groupView = null;
    const request = ++state.request;
    const isCurrent = () => state.panel.isConnected && request === state.request;
    const { fields, cards, status, prev, next } = state;
    const { book, range, kind, priority, intent, level } = Object.fromEntries(new FormData(fields));
    state.book = book;
    state.onBook?.(book);
    state.dirty = false;
    let catalogue = [];
    if (book) {
      if (!catalogues.has(book)) {
        const pending = state.load(bookDetails.find((meta) => meta.id === book));
        catalogues.set(book, pending);
        pending.catch(() => catalogues.delete(book));
      }
      if (state.loadedBook !== book) {
        cards.innerHTML = "";
        status.textContent = "正在加载条目…";
        prev.disabled = next.disabled = true;
        state.keys = [];
        state.onPage?.(state.keys);
      }
      try {
        catalogue = await catalogues.get(book);
      } catch (_) {
        if (isCurrent()) {
          status.textContent = "条目加载失败。";
          cards.innerHTML = '<button class="ghost-toggle" type="button" data-index-retry>重新加载</button>';
        }
        return;
      }
    } else {
      catalogue = [...records.values()];
    }
    if (!isCurrent()) return;
    state.loadedBook = book;
    const matches = catalogue.filter(({ key }) => {
      const exercise = key.split("/")[2] === "exercises";
      return (!range || itemRanges(key).includes(`${book}/${range}`))
        && (!kind || (kind === "exercises") === exercise)
        && matchesTags(records.get(key), { priority, intent, level });
    });
    const pages = Math.ceil(matches.length / indexPageSize);
    state.matches = matches;
    state.page = Math.max(0, Math.min(state.page, pages - 1));
    prev.disabled = state.page === 0;
    next.disabled = state.page + 1 >= pages;
    status.textContent = pages
      ? `${matches.length} 条 · 第 ${state.page + 1} / ${pages} 页`
      : "没有符合筛选的条目";
    const rows = matches.slice(state.page * indexPageSize, (state.page + 1) * indexPageSize);
    if (rows.length && state.keys.length === rows.length && rows.every((row, i) => row.key === state.keys[i])) {
      cards.querySelectorAll("[data-index-tags]").forEach((element, i) => {
        element.innerHTML = cardTags(records.get(rows[i].key));
      });
      return;
    }
    if (!rows.length) {
      state.keys = [];
      cards.innerHTML = book ? "" : '<p class="empty">选择一本书可查看尚未标记的条目。</p>';
      state.onPage?.(state.keys);
      return;
    }
    const html = await Promise.all(rows.map(async (row) => {
      let card = "";
      try { card = await state.card(row); }
      catch (_) { /* 保留原来记录的链接，便于直接打开来源页重试。 */ }
      const label = recordLabel(row);
      return `<section class="study-card card-item">
        <div class="study-card-meta">
          <a href="${esc(itemHref(row.key))}" aria-label="${esc(sourceLabel(row.key) + " · " + label)}">${esc(sourceLabel(row.key))}</a>
          <div class="study-tags" data-index-tags>${cardTags(records.get(row.key))}</div>
        </div>
        ${card || `<p class="empty">${esc(label)} · 暂时无法加载卡片</p>`}
      </section>`;
    }));
    if (!isCurrent()) return;
    state.keys = rows.map((row) => row.key);
    cards.innerHTML = html.join("");
    state.rendered();
    state.onPage?.(state.keys);
  }

  async function paintGroups(state) {
    const { fields, cards, status } = state;
    const { book, range, kind, priority, intent, level } = Object.fromEntries(new FormData(fields));
    state.book = book;
    state.onBook?.(book);
    state.dirty = false;
    state.matches = [];
    state.keys = [];
    state.groupView = null;
    if (state.nav) state.nav.hidden = true;
    cards.classList.add("groups-mode");
    const request = ++state.request;
    const current = () => state.panel.isConnected && request === state.request && state.view === "groups";
    if (!book) {
      status.textContent = "选择具体书籍查看题组";
      cards.innerHTML = '<p class="empty">题组按书组织，请先选择一本书。</p>';
      state.onPage?.([]);
      return;
    }
    if (!state.loadGroups) {
      status.textContent = "无法加载题组";
      cards.innerHTML = "";
      return;
    }
    status.textContent = "正在加载题组…";
    cards.innerHTML = "";
    if (!state.groups.has(book)) {
      try { state.groups.set(book, await state.loadGroups(book)); }
      catch (_) { state.groups.set(book, null); }
    }
    if (!current()) return;
    const data = state.groups.get(book);
    if (!data || !Array.isArray(data.groups) || !data.groups.length) {
      status.textContent = "本书暂无题组";
      cards.innerHTML = '<p class="empty">这本书还没有题组，可在 content/&lt;书&gt;/_groups.md 添加。</p>';
      state.onPage?.([]);
      return;
    }
    const filtered = data.groups.map((group) => {
      const items = (group.items || []).filter((item) => {
        if (range && !itemRanges(item.key).includes(`${book}/${range}`)) return false;
        if (kind && (kind === "exercises") !== (item.kind === "exercise")) return false;
        return matchesTags(records.get(item.key), { priority, intent, level });
      });
      return { ...group, items };
    }).filter((group) => group.items.length);
    if (!filtered.length) {
      status.textContent = "没有符合筛选的题组";
      cards.innerHTML = '<p class="empty">没有符合当前筛选的题组条目。</p>';
      state.onPage?.([]);
      return;
    }
    const nodes = [];
    const groupMap = new Map();
    const categoryMap = new Map();
    let groupSeq = 0;
    let categorySeq = 0;
    for (const group of filtered) {
      const entry = { id: `qg-${groupSeq++}`, title: group.title, items: group.items };
      groupMap.set(entry.id, entry);
      if (!group.category) {
        nodes.push({ kind: "group", group: entry });
        continue;
      }
      let category = categoryMap.get(group.category);
      if (!category) {
        category = { kind: "category", id: `qc-${categorySeq++}`, title: group.category, groups: [] };
        categoryMap.set(group.category, category);
        nodes.push(category);
      }
      category.groups.push(entry);
    }
    state.groupView = {
      groups: groupMap,
      categories: new Map(nodes.filter((node) => node.kind === "category").map((node) => [node.id, node])),
    };
    state.matches = filtered.flatMap((group) => group.items.map((item) => ({ key: item.key, item })));
    const totalItems = filtered.reduce((sum, group) => sum + group.items.length, 0);
    status.textContent = `${filtered.length} 组 · ${totalItems} 条`;
    const groupHtml = (entry) => `<article class="study-qgroup">
        <header class="study-qgroup-head">
          <h3>${esc(entry.title)} <small>${entry.items.length} 条</small></h3>
          <button type="button" class="ghost-toggle" data-copy-group="${entry.id}">复制整组</button>
        </header>
        <ol class="study-qgroup-items">${entry.items.map((item) => {
          const label = [item.type, item.number, item.title].filter(Boolean).join(" ");
          const page = item.page ? `<span class="study-qitem-page">@${esc(item.page)}</span>` : "";
          return `<li><a href="${esc(itemHref(item.key))}">${esc(label)}</a>${page}${button(item.key, item, false)}</li>`;
        }).join("")}</ol>
      </article>`;
    cards.innerHTML = `<div class="study-groups">${nodes.map((node) => node.kind === "group" ? groupHtml(node.group) :
      `<section class="study-group-category">
        <header class="study-group-category-head">
          <h2>${esc(node.title)}</h2>
          <button type="button" class="ghost-toggle" data-copy-group-category="${node.id}">复制整类</button>
        </header>
        <div class="study-group-list">${node.groups.map(groupHtml).join("")}</div>
      </section>`).join("")}</div>`;
    state.onPage?.([]);
  }

  function recordLabel(row) {
    return row.label || [row.item?.type, row.item?.number, row.item?.title].filter(Boolean).join(" ") || row.key.split("/").at(-1);
  }

  function refreshIndex(markChanged = false) {
    if (!mountedIndex?.panel.isConnected) return;
    mountedIndex.dirty ||= markChanged;
    if (mountedIndex.dirty && !quickAnchor) paintIndex(mountedIndex);
  }

  function turnPage(direction) {
    if (!mountedIndex?.panel.isConnected) return;
    const state = mountedIndex;
    if ((direction < 0 ? state.prev : state.next).disabled) return;
    hideQuick();
    state.page += direction;
    paintIndex(state);
  }

  function mountIndex({ book, range, back, load, loadGroups, card, rendered, onBook, onPage }) {
    hideQuick();
    const meta = bookDetails.find((item) => item.id === book)
      || (!records.size ? bookDetails.find((item) => item.count) : null);
    const ranges = rangeOptions(meta);
    view.innerHTML = `<section class="study-index">
      <header class="study-index-heading"><h1>个人索引</h1>
        <a class="ghost-toggle" href="${esc(back)}">返回上一页</a>
        <button class="ghost-toggle" type="button" data-index-batch>批量管理</button>
      </header>
      <div class="study-index-toolbar">
        <span class="study-index-filter-label">筛选</span>
        <div class="study-index-views" role="group" aria-label="查看方式">
          <button class="ghost-toggle active" type="button" data-index-view="items" aria-pressed="true">条目</button>
          <button class="ghost-toggle" type="button" data-index-view="groups" aria-pressed="false">题组</button>
        </div>
      </div>
      <form class="study-index-filters" aria-label="筛选">
        <label>书籍<select name="book">${options(Object.fromEntries(books), meta?.id, "全部书籍 · 已标记")}</select></label>
        <label>章、节<select name="range">${options(ranges, range, "全部章、节")}</select></label>
        <label>内容<select name="kind">${options({ text: "正文", exercises: "习题" }, "", "全部内容")}</select></label>
        <label>掌握程度<select name="level">${options(levels, "", "全部程度")}</select></label>
        <label>重要性<select name="priority">${options(priorities, "", "全部重要性")}</select></label>
        <label>练习意向<select name="intent">${options(intents, "", "全部练习意向")}</select></label>
      </form>
      <nav class="study-index-nav" aria-label="卡片分页">
        <button class="card-nav" type="button" data-index-prev disabled>← 上一页</button>
        <span role="status"></span>
        <button class="card-nav" type="button" data-index-next disabled>下一页 →</button>
      </nav>
      <div class="study-index-cards"></div>
    </section>`;
    const panel = view.firstElementChild;
    const state = mountedIndex = {
      panel, load, loadGroups, card, rendered, onBook, onPage, book: meta?.id, page: 0, request: 0, keys: [],
      matches: [], view: "items", groups: new Map(), groupView: null,
      fields: panel.querySelector("form"),
      status: panel.querySelector("[role=status]"),
      nav: panel.querySelector(".study-index-nav"),
      prev: panel.querySelector("[data-index-prev]"),
      next: panel.querySelector("[data-index-next]"),
      cards: panel.querySelector(".study-index-cards"),
      viewButtons: [...panel.querySelectorAll("[data-index-view]")],
    };
    const { fields } = state;
    fields.elements.range.disabled = !meta;
    fields.addEventListener("submit", (event) => event.preventDefault());
    fields.addEventListener("change", (event) => {
      if (event.target === fields.elements.book) {
        const selected = bookDetails.find((item) => item.id === event.target.value);
        fields.elements.range.innerHTML = options(rangeOptions(selected), "", "全部章、节");
        fields.elements.range.disabled = !selected;
      }
      state.page = 0;
      paintIndex(state);
    });
    state.prev.addEventListener("click", () => turnPage(-1));
    state.next.addEventListener("click", () => turnPage(1));
    panel.addEventListener("click", (event) => {
      const viewButton = event.target.closest("[data-index-view]");
      if (viewButton) {
        const nextView = viewButton.dataset.indexView === "groups" ? "groups" : "items";
        if (state.view !== nextView) {
          state.view = nextView;
          state.page = 0;
          paintIndex(state);
        }
        return;
      }
      const copyGroup = event.target.closest("[data-copy-group]");
      if (copyGroup) {
        const entry = state.groupView?.groups.get(copyGroup.dataset.copyGroup);
        if (entry) copyText(`## ${entry.title}\n\n${entry.items.map((item) => item.source).join("\n\n")}`, copyGroup);
        return;
      }
      const copyCategory = event.target.closest("[data-copy-group-category]");
      if (copyCategory) {
        const node = state.groupView?.categories.get(copyCategory.dataset.copyGroupCategory);
        if (node) {
          const text = `# ${node.title}\n\n${node.groups.map((group) =>
            `## ${group.title}\n\n${group.items.map((item) => item.source).join("\n\n")}`).join("\n\n")}`;
          copyText(text, copyCategory);
        }
        return;
      }
      if (event.target.closest("[data-index-retry]")) paintIndex(state);
    });
    const batch = panel.querySelector("[data-index-batch]");
    batch.addEventListener("click", () => {
      scope = "page";
      filters = scopedFilters[scope];
      renderIndex();
      open(batch);
    });
    return paintIndex(state);
  }

  function indexItems() {
    if (scope === "saved") return [...records.values()];
    const rows = mountedIndex?.matches || [];
    return rows.map((row) => {
      const saved = records.get(row.key);
      if (saved) return saved;
      const item = row.item || {};
      return {
        key: row.key, label: recordLabel(row), page: item.page ? String(item.page) : "",
        priority: "", intent: "", level: "", blockers: [],
      };
    });
  }

  function renderResults() {
    const matches = indexItems().filter((record) => {
      const [book] = record.key.split("/");
      return (!filters.book || filters.book === book)
        && (!filters.range || itemRanges(record.key).includes(filters.range))
        && matchesTags(record, filters);
    });
    const grouped = new Map();
    for (const record of matches) {
      for (const blocker of record.blockers) {
        if (!grouped.has(blocker.key)) grouped.set(blocker.key, { blocker, related: [] });
        grouped.get(blocker.key).related.push(record);
      }
    }
    const groupedHtml = [...grouped.values()].sort((a, b) => b.related.length - a.related.length)
      .map(({ blocker, related }) => `<li>${itemLink(blocker)}
        <small>关联 ${related.length} 条</small><ul>${related.map((item) =>
          `<li>${itemLink(item)}</li>`).join("")}</ul></li>`).join("");
    const empty = scope === "page" ? "当前筛选结果中没有符合筛选的条目。"
      : records.size ? "当前没有匹配的记录。" : "可切到“当前筛选结果”批量添加标记。";
    $("study-results").innerHTML = `<p role="status">${matches.length} 条${scope === "page" ? "条目" : "记录"}</p>
      ${groupedHtml ? `<details class="study-group"><summary>按卡点查看（${grouped.size} 处）</summary><ul>${groupedHtml}</ul></details>` : ""}
      ${matches.length ? `<form id="study-batch">
        <div class="study-batch-controls">
          <label><input type="checkbox" id="study-select-all">全选结果</label>
          <span id="study-selected" role="status">已选 0 条</span>
        </div>
        <div class="study-fields">
          <label>批量重要性<select name="priority">${options({ ...priorities, clear: "清除标记" }, "", "不修改")}</select></label>
          <label>批量练习意向<select name="intent">${options({ ...intents, clear: "清除标记" }, "", "不修改")}</select></label>
          <label>批量掌握程度<select name="level">${options({ ...levels, clear: "清除标记" }, "", "不修改")}</select></label>
        </div>
        <div class="study-actions"><button type="submit" id="study-batch-apply" class="ghost-toggle active" disabled>应用到已选</button></div>
        <ul class="study-list">${matches.map((item) => `<li>
        <input type="checkbox" name="items" value="${esc(item.key)}" aria-label="选择 ${esc(item.label)}">
        <div>${itemLink(item)}<small>${esc(labels(item))}${item.blockers.length ? ` · 卡点 ${item.blockers.length}` : ""}</small></div>
        <button type="button" class="ghost-toggle" data-study-edit="${esc(item.key)}">编辑</button>
      </li>`).join("")}</ul></form>` : `<p>${empty}</p>`}`;
  }

  function renderRangeOptions() {
    const ranges = {};
    for (const key of records.keys()) {
      for (const value of itemRanges(key)) {
        const [book, range] = value.split("/");
        if (filters.book && book !== filters.book) continue;
        const label = range.startsWith("chapter-") ? `第${range.slice(8)}章` : range;
        ranges[value] = filters.book ? label : `${books.get(book) || book} · ${label}`;
      }
    }
    if (!Object.hasOwn(ranges, filters.range)) filters.range = "";
    $("study-range").innerHTML = options(ranges, filters.range, "全部章、节");
  }

  function renderIndex() {
    editing = null;
    $("study-title").textContent = "批量管理";
    content.innerHTML = `${warning()}<div class="study-scopes" role="group" aria-label="条目范围">
      <button type="button" class="ghost-toggle${scope === "saved" ? " active" : ""}" data-study-scope="saved" aria-pressed="${scope === "saved"}">已标记</button>
      <button type="button" class="ghost-toggle${scope === "page" ? " active" : ""}" data-study-scope="page" aria-pressed="${scope === "page"}">当前筛选结果</button>
    </div><div class="study-fields">
      ${scope === "saved" ? `
      <label>书籍<select data-study-filter="book">${options(Object.fromEntries(books), filters.book, "全部书籍")}</select></label>
      <label>章、节<select id="study-range" data-study-filter="range"></select></label>` : ""}
      <label>重要性<select data-study-filter="priority">${options(priorities, filters.priority, "全部")}</select></label>
      <label>练习意向<select data-study-filter="intent">${options(intents, filters.intent, "全部")}</select></label>
      <label>掌握程度<select data-study-filter="level">${options(levels, filters.level, "全部")}</select></label>
    </div><p id="study-batch-status" role="status" tabindex="-1"></p><div id="study-results"></div>`;
    if (scope === "saved") renderRangeOptions();
    renderResults();
  }

  function renderEditor(item) {
    editing = item;
    const record = records.get(item.key);
    removedBlockers.clear();
    $("study-title").textContent = "条目标记";
    content.innerHTML = `${warning()}<p class="study-item-label">${itemLink(item)}</p>
      <form id="study-form">
        <div class="study-fields">
          <label>重要性<select name="priority">${options(priorities, record?.priority, "未标记")}</select></label>
          <label>练习意向<select name="intent">${options(intents, record?.intent, "未标记")}</select></label>
          <label>掌握程度<select name="level">${options({ seen: levels.seen, derived: levels.derived, recall: levels.recall, fluent: levels.fluent }, record?.level, levels.unknown)}</select></label>
        </div>
        <ul class="study-list">${(record?.blockers || []).map((blocker) => `<li><div>${itemLink(blocker)}</div>
          <button type="button" class="ghost-toggle" data-study-remove="${esc(blocker.key)}">移除卡点</button></li>`).join("")}</ul>
        <div class="study-actions">
          <button type="button" class="ghost-toggle" data-study-index>批量管理</button>
          <button type="submit" class="ghost-toggle" value="pick">保存并选择卡点</button>
          <button type="submit" class="ghost-toggle active">保存</button>
        </div>
      </form>`;
  }

  function open(from) {
    if (!dialog.open) {
      opener = from;
      dialog.showModal();
    }
    content.querySelector("select")?.focus();
  }

  function setPicking(item) {
    hideQuick();
    picking = item;
    pickBar.hidden = !item;
    $("study-pick-label").textContent = item ? `为「${item.label}」选择卡点` : "";
    refreshButtons();
  }

  $("study-pick-cancel").addEventListener("click", () => {
    setPicking(null);
    trigger.focus({ preventScroll: true });
  });
  view.addEventListener("pointerover", (event) => {
    if (picking || quickPinned || event.pointerType !== "mouse") return;
    const button = event.target.closest("[data-study-key]");
    if (button) showQuick(button);
  });
  view.addEventListener("pointerout", (event) => {
    if (event.pointerType === "mouse" && event.target.closest("[data-study-key]") === quickAnchor) scheduleQuickClose(event);
  });
  view.addEventListener("focusout", (event) => {
    if (quickPinned && event.target === quickAnchor && !quick.contains(event.relatedTarget)) hideQuick();
  });
  quick.addEventListener("pointerenter", () => clearTimeout(closeTimer));
  quick.addEventListener("pointerleave", scheduleQuickClose);
  quick.addEventListener("keydown", (event) => event.stopPropagation());
  quick.addEventListener("focusout", (event) => {
    if (quickPinned && event.relatedTarget && !quick.contains(event.relatedTarget) && event.relatedTarget !== quickAnchor) hideQuick();
  });
  document.addEventListener("pointerdown", (event) => {
    if (quickAnchor && !quickAnchor.contains(event.target) && !quick.contains(event.target)) hideQuick();
  });
  document.addEventListener("keydown", (event) => {
    if (!quickAnchor || event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    hideQuick(quick.contains(document.activeElement));
  }, true);
  window.addEventListener("scroll", () => {
    if (quickAnchor && quickPinned && quickAnchor.isConnected) {
      const rect = quickAnchor.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < document.documentElement.clientHeight) {
        positionQuick();
        return;
      }
    }
    hideQuick();
  }, { capture: true, passive: true });
  window.addEventListener("resize", () => hideQuick());
  new MutationObserver(() => {
    if (quickAnchor && !quickAnchor.isConnected) hideQuick();
  }).observe(view, { childList: true });
  function applyQuickChoice(choice) {
    if (!choice || !quickAnchor) return;
    const anchor = quickAnchor;
    const item = itemFromButton(anchor);
    if (choice.hasAttribute("data-study-details")) {
      hideQuick();
      renderEditor(item);
      open(anchor);
      return;
    }
    const { studyField: field, studyValue: value } = choice.dataset;
    updateRecord(item, (record) => {
      record[field] = record[field] === value || value === "unknown" ? "" : value;
    });
    if (storageError) {
      hideQuick();
      renderEditor(item);
      open(anchor);
    }
  }
  quick.addEventListener("click", (event) => {
    const choice = event.target.closest("button");
    if (!choice || !quickAnchor) return;
    cancelLevelHover();
    applyQuickChoice(choice);
  });
  quick.addEventListener("pointerover", (event) => {
    if (event.pointerType !== "mouse" || !quickAnchor) return;
    const choice = event.target.closest?.('[data-study-field="level"]');
    if (!choice || !quick.contains(choice) || choice === levelHoverChoice) return;
    cancelLevelHover();
    levelHoverChoice = choice;
    choice.setAttribute("data-study-hover", "");
    levelHoverTimer = setTimeout(() => {
      const current = levelHoverChoice;
      levelHoverTimer = null;
      cancelLevelHover();
      if (!quickAnchor || current !== choice) return;
      if (levelOf(records.get(quickAnchor.dataset.studyKey)) === choice.dataset.studyValue) return;
      applyQuickChoice(choice);
    }, levelHoverDelay);
  });
  quick.addEventListener("pointerout", (event) => {
    if (event.pointerType !== "mouse") return;
    const choice = event.target.closest?.('[data-study-field="level"]');
    if (choice && !(event.relatedTarget && choice.contains?.(event.relatedTarget))) cancelLevelHover();
  });
  quick.addEventListener("pointerleave", () => {
    if (levelHoverChoice) cancelLevelHover();
  });
  view.addEventListener("click", (event) => {
    const button = event.target.closest("[data-study-key]");
    if (!button) return;
    if (!picking) {
      if (quickAnchor === button && quickPinned) {
        hideQuick();
      } else {
        showQuick(button, true);
        if (event.detail === 0) choices[0].focus({ preventScroll: true });
      }
      return;
    }
    const item = itemFromButton(button);
    const { key } = item;
    if (picking.key === key) return;
    const source = picking;
    updateRecord(source, (record) => {
      if (!record.blockers.some((blocker) => blocker.key === key)) record.blockers.push(item);
    });
    setPicking(null);
    renderEditor(source);
    open(button);
  });
  function updateBatchSelection(form, selectAllChanged) {
    const selectAll = $("study-select-all");
    const boxes = [...form.querySelectorAll('input[name="items"]')];
    if (selectAllChanged) boxes.forEach((box) => { box.checked = selectAll.checked; });
    const count = boxes.filter((box) => box.checked).length;
    selectAll.checked = count === boxes.length;
    selectAll.indeterminate = count > 0 && count < boxes.length;
    $("study-selected").textContent = `已选 ${count} 条`;
    $("study-batch-apply").disabled = !count || !Object.keys(markFields).some((field) => form.elements[field].value);
  }

  content.addEventListener("change", (event) => {
    if (event.target.form?.id === "study-batch") {
      updateBatchSelection(event.target.form, event.target.id === "study-select-all");
      return;
    }
    const filter = event.target.dataset.studyFilter;
    if (!filter) return;
    filters[filter] = event.target.value;
    if (filter === "book") renderRangeOptions();
    $("study-batch-status").textContent = "";
    renderResults();
  });
  content.addEventListener("click", (event) => {
    const edit = event.target.closest("[data-study-edit]");
    const remove = event.target.closest("[data-study-remove]");
    const scopeButton = event.target.closest("[data-study-scope]");
    const link = event.target.closest("a");
    if (scopeButton) {
      scope = scopeButton.dataset.studyScope;
      filters = scopedFilters[scope];
      renderIndex();
      content.querySelector(`[data-study-scope="${scope}"]`).focus();
    } else if (edit) {
      const item = indexItems().find((record) => record.key === edit.dataset.studyEdit);
      if (item) { renderEditor(item); open(trigger); }
    } else if (remove) {
      removedBlockers.add(remove.dataset.studyRemove);
      remove.closest("li").remove();
      content.querySelector('button[value="pick"]').focus();
    } else if (event.target.closest("[data-study-index]")) {
      renderIndex();
      open(trigger);
    } else if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      dialog.close();
      if (link.hash === location.hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  });
  content.addEventListener("submit", (event) => {
    event.preventDefault();
    const changes = Object.keys(markFields).map((field) => [field, event.target.elements[field].value]);
    if (event.target.id === "study-batch") {
      const selected = new Set(new FormData(event.target).getAll("items"));
      const items = indexItems().filter((item) => selected.has(item.key));
      if (!items.length || !changes.some(([, value]) => value)) return;
      updateRecords(items, (record) => {
        for (const [field, value] of changes) {
          if (value) record[field] = value === "clear" || value === "unknown" ? "" : value;
        }
      });
      renderIndex();
      const status = $("study-batch-status");
      status.textContent = storageError ? `已更新 ${items.length} 条，但浏览器未能保存。` : `已更新 ${items.length} 条标记。`;
      status.focus({ preventScroll: true });
      return;
    }
    const item = editing;
    updateRecord(item, (record) => {
      for (const [field, value] of changes) record[field] = value;
      record.blockers = record.blockers.filter((blocker) => !removedBlockers.has(blocker.key));
    });
    if (event.submitter?.value === "pick") {
      setPicking(item);
      dialog.close();
    } else if (storageError) {
      renderEditor(item);
      open(trigger);
    } else {
      dialog.close();
    }
  });
  dialog.addEventListener("keydown", (event) => {
    event.stopPropagation();
  });
  dialog.addEventListener("close", () => {
    const target = picking ? $("study-pick-cancel") : opener?.isConnected ? opener : trigger;
    target.focus({ preventScroll: true });
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    try {
      records = readRecords();
      storageError = false;
    } catch (_) { storageError = true; }
    refreshButtons();
    refreshIndex(true);
    if (dialog.open && !editing) renderIndex();
  });

  window.StudyMarks = {
    button,
    mountIndex,
    turnPage,
    indexBook: () => mountedIndex?.book,
    setBooks(items) {
      bookDetails = items;
      books = new Map(items.map((book) => [book.id, book.title]));
      for (const book of items) {
        for (const chapter of book.chapters || []) {
          for (const section of chapter.sections) {
            chaptersBySection.set(`${book.id}/${section.id}`, `${book.id}/chapter-${chapter.no}`);
          }
        }
      }
    },
  };
})();

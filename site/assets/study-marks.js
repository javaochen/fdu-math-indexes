/* 个人标记按原条目的既有锚点保存，仅使用本地存储。 */
(function () {
  "use strict";

  const storageKey = "fa.studyMarks.v1";
  const priorities = { important: "重要", secondary: "次要" };
  const levels = {
    untried: "未尝试",
    stuck: "没找到起点",
    partial: "完成一部分",
    independent: "独立完成",
  };
  const quickLevels = { stuck: "卡住", partial: "部分", independent: "会了" };
  const $ = (id) => document.getElementById(id);
  const esc = (text) => String(text).replace(/[&<>"]/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
  const trigger = $("study-index-btn");
  const dialog = $("study-dialog");
  const content = $("study-content");
  const pickBar = $("study-pick");
  let books = new Map();
  const chaptersBySection = new Map();
  let records = new Map();
  let picking = null;
  let editing = null;
  const removedBlockers = new Set();
  let opener = null;
  let storageError = false;
  const scopedFilters = {
    saved: { book: "", range: "", priority: "", level: "" },
    page: { priority: "", level: "" },
  };
  let scope = "saved";
  let filters = scopedFilters[scope];

  function readRecords() {
    return new Map(JSON.parse(localStorage.getItem(storageKey) || "[]").filter(([key, record]) =>
      typeof key === "string" && key.includes("/") && record?.key === key && Array.isArray(record.blockers)));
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
      const record = { key, label, page, priority: "", level: "", blockers: [], ...records.get(key) };
      change(record);
      if (record.priority || record.level || record.blockers.length) records.set(key, record);
      else records.delete(key);
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify([...records]));
      storageError = false;
    } catch (_) { storageError = true; }
    refreshButtons();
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
    return record ? [priorities[record.priority], levels[record.level]].filter(Boolean).join(" · ") : "";
  }

  function buttonText(key) {
    if (picking && picking.key !== key) return "设为卡点";
    const record = records.get(key);
    return priorities[record?.priority] || (record?.blockers.length ? "有卡点" : "标记");
  }

  function button(key, item) {
    const label = [item.type, item.number, item.title].filter(Boolean).join(" ") || item.anchor;
    const text = buttonText(key);
    return `<button class="src-copy study-mark" type="button" data-study-key="${esc(key)}" data-study-label="${esc(label)}"
      data-study-page="${esc(item.page || "")}" aria-label="${esc(label)}：${esc(text)}" aria-haspopup="dialog"${picking?.key === key ? " disabled" : ""}>${esc(text)}</button>`;
  }

  function levelButtons(key, item) {
    const level = records.get(key)?.level;
    const label = [item.type, item.number, item.title].filter(Boolean).join(" ");
    return `<span class="study-levels" role="group" aria-label="${esc(label)}的掌握程度"${picking ? " hidden" : ""}>
      ${Object.entries(quickLevels).map(([value, text]) => `<button class="src-copy" type="button"
        data-study-level="${value}" aria-pressed="${value === level}" aria-label="${levels[value]}"
        title="${levels[value]}">${text}</button>`).join("")}
    </span>`;
  }

  function refreshButtons() {
    document.querySelectorAll("[data-study-key]").forEach((node) => {
      const text = buttonText(node.dataset.studyKey);
      node.textContent = text;
      node.disabled = picking?.key === node.dataset.studyKey;
      node.setAttribute("aria-label", `${node.dataset.studyLabel}：${text}`);
      const group = node.closest(".item-head").querySelector(".study-levels");
      if (!group) return;
      group.hidden = !!picking;
      group.querySelectorAll("[data-study-level]").forEach((choice) => {
        choice.setAttribute("aria-pressed", String(choice.dataset.studyLevel === records.get(node.dataset.studyKey)?.level));
      });
    });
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

  function indexItems() {
    if (scope === "saved") return [...records.values()];
    return [...document.querySelectorAll("#view [data-study-key]")].map((button) => {
      const item = itemFromButton(button);
      return records.get(item.key) || { ...item, priority: "", level: "", blockers: [] };
    });
  }

  function renderResults() {
    const matches = indexItems().filter((record) => {
      const [book] = record.key.split("/");
      return (!filters.book || filters.book === book)
        && (!filters.range || itemRanges(record.key).includes(filters.range))
        && (!filters.priority || filters.priority === record.priority)
        && (!filters.level || filters.level === record.level);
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
    const empty = scope === "page" ? "本页没有符合筛选的条目。"
      : records.size ? "当前没有匹配的记录。" : "可切到“本页条目”批量添加标记。";
    $("study-results").innerHTML = `<p role="status">${matches.length} 条${scope === "page" ? "条目" : "记录"}</p>
      ${groupedHtml ? `<details class="study-group"><summary>按卡点查看（${grouped.size} 处）</summary><ul>${groupedHtml}</ul></details>` : ""}
      ${matches.length ? `<form id="study-batch">
        <div class="study-batch-controls">
          <label><input type="checkbox" id="study-select-all">全选结果</label>
          <span id="study-selected" role="status">已选 0 条</span>
        </div>
        <div class="study-fields">
          <label>批量重要性<select name="priority">${options({ ...priorities, clear: "清除标记" }, "", "不修改")}</select></label>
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
    $("study-title").textContent = "个人索引";
    content.innerHTML = `${warning()}<div class="study-scopes" role="group" aria-label="条目范围">
      <button type="button" class="ghost-toggle${scope === "saved" ? " active" : ""}" data-study-scope="saved" aria-pressed="${scope === "saved"}">已标记</button>
      <button type="button" class="ghost-toggle${scope === "page" ? " active" : ""}" data-study-scope="page" aria-pressed="${scope === "page"}">本页条目</button>
    </div><div class="study-fields">
      ${scope === "saved" ? `
      <label>书籍<select data-study-filter="book">${options(Object.fromEntries(books), filters.book, "全部书籍")}</select></label>
      <label>章、节<select id="study-range" data-study-filter="range"></select></label>` : ""}
      <label>重要性<select data-study-filter="priority">${options(priorities, filters.priority, "全部")}</select></label>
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
          <label>掌握程度<select name="level">${options(levels, record?.level, "未标记")}</select></label>
        </div>
        <ul class="study-list">${(record?.blockers || []).map((blocker) => `<li><div>${itemLink(blocker)}</div>
          <button type="button" class="ghost-toggle" data-study-remove="${esc(blocker.key)}">移除卡点</button></li>`).join("")}</ul>
        <div class="study-actions">
          <button type="button" class="ghost-toggle" data-study-index>个人索引</button>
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
    picking = item;
    pickBar.hidden = !item;
    $("study-pick-label").textContent = item ? `为「${item.label}」选择卡点` : "";
    refreshButtons();
  }

  trigger.addEventListener("click", () => {
    renderIndex();
    open(trigger);
  });
  $("study-pick-cancel").addEventListener("click", () => {
    setPicking(null);
    trigger.focus({ preventScroll: true });
  });
  $("view").addEventListener("click", (event) => {
    const choice = event.target.closest("[data-study-level]");
    const button = choice ? choice.closest(".item-head").querySelector("[data-study-key]")
      : event.target.closest("[data-study-key]");
    if (!button) return;
    const item = itemFromButton(button);
    const { key } = item;
    if (choice) {
      const level = choice.dataset.studyLevel;
      updateRecord(item, (record) => {
        record.level = record.level === level ? "" : level;
      });
      if (storageError) { renderEditor(item); open(choice); }
      return;
    }
    if (!picking) {
      renderEditor(item);
      open(button);
      return;
    }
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
    $("study-batch-apply").disabled = !count || !(form.elements.priority.value || form.elements.level.value);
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
    const { priority, level } = event.target.elements;
    if (event.target.id === "study-batch") {
      const selected = new Set(new FormData(event.target).getAll("items"));
      const items = indexItems().filter((item) => selected.has(item.key));
      if (!items.length || !(priority.value || level.value)) return;
      updateRecords(items, (record) => {
        if (priority.value) record.priority = priority.value === "clear" ? "" : priority.value;
        if (level.value) record.level = level.value === "clear" ? "" : level.value;
      });
      renderIndex();
      const status = $("study-batch-status");
      status.textContent = storageError ? `已更新 ${items.length} 条，但浏览器未能保存。` : `已更新 ${items.length} 条标记。`;
      status.focus({ preventScroll: true });
      return;
    }
    const item = editing;
    updateRecord(item, (record) => {
      record.priority = priority.value;
      record.level = level.value;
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
    if (dialog.open && !editing) renderIndex();
  });

  window.StudyMarks = {
    button,
    levelButtons,
    setBooks(items) {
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

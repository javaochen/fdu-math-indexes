/* 数学命题索引 —— 纯静态前端（按书懒加载） */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const scheduleReadingScene = createReadingScene($("#reading-scene"));
  function closeSidebar() {
    if (window.SiteDrawer) window.SiteDrawer.close();
    else $("#sidebar").classList.remove("open");
  }

  let SITE = { title: "数学命题索引" };
  let BOOKS = [];              // 目录元数据（不含正文）
  let CACHE = new Map();       // bookId -> { ...meta, sections: [含 items] }
  let INDEX = new Map();       // "book/section/anchor" -> {item, section, book}
  let SRC = new Map();         // 同上 -> Markdown 源码
  let SEARCH = null;           // 全库搜索条目（按需合并）
  let SEARCH_LOADING = null;   // 全库索引的在途请求
  const SEARCH_PARTS = new Map(); // bookId -> 本书搜索条目
  let searchAll = false;       // 用户是否主动要求全库搜索
  const BOOK_LOADS = new Map();// bookId -> 在途请求
  let srcAll = false;
  let mode = "read";
  const randomGroupDefaults = 10;
  const unsavedRandomGroups = new Map();
  let turnRandomGroup = null;
  let stopRandomWalk = null;
  let randomHash = null;
  const readingChaptersSeen = new Map();
  let readingDraw = null;
  let readingReturn = null;
  let cardIdx = 0;
  let resumedTiming;
  const readingRevealDuration = 90000;
  let readingReveal = null;
  let readingRevealTimer;
  let fogAtlasRequested = false;
  let typeFilter = "all";
  const selectedItems = new Set();
  let pickPrefix = "";
  let pickItems = [];
  let pickSig = "";
  let pickKey;
  let currentMeta = null;
  let current = null;
  let query = "";
  let lastSearch = "";          // 最近一次搜索词，用于从结果页返回
  let searchState = null;       // 当前搜索结果，供“复制全部”使用
  const searchPageSizes = [20, 40, 80];
  let searchPageSize = 40;
  try {
    const saved = Number(localStorage.getItem("fduMath.searchPageSize"));
    if (searchPageSizes.includes(saved)) searchPageSize = saved;
  } catch (_) { /* The default also works without storage. */ }
  let searchOrigin = "";        // 进入搜索前的页面，清空搜索时恢复
  let searchBook = "";          // 当前搜索优先显示的书
  let mathObserver = null;
  let stopChapterContent = null;
  let stopExerciseLight = null;
  let restoreChapterPosition = null;
  let loadToken = 0;
  let stopBookEntries = null;
  let turnBookEntries = null;
  const bookEntryItems = new WeakMap();
  let exerciseView = false;
  const EXERCISES = new Map(); // 单独懒加载，正文与搜索无需读取习题图片
  const EXERCISE_LOADS = new Map();
  const collapsedChapters = new Set(); // `${bookId}/${chapterNo}`

  /* ---------------- 工具 ---------------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => String(s).toLowerCase().replace(/\\/g, "").replace(/\$/g, "").replace(/\s+/g, " ");
  const randomChoice = (items) => items[Math.floor(Math.random() * items.length)];

  // 与 tools/build.py 的 src_from_html 对应：书数据只存 html，源码按需还原。
  function srcFromHtml(html) {
    const paras = [];
    const re = /<p>([\s\S]*?)<\/p>/g;
    let m;
    while ((m = re.exec(String(html || "")))) paras.push(m[1]);
    return paras.map((p) => p
      .replace(/<strong>/g, "**").replace(/<\/strong>/g, "**")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&amp;/g, "&")).join("\n\n");
  }

  // 条目头还原成 content/ 里的写法：### 类型 编号 (标题) @页码。
  function itemHeadSrc(it) {
    let h = `### ${it.type}`;
    if (it.number) h += ` ${it.number}`;
    if (it.title) h += ` (${it.title})`;
    if (it.page) h += ` @${it.page}`;
    return h;
  }

  // 小标题与导语还原成 Markdown；导语只能从 html 反推。
  function blockSrc(block) {
    if (block.kind === "heading") {
      const h = `## ${block.number ? `${block.number} ` : ""}${block.title}`;
      return block.page ? `${h} @${block.page}` : h;
    }
    return srcFromHtml(block.html);
  }

  // 整节源码：节标题 + 按原书顺序穿插的小标题/导语 + 条目头与正文。
  function sectionSrc(s) {
    const items = s.items || [];
    const blocks = Array.isArray(s.blocks) ? s.blocks : [];
    const byItem = new Map();
    for (const block of blocks) {
      const at = Math.max(0, Math.min(items.length, block.before | 0));
      if (!byItem.has(at)) byItem.set(at, []);
      byItem.get(at).push(block);
    }
    const parts = [`## ${s.id}${s.title ? ` ${s.title}` : ""}`];
    for (let i = 0; i <= items.length; i++) {
      for (const block of byItem.get(i) || []) parts.push(blockSrc(block));
      if (i >= items.length) break;
      const it = items[i];
      parts.push(itemHeadSrc(it));
      parts.push(SRC.get(`${s.book.id}/${s.id}/${it.anchor}`) || srcFromHtml(it.html));
    }
    return parts.filter(Boolean).join("\n\n");
  }

  // 本节/本章习题源码：标题 + 题号头 + 题干。数据由 ensureExercises 按需加载。
  function exerciseSectionSrc(s) {
    if (s.chapterRows) {
      const parts = [`## ${s.title} · 习题`];
      for (const { it } of s.chapterRows) parts.push(itemHeadSrc(it), it.src || srcFromHtml(it.html));
      return parts.join("\n\n");
    }
    const rec = s.book && EXERCISES.get(s.book.id)?.[s.id];
    if (!rec || !rec.items.length) return "";
    const head = s.scope === "chapter"
      ? `## 第${s.chapter}章${s.chapterTitle ? ` ${s.chapterTitle}` : ""} · 习题`
      : `## ${s.id}${s.title ? ` ${s.title}` : ""} · 习题`;
    const parts = [head];
    for (const it of rec.items) {
      parts.push(itemHeadSrc(it));
      parts.push(SRC.get(`${s.book.id}/${s.id}/exercises/${it.anchor}`) || srcFromHtml(it.html));
    }
    return parts.filter(Boolean).join("\n\n");
  }

  // 章正文页“复制章正文”：只含章内各节正文；章正文页“复制章全部”另追加全章习题。
  async function chapterExerciseSrc(s) {
    const chapter = (s.book.chapters || []).find((ch) => String(ch.no) === String(s.chapter));
    if (!chapter) return "";
    await ensureExercises(s.book.id);
    const rows = chapterQuestions(s, chapter, EXERCISES.get(s.book.id) || {});
    if (!rows.length) return "";
    const parts = [`## ${s.title} · 习题`];
    for (const { it } of rows) {
      parts.push(itemHeadSrc(it));
      parts.push(it.src || srcFromHtml(it.html));
    }
    return parts.join("\n\n");
  }

  function chapterText(s) {
    return s.parts.map(sectionSrc).join("\n\n");
  }

  async function chapterAllText(s) {
    const parts = s.parts.map(sectionSrc);
    if (s.exerciseCount) {
      const ex = await chapterExerciseSrc(s);
      if (ex) parts.push(ex);
    }
    return parts.join("\n\n");
  }

  // 从章正文页或节页构造整章复制所需的上下文（其他节内容按需加载）。
  async function chapterContext(s) {
    if (!s) return null;
    const chapters = s.book.chapters || [];
    const chapter = s.scope === "chapter"
      ? chapters.find((ch) => String(ch.no) === String(s.chapter))
      : chapters.find((ch) => ch.sections.some((sec) => sec.id === s.id));
    if (!chapter) return null;
    if (s.scope === "chapter" && s.parts && s.parts.length) return s;
    const loaded = await ensureBook(s.book.id);
    const parts = loaded.sections.filter((sec) => String(sec.chapter) === String(chapter.no));
    return {
      id: chapterExerciseId(chapter), book: s.book, scope: "chapter", chapter: chapter.no,
      chapterTitle: chapter.title, title: chapterTitle(chapter),
      exerciseCount: chapterExerciseCount(chapter), exercises: chapter.exercises,
      parts, items: parts.flatMap((part) => part.items || []),
    };
  }

  // 节页“复制小节”：该节正文 + 节级习题（章级习题不并入）。
  async function sectionText(s) {
    if (s.scope === "chapter") return chapterAllText(s);
    let text = sectionSrc(s);
    if (exerciseInfo(s).status === "ready") {
      await ensureExercises(s.book.id);
      const ex = exerciseSectionSrc(s);
      if (ex) text += "\n\n" + ex;
    }
    return text;
  }

  // 多选复制：只处理当前节的条目，按原书顺序合并源码。
  function pickBarHtml() {
    return `<div class="pick-bar" data-pick-bar ${selectedItems.size ? "" : "hidden"}>
      <span>已选 <b data-pick-count>${selectedItems.size}</b> 条</span>
      <button class="sec-copy" type="button" data-pick-copy ${selectedItems.size ? "" : "disabled"}>复制选中</button>
      <button class="sec-copy" type="button" data-pick-clear>清空</button>
    </div>`;
  }

  function updatePickBar() {
    const bar = document.querySelector("[data-pick-bar]");
    if (bar) bar.hidden = selectedItems.size === 0;
    document.body.classList.toggle("has-picks", Boolean(selectedItems.size));
    const count = document.querySelector("[data-pick-count]");
    if (count) count.textContent = String(selectedItems.size);
    const copy = document.querySelector("[data-pick-copy]");
    if (copy) copy.disabled = selectedItems.size === 0;
    document.querySelectorAll("[data-pick]").forEach((btn) => {
      const picked = selectedItems.has(btn.dataset.pick);
      btn.textContent = picked ? "已选" : "选";
      btn.setAttribute("aria-pressed", picked ? "true" : "false");
      btn.classList.toggle("picked", picked);
      const card = btn.closest(".item");
      if (card) card.classList.toggle("picked", picked);
    });
  }

  function clearPicks() {
    selectedItems.clear();
    updatePickBar();
  }

  // 切换页面时换一套可选条目；前缀变化就清空旧选择。
  function setPickPage(items, prefix, key = (it) => `${prefix}/${it.anchor}`) {
    const list = items || [];
    const sig = `${prefix}|${list.map(key).join("|")}`;
    if (pickPrefix !== prefix || pickSig !== sig) {
      selectedItems.clear();
      pickPrefix = prefix;
      pickSig = sig;
    }
    pickItems = list;
    pickKey = key;
    updatePickBar();
  }

  function togglePick(key) {
    if (!key) return;
    if (selectedItems.has(key)) selectedItems.delete(key);
    else selectedItems.add(key);
    updatePickBar();
  }

  function selectedSource() {
    const parts = [];
    for (const entry of pickItems) {
      const key = pickKey(entry);
      if (!selectedItems.has(key)) continue;
      const it = entry.it || entry;
      parts.push(itemHeadSrc(it));
      parts.push(entrySource(key, it));
    }
    return parts.filter(Boolean).join("\n\n");
  }

  function avatar(b, cls = "") {
    const src = b && b.author_img ? b.author_img : "";
    if (!src) return "";
    const name = (b && b.author) || "";
    return `<span class="avatar ${cls}" title="${esc(name)}" aria-label="${esc(name)}">
      <img src="${esc(src)}" alt="" loading="lazy" onerror="this.parentNode.remove()">
    </span>`;
  }
  const FILTERS = [
    ["all", "全部", null],
    ["定理", "定理", ["定理"]],
    ["定义", "定义", ["定义"]],
    ["例", "例", ["例", "反例"]],
    ["其他", "其他", ["命题", "引理", "推论", "注", "构造", "公理"]],
  ];
  const FOG_HUES = [36, 56, 160, 208, 269, 326];
  const FANHAN_MOTIF_CUES = [
    "菱形、圆、方形 · p 增大时的单位球",
    "同宽逐层压扁 · 算子压缩一个方向",
    "两线夹椭圆 · 支撑线恰好相切",
    "直角三角形 · 投影与残差正交",
    "阶梯贴向交线 · 交替投影",
    "一波、两波、四波 · 正弦频率",
    "峰越来越窄 · 集中在小区间",
    "沿对角线排小方格 · 对角算子",
    "刻痕越排越密 · 谱点聚到零",
    "折线踏向交点 · 压缩迭代",
    "台阶边的小过冲 · 傅里叶部分和",
    "抬升再回落 · Volterra 积分累积",
    "尾部柱高下降 · 有限秩截断",
    "正负摆幅变小 · 配对趋零",
    "平行线穿过同一横截线 · 商空间陪集",
    "同一尖点的三条直线 · 次梯度",
  ];
  // Mirrors the 8×19 atlas grid, with Functional Analysis additions in the last two rows.
  const FOG_TILES = Array.from({ length: 136 + FANHAN_MOTIF_CUES.length }, (_, index) => ({
    index,
    position: `${(index % 8 * 100 / 7).toFixed(4)}% ${(Math.floor(index / 8) * 100 / 18).toFixed(4)}%`,
  }));

  function typeset(el) {
    if (!window.renderMathInElement) return;
    renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false, strict: false, trust: true,
    });
  }

  // 只渲染视口附近的条目，长节首屏更快
  function typesetLazy(root, sel = ".item", firstPass) {
    if (!window.renderMathInElement) { firstPass?.(); return; }
    if (mathObserver) { mathObserver.disconnect(); mathObserver = null; }
    const items = [...root.querySelectorAll(sel)];
    if (!items.length) { firstPass?.(); return; }
    mathObserver = new IntersectionObserver((entries, ob) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          typeset(en.target);
          en.target.classList.add("math-done");
          ob.unobserve(en.target);
        }
      });
      firstPass?.();
      firstPass = null;
    }, { rootMargin: "400px 0px" });
    items.forEach((el, i) => {
      if (i < 6) { typeset(el); el.classList.add("math-done"); }
      else mathObserver.observe(el);
    });
    if (items.length <= 6) firstPass?.();
  }

  function appendChapterRows(rows, renderRow, targetId, firstPass) {
    stopChapterContent?.();
    if (mathObserver) { mathObserver.disconnect(); mathObserver = null; }
    const list = $("#chapter-content");
    const more = $("#chapter-more");
    const batchSize = 12;
    let offset = 0;
    let frame = null;
    const hasObserver = typeof IntersectionObserver === "function";
    const math = hasObserver && new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          if (!target.classList.contains("math-done")) {
            typeset(target);
            target.classList.add("math-done");
          }
          math.unobserve(target);
        }
      }
    }, { rootMargin: "240px 0px" });
    const tail = hasObserver && new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting) && frame === null) {
        frame = requestAnimationFrame(() => {
          frame = null;
          append(offset + batchSize);
        });
      }
    }, { rootMargin: "360px 0px" });

    function append(end) {
      if (tail) tail.unobserve(more);
      const first = list.children.length;
      const batch = rows.slice(offset, end);
      if (batch.length) list.insertAdjacentHTML("beforeend", batch.map(renderRow).join(""));
      offset += batch.length;
      for (let i = first; i < list.children.length; i++) {
        const node = list.children[i];
        if (node.matches(".item, .prose, .subhead")) {
          if (math) math.observe(node);
          else typeset(node);
        }
        if (node.matches(".item")) {
          bookEntryItems.set(node, batch[i - first].it);
          trackChapterStarlight(node);
        }
      }
      more.hidden = offset >= rows.length;
      if (tail && !more.hidden) tail.observe(more);
    }

    function ensureVisible(id, top) {
      const where = id ? rows.findIndex((row) => row.id === id) : -1;
      if (where >= offset) append(where + batchSize);
      if (where < 0 && top > 0) {
        while (offset < rows.length && document.documentElement.scrollHeight < top + window.innerHeight) {
          append(offset + batchSize);
        }
      }
    }

    restoreChapterPosition = ensureVisible;
    more.onclick = () => append(offset + batchSize);
    stopChapterContent = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      if (tail) tail.disconnect();
      if (math) math.disconnect();
      more.onclick = null;
      stopChapterContent = restoreChapterPosition = null;
    };
    append(batchSize);
    ensureVisible(targetId);
    firstPass?.();
  }

  async function afterContentPaint(active, load) {
    if (!active()) return;
    // Allow the first layout and its formula fonts to settle before loading decoration.
    await new Promise((ready) => window.requestAnimationFrame(() => window.requestAnimationFrame(ready)));
    if (!active()) return;
    await document.fonts?.ready;
    if (!active()) return;
    const run = () => { if (active()) load(); };
    if (window.requestIdleCallback) window.requestIdleCallback(run);
    else setTimeout(run, 180);
  }

  function createReadingScene(image) {
    const wide = window.matchMedia?.("screen and (min-width: 861px) and (hover: hover) and (forced-colors: none)");
    if (!image || !wide) return () => {};
    let page;
    let revision = 0;

    function schedule() {
      const token = ++revision;
      const active = () => token === revision && page?.head?.isConnected
        && page.hash === location.hash && wide.matches && !document.hidden
        && document.documentElement?.dataset?.noRoom === undefined
        && !navigator.connection?.saveData && !image.getAttribute("src");
      afterContentPaint(active, () => {
        if (!image.decode) image.addEventListener("load", () => { image.hidden = false; }, { once: true });
        image.src = "assets/bg/library-reading-room.webp";
        image.decode?.().then(() => { image.hidden = false; }).catch(() => {});
      });
    }

    wide.addEventListener?.("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return (head, hash) => {
      if (!head?.isConnected || hash !== location.hash || image.getAttribute("src")) return;
      page = { head, hash };
      schedule();
    };
  }

  function scheduleFogAtlas() {
    if (fogAtlasRequested || !window.Image || !window.CSS?.supports("mask-image", "linear-gradient(#000, #000)")
        || window.matchMedia?.("(forced-colors: active)").matches) return;
    const card = $("#view [data-fog-fractal]");
    const hash = location.hash;
    const active = () => !fogAtlasRequested && card?.isConnected && location.hash === hash
      && document.documentElement?.dataset?.noFog === undefined
      && document.documentElement?.dataset?.noFogArt === undefined
      && !document.hidden && !navigator.connection?.saveData;
    afterContentPaint(active, () => {
      fogAtlasRequested = true;
      const image = new window.Image();
      image.fetchPriority = "low";
      image.decoding = "async";
      const ready = () => document.documentElement.classList.add("fog-atlas-ready");
      if (!image.decode) image.addEventListener("load", ready, { once: true });
      image.src = "assets/fog-fractals.webp?v=7";
      image.decode?.().then(ready).catch(() => {});
    });
  }

  function copyText(text, btn) {
    const done = () => {
      const old = btn.textContent;
      btn.textContent = "已复制";
      btn.classList.add("copied");
      setTimeout(() => { btn.textContent = old; btn.classList.remove("copied"); }, 1400);
    };
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (_) { /* 忽略 */ }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();
  }

  async function copyPageText(button, load) {
    const label = button.dataset.label || button.textContent;
    button.disabled = true;
    button.textContent = "复制中…";
    try {
      const text = await load();
      button.textContent = label;
      button.disabled = false;
      copyText(text, button);
    } catch (_) {
      button.textContent = "复制失败";
      button.disabled = false;
      setTimeout(() => { button.textContent = label; }, 1400);
    }
  }

  /* ---------------- 数据 ---------------- */
  async function loadBooks() {
    const res = await fetch("data/books.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("无法加载 data/books.json");
    const data = await res.json();
    SITE = data.site || SITE;
    BOOKS = data.books || [];
    if (window.PageJump) window.PageJump.init(BOOKS, {
      canPin: () => exerciseView || mode === "read" || mode === "random",
      getTimer: () => window.StudyTimer?.snapshot(),
      prepareScroll: (id, top) => restoreChapterPosition?.(id, top),
      open: (hash, timing) => {
        resumedTiming = timing ? { hash, timing } : null;
        clearTimeout(timer);
        leaveRandom();
        setMode("read");
        if (hash !== location.hash) location.hash = hash;
        else route();
      },
    });
    if (window.StudyMarks) window.StudyMarks.setBooks(BOOKS);
    document.title = SITE.title;
    buildBooks();
    // 空闲时预热搜索索引；书页只预热本书，首页才预热全库。
    const conn = navigator.connection;
    if (window.requestIdleCallback && !(conn && conn.saveData)) {
      window.requestIdleCallback(() => {
        if (studyIndexRoute()) return;
        const active = bookFromHash(location.hash);
        (active ? loadSearchBook(active) : loadSearch()).catch(() => {});
      }, { timeout: 8000 });
    }
  }

  async function fetchBook(id) {
    if (BOOK_LOADS.has(id)) return BOOK_LOADS.get(id);
    const request = (async () => {
      const res = await fetch(`data/${id}.json`);
      if (!res.ok) throw new Error(`无法加载 ${id}.json`);
      return res.json();
    })();
    BOOK_LOADS.set(id, request);
    request.catch(() => BOOK_LOADS.delete(id));
    return request;
  }

  // 悬停书按钮时提前取数据；点击时直接复用同一个请求。
  function prefetchBook(id) {
    if (!CACHE.has(id)) fetchBook(id).catch(() => {});
  }

  async function ensureBook(id) {
    if (CACHE.has(id)) return CACHE.get(id);
    const meta = BOOKS.find((b) => b.id === id);
    if (!meta) throw new Error(`未知的书 ${id}`);
    const data = await fetchBook(id);
    if (CACHE.has(id)) return CACHE.get(id);
    const metadata = new Map(meta.chapters.flatMap((ch) => ch.sections.map((s) => [s.id, s])));
    const sections = [];
    for (const ch of data.chapters) {
      for (const s of ch.sections) {
        const listed = metadata.get(s.id);
        const sec = { ...s, exercises: listed && listed.exercises, chapter: ch.no, chapterTitle: ch.title, book: meta };
        sections.push(sec);
        for (const it of sec.items) {
          INDEX.set(`${id}/${sec.id}/${it.anchor}`, { item: it, section: sec, book: meta });
          SRC.set(`${id}/${sec.id}/${it.anchor}`, it.src || srcFromHtml(it.html));
        }
      }
    }
    const loaded = { ...meta, chapters: data.chapters, sections };
    CACHE.set(id, loaded);
    return loaded;
  }

  const GROUP_LOADS = new Map();
  function loadBookGroups(id) {
    if (GROUP_LOADS.has(id)) return GROUP_LOADS.get(id);
    const request = (async () => {
      const res = await fetch(`data/${encodeURIComponent(id)}-groups.json`, { cache: "no-cache" });
      if (!res.ok) return null;
      return res.json();
    })();
    GROUP_LOADS.set(id, request);
    request.catch(() => GROUP_LOADS.delete(id));
    return request;
  }

  async function loadSearchBook(id) {
    if (SEARCH_PARTS.has(id)) return SEARCH_PARTS.get(id);
    const res = await fetch(`data/search/${id}.json`);
    if (!res.ok) throw new Error(`无法加载 search/${id}.json`);
    const data = await res.json();
    SEARCH_PARTS.set(id, data);
    return data;
  }

  async function loadSearch() {
    if (SEARCH) return SEARCH;
    if (!SEARCH_LOADING) {
      SEARCH_LOADING = (async () => {
        const lists = await Promise.all(BOOKS.map((b) => loadSearchBook(b.id).catch(() => [])));
        SEARCH = BOOKS.flatMap((b, i) => lists[i]);
        return SEARCH;
      })();
      SEARCH_LOADING.catch(() => { SEARCH_LOADING = null; });
    }
    return SEARCH_LOADING;
  }

  function fetchExercises(id) {
    if (EXERCISE_LOADS.has(id)) return EXERCISE_LOADS.get(id);
    const request = (async () => {
      const res = await fetch(`data/${id}-exercises.json`, { cache: "no-cache" });
      if (!res.ok) throw new Error("无法加载本书习题，请稍后重试");
      const data = await res.json();
      return data.sections || {};
    })();
    EXERCISE_LOADS.set(id, request);
    request.catch(() => EXERCISE_LOADS.delete(id));
    return request;
  }

  async function ensureExercises(id) {
    if (EXERCISES.has(id)) return EXERCISES.get(id);
    const sections = await fetchExercises(id);
    for (const [sid, record] of Object.entries(sections)) {
      for (const it of record.items || []) {
        const key = `${id}/${sid}/exercises/${it.anchor}`;
        INDEX.set(key, { item: it });
        SRC.set(key, it.src || srcFromHtml(it.html));
      }
    }
    EXERCISES.set(id, sections);
    return sections;
  }

  function setExerciseView(on) {
    if (!on) stopExerciseLight?.();
    document.body.classList.remove("network-home");
    exerciseView = on;
    document.body.classList.toggle("exercise-mode", on);
    document.querySelectorAll(".mode, #src-btn").forEach((el) => {
      el.disabled = on && el.dataset.mode !== "random";
    });
  }

  function sectionUrl(bookId, sectionId, exercises = false) {
    return `#/${encodeURIComponent(bookId)}/${encodeURIComponent(sectionId)}${exercises ? "/exercises" : ""}`;
  }

  function exerciseInfo(s) {
    return s.exercises || { status: "unrecorded", count: 0, pages: "" };
  }

  function chapterExerciseId(chapter) {
    return chapter.exercises && chapter.exercises.id || `chapter-${chapter.no}`;
  }

  function chapterExerciseCount(chapter) {
    return [chapter, ...chapter.sections].reduce((count, entry) => {
      const info = exerciseInfo(entry);
      return count + (info.status === "ready" ? info.count : 0);
    }, 0);
  }

  function chapterTitle(chapter) {
    const number = /^\d+$/.test(chapter.no) ? `第${chapter.no}章` : `附录 ${chapter.no}`;
    return chapter.title ? `${number} ${chapter.title}` : number;
  }

  function chapterExerciseForSection(s) {
    const id = exerciseInfo(s).chapter_id;
    return id && (s.book.chapters || []).find((ch) => chapterExerciseId(ch) === id);
  }

  // 章末习题主题通过 sections 关联到正文节；只做导航，不复制题目。
  function chapterGroupsForSection(s) {
    const chapter = chapterExerciseForSection(s);
    const info = chapter && chapter.exercises;
    if (!info || !Array.isArray(info.groups)) return { chapter, groups: [] };
    return { chapter, groups: info.groups.filter((group) => (group.sections || []).includes(s.id)) };
  }

  function findSection(book, id) {
    for (const chapter of book.chapters || []) {
      const section = chapter.sections.find((x) => x.id === id);
      if (section) return section;
    }
    return null;
  }

  function topicUrl(bookId, chapterId, groupId) {
    return `${sectionUrl(bookId, chapterId, true)}/topic-${encodeURIComponent(groupId)}`;
  }

  function exerciseLabel(s) {
    const info = exerciseInfo(s);
    return info.status === "ready" ? `习题 ${info.count} 题`
      : info.status === "none" ? "无独立习题" : "习题未录入";
  }

  function sectionTabs(s, exercises = false) {
    if (s.scope === "chapter") {
      return `<nav class="section-tabs" aria-label="本章内容">
        <a href="${esc(sectionUrl(s.book.id, s.id))}"${exercises ? "" : ' aria-current="page"'}>${exercises ? "返回本章" : "章正文"}</a>
        ${s.exerciseCount || exercises ? `<a href="${esc(sectionUrl(s.book.id, s.id, true))}"${exercises ? ' aria-current="page"' : ""}>章习题</a>` : ""}
      </nav>`;
    }
    const chapter = chapterExerciseForSection(s);
    const chapterInfo = chapter && chapter.exercises;
    const exerciseId = chapterInfo ? chapterExerciseId(chapter) : s.id;
    const label = chapterInfo ? `本章习题 ${chapterExerciseCount(chapter)} 题` : exerciseLabel(s);
    const related = chapterGroupsForSection(s);
    const topicTabs = related.groups.map((group) =>
      `<a class="tab-topic" href="${esc(topicUrl(s.book.id, chapterExerciseId(related.chapter), group.id))}">相关习题 · ${esc(group.title)}<span>${group.count} 题</span></a>`).join("");
    return `<nav class="section-tabs" aria-label="本节内容">
      <a href="${esc(sectionUrl(s.book.id, s.id))}"${exercises ? "" : ' aria-current="page"'}>正文</a>
      <a href="${esc(sectionUrl(s.book.id, exerciseId, true))}"${exercises ? ' aria-current="page"' : ""}>${esc(label)}</a>${topicTabs}
    </nav>`;
  }

  /* ---------------- 侧栏 ---------------- */
  function buildBooks() {
    const el = $("#books");
    el.innerHTML = BOOKS.map((b) => `
      <button class="book-btn" type="button" data-book="${esc(b.id)}" title="${esc(b.title)}">
        <span class="bk-name">${esc(b.short || b.title)}</span><span class="cnt">${b.count || "待录入"}</span></button>`).join("");
    el.querySelectorAll(".book-btn").forEach((btn) => {
      const warm = () => prefetchBook(btn.dataset.book);
      btn.addEventListener("pointerenter", warm, { passive: true });
      btn.addEventListener("focus", warm);
    });
  }

  function buildToc(meta) {
    const nav = $("#toc");
    if (!meta) { nav.innerHTML = ""; return; }
    if (!meta.chapters || !meta.chapters.length) {
      nav.innerHTML = `<div class="toc-empty">本书尚未录入条目。</div>`;
      return;
    }
    let html = "";
    for (const ch of meta.chapters) {
      const key = `${meta.id}/${ch.no}`;
      const id = chapterExerciseId(ch);
      const count = chapterExerciseCount(ch);
      const title = ch.title || `第${ch.no}章`;
      const holdsCurrent = !!(current && currentMeta && currentMeta.id === meta.id &&
        (ch.sections.some((s) => s.id === current.id) || current.scope === "chapter" && String(current.chapter) === String(ch.no)));
      const collapsed = !holdsCurrent && collapsedChapters.has(key);
      html += `<div class="chap${collapsed ? " collapsed" : ""}" data-ch="${esc(String(ch.no))}">
        <div class="chap-title">
          <button class="chap-toggle" type="button" aria-expanded="${!collapsed}" aria-label="${esc(title)}的小节目录" aria-controls="toc-${esc(id)}"></button>
          <a class="sec-link ch-name" href="${esc(sectionUrl(meta.id, id))}" data-sec="${esc(id)}" title="${esc(title)}">${esc(title)}</a>
          ${count ? chapterExerciseLink(meta, ch, count, true) : ""}
        </div><div class="chap-secs" id="toc-${esc(id)}">`;
      for (const s of ch.sections) {
        html += `<div class="toc-section-row"><a class="sec-link" href="#/${esc(meta.id)}/${esc(s.id)}" data-sec="${esc(s.id)}">
          <span>${esc(s.id)}&nbsp;${esc(s.title)}</span><span class="n">${s.count}</span></a>`;
        if (exerciseInfo(s).status === "ready") {
          html += `<a class="sec-link toc-exercises toc-exercises-inline" href="${esc(sectionUrl(meta.id, s.id, true))}" data-sec="${esc(s.id)}" data-exercises="1" aria-label="${esc(s.id)} ${esc(s.title)}，习题 ${exerciseInfo(s).count} 题" title="本节 ${exerciseInfo(s).count} 道习题">
            <span>习题</span><span class="n">${exerciseInfo(s).count}</span></a>`;
        }
        html += `</div>`;
      }
      html += `</div></div>`;
    }
    nav.innerHTML = html;
    nav.scrollTop = 0;
  }

  function chapterExerciseLink(meta, ch, count, sidebar = false) {
    const id = chapterExerciseId(ch);
    return `<a class="${sidebar ? "sec-link " : ""}chapter-exercises" href="${esc(sectionUrl(meta.id, id, true))}" data-sec="${esc(id)}" data-exercises="1"
      aria-label="${esc(chapterTitle(ch))}，章习题 ${count} 题" title="${count} 道习题">章习题</a>`;
  }

  function toggleChapter(head) {
    const chap = head.closest(".chap");
    chap.classList.toggle("collapsed");
    const on = !chap.classList.contains("collapsed");
    head.setAttribute("aria-expanded", on ? "true" : "false");
    const key = `${currentMeta ? currentMeta.id : ""}/${chap.dataset.ch}`;
    if (on) collapsedChapters.delete(key); else collapsedChapters.add(key);
  }

  function bindToc() {
    const nav = $("#toc");
    nav.addEventListener("click", (e) => {
      const head = e.target.closest(".chap-toggle");
      if (head) toggleChapter(head);
    });
  }

  const BOOK_BG = {
    shufen: "blackboard", shufen1: "blackboard",
    gaodai: "manuscript", choudai: "manuscript",
    tuopu: "geometry", weifenjihe: "geometry",
    fanhan: "library", shibian: "library", fubian: "library",
    gailv: "blackboard", changwei: "blackboard", NumericalDE: "blackboard",
    kongzhi: "blackboard", shuwuli: "blackboard", youhua: "blackboard", feixianxing: "blackboard",
  };

  const BOOK_MARKS = {
    shufen1: "lim", shufen: "∫", gaodai: "det", gaodai_fudao: "A⁻¹",
    changwei: "ẋ", choudai: "G/H", fubian: "ℂ", shibian: "μ",
    tuopu: "∪", gailv: "ℙ", fanhan: "‖T‖", weifenjihe: "∇",
    NumericalDE: "Δt", feixianxing: "↻", kongzhi: "Ax", shuwuli: "∂", youhua: "min",
  };

  function coverMark(book) {
    return `<span class="cover-mark" aria-hidden="true">${esc(BOOK_MARKS[book.id] || "∑")}</span>`;
  }

  function firstExerciseLink(book) {
    for (const chapter of book.chapters || []) {
      if (chapterExerciseCount(chapter)) return sectionUrl(book.id, chapterExerciseId(chapter), true);
    }
    return "";
  }

  function setBookBackground(meta) {
    document.body.dataset.bg = meta
      ? (meta.id === "none" ? "none" : BOOK_BG[meta.id] || "library")
      : "library";
  }

  function setBook(meta) {
    currentMeta = meta;
    setBookBackground(meta);
    document.querySelectorAll(".book-btn").forEach((x) => x.classList.toggle("active", x.dataset.book === meta.id));
    buildToc(meta);
  }

  function markActive() {
    let active = null;
    const markExercises = exerciseView && current && (current.exerciseCount || exerciseInfo(current).status === "ready");
    document.querySelectorAll(".sec-link").forEach((a) => {
      const on = !!(current && a.dataset.sec === current.id &&
        a.getAttribute("href").includes(`/${currentMeta.id}/`) &&
        Boolean(a.dataset.exercises) === Boolean(markExercises));
      a.classList.toggle("active", on);
      if (on) active = a;
    });
    if (!active) return;

    // 当前节所在章若被折叠，自动展开
    const chap = active.closest(".chap");
    if (chap && chap.classList.contains("collapsed")) {
      chap.classList.remove("collapsed");
      const head = chap.querySelector(".chap-toggle");
      if (head) head.setAttribute("aria-expanded", "true");
      collapsedChapters.delete(`${currentMeta.id}/${chap.dataset.ch}`);
    }

    // 当前节不在滑动窗可视范围时，滚到中间
    const nav = $("#toc");
    const r = active.getBoundingClientRect();
    const nr = nav.getBoundingClientRect();
    if (r.top < nr.top + 24 || r.bottom > nr.bottom - 8) {
      nav.scrollTo({ top: nav.scrollTop + (r.top - nr.top) - nav.clientHeight / 2 + r.height / 2, behavior: "auto" });
    }
  }

  /* ---------------- 条目 ---------------- */
  function entrySource(key, item) {
    item ||= INDEX.get(key)?.item;
    return SRC.get(key) || item?.src || (item ? srcFromHtml(item.html) : "");
  }

  function srcBlock(key, item) {
    return `<pre class="src">${esc(entrySource(key, item))}</pre>`;
  }

  function itemSeed(key) {
    let hash = 2166136261;
    for (let i = 0; i < key.length; i++) {
      hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
    }
    return hash >>> 0;
  }

  function itemStarlight(position) {
    const side = position & 1 ? "right" : "left";
    const inset = 1 + ((position >>> 1) % 2);
    const height = 22 + ((position >>> 3) % 57);
    const hue = Math.floor(Math.random() * 360);
    const duration = 4 + ((position >>> 10) % 40) / 10;
    const delay = -((position >>> 16) % 40) / 10;
    const peak = 1.04 + ((position >>> 22) % 9) / 100;
    return `<span class="item-starlight" aria-hidden="true" style="${side}:${inset}px;top:${height}%;--star-hue:${hue};--star-duration:${duration}s;--star-delay:${delay}s;--star-peak:${peak}">✦</span>`;
  }

  function fogAttributes(seed) {
    // Mix neighboring anchors before assigning separate bits to each visual choice.
    let bits = Math.imul(seed ^ (seed >>> 16), 0x7feb352d);
    bits = Math.imul(bits ^ (bits >>> 15), 0x846ca68b);
    bits = (bits ^ (bits >>> 16)) >>> 0;
    const tile = (bits & 7) === 0 ? null : FOG_TILES[(seed >>> 8) % FOG_TILES.length];
    const motif = tile ? ` data-fog-fractal="${tile.index}"` : "";
    const shape = (seed >>> 29) & 3;
    const x = 18 + ((bits >>> 4) & 63);
    const y = 12 + ((((bits >>> 10) & 127) * 77) >>> 7);
    const width = 10 + ((((bits >>> 17) & 15) * 15) >>> 4);
    const height = 42 + ((((bits >>> 21) & 31) * 34) >>> 5);
    const hue = FOG_HUES[((bits >>> 26) * FOG_HUES.length) >>> 6];
    const tilePosition = tile ? `;--fog-tile-position:${tile.position}` : "";
    return ` data-reading-fog tabindex="0" aria-keyshortcuts="Space" data-fog-shape="${shape}"${motif} style="--fog-hue:${hue};--fog-x:${x}%;--fog-y:${y}%;--fog-width:${width}%;--fog-height:${height}px${tilePosition}"`;
  }

  function watchStarlight() {
    if (typeof IntersectionObserver === "undefined" || typeof MutationObserver === "undefined") return () => {};
    const view = $("#view");
    const visible = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle("starlight-visible", isIntersecting);
      }
    });
    // The views replace their top-level content when rendering a new batch or page.
    new MutationObserver(() => {
      visible.disconnect();
      view.querySelectorAll(".item").forEach((item) => visible.observe(item));
    }).observe(view, { childList: true });
    return (item) => visible.observe(item);
  }

  function watchReadingFog() {
    if (!window.matchMedia?.("(hover: none)").matches || typeof MutationObserver === "undefined") return () => {};
    const view = $("#view");
    const selector = "[data-reading-fog]";
    let open = null;
    let hasFog = false;
    let timer;

    function revealAtReadingPosition() {
      const { left, right } = view.getBoundingClientRect();
      const x = (Math.max(0, left) + Math.min(window.innerWidth, right)) / 2;
      // Prefer the middle, with nearby points for short items and the last item on a page.
      for (const height of [0.5, 0.65, 0.35, 0.8, 0.2]) {
        const item = document.elementFromPoint(x, window.innerHeight * height)?.closest(selector);
        if (!item || !view.contains(item)) continue;
        if (item !== open) {
          open?.classList.remove("reading-fog-open");
          open = item;
          open.classList.add("reading-fog-open");
        }
        return;
      }
    }

    function schedule() {
      clearTimeout(timer);
      if (hasFog) timer = setTimeout(revealAtReadingPosition, 100);
    }

    function refresh() {
      if (open && !view.contains(open)) open = null;
      hasFog = Boolean(view.querySelector(selector));
      schedule();
    }
    new MutationObserver(refresh).observe(view, { childList: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return refresh;
  }

  function itemHtml(it, opts = {}) {
    const key = `${it.bookId || ""}/${it.secId || ""}/${it.anchor}`;
    const showSrc = srcAll;
    const hasStarlight = opts.starlight !== false;
    const seed = opts.fog || hasStarlight ? itemSeed(key) : 0;
    const fog = opts.fog ? fogAttributes(seed) : "";
    const query = Array.from([it.title, entrySource(key, it)].filter(Boolean).join(" ")
      .replace(/\*\*|\$/g, "").replace(/\s+/g, " ").trim()).slice(0, 160).join("");
    const head = `
      <div class="item-head">
        <span class="badge">${esc(it.type)}</span>
        ${it.number ? `<span class="num">${esc(it.number)}</span>` : ""}
        ${it.title ? `<span class="title">${esc(it.title)}</span>` : ""}
        ${opts.sectionHeading ? `<span class="exercise-section-heading" title="${esc(opts.sectionHeading)}">${esc(opts.sectionHeading)}</span>` : ""}
        <span class="head-right">
          ${opts.selectable ? `<button class="item-pick" type="button" data-pick="${esc(key)}"
            aria-pressed="${selectedItems.has(key) ? "true" : "false"}"
            title="选择该条">${selectedItems.has(key) ? "已选" : "选"}</button>` : ""}
          ${opts.href ? `<a class="sr-src book-entry-source" href="${esc(opts.href)}">${esc(opts.label)}</a>`
            : opts.label ? `<span class="sr-src">${esc(opts.label)}</span>` : ""}
          <span class="pageref">p.${it.page}</span>
          ${window.StudyMarks ? window.StudyMarks.button(key, it, opts.showStudyTags) : ""}
          <button class="src-copy" type="button" data-copy-src="${esc(key)}"
            title="复制该条的 Markdown/LaTeX 源码">复制</button>
          ${query ? `<a class="item-search" href="https://www.google.com/search?q=${esc(encodeURIComponent(query))}"
            target="_blank" rel="noopener noreferrer" title="用 Google 搜索这条内容（新标签页）">搜索</a>` : ""}
        </span>
      </div>`;
    const inner = showSrc ? srcBlock(key, it) : it.html;
    const hide = opts.hidden && (opts.force || !!it.title);
    const body = hide
      ? `<div class="stmt hidden-stmt">${inner}</div>
         <button class="reveal" type="button" aria-keyshortcuts="Space">显示陈述</button>`
      : `<div class="stmt">${inner}</div>`;
    return `<article class="item${hide ? "" : " revealed"}${opts.comprehensive ? " comprehensive-exercise" : ""}"${fog}
      data-type="${esc(it.type)}" data-anchor="${esc(it.anchor)}" data-key="${esc(key)}"
      id="i-${esc(it.bookId || "")}-${esc(it.secId || "")}-${esc(it.anchor)}">${head}${body}${hasStarlight ? itemStarlight(seed) : ""}</article>`;
  }

  function blockHtml(block, key) {
    if (block.kind === "heading") {
      return `<h2 class="subhead">
        ${block.number ? `<span class="subhead-no">${esc(block.number)}</span>` : ""}
        <span class="subhead-title">${block.html_title || esc(block.title)}</span>
        ${block.page ? `<span class="subhead-page">p.${block.page}</span>` : ""}
      </h2>`;
    }
    return `<div class="prose"${fogAttributes(itemSeed(key))}><div class="prose-content">${block.html || ""}</div></div>`;
  }

  function spaceTarget(target) {
    const random = mode === "random";
    if (!random) {
      const focused = target.closest("[data-reading-fog]");
      if (focused) return focused;
    }
    const cards = document.querySelectorAll(random ? ".random-items .item:not(.revealed)" : "[data-reading-fog]");
    const mid = window.innerHeight / 2;
    let best = null, bestD = Infinity;
    for (const el of cards) {
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= window.innerHeight) continue;
      const d = random ? Math.abs((r.top + r.bottom) / 2 - mid) : Math.max(r.top - mid, mid - r.bottom, 0);
      if (d < bestD) { best = el; bestD = d; }
    }
    return best;
  }

  function revealItem(card) {
    const button = card.querySelector(".reveal");
    const hadFocus = button && button === document.activeElement;
    card.classList.add("revealed");
    button?.remove();
    if (!card.classList.contains("math-done")) {
      typeset(card);
      card.classList.add("math-done");
    }
    if (hadFocus) {
      card.tabIndex = -1;
      card.focus({ preventScroll: true });
    }
  }

  function paintCard(card) {
    if (!card) return;
    const key = card.dataset.key;
    const item = bookEntryItems.get(card) || INDEX.get(key)?.item;
    if (!item) return;
    const show = srcAll;
    const stmt = card.querySelector(".stmt");
    if (!stmt) return;
    stmt.innerHTML = show ? srcBlock(key, item) : item.html;
    if (!show && card.classList.contains("revealed")) {
      typeset(card.classList.contains("math-done") ? stmt : card);
      card.classList.add("math-done");
    }
  }

  function filterItems(items) {
    const f = FILTERS.find((x) => x[0] === typeFilter);
    if (!f || !f[2]) return items;
    return items.filter((it) => f[2].includes(it.type));
  }

  function setPageCommands(kind, source = kind === "section" || kind === "random") {
    const btn = $("#copy-btn");
    const bookId = bookFromHash(location.hash);
    const book = BOOKS.find((meta) => meta.id === bookId);
    const chapterTextBtn = $("#copy-chapter-text");
    const chapterAllBtn = $("#copy-chapter-all");
    const sectionCmd = $("#copy-section-command");
    const sectionChoice = $("#copy-section-choice");
    const sectionGo = $("#copy-section-go");
    bookEntriesCommand.hidden = !(book?.count || book?.exercise_count);
    srcBtn.hidden = !source;
    commandMenu.hidden = !kind && !source && bookEntriesCommand.hidden;
    if (commandMenu.hidden) commandMenu.open = false;
    btn.hidden = !kind;
    btn.onclick = null;
    btn.disabled = false;
    delete btn.dataset.copySection;
    delete btn.dataset.copyExercises;
    delete btn.dataset.copyChapterText;
    delete btn.dataset.copyChapterAll;
    for (const extra of [chapterTextBtn, chapterAllBtn, sectionCmd, sectionGo]) {
      if (!extra) continue;
      extra.hidden = true;
      extra.disabled = false;
      delete extra.dataset.copyChapterText;
      delete extra.dataset.copyChapterAll;
      delete extra.dataset.copyChosenSection;
      delete extra.dataset.label;
    }
    if (sectionChoice) sectionChoice.innerHTML = "";
    const selftestBtn = $("#selftest-btn");
    const selftestActive = parseHash().secId === "selftest";
    if (selftestBtn) {
      selftestBtn.textContent = "全书快速自测";
      selftestBtn.hidden = !book?.selftest || selftestActive;
      selftestBtn.onclick = null;
      if (book?.selftest && !selftestActive) {
        selftestBtn.onclick = () => { location.hash = `#/${encodeURIComponent(book.id)}/selftest`; };
      }
    }
    if (!kind) return;
    const label = { section: "复制小节", chapterText: "复制章正文", chapter: "复制本章习题", mixed: "复制综合", exercises: "复制习题", random: "复制本卷" }[kind];
    btn.textContent = label;
    btn.dataset.label = label;
    if (kind === "section") btn.dataset.copySection = "";
    else if (kind === "chapterText") btn.dataset.copyChapterText = "";
    else if (kind !== "random") btn.dataset.copyExercises = "";
    if (kind === "random" || !current || !current.book) return;
    if (kind !== "chapterText") {
      chapterTextBtn.hidden = false;
      chapterTextBtn.dataset.copyChapterText = "";
      chapterTextBtn.dataset.label = "复制章正文";
    }
    chapterAllBtn.hidden = false;
    chapterAllBtn.dataset.copyChapterAll = "";
    chapterAllBtn.dataset.label = "复制章全部";
    if (kind === "chapterText" && current.parts && current.parts.length) {
      sectionCmd.hidden = false;
      sectionChoice.innerHTML = current.parts.map((part) =>
        `<option value="${esc(part.id)}">${esc(part.id)}${part.title ? ` ${esc(part.title)}` : ""}</option>`).join("");
      sectionGo.hidden = false;
      sectionGo.dataset.copyChosenSection = "";
      sectionGo.dataset.label = "复制小节";
    }
  }

  // 共用页头：正文、节习题、章习题、随机都用同一套结构（标题行、元信息、标签、头像）。
  function pageHead({ book, title, meta, tagline = "", tabs = "", extra = "", note = "", readingSection = false }) {
    const back = readingReturn?.to === location.hash
      ? `<a class="reading-return" href="${esc(readingReturn.from)}">← 返回原处</a>` : "";
    return `<div class="sec-head"${readingSection ? " data-reading-section" : ""}>
      <div class="sec-body">
        <div class="sec-main">
          <div class="sec-title-row">
            <h1 class="section-title">${title}</h1>
          </div>
          ${meta || back ? `<div class="meta">${back}${meta || ""}</div>` : ""}
          ${tagline ? `<p class="page-tagline">${esc(tagline)}</p>` : ""}
          ${note}
          ${tabs}
          ${extra}
        </div>
        ${book && book.author_img ? `<div class="sec-avatar">${avatar(book, "avatar-xl")}</div>` : ""}
      </div>
    </div>`;
  }

  const PHRASES = {
    search: [
      "搜到后先回忆，再点开。",
      "先猜结论，再对照原文。",
      "用结果自测：它属于哪一节？",
      "点开前，先说一遍条件。",
    ],
  };

  function pickPhrase(kind) {
    return randomChoice(PHRASES[kind]);
  }

  function chooseReadingChapter(section) {
    if (readingDraw?.section === section) return readingDraw.chapter;
    const book = section.book;
    let seen = readingChaptersSeen.get(book.id);
    if (!seen) readingChaptersSeen.set(book.id, seen = new Set());
    seen.add(section.chapter);
    const chapters = (book.chapters || []).filter((chapter) =>
      exerciseInfo(chapter).status === "ready" || chapter.sections.some((sec) =>
        sec.count || exerciseInfo(sec).status === "ready"));
    const other = chapters.filter((chapter) => chapter.no !== section.chapter);
    const unseen = other.filter((chapter) => !seen.has(chapter.no));
    const chapter = randomChoice(unseen.length ? unseen : other.length ? other : chapters);
    readingDraw = { section, chapter };
    return chapter;
  }

  async function openReadingDraw(section, chapter, button) {
    const from = location.hash;
    const token = loadToken;
    button.disabled = true;
    let href;
    const exerciseIds = chapter.sections
      .filter((sec) => exerciseInfo(sec).status === "ready")
      .map((sec) => sec.id);
    if (exerciseInfo(chapter).status === "ready") exerciseIds.push(chapterExerciseId(chapter));
    if (exerciseIds.length) {
      try {
        const records = await ensureExercises(section.book.id);
        const id = randomChoice(exerciseIds.filter((id) => records[id]?.items?.length));
        if (id) href = `${sectionUrl(section.book.id, id, true)}/${encodeURIComponent(randomChoice(records[id].items).anchor)}`;
      } catch (_) { /* Fall back to the already loaded chapter text. */ }
    }
    if (!href) {
      const cached = CACHE.get(section.book.id);
      const book = cached || await fetchBook(section.book.id).catch(() => null);
      const sections = (book?.chapters.find((ch) => ch.no === chapter.no)?.sections || [])
        .filter((sec) => sec.items.length);
      const other = sections.filter((sec) => sec.id !== section.id);
      const target = randomChoice(other.length ? other : sections);
      if (target) {
        const examples = target.items.filter((item) => item.type === "例" || item.type === "问题");
        const item = randomChoice(examples.length ? examples : target.items);
        href = `${sectionUrl(section.book.id, target.id)}/${encodeURIComponent(item.anchor)}`;
      }
    }
    if (token !== loadToken || location.hash !== from || !button.isConnected) return;
    if (!href || href === from) {
      button.disabled = false;
      return;
    }
    readingChaptersSeen.get(section.book.id).add(chapter.no);
    readingDraw = null;
    readingReturn = { from, to: href, top: window.scrollY };
    location.hash = href;
  }

  function isReadingRevealed(section) {
    return Boolean(readingReveal && readingReveal.section === section && readingReveal.until > Date.now());
  }

  function syncReadingReveal() {
    const button = $("#reveal-reading");
    const open = Boolean(button && isReadingRevealed(current));
    $("#view").classList.toggle("reading-unveiled", open);
    if (button) {
      button.classList.toggle("active", open);
      button.setAttribute("aria-pressed", String(open));
      button.textContent = open ? "恢复遮挡" : "全部展开 90 秒";
    }
  }

  function toggleReadingReveal() {
    const open = !isReadingRevealed(current);
    clearTimeout(readingRevealTimer);
    readingReveal = open ? { section: current, until: Date.now() + readingRevealDuration } : null;
    if (open) {
      readingRevealTimer = setTimeout(() => {
        readingReveal = null;
        syncReadingReveal();
      }, readingRevealDuration);
    }
    syncReadingReveal();
  }

  function sectionHead(s, readingSection = false) {
    setExerciseView(false);
    setPageCommands(s.scope === "chapter" ? "chapterText" : "section", true);
    document.body.classList.remove("home-mode", "card-mode");
    const b = s.book;
    const chips = FILTERS.map(([key, label, types]) => {
      const n = types ? s.items.filter((it) => types.includes(it.type)).length : s.items.length;
      return `<button class="chip${typeFilter === key ? " active" : ""}" type="button" data-filter="${key}">${label}<em>${n}</em></button>`;
    }).join("");
    const revealBtn = readingSection ? '<button class="chip" id="reveal-reading" type="button">全部展开 90 秒</button>' : "";
    const chapter = chooseReadingChapter(s);
    const randomBtn = chapter ? `<button id="reading-draw" class="chip" type="button"
      title="${esc(chapter.title || "")}">随机题 · 第${esc(chapter.no)}章</button>` : "";
    return pageHead({
      book: b,
      title: s.scope === "chapter" ? esc(s.title) : `${esc(s.id)}&nbsp;&nbsp;${esc(s.title)}`,
      readingSection,
      tabs: sectionTabs(s),
      extra: `<div class="filters">${chips}${revealBtn}${randomBtn}</div>`,
    });
  }

  const sectionReadingOrders = new WeakMap();

  function sectionReadingOrder(book) {
    if (sectionReadingOrders.has(book)) return sectionReadingOrders.get(book);
    const pages = [];
    for (const chapter of book.chapters || []) {
      for (const section of chapter.sections) {
        const title = `${section.id} ${section.title}`;
        pages.push({ href: sectionUrl(book.id, section.id), title });
        if (exerciseInfo(section).status === "ready" && !exerciseInfo(section).chapter_id) {
          pages.push({ href: sectionUrl(book.id, section.id, true), title: `${title} · 习题` });
        }
      }
    }
    sectionReadingOrders.set(book, pages);
    return pages;
  }

  function pageNeighbors(s, exercises) {
    if (s.scope === "chapter") {
      const chapters = s.book.chapters;
      const index = chapters.findIndex((ch) => String(ch.no) === String(s.chapter));
      const page = (ch, ex = false) => ch && ({
        href: sectionUrl(s.book.id, chapterExerciseId(ch), ex),
        title: chapterTitle(ch) + (ex ? " · 章习题" : ""),
      });
      const previous = chapters[index - 1];
      const groups = exercises && s.exerciseGroup ? exerciseInfo(s).groups || [] : [];
      const groupIndex = groups.findIndex((group) => group.id === s.exerciseGroup);
      const topic = (group) => group && ({
        href: topicUrl(s.book.id, s.id, group.id),
        title: `第${s.chapter}章 · ${group.title}`,
      });
      return {
        previous: topic(groups[groupIndex - 1]) ||
          (exercises ? page(chapters[index]) : page(previous, previous && chapterExerciseCount(previous) > 0)),
        next: (groupIndex >= 0 && topic(groups[groupIndex + 1])) ||
          (!exercises && s.exerciseCount ? page(chapters[index], true) : page(chapters[index + 1])),
      };
    }
    const pages = sectionReadingOrder(s.book);
    const href = sectionUrl(s.book.id, s.id, exercises);
    const index = pages.findIndex(page => page.href === href);
    if (index >= 0) return { previous: pages[index - 1], next: pages[index + 1], index, total: pages.length };
    // An old direct link can still show an unrecorded exercise page between these neighbors.
    if (!exercises) return {};
    const before = pages.findIndex(page => page.href === sectionUrl(s.book.id, s.id));
    return before >= 0 ? { previous: pages[before], next: pages[before + 1] } : {};
  }

  function sectionNav(s, exercises = false) {
    const { previous, next, index, total } = pageNeighbors(s, exercises);
    if (!previous && !next) return "";
    return `<nav class="section-nav" aria-label="阅读翻页">
      ${previous ? `<a class="nav-prev" href="${esc(previous.href)}" rel="prev">← 上一页 · ${esc(previous.title)}</a>` : "<span></span>"}
      ${index !== undefined ? `<span class="nav-count">${index + 1} / ${total}</span>` : ""}
      ${next ? `<a class="nav-next" href="${esc(next.href)}" rel="next">下一页 · ${esc(next.title)} →</a>` : "<span></span>"}
    </nav>`;
  }

  function sectionRows(s) {
    const items = filterItems(s.items);
    const blocks = typeFilter === "all" && Array.isArray(s.blocks) ? s.blocks : null;
    const byItem = new Map();
    for (const [index, block] of (blocks || []).entries()) {
      const at = Math.max(0, Math.min(items.length, block.before | 0));
      if (!byItem.has(at)) byItem.set(at, []);
      byItem.get(at).push({ block, blockKey: `${s.book.id}/${s.id}/prose/${index}` });
    }
    const rows = [];
    for (let i = 0; i <= items.length; i++) {
      rows.push(...(byItem.get(i) || []));
      if (i < items.length) rows.push({
        it: items[i], sid: s.id, id: `i-${s.book.id}-${s.id}-${items[i].anchor}`,
      });
    }
    return rows;
  }

  function readingRow(row, bookId) {
    if (row.heading) return row.heading;
    if (row.block) return blockHtml(row.block, row.blockKey);
    return itemHtml({ ...row.it, bookId, secId: row.sid }, { showStudyTags: true, fog: true, selectable: true });
  }

  function bindReadingDraw(s) {
    const draw = $("#reading-draw");
    if (draw) {
      const chapter = readingDraw.chapter;
      draw.onclick = () => openReadingDraw(s, chapter, draw);
    }
  }

  const recallDraft = '<label class="recall-draft">默写板<textarea rows="3" spellcheck="false"></textarea></label>';

  function renderSection(s) {
    if (s.scope === "chapter") { renderChapter(s); return; }
    const b = s.book;
    setPickPage(s.items, `${b.id}/${s.id}`);
    const rows = sectionRows(s);
    const hasText = rows.some((row) => row.it || row.block?.kind === "prose");
    const body = rows.length ? rows.map((row) => readingRow(row, b.id)).join("")
      : `<div class="empty">这一节没有该类型的条目。</div>`;
    const view = $("#view");
    view.innerHTML = searchBackLink() + sectionHead(s, hasText) + recallDraft + body + pickBarHtml() + sectionNav(s);
    syncReadingReveal();
    bindReadingDraw(s);
    updatePickBar();
    const head = $("#view > [data-reading-section]");
    const hash = location.hash;
    typesetLazy(view, ".item, .prose, .subhead", () => {
      scheduleReadingScene(head, hash);
      scheduleFogAtlas();
    });
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <b>${esc(b.short || b.title)}</b> · ${esc(s.id)} ${esc(s.title)}`;
    markActive();
    window.scrollTo({ top: 0 });
    showStudyTimer(`read/${b.id}/${s.id}`);
  }

  const chapterContent = '<div id="chapter-content"></div><button id="chapter-more" class="chip" type="button" aria-controls="chapter-content" hidden>继续加载</button>';

  function renderChapter(s) {
    stopChapterContent?.();
    const rows = [];
    for (const part of s.parts) {
      const section = sectionRows(part);
      if (!section.length) continue;
      const href = sectionUrl(s.book.id, part.id);
      rows.push({ heading: `<div class="chapter-section-head">
        <h2><a href="${esc(href)}">${esc(part.id)} ${esc(part.title)}</a></h2>
        ${exerciseInfo(part).status === "ready" ? `<a class="chapter-exercises" href="${esc(href)}/exercises">习题</a>` : ""}
      </div>` }, ...section);
    }
    const picks = rows.filter((row) => row.it);
    setPickPage(picks, `${s.book.id}/${s.id}`, ({ sid, it }) => `${s.book.id}/${sid}/${it.anchor}`);
    const view = $("#view");
    view.innerHTML = searchBackLink() + sectionHead(s, rows.length > 0) + recallDraft +
      (rows.length ? chapterContent : '<div class="empty">本章没有该类型的正文条目。</div>') +
      pickBarHtml() + sectionNav(s);
    syncReadingReveal();
    bindReadingDraw(s);
    if (rows.length) {
      const head = $("#view > [data-reading-section]");
      const hash = location.hash;
      appendChapterRows(rows, (row) => readingRow(row, s.book.id), null, () => {
        scheduleReadingScene(head, hash);
        scheduleFogAtlas();
      });
    }
    updatePickBar();
    window.scrollTo({ top: 0 });
    setChapterCrumbs(s);
    markActive();
    showStudyTimer(`read/${s.book.id}/${s.id}`);
  }

  function showStudyTimer(key) {
    const saved = resumedTiming?.hash === location.hash ? resumedTiming.timing : null;
    resumedTiming = null;
    window.StudyTimer?.show(key, saved);
  }

  function renderCard(idx) {
    clearPicks();
    if (!current) { route(); return; }
    const items = filterItems(current.items);
    if (!items.length) { renderSection(current); return; }
    cardIdx = Math.max(0, Math.min(items.length - 1, idx | 0));
    const it = items[cardIdx];
    const b = current.book;
    const head = sectionHead(current);
    document.body.classList.add("card-mode");
    $("#view").innerHTML = searchBackLink() + head + `
      <div class="card-view">
        <div class="card-bar">
          <button class="card-nav" type="button" data-card="-1" ${cardIdx === 0 ? "disabled" : ""}>← 上一条</button>
          <span class="card-count">${cardIdx + 1} / ${items.length}</span>
          <button class="card-nav" type="button" data-card="1" ${cardIdx === items.length - 1 ? "disabled" : ""}>下一条 →</button>
        </div>
        ${itemHtml({ ...it, bookId: b.id, secId: current.id }, { fog: true })}
        <p class="card-hint">← → 翻卡 · 空格 固定或取消揭雾 · j / k 翻页 · Esc 回到阅读</p>
      </div>`;
    typesetLazy($("#view"), ".item", scheduleFogAtlas);
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <b>${esc(b.short || b.title)}</b> · ${esc(current.id)} 卡片`;
    markActive();
    window.scrollTo({ top: 0 });
    showStudyTimer(`card/${b.id}/${current.id}/${it.anchor}`);
  }

  let bookResourcesRequest;
  let bookFiguresRequest;
  const sectionFigureRequests = new Map();

  function loadSectionFigures(bookId) {
    if (bookId !== "shibian" && bookId !== "gaodai") return window.SectionFigures?.[bookId] || {};
    if (!sectionFigureRequests.has(bookId)) {
      sectionFigureRequests.set(bookId, fetch(`data/${bookId}-figures.json?v=1`)
        .then(response => {
          if (!response.ok) throw new Error("无法加载小节图解");
          return response.json();
        }).catch(() => {
          sectionFigureRequests.delete(bookId);
          return {};
        }));
    }
    return sectionFigureRequests.get(bookId);
  }

  async function renderBookFigures(meta, host) {
    if (!host) return;
    bookFiguresRequest ||= fetch("data/book-figures.json?v=5").then((response) => {
      if (!response.ok) throw new Error("无法加载图解");
      return response.json();
    }).catch(() => {
      bookFiguresRequest = null;
      return {};
    });
    const bookId = meta.id;
    const [bookFigures, sectionCatalogue] = await Promise.all([bookFiguresRequest, loadSectionFigures(bookId)]);
    const figures = bookFigures[bookId] || [];
    if (!host.isConnected) return;
    const sectionCards = (meta.chapters || []).flatMap(ch => ch.sections).flatMap(section =>
      (sectionCatalogue[section.id] || []).map(({file, alt, caption}) => {
        const url = `assets/section-figures/${encodeURIComponent(file)}?v=${file === "gailv-7.2.webp" ? 4 : 3}`;
        return `<figure><a href="${esc(url)}" target="_blank" rel="noopener" title="查看原图">
          <img src="${esc(url)}" alt="${esc(alt)}" width="960" height="400" loading="lazy" decoding="async" fetchpriority="low"></a>
          <figcaption><a class="figure-section-link" href="${esc(sectionUrl(bookId, section.id))}">${esc(section.id)} ${esc(section.title)}</a>
          <span>${esc(caption)}</span></figcaption></figure>`;
      }));
    if (!figures.length && !sectionCards.length) return;
    const supplemental = figures.map(({title, description}, index) => {
      const url = `assets/book-figures/${encodeURIComponent(bookId)}-${index+1}.webp?v=${bookId === "fanhan" ? 2 : 1}`;
      return `<figure><a href="${esc(url)}" target="_blank" rel="noopener" aria-label="查看原图：${esc(title)}">
        <img src="${esc(url)}" loading="lazy" decoding="async" fetchpriority="low" alt="" width="720" height="480"></a>
        <figcaption><strong>${esc(title)}</strong><span>${esc(description)}</span></figcaption></figure>`;
    }).join("");
    const motifs = bookId === "fanhan" ? FANHAN_MOTIF_CUES.map((cue, index) => {
      const { position } = FOG_TILES[136 + index];
      return `<li><span class="bh-motif-sample" style="--fog-tile-position:${position}" aria-hidden="true"></span><span>${esc(cue)}</span></li>`;
    }).join("") : "";
    host.innerHTML = `<h2 id="bh-figures-title">图解</h2>
      ${sectionCards.length ? `<div class="bh-figure-grid">${sectionCards.join("")}</div>` : ""}
      ${supplemental ? `${sectionCards.length ? '<h3 class="bh-figure-supplement">补充图解</h3>' : ""}
        <div class="bh-figure-grid">${supplemental}</div>` : ""}
      ${motifs ? `<h3 class="bh-figure-supplement">条目雾面素材</h3>
        <ul class="bh-motif-grid">${motifs}</ul>` : ""}`;
    host.hidden = false;
  }

  async function renderBookResources(bookId, host) {
    if (!host) return;
    if (!bookResourcesRequest) {
      bookResourcesRequest = fetch("data/book-resources.json").then((response) => {
        if (!response.ok) throw new Error("无法加载课程与讲义");
        return response.json();
      }).catch(() => {
        bookResourcesRequest = null;
        return {};
      });
    }
    const catalogue = await bookResourcesRequest;
    if (!host.isConnected) return;
    const links = (catalogue[bookId] || []).filter(({ url }) => url.startsWith("https://"));
    if (!links.length) return;
    host.innerHTML = `<h2 id="bh-resources-title">课程与讲义</h2>
      <ul class="bh-resource-list">${links.map(({ title, url, source, kind, description }) =>
        `<li><a class="bh-resource" href="${esc(url)}" target="_blank" rel="noopener noreferrer external">
          <span class="bh-resource-meta">${esc(kind)} · ${esc(source)}</span>
          <strong>${esc(title)} <span aria-hidden="true">↗</span></strong>
          <span class="bh-resource-description">${esc(description)}</span>
        </a></li>`).join("")}</ul>`;
    host.hidden = false;
  }

  function renderBookHome(meta, { network = false } = {}) {
    stopChapterContent?.();
    clearPicks();
    window.StudyTimer?.clear();
    setBookBackground(meta);
    setExerciseView(false);
    setPageCommands(null);
    document.body.classList.remove("home-mode", "card-mode");
    if (network && window.ProbabilityNetwork) {
      document.body.classList.add("network-home");
      window.ProbabilityNetwork.mount($("#view"), meta);
      $("#crumbs").innerHTML = `<a class="crumb-home" href="#/${esc(meta.id)}">${esc(meta.title)}</a> · <b>知识网络</b>`;
      window.scrollTo({ top: 0 });
      return;
    }
    const chapters = meta.chapters || [];
    const secs = chapters.flatMap((c) => c.sections);
    const exerciseCount = meta.exercise_count || 0;
    const first = secs[0];
    const firstExercise = firstExerciseLink(meta);
    const overview = chapters.length ? `<section class="bh-contents" aria-labelledby="bh-contents-title">
      <h2 id="bh-contents-title">全书一览</h2>
      <ol>${chapters.map((ch) => {
        const href = sectionUrl(meta.id, chapterExerciseId(ch));
        const count = chapterExerciseCount(ch);
        const label = `<span class="bh-chap-no">${esc(String(ch.no))}</span><span>${esc(ch.title || "未命名章")}</span>`;
        return `<li><a href="${esc(href)}">${label}</a>${count ? chapterExerciseLink(meta, ch, count) : ""}</li>`;
      }).join("")}</ol>
    </section>` : "";
    $("#view").innerHTML = `
      <div class="book-home">
        <header class="bh-head" data-cover="${esc(BOOK_BG[meta.id] || "library")}">
          ${coverMark(meta)}
          <div class="bh-info">
            <h1>${esc(meta.title)}</h1>
            <div class="bh-meta">${esc(meta.author || "作者待确认")} · ${chapters.length} 章 · ${secs.length} 节 · ${meta.count || 0} 条${exerciseCount ? ` · 习题 ${exerciseCount} 题` : ""}</div>
            ${meta.note ? `<details class="bh-note">
              <summary>版本与录入说明</summary><p>${esc(meta.note)}</p>
            </details>` : ""}
            ${first ? `<nav class="bh-start" aria-label="进入书籍">
              <a class="bh-read" href="${esc(sectionUrl(meta.id, first.id))}">开始阅读 <span aria-hidden="true">→</span></a>
              ${firstExercise ? `<a href="${esc(firstExercise)}">开始做题 <span aria-hidden="true">→</span></a>` : ""}
              ${meta.id === "gailv" && window.ProbabilityNetwork ? '<a href="#/gailv/network">知识网络</a>' : ""}
            </nav>` : ""}
          </div>
        </header>
        ${first ? "" : `<div class="empty">这本书还没有录入条目。</div>`}
        ${overview}
          <section id="bh-resources" class="bh-resources" aria-labelledby="bh-resources-title" hidden></section>
          <section id="bh-figures" class="bh-figures" aria-labelledby="bh-figures-title" hidden></section>
      </div>`;
    renderBookResources(meta.id, $("#bh-resources"));
    renderBookFigures(meta, $("#bh-figures"));
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <b>${esc(meta.short || meta.title)}</b>`;
    document.querySelectorAll(".book-btn").forEach((x) => x.classList.toggle("active", x.dataset.book === meta.id));
    document.querySelectorAll(".sec-link").forEach((x) => x.classList.remove("active"));
    window.scrollTo({ top: 0 });
  }

  async function renderSelftest(meta, token) {
    setExerciseView(false);
    setMode("read");
    stopBookEntries?.();
    stopChapterContent?.();
    clearPicks();
    window.StudyTimer?.clear();
    current = null;
    document.body.classList.remove("home-mode", "card-mode", "network-home");
    if (currentMeta !== meta) setBook(meta);
    setPageCommands(null);
    showLoading();
    let data;
    try {
      const res = await fetch(`data/${meta.id}-selftest.json`, { cache: "no-cache" });
      if (!res.ok) throw new Error("本书暂无全书快速自测内容");
      data = await res.json();
    } catch (err) {
      if (token !== loadToken) return;
      $("#view").innerHTML = `<div class="empty" role="alert">${esc(err.message)} <a href="#/${esc(meta.id)}">返回本书</a></div>`;
      $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <a class="crumb-home" href="#/${esc(meta.id)}">${esc(meta.short || meta.title)}</a> · 全书快速自测`;
      return;
    }
    if (token !== loadToken) return;
    const blocks = data.blocks || [];
    const totalChapters = blocks.reduce((sum, block) => sum + (block.chapters || []).length, 0);
    const nav = blocks.map((block, index) =>
      `<button type="button" class="chip" data-selftest-jump="selftest-block-${index}">${esc(block.title)}<em>${(block.chapters || []).length}</em></button>`).join("");
    const sections = blocks.map((block, index) => `<section class="selftest-block" id="selftest-block-${index}" aria-labelledby="selftest-heading-${index}">
        <h2 id="selftest-heading-${index}">${esc(block.title)}</h2>
        <div class="selftest-chapters">${(block.chapters || []).map((chapter) => `<article class="selftest-chapter">
            <h3>${esc(chapter.label || (chapter.no ? `第${chapter.no}章 ${chapter.title || ""}`.trim() : chapter.title || ""))}</h3>
            <div class="selftest-text">${chapter.html || ""}</div>
          </article>`).join("")}</div>
      </section>`).join("");
    const head = pageHead({
      book: meta,
      title: "全书快速自测",
      meta: `<span>${esc(meta.title)}</span><span>${blocks.length} 个板块 · ${totalChapters} 段</span>`,
      tagline: "先按章回忆，再对照段落查漏。",
      extra: nav ? `<nav class="filters selftest-nav" aria-label="快速自测板块">${nav}</nav>` : "",
    });
    $("#view").innerHTML = `${head}<div class="selftest">${sections || '<div class="empty">本书暂无快速自测内容。</div>'}</div>`;
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <a class="crumb-home" href="#/${esc(meta.id)}">${esc(meta.short || meta.title)}</a> · 全书快速自测`;
    typesetLazy($("#view"), ".selftest-chapter");
    markActive();
    window.scrollTo({ top: 0 });
  }

  function renderEmptyBook(meta) {
    window.StudyTimer?.clear();
    setExerciseView(false);
    setPageCommands(null);
    document.body.classList.remove("home-mode");
    $("#view").innerHTML = `
      <div class="sec-head"><h1>${esc(meta.title)}</h1>
        <div class="meta"><span>${esc(meta.author || "")}</span></div>
        ${meta.note ? `<p class="book-note">${esc(meta.note)}</p>` : ""}
      </div>
      <div class="empty">这本书还没有录入条目。录入时在 <code>content/${esc(meta.id)}/</code> 下按节新建 Markdown 文件即可。</div>`;
    $("#crumbs").innerHTML = `<b>${esc(meta.short || meta.title)}</b>`;
    markActive();
  }

  function setMode(next) {
    mode = next;
    document.querySelectorAll(".mode[data-mode]").forEach((button) =>
      button.classList.toggle("active", button.dataset.mode === next));
  }

  function leaveRandom() {
    stopRandomWalk?.();
    randomHash = null;
    turnRandomGroup = null;
    if (mode === "random") setMode("read");
  }

  function randomUrl(bookId) {
    return `#/${encodeURIComponent(bookId)}/random`;
  }

  function randomRoute() {
    return parseHash().secId === "random"
      && Boolean(BOOKS.find((meta) => meta.id === bookFromHash(location.hash)));
  }

  function enterRandom() {
    const bookId = studyIndexRoute() ? window.StudyMarks?.indexBook()
      : bookFromHash(location.hash) || (query ? bookFromHash(searchOrigin) : "");
    const book = BOOKS.find((meta) => meta.id === bookId) || currentMeta
      || BOOKS.find((meta) => meta.count || meta.exercise_count);
    if (!book) return;
    window.PageJump?.rememberTabPage?.();
    const target = randomUrl(book.id);
    if (location.hash !== target) location.hash = target;
    route();
  }

  async function renderRandom(book = currentMeta || BOOKS[0]) {
    stopBookEntries?.();
    const token = ++loadToken;
    const hash = location.hash;
    randomHash = hash;
    const active = () => token === loadToken && mode === "random" && location.hash === hash;
    turnRandomGroup = active;
    clearPicks();
    window.StudyTimer?.clear();
    setExerciseView(false);
    setPageCommands(null);
    document.body.classList.remove("home-mode", "card-mode");
    if (!book) { turnRandomGroup = null; return; }
    current = null;
    if (currentMeta !== book || !$("#books .book-btn.active")) setBook(book);
    showLoading();
    let rows;
    try {
      rows = await loadStudyCatalogue(book);
    } catch (err) {
      if (active()) {
        randomHash = null;
        turnRandomGroup = null;
        $("#view").innerHTML = `<div class="empty">加载失败：${esc(err.message)}</div>`;
      }
      return;
    }
    if (!active()) return;
    if (!rows.length) { turnRandomGroup = null; renderEmptyBook(book); return; }

    const pool = new Map(rows.map((row) => [row.key, row.item]));
    const sectionLabels = new Map();
    for (const chapter of book.chapters || []) {
      sectionLabels.set(chapterExerciseId(chapter),
        `第${chapter.no}章${chapter.title ? ` ${chapter.title}` : ""}`);
      for (const sec of chapter.sections) sectionLabels.set(sec.id, `${sec.id} ${sec.title}`);
    }
    const exerciseTotal = rows.filter(({ item }) => item.type === "习题").length;
    const typeRank = ["定理", "习题", "命题", "引理", "推论", "定义", "例", "注", "构造", "公理", "反例", "附录", "算法", "思考题", "另解"];
    const availableTypes = [...new Set(rows.map(({ item }) => item.type).filter(Boolean))].sort((a, b) => {
      const ia = typeRank.indexOf(a), ib = typeRank.indexOf(b);
      return (ia < 0 ? typeRank.length : ia) - (ib < 0 ? typeRank.length : ib) || a.localeCompare(b);
    });
    const preferredTypes = availableTypes.filter((type) => type === "定理" || type === "习题");
    const defaultTypes = preferredTypes.length ? preferredTypes : availableTypes;
    const rowsOfTypes = (types) => {
      const chosen = new Set(types);
      return rows.filter(({ item }) => chosen.has(item.type));
    };
    const storageKey = `fa.randomGroups.v1.${book.id}`;
    let raw = null;
    let grouping = unsavedRandomGroups.get(book.id) || null;
    try {
      raw = localStorage.getItem(storageKey);
      const saved = JSON.parse(raw);
      if (!grouping && Array.isArray(saved?.keys) && saved.keys.length
          && saved.keys.every((key) => typeof key === "string")
          && Number.isSafeInteger(saved.size) && saved.size > 0) {
        grouping = saved;
        grouping.page = Number.isSafeInteger(saved.page)
          ? Math.max(0, Math.min(saved.page, Math.ceil(saved.keys.length / saved.size) - 1)) : 0;
      }
    } catch (_) { /* 无法读取时仍可在当前页面分组。 */ }
    let selectedTypes = new Set(defaultTypes);
    let multi = false;
    if (grouping) {
      multi = grouping.single !== true;
      selectedTypes = new Set(availableTypes);
      if (Array.isArray(grouping.types)) {
        const savedTypes = grouping.types.filter((type) => availableTypes.includes(type));
        selectedTypes = new Set(savedTypes.length ? savedTypes : defaultTypes);
      }
    }
    let walking = false;
    let walkTimer;
    let walkBack = null;
    let lastInteraction = 0;
    let recentPages = grouping ? [grouping.page] : [];
    const pageCount = () => grouping ? Math.ceil(grouping.keys.length / grouping.size) : 0;

    function noteInteraction() {
      lastInteraction = Date.now();
    }

    function syncWalkVisibility() {
      scheduleWalk();
    }

    function stopWalk() {
      walking = false;
      clearTimeout(walkTimer);
      stopRandomWalk = null;
      document.removeEventListener("visibilitychange", syncWalkVisibility);
      document.removeEventListener("pointerdown", noteInteraction);
      document.removeEventListener("keydown", noteInteraction);
      window.removeEventListener("scroll", noteInteraction);
    }

    function toggleWalk(button) {
      if (walking) stopWalk();
      else {
        walking = true;
        stopRandomWalk = stopWalk;
        document.addEventListener("visibilitychange", syncWalkVisibility);
        document.addEventListener("pointerdown", noteInteraction);
        document.addEventListener("keydown", noteInteraction);
        window.addEventListener("scroll", noteInteraction, { passive: true });
        scheduleWalk();
      }
      button.setAttribute("aria-pressed", String(walking));
    }

    function nextWalkPage() {
      const page = grouping.page;
      const total = pageCount();
      const available = (n) => {
        const start = n * grouping.size;
        return grouping.keys.slice(start, start + grouping.size).some((key) => pool.has(key));
      };
      // Occasionally revisit a paper once two other papers have intervened.
      const latest = recentPages.slice(-2);
      const review = recentPages.findLast((n) => !latest.includes(n) && available(n));
      if (review !== undefined && Math.random() < 1 / 3) return review;
      const neighbors = [];
      for (const direction of [-1, 1]) {
        let n = page + direction;
        while (n >= 0 && n < total && !available(n)) n += direction;
        if (n >= 0 && n < total) neighbors.push(n);
      }
      return randomChoice(neighbors);
    }

    function scheduleWalk(delay = 30000) {
      clearTimeout(walkTimer);
      if (!walking || !active() || document.hidden || pageCount() < 2) return;
      walkTimer = setTimeout(() => {
        if (!walking || !active() || document.hidden) return;
        const busy = Date.now() - lastInteraction < 5000
          || document.getSelection?.()?.isCollapsed === false
          || document.activeElement?.matches("input, textarea, select, [contenteditable]")
          || $("#page-commands").open || !$("#modal").hidden
          || document.querySelector("dialog[open]");
        if (!busy && Math.random() < 0.1) {
          const next = nextWalkPage();
          if (next !== undefined) {
            const keepFocus = document.activeElement?.id === "random-walk" ? "#random-walk" : "";
            goTo(next, keepFocus, { automatic: true });
            return;
          }
        }
        scheduleWalk(5000);
      }, delay);
    }

    function save(regroup = false) {
      try {
        const previous = localStorage.getItem(storageKey);
        if (!regroup && previous !== raw) {
          const other = JSON.parse(previous);
          // 另一窗口重新分组后，旧页面可以继续翻组，但不覆盖新题组。
          if (other?.size !== grouping.size || other.keys?.length !== grouping.keys.length
              || !grouping.keys.every((key, index) => key === other.keys[index])) return;
        }
        const next = JSON.stringify(grouping);
        localStorage.setItem(storageKey, next);
        raw = next;
        unsavedRandomGroups.delete(book.id);
      } catch (_) {
        unsavedRandomGroups.set(book.id, grouping);
      }
    }

    function goTo(page, focus, { automatic = false, top = 0 } = {}) {
      if (!active() || !grouping || !Number.isSafeInteger(page) || page < 0
          || page >= pageCount() || page === grouping.page) return;
      walkBack = automatic ? { page: grouping.page, top: window.scrollY } : null;
      grouping = { ...grouping, page };
      if (!automatic) save();
      recentPages.push(page);
      if (recentPages.length > 6) recentPages.shift();
      paint(top);
      if (focus) {
        const control = $(focus);
        const opposite = focus === "#random-prev" ? "#random-next" : "#random-prev";
        (control?.disabled ? $(opposite) : control)?.focus({ preventScroll: true });
      }
    }

    function paint(top = 0) {
      const total = pageCount();
      const page = grouping?.page ?? 0;
      const keys = grouping?.keys.slice(page * grouping.size, (page + 1) * grouping.size) || [];
      const picks = keys.filter((key) => pool.has(key));
      const selectedRows = rowsOfTypes([...selectedTypes]);
      const formSize = selectedRows.length;
      const size = Math.min(grouping?.size ?? randomGroupDefaults, Math.max(1, formSize));
      const head = pageHead({
        title: total ? `第 ${page + 1} 卷` : "随机自测",
        meta: `<span>${esc(book.title)}</span>
          <span>${total ? `共 ${keys.length} 条` : `本书共 ${pool.size} 个条目${exerciseTotal ? `（含 ${exerciseTotal} 道习题）` : ""}`}</span>`,
      });
      const typeChecks = availableTypes.map((type, index) =>
        `<label class="random-check"><input type="checkbox" id="random-type-${index}" value="${esc(type)}"${selectedTypes.has(type) ? " checked" : ""}>${esc(type)}</label>`).join("");
      const againLabel = grouping ? (multi ? "重新分试卷" : "重新抽一套") : (multi ? "分试卷" : "抽一套");
      const controls = `<div class="random-controls">
          ${total ? `<form id="random-group" class="random-draw">
            <button id="random-prev" class="ghost-btn" type="button" aria-label="上一卷" ${page === 0 ? "disabled" : ""}>←</button>
            <label for="random-group-number">卷号</label>
            <input id="random-group-number" type="number" min="1" max="${total}" step="1" value="${page + 1}" required>
            <span>/ ${total}</span>
            <button id="random-go" class="ghost-btn" type="submit">跳转</button>
            <button id="random-next" class="ghost-btn" type="button" aria-label="下一卷" ${page + 1 === total ? "disabled" : ""}>→</button>
          </form>` : ""}
          <form id="random-draw" class="random-draw random-form">
            <div class="random-types" role="group" aria-labelledby="random-types-label">
              <span id="random-types-label" class="random-types-label">抽取类型</span>
              ${typeChecks}
            </div>
            <label class="random-check"><input type="checkbox" id="random-multi"${multi ? " checked" : ""}>分成多套</label>
            <label for="random-count">每套条数</label>
            <input id="random-count" type="number" min="1" max="${Math.max(1, formSize)}" step="1" value="${size}" required>
            <button id="again" class="ghost-btn" type="submit">${againLabel}</button>
            <span id="random-pool-count" class="random-hint">可选 ${formSize} 条</span>
            <span id="random-hint" class="random-hint" role="status"></span>
          </form>
          ${total > 1 ? `<div class="random-draw">
            <button id="random-walk" class="ghost-btn" type="button" aria-pressed="${walking}">自动游走</button>
            ${walkBack ? `<button id="random-walk-back" class="ghost-btn" type="button">回到第 ${walkBack.page + 1} 卷</button>` : ""}
          </div>` : ""}
        </div>`;
      const describe = (key) => {
        const [, sid, part, exerciseAnchor] = key.split("/");
        const exercise = exerciseAnchor !== undefined;
        const label = sectionLabels.get(sid) || sid;
        const href = `${sectionUrl(book.id, sid, exercise)}/${encodeURIComponent(exerciseAnchor ?? part)}`;
        return { secId: exercise ? `${sid}/exercises` : sid, exercise, href, label: exercise ? `${label} · 习题` : label };
      };
      const items = picks.map((key, index) => {
        const { secId, exercise, href, label } = describe(key);
        return `<li><span class="random-number" aria-hidden="true">${index + 1}.</span>
          ${itemHtml({ ...pool.get(key), bookId: book.id, secId },
            { hidden: !exercise, href, label, starlight: false })}</li>`;
      }).join("");
      $("#view").innerHTML = `${controls}<section class="random-paper">${head}
        ${keys.length > picks.length ? `<p class="result-note">本卷有 ${keys.length - picks.length} 条已无法定位。</p>` : ""}
        ${items ? `<ol class="random-items" role="list" style="--random-number-width:${String(picks.length).length + 1}ch">${items}</ol>` : ""}</section>`;
      typesetLazy($("#view"), ".random-items .item.revealed");
      if (picks.length) showStudyTimer(`random/${book.id}/${page}`);
      else window.StudyTimer?.clear();
      $("#crumbs").innerHTML = `<b>随机</b> · ${esc(book.short || book.title)}${total ? ` · ${page + 1} / ${total}` : ""}`;

      availableTypes.forEach((type, index) => {
        const box = $(`#random-type-${index}`);
        if (!box) return;
        box.checked = selectedTypes.has(type);
        box.onchange = () => {
          selectedTypes = new Set(availableTypes.filter((_, i) => $(`#random-type-${i}`)?.checked));
          syncForm();
        };
      });
      const multiBox = $("#random-multi");
      if (multiBox) {
        multiBox.checked = multi;
        multiBox.onchange = () => {
          multi = Boolean(multiBox.checked);
          syncForm();
        };
      }
      function syncForm() {
        const count = rowsOfTypes([...selectedTypes]).length;
        const input = $("#random-count");
        if (input) {
          input.max = String(Math.max(1, count));
          if (count > 0 && input.valueAsNumber > count) input.value = String(count);
        }
        const poolText = $("#random-pool-count");
        if (poolText) poolText.textContent = `可选 ${count} 条`;
        const again = $("#again");
        if (again) again.textContent = grouping ? (multi ? "重新分试卷" : "重新抽一套") : (multi ? "分试卷" : "抽一套");
        const hint = $("#random-hint");
        if (hint) hint.textContent = count ? "" : "请至少选择一种类型";
      }
      syncForm();

      $("#random-draw").onsubmit = (event) => {
        event.preventDefault();
        const chosen = availableTypes.filter((_, i) => Boolean($(`#random-type-${i}`)?.checked));
        if (!chosen.length) {
          const hint = $("#random-hint");
          if (hint) hint.textContent = "请至少选择一种类型";
          return;
        }
        const chosenRows = rowsOfTypes(chosen);
        const requested = $("#random-count").valueAsNumber;
        const useMulti = Boolean($("#random-multi")?.checked);
        if (!active() || !Number.isSafeInteger(requested) || requested < 1 || requested > chosenRows.length) return;
        const shuffled = chosenRows.map(({ key }) => key);
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        selectedTypes = new Set(chosen);
        multi = useMulti;
        grouping = useMulti
          ? { keys: shuffled, size: requested, page: 0, types: [...chosen], single: false }
          : { keys: shuffled.slice(0, requested), size: requested, page: 0, types: [...chosen], single: true };
        recentPages = [0];
        walkBack = null;
        if (walking && pageCount() < 2) stopWalk();
        save(true);
        window.StudyTimer?.clear();
        paint();
        $("#again")?.focus({ preventScroll: true });
      };
      if (total) {
        $("#random-prev").onclick = () => goTo(page - 1, "#random-prev");
        $("#random-next").onclick = () => goTo(page + 1, "#random-next");
        $("#random-group").onsubmit = (event) => {
          event.preventDefault();
          goTo($("#random-group-number").valueAsNumber - 1, "#random-go");
        };
      }
      if (total > 1) {
        const walkButton = $("#random-walk");
        walkButton.onclick = () => toggleWalk(walkButton);
        if (walkBack) $("#random-walk-back").onclick = () => goTo(walkBack.page, "#random-walk", { top: walkBack.top });
      }
      setPageCommands(picks.length ? "random" : null);
      if (picks.length) {
        const copy = $("#copy-btn");
        copy.onclick = () => {
          const text = picks.map((key) => {
            const item = pool.get(key);
            const src = SRC.get(key) || item.src || srcFromHtml(item.html);
            return `${itemHeadSrc(item)}\n\n${book.title} · ${describe(key).label}\n\n${src}`;
          }).join("\n\n");
          return copyText(text, copy);
        };
      }
      window.scrollTo({ top, behavior: "instant" });
      scheduleWalk();
    }

    turnRandomGroup = (direction) => {
      if (!active()) return false;
      if (direction && grouping) goTo(grouping.page + direction);
      return true;
    };
    markActive();
    paint();
  }

  function highlight(text, terms) {
    const t = terms.filter(Boolean).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    // 切成"普通文本/公式"交替的片段，只在普通文本里加高亮，避免破坏 KaTeX
    const parts = String(text).split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$)/g);
    return parts.map((p, i) => {
      if (i % 2) return esc(p);
      const safe = esc(p);
      if (!t.length) return safe;
      try { return safe.replace(new RegExp(`(${t.join("|")})`, "gi"), "<mark>$1</mark>"); }
      catch (_) { return safe; }
    }).join("");
  }

  function searchFromHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    if (raw === "search") return { query: "", book: "" };
    if (!raw.startsWith("search/")) return null;
    const [query, params] = raw.slice(7).split("?", 2);
    const book = new URLSearchParams(params).get("book") || "";
    try { return { query: decodeURIComponent(query), book: BOOKS.some((b) => b.id === book) ? book : "" }; }
    catch (_) { return { query: "", book: "" }; }
  }

  function searchHref(query) {
    return `#/search/${encodeURIComponent(query)}${searchBook ? `?book=${encodeURIComponent(searchBook)}` : ""}`;
  }

  function searchHitTitle(e) {
    return [e[3], e[4], e[5]].filter(Boolean).join(" ");
  }

  function searchHitLocation(e, book) {
    const sourceChapter = book && (book.chapters || []).find((ch) => chapterExerciseId(ch) === e[1]);
    return sourceChapter ? `第${sourceChapter.no}章` : e[1];
  }

  function searchMarkdown(state) {
    if (!state) return "";
    const base = location.origin && location.origin !== "null" ? location.origin + location.pathname : "";
    const lines = [`# 搜索：${state.q}`, "", `命中 ${state.hits.length} 条。`, ""];
    for (const e of state.hits) {
      const book = BOOKS.find((b) => b.id === e[0]);
      lines.push(`- **${searchHitTitle(e)}** — ${book ? book.short || book.title : e[0]} · ${searchHitLocation(e, book)}`);
      lines.push(`  ${base}#/${e[0]}/${e[1]}/${e[2]}`);
      if (e[6]) lines.push(`  ${e[6].replace(/\s+/g, " ").trim()}`);
      lines.push("");
    }
    return lines.join("\n").trim() + "\n";
  }

  function searchBackLink() {
    if (!lastSearch) return "";
    return `<a class="search-back" href="${esc(searchHref(lastSearch))}">← 返回搜索“${esc(lastSearch)}”</a>`;
  }

  function bookFromHash(hash) {
    const raw = (hash || "").replace(/^#\/?/, "").split("/")[0];
    try {
      const decoded = decodeURIComponent(raw);
      const id = BOOK_ALIAS[decoded] || decoded;
      return BOOKS.some((b) => b.id === id) ? id : "";
    } catch (_) { return ""; }
  }

  function activeSearchBook() {
    if (studyIndexRoute()) return window.StudyMarks?.indexBook?.() || "";
    if (searchFromHash()) return searchBook;
    if (!location.hash.replace(/^#\/?/, "")) return "";
    return bookFromHash(location.hash) || current?.book?.id || "";
  }

  function searchScore(entry, terms, searchable) {
    const words = Array.from(new Set(terms));
    const title = norm(entry[5] || "");
    const number = norm(entry[4] || "");
    const kind = norm(entry[3] || "");
    const body = searchable;
    const tight = words.join("");
    const spaced = words.join(" ");
    let score = 0;
    let inTitle = 0;
    for (const word of words) {
      if (title.includes(word)) { score += 24; inTitle += 1; }
      else if (number.includes(word)) score += 18;
      else if (kind.includes(word)) score += 3;
      if (body.includes(word)) {
        let count = 0;
        for (let at = body.indexOf(word); at !== -1 && count < 4; at = body.indexOf(word, at + word.length)) count += 1;
        score += 5 + count * 1.5;
      }
    }
    if (words.length > 1) {
      if (title.includes(tight) || title.includes(spaced)) score += 30;
      else if (body.includes(tight) || body.includes(spaced)) score += 12;
      if (inTitle === words.length) score += 30;
      if (title === tight || title === spaced) score += 60;
    } else {
      const only = words[0] || "";
      if (title === only) score += 60;
      else if (title.startsWith(only)) score += 10;
    }
    return score;
  }

  function appendSearchHits(hits, entries, terms, skipBook) {
    const matched = [];
    for (const entry of entries) {
      if (entry[0] === skipBook) continue;
      const searchable = entry[7] || norm(`${entry[3]} ${entry[4]} ${entry[5]} ${entry[6]}`);
      if (terms.every((term) => searchable.includes(term))) matched.push(entry);
    }
    if (terms.length > 1) {
      const scored = matched.map((entry, i) => ({
        entry, i, score: searchScore(entry, terms, entry[7] || norm(`${entry[3]} ${entry[4]} ${entry[5]} ${entry[6]}`)),
      }));
      scored.sort((a, b) => b.score - a.score || a.i - b.i);
      for (const { entry } of scored) hits.push(entry);
      return;
    }
    for (const entry of matched) hits.push(entry);
  }

  function renderSearchResults(q, entries, partial = false) {
    clearPicks();
    const terms = norm(q).split(" ").filter(Boolean);
    const hits = [];
    if (!partial && searchBook) appendSearchHits(hits, SEARCH_PARTS.get(searchBook) || [], terms);
    appendSearchHits(hits, entries, terms, partial ? undefined : searchBook);
    const page = searchState?.partial && searchState.q === q && searchState.book === searchBook ? searchState.page : 0;
    searchState = { q, hits, partial, book: searchBook, terms, page };
    paintSearchPage();
  }

  function paintSearchPage() {
    const { q, hits, partial, terms } = searchState;
    const pages = Math.max(1, Math.ceil(hits.length / searchPageSize));
    const page = searchState.page = Math.max(0, Math.min(searchState.page, pages - 1));
    const first = page * searchPageSize;
    const shown = hits.slice(first, first + searchPageSize);
    const rows = shown.map((e) => {
      const book = BOOKS.find((b) => b.id === e[0]);
      const sourceLocation = searchHitLocation(e, book);
      return `<a class="hit" href="#/${esc(e[0])}/${esc(e[1])}/${esc(e[2])}">
        <span class="badge" data-type="${esc(e[3])}">${esc(e[3])}</span>
        <b>${esc(e[4] || "")}</b>
        <span class="hit-title">${highlight(e[5] || "", terms)}</span>
        <span class="hit-src">${esc(book ? book.short || book.title : e[0])} · ${esc(sourceLocation)}</span>
        <p class="hit-text">${highlight(e[6], terms)}</p>
      </a>`;
    }).join("");
    const originBook = partial && BOOKS.find((b) => b.id === searchBook);
    const scope = originBook ? `《${esc(originBook.short || originBook.title)}》内` : "";
    $("#view").innerHTML = `
      <div class="sec-head"><h1>搜索</h1>
        <div class="meta"><span>${scope}“${esc(q)}” 命中 ${hits.length} 条${hits.length > 1 && terms.length > 1 ? "，按匹配度排序" : ""}${partial ? "，正在搜索全库…" : ""}</span>
          ${partial ? `<button class="sec-copy" type="button" data-search-all>搜索全部书</button>` : ""}
          ${hits.length ? `<button class="sec-copy" type="button" data-copy-search title="复制全部命中结果为 Markdown">${partial ? "复制本书" : "复制全部"} ${hits.length} 条</button>` : ""}
        </div>
        ${hits.length ? `<nav class="meta search-pager" aria-label="搜索结果翻页">
          <label>每页 <select id="search-page-size">${searchPageSizes.map(size =>
            `<option value="${size}"${size === searchPageSize ? " selected" : ""}>${size}</option>`).join("")}</select> 条</label>
          <button class="sec-copy" type="button" data-search-page="-1"${page === 0 ? " disabled" : ""}>上一页</button>
          <span aria-live="polite">${page + 1} / ${pages} 页 · ${first + 1}–${first + shown.length} 条</span>
          <button class="sec-copy" type="button" data-search-page="1"${page + 1 === pages ? " disabled" : ""}>下一页</button>
        </nav>` : ""}
        <p class="page-tagline">${esc(pickPhrase("search"))}</p>
      </div>` + (rows || `<div class="empty">${partial ? "本书没有匹配的条目，可搜索全部书。" : "没有匹配的条目。"}</div>`);
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <b>搜索</b> “${esc(q)}”`;
    typesetLazy($("#view"), ".hit");
    if (hits.length) $("#search-page-size").onchange = (event) => {
      const size = Number(event.target.value);
      if (!searchPageSizes.includes(size)) return;
      searchState.page = Math.floor(first / size);
      searchPageSize = size;
      try { localStorage.setItem("fduMath.searchPageSize", String(size)); } catch (_) { /* Session only. */ }
      paintSearchPage();
      $("#search-page-size").focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    };
    markActive();
  }

  async function renderSearch(q, preferredBook = "") {
    leaveRandom();
    stopBookEntries?.();
    stopChapterContent?.();
    const token = ++loadToken;
    window.StudyTimer?.clear();
    setBookBackground({ id: "none" });
    lastSearch = q;
    const routeSearch = searchFromHash();
    if (routeSearch) {
      searchOrigin = history.state?.searchOrigin
        || (searchBook === routeSearch.book && searchOrigin)
        || (routeSearch.book ? `#/${encodeURIComponent(routeSearch.book)}` : "#/");
      searchBook = routeSearch.book;
    } else {
      searchOrigin = location.hash || (preferredBook ? `#/${encodeURIComponent(preferredBook)}` : "#/");
      searchBook = preferredBook || activeSearchBook();
    }
    const h = searchHref(q);
    window.PageJump?.beginTabPage?.(h);
    if (location.hash !== h) {
      if (routeSearch) history.replaceState({ searchOrigin }, "", h);
      else history.pushState({ searchOrigin }, "", h);
    }
    updateDataLink();
    setPageCommands(null);
    if (exerciseView) current = null;
    setExerciseView(false);
    document.body.classList.remove("home-mode");
    const originBook = searchAll ? "" : searchBook;
    if (originBook && !SEARCH) {
      try {
        const entries = await loadSearchBook(originBook);
        if (token !== loadToken) return;
        renderSearchResults(q, entries, true);
        // 本书结果先显示，再后台补齐全库；完成后自动换成全库结果。
        loadSearch().then(() => {
          if (token === loadToken && !searchAll && query === q) renderSearch(q);
        }).catch(() => {});
        return;
      } catch (_) { /* 本书索引不可用时退回全库 */ }
    }
    if (!SEARCH) $("#view").innerHTML = `<div class="empty">正在加载搜索索引…</div>`;
    await loadSearch();
    if (token !== loadToken) return;
    renderSearchResults(q, SEARCH, false);
  }

  function renderHome() {
    stopBookEntries?.();
    stopChapterContent?.();
    clearPicks();
    window.StudyTimer?.clear();
    ++loadToken;
    setBookBackground(null);
    lastSearch = "";
    searchState = null;
    updateDataLink();
    setPageCommands(null);
    setExerciseView(false);
    document.body.classList.add("home-mode");
    document.title = SITE.title || "数学命题索引";
    const total = BOOKS.reduce((a, b) => a + b.count, 0);
    const exerciseTotal = BOOKS.reduce((sum, b) => sum + (b.exercise_count || 0), 0);
    const cards = BOOKS.map((b) => {
      const href = `#/${b.id}`;
      const secCount = (b.chapters || []).reduce((a, c) => a + c.sections.length, 0);
      const exerciseCount = b.exercise_count || 0;
      return `<a class="book-card${b.count ? "" : " is-unavailable"}" href="${esc(href)}">
        <div class="bc-cover" data-cover="${esc(BOOK_BG[b.id] || "library")}">
          ${coverMark(b)}
          <h2 class="bc-title">${esc(b.title)}</h2>
          ${b.author ? `<span class="bc-author">${esc(b.author)}</span>` : ""}
        </div>
        <div class="bc-foot">
          <span class="bc-meta">${b.chapters.length} 章 · ${secCount} 节 · ${b.count ? `${b.count} 条` : "待录入"}${exerciseCount ? ` · ${exerciseCount} 道习题` : ""}</span>
          <span class="bc-arrow" aria-hidden="true">↗</span>
          ${b.note ? `<p class="bc-note">${esc(b.note)}</p>` : ""}
        </div>
      </a>`;
    }).join("");
    $("#view").innerHTML = `
      <div class="home">
        <div class="home-head">
          <h1>${esc(SITE.title || "数学命题索引")}</h1>
          <p class="home-sub">${esc(SITE.subtitle || "")}</p>
          <p class="home-stat">${BOOKS.length} 本教材 · ${total} 个正文条目${exerciseTotal ? ` · ${exerciseTotal} 道习题` : ""}</p>
        </div>
        <div class="book-grid">${cards}</div>
      </div>`;
    $("#crumbs").innerHTML = `<b>全部书目</b>`;
    document.querySelectorAll(".book-btn").forEach((x) => x.classList.remove("active"));
    document.querySelectorAll(".sec-link").forEach((x) => x.classList.remove("active"));
    window.scrollTo({ top: 0 });
  }

  function showLoading() {
    $("#view").innerHTML = `<div class="empty">加载中…</div>`;
  }

  // 习题页“题号”：优先列出整章所有已录入题目，并指向各自的小节/章综合页。
  function chapterQuestionIndex(s, fallback) {
    const chapter = (s.book.chapters || []).find((ch) => String(ch.no) === String(s.chapter));
    const records = EXERCISES.get(s.book.id) || {};
    const fallbackRows = (fallback || s.items || []).map((it) => ({
      it, sid: s.id, href: `${sectionUrl(s.book.id, s.id, true)}/${it.anchor}`,
    }));
    if (!chapter || !chapter.exercises || chapter.exercises.status === "unrecorded") return fallbackRows;
    const rows = [];
    for (const sec of chapter.sections) {
      const rec = records[sec.id];
      if (!rec || rec.status !== "ready") continue;
      for (const it of rec.items) {
        rows.push({ it, sid: sec.id, href: `${sectionUrl(s.book.id, sec.id, true)}/${it.anchor}` });
      }
    }
    const chapterId = `chapter-${chapter.no}`;
    const chapterRec = records[chapterId];
    if (chapterRec && chapterRec.status === "ready") {
      for (const it of chapterRec.items) {
        const title = it.groupNumber && chapterRec.groups.find((group) => group.numbers.includes(it.groupNumber))?.title;
        rows.push({ it, title, sid: chapterId, href: `${sectionUrl(s.book.id, chapterId, true)}/${it.anchor}` });
      }
    }
    if (!rows.length) return fallbackRows;
    if (rows.some(({ it }) => it.groupNumber)) return rows;
    rows.sort((a, b) => {
      const na = Number(a.it.number), nb = Number(b.it.number);
      return Number.isFinite(na) && Number.isFinite(nb) ? na - nb : 0;
    });
    return rows;
  }

  function questionJumpLabel(row) {
    return row.title ? `${row.title} · ${row.it.number}` : row.it.number;
  }

  function chapterQuestions(s, chapter, records) {
    const end = { id: s.id };
    const rows = [];
    for (const part of [...chapter.sections, end]) {
      const record = records[part.id];
      if (record?.status !== "ready") continue;
      const chapterRecord = part === end;
      const groups = new Map((record.groups || []).flatMap((g) => g.numbers.map((number) => [number, g])));
      for (const it of record.items) {
        const group = groups.get(it.groupNumber ?? parseInt(it.number, 10));
        const comprehensive = chapterRecord && (record.mixed || group?.id === "mixed");
        const title = comprehensive ? "综合习题" : chapterRecord ? group?.title || "" : part.id;
        rows.push({
          it, sid: part.id, comprehensive, title, sectionHeading: chapterRecord ? "" : `${part.id} ${part.title}`,
          id: `i-${s.book.id}-${part.id}/exercises-${it.anchor}`,
          jump: `${part.id}~${it.anchor}`,
        });
      }
    }
    // Redistributed chapter exercises share the original printed numbering.
    const chapterRecord = records[s.id];
    if (chapterRecord?.mixed || chapterRecord?.status === "none") {
      rows.sort((a, b) => a.it.page - b.it.page || parseInt(a.it.number, 10) - parseInt(b.it.number, 10));
    }
    const titledSections = new Set();
    for (const row of rows) {
      if (titledSections.has(row.sid)) row.sectionHeading = "";
      else if (row.sectionHeading) titledSections.add(row.sid);
    }
    return rows;
  }

  function mountExercisePaper(head, body, navigation) {
    stopExerciseLight?.();
    $("#view").innerHTML = searchBackLink() +
      `<section class="exercise-paper"><span class="exercise-light" aria-hidden="true" hidden></span>${head}
        ${recallDraft}
        ${body}</section>` + pickBarHtml() + navigation;
  }

  function startExerciseLight(targetId) {
    if (document.documentElement?.dataset?.noExerciseLight !== undefined) return;
    const light = $("#view .exercise-light");
    if (!light?.style) return;
    const list = light.parentElement.querySelector(".exercise-items, #chapter-content");
    if (!list?.children.length) return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const millisecondsPerQuestion = 180000;
    let index = Math.max(0, targetId ? Array.from(list.children).findIndex((item) => item.id === targetId) : 0);
    let elapsed = 0;
    let lastTick = null;
    let timer = null;
    let hue = Math.floor(Math.random() * 360);

    function paintColor() {
      const tip = (hue + 25 + Math.floor(Math.random() * 54)) % 360;
      light.style.setProperty("--exercise-light-hue", String(hue));
      light.style.setProperty("--exercise-light-tip", String(tip));
    }

    function paint() {
      if (!light.isConnected) { stopExerciseLight?.(); return; }
      const now = performance.now();
      if (lastTick !== null) elapsed = Math.min(millisecondsPerQuestion, elapsed + now - lastTick);
      lastTick = now;
      if (elapsed >= millisecondsPerQuestion && index + 1 < list.children.length) {
        index++;
        elapsed = 0;
        hue = (hue + 55 + Math.floor(Math.random() * 251)) % 360;
        paintColor();
      }
      const item = list.children[index];
      const progress = elapsed / millisecondsPerQuestion;
      const position = reducedMotion?.matches ? .5 : .14 + .72 * progress;
      light.style.setProperty("--exercise-light-y", `${item.offsetTop + item.offsetHeight * position}px`);
      const deadline = Math.max(0, (progress - .7) / .3);
      light.style.setProperty("--exercise-light-strength", String(.88 + .12 * deadline));
      light.style.setProperty("--exercise-edge-strength", String(.45 + .55 * deadline));
      light.hidden = false;
    }

    function syncVisibility() {
      clearInterval(timer);
      lastTick = null;
      if (!document.hidden) {
        paint();
        if (light.isConnected) timer = setInterval(paint, 1000);
      }
    }

    stopExerciseLight = () => {
      clearInterval(timer);
      light.hidden = true;
      document.removeEventListener("visibilitychange", syncVisibility);
      stopExerciseLight = null;
    };
    document.addEventListener("visibilitychange", syncVisibility);
    paintColor();
    syncVisibility();
  }

  function renderChapterPractice(s, chapter, records, anchor = "", error = "") {
    setExerciseView(true);
    document.body.classList.remove("home-mode", "card-mode");
    const rows = s.chapterRows = chapterQuestions(s, chapter, records);
    const prefix = `${s.book.id}/${s.id}`;
    const href = sectionUrl(s.book.id, s.id, true);
    setPickPage(rows, `${prefix}/exercises`, ({ sid, it }) => `${s.book.id}/${sid}/exercises/${it.anchor}`);
    const target = rows.find((row) => row.jump === anchor);
    const groups = (exerciseInfo(chapter).groups || []).filter((g) => g.id !== "mixed" && g.id !== "all");
    const comprehensive = rows.find((row) => row.comprehensive);
    const head = pageHead({
      book: s.book,
      title: `${esc(s.title)} · 章习题`,
      tabs: sectionTabs(s, true),
      extra: !rows.length || (!comprehensive && !groups.length) ? "" : `<div class="exercise-toolbar">
        <nav class="exercise-topic-links" aria-label="本章习题主题">
          ${comprehensive ? `<a class="comprehensive-link" href="${esc(href)}/${encodeURIComponent(comprehensive.jump)}" data-chapter-target="${esc(comprehensive.id)}">综合习题</a>` : ""}
          ${groups.map((g) =>
            `<a href="${esc(topicUrl(s.book.id, s.id, g.id))}">${esc(g.title)}<span>${g.count} 题</span></a>`).join("")}
        </nav>
      </div>`,
    });
    const body = error
      ? `<div class="empty" role="alert">${esc(error)} <button type="button" class="ghost-btn" data-exercise-retry>重新加载</button></div>`
      : !rows.length ? '<div class="empty">本章没有已录入的习题。</div>'
      : `<details class="question-jump"><summary>题号 · ${rows.length} 题</summary>
          <nav class="exercise-question-links" aria-label="全章习题题号">${rows.map((row) =>
            `<a href="${esc(href)}/${encodeURIComponent(row.jump)}" data-chapter-target="${esc(row.id)}"${row.comprehensive ? ' class="comprehensive-link"' : ""}>${esc(questionJumpLabel(row))}</a>`).join("")}</nav>
        </details>${chapterContent}`;
    mountExercisePaper(head, body, sectionNav(s, true));
    if (rows.length) appendChapterRows(rows, (row) =>
      itemHtml({ ...row.it, bookId: s.book.id, secId: `${row.sid}/exercises` },
        { showStudyTags: true, label: row.sectionHeading ? "" : row.title, sectionHeading: row.sectionHeading,
          comprehensive: row.comprehensive, starlight: false, selectable: true }), target?.id);
    updatePickBar();
    setPageCommands(rows.length ? "chapter" : null);
    setChapterCrumbs(s);
    markActive();
    if (target) scrollChapterTarget(target.id);
    else window.scrollTo({ top: 0 });
    if (rows.length) startExerciseLight(target?.id);
    if (rows.length) showStudyTimer(`exercises/${prefix}`);
    else window.StudyTimer?.clear();
  }

  function scrollChapterTarget(id) {
    restoreChapterPosition?.(id);
    const node = document.getElementById(id);
    if (!node) return;
    node.classList.add("flash");
    node.tabIndex = -1;
    node.focus({ preventScroll: true });
    node.scrollIntoView({ block: "start" });
  }

  function setChapterCrumbs(s) {
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <a class="crumb-home" href="#/${esc(s.book.id)}">${esc(s.book.short || s.book.title)}</a> · ${esc(s.title)}`;
  }

  function renderExercises(s, record, anchor = "", error = "") {
    if (s.scope === "chapter") { renderChapterExercises(s, record, anchor, error); return; }
    setExerciseView(true);
    document.body.classList.remove("home-mode", "card-mode");
    if (mathObserver) { mathObserver.disconnect(); mathObserver = null; }
    const info = exerciseInfo(s);
    const items = record && record.items || [];
    setPickPage(items, `${s.book.id}/${s.id}/exercises`);
    const currentNumbers = new Set(items.map((it) => it.number));
    const questionIndex = chapterQuestionIndex(s, items);
    const navigation = sectionNav(s, true);
    let body;
    if (error) {
      body = `<div class="empty" role="alert">${esc(error)} <button type="button" class="ghost-btn" data-exercise-retry>重新加载</button></div>`;
    } else if (info.status === "none") {
      body = `<div class="empty">已核对原书，本节没有独立习题。</div>`;
    } else if (info.status !== "ready") {
      body = `<div class="empty">本节习题尚未录入。</div>`;
    } else if (!items.length) {
      body = `<div class="empty" role="alert">习题数据暂不可用，请稍后重试。</div>`;
    } else {
      body = `<details class="question-jump" open><summary>题号</summary><nav class="exercise-question-links" aria-label="全章习题题号">${questionIndex.map((row) =>
          `<a href="${esc(row.href)}"${row.sid === s.id && currentNumbers.has(row.it.number) ? ' class="in-topic"' : ""}>${esc(questionJumpLabel(row))}</a>`).join("")}</nav></details>
        <div class="exercise-items">${items.map((it) =>
          itemHtml({ ...it, bookId: s.book.id, secId: `${s.id}/exercises` },
            { showStudyTags: true, starlight: false, selectable: true })).join("")}</div>`;
    }
    const head = pageHead({
      book: s.book,
      title: `${esc(s.id)}&nbsp;&nbsp;${esc(s.title)} · 习题`,
      tabs: sectionTabs(s, true),
    });
    mountExercisePaper(head, body, navigation);
    updatePickBar();
    setPageCommands(items.length ? "exercises" : null);
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <a class="crumb-home" href="#/${esc(s.book.id)}">${esc(s.book.short || s.book.title)}</a> · ${esc(s.id)} 习题`;
    markActive();
    typesetLazy($("#view"));
    const target = /^p\d+$/.test(anchor) ? items.find((it) => it.page === Number(anchor.slice(1))) : items.find((it) => it.anchor === anchor);
    const el = target && document.getElementById(`i-${s.book.id}-${s.id}/exercises-${target.anchor}`);
    if (el) { el.classList.add("flash"); el.scrollIntoView({ block: "start" }); }
    else window.scrollTo({ top: 0 });
    if (items.length) startExerciseLight(el?.id);
    if (!error && items.length) showStudyTimer(`exercises/${s.book.id}/${s.id}`);
    else window.StudyTimer?.clear();
  }

  function renderChapterExercises(s, record, anchor = "", error = "") {
    setExerciseView(true);
    document.body.classList.remove("home-mode", "card-mode");
    if (mathObserver) { mathObserver.disconnect(); mathObserver = null; }
    const info = exerciseInfo(s);
    const mixed = !!info.mixed;
    const allItems = record && record.items || [];
    const groups = record && record.groups || info.groups || [];
    const groupNumber = (item) => item.groupNumber ?? parseInt(item.number, 10);
    const target = /^p\d+$/.test(anchor) ? allItems.find((it) => it.page === Number(anchor.slice(1)))
      : allItems.find((it) => it.anchor === anchor);
    const group = anchor.startsWith("topic-") ? groups.find((g) => g.id === anchor.slice(6)) || groups[0]
      : target ? groups.find((g) => g.numbers.includes(groupNumber(target))) || groups[0] : groups[0];
    const numbers = new Set(group && group.numbers || []);
    const items = group ? allItems.filter((it) => numbers.has(groupNumber(it))) : allItems;
    setPickPage(items, `${s.book.id}/${s.id}/exercises`);
    const questionIndex = chapterQuestionIndex(s, allItems);
    s.exerciseGroup = group ? group.id : "";
    const navigation = sectionNav(s, true);
    let body;
    if (error) {
      body = `<div class="empty" role="alert">${esc(error)} <button type="button" class="ghost-btn" data-exercise-retry>重新加载</button></div>`;
    } else if (info.status === "none") {
      const chapterMeta = (s.book.chapters || []).find((ch) => String(ch.no) === String(s.chapter));
      const splitSections = ((chapterMeta && chapterMeta.sections) || [])
        .filter((sec) => exerciseInfo(sec).status === "ready");
      body = splitSections.length
        ? `<div class="empty">本章习题已分配到各节：${splitSections.map((sec) =>
            `<a href="${esc(sectionUrl(s.book.id, sec.id, true))}">${esc(sec.id)} ${esc(sec.title)}（${exerciseInfo(sec).count} 题）</a>`).join(" · ")}</div>`
        : `<div class="empty">已核对原书，本章没有独立习题。</div>`;
    } else if (info.status !== "ready") {
      body = `<div class="empty">本章习题尚未录入。</div>`;
    } else if (!items.length) {
      body = `<div class="empty" role="alert">习题数据暂不可用，请稍后重试。</div>`;
    } else {
      body = `${mixed ? `<p class="exercise-note">以下为未归入具体小节的综合题；其余习题见对应小节。</p>` : ""}
        <div class="exercise-toolbar">
          <nav class="exercise-topic-links" aria-label="本章习题主题">${groups.map((g) => `<a href="${esc(topicUrl(s.book.id, s.id, g.id))}"${g === group ? ' aria-current="page"' : ""}>${esc(g.title)}<span>${g.count} 题</span></a>`).join("")}</nav>
          ${group && group.sections && group.sections.length ? `<span class="exercise-section-link">对应小节：${group.sections.map((sid) => {
            const sec = findSection(s.book, sid);
            return `<a href="${esc(sectionUrl(s.book.id, sid))}">${esc(sid)}${sec ? ` ${esc(sec.title)}` : ""}</a>`;
          }).join(" · ")}</span>` : ""}
        </div>
        <details class="question-jump" open><summary>题号</summary><nav class="exercise-question-links" aria-label="全章习题题号">${questionIndex.map((row) => `<a href="${esc(row.href)}"${row.sid === s.id && numbers.has(groupNumber(row.it)) ? ' class="in-topic"' : ""}>${esc(questionJumpLabel(row))}</a>`).join("")}</nav></details>
        <div class="exercise-items">${items.map((it) =>
          itemHtml({ ...it, bookId: s.book.id, secId: `${s.id}/exercises` },
            { showStudyTags: true, starlight: false, selectable: true })).join("")}</div>`;
    }
    const head = pageHead({
      book: s.book,
      title: `第${esc(s.chapter)}章${group ? ` · ${esc(group.title)}` : ""} · 习题`,
      tabs: sectionTabs(s, true),
    });
    mountExercisePaper(head, body, navigation);
    updatePickBar();
    setPageCommands(allItems.length ? (mixed ? "mixed" : "chapter") : null);
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/">书目</a> · <a class="crumb-home" href="#/${esc(s.book.id)}">${esc(s.book.short || s.book.title)}</a> · 第${esc(s.chapter)}章${group ? ` · ${esc(group.title)}` : ""}`;
    markActive();
    typesetLazy($("#view"));
    const el = target && document.getElementById(`i-${s.book.id}-${s.id}/exercises-${target.anchor}`);
    if (el) { el.classList.add("flash"); el.scrollIntoView({ block: "start" }); }
    else window.scrollTo({ top: 0 });
    if (items.length) startExerciseLight(el?.id);
    if (!error && items.length) showStudyTimer(`exercises/${s.book.id}/${s.id}/${s.exerciseGroup}`);
    else window.StudyTimer?.clear();
  }

  /* ---------------- 路由 ---------------- */
  /* 旧 id 别名：fanyan 是早期拼写错误（泛函 = fanhan），保留以兼容已分享的链接 */
  const BOOK_ALIAS = { fanyan: "fanhan" };
  // 左下角“数据”与正文使用同一次部署的数据。
  function updateDataLink(id = bookFromHash(location.hash)) {
    const el = document.getElementById("data-btn");
    if (!el) return;
    const book = BOOKS.find((b) => b.id === id);
    el.href = book ? `data/${encodeURIComponent(book.id)}.md` : "data/books.json";
    el.title = book ? `${book.title}的整本书 Markdown（正文 + 已录入习题），可直接交给 AI` : "全部书目与数据的索引（JSON），可直接交给 AI";
  }

  function parseHash() {
    const parts = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/").filter(Boolean);
    if (parts[0] && BOOK_ALIAS[parts[0]]) parts[0] = BOOK_ALIAS[parts[0]];
    const book = BOOKS.find((b) => b.id === parts[0]);
    if (book) return { bookId: book.id, secId: parts[1], exercises: parts[2] === "exercises", anchor: parts[2] === "exercises" ? parts[3] : parts[2] };
    return { bookId: (BOOKS[0] || {}).id, secId: parts[0], anchor: parts[1] };
  }

  async function route() {
    const hash = location.hash;
    if (randomHash !== null && randomHash !== hash) leaveRandom();
    if (randomHash === hash && mode === "random") return;
    const returning = readingReturn?.from === hash ? readingReturn : null;
    if (!returning && readingReturn?.to !== hash) readingReturn = null;
    const tabPage = window.PageJump?.beginTabPage?.(hash);
    try {
      await renderRoute();
    } finally {
      window.PageJump?.completeTabPage?.(tabPage);
      if (returning && returning === readingReturn && location.hash === hash) {
        readingReturn = null;
        restoreChapterPosition?.(null, returning.top);
        window.scrollTo({ top: returning.top, behavior: "instant" });
      }
    }
  }

  let indexBack = "#/";

  function studyIndexRoute() {
    return /^#\/?index(?:\/|$)/.test(location.hash);
  }

  function bookEntriesRoute() {
    return Boolean(bookFromHash(location.hash) && parseHash().secId === "entries");
  }

  async function loadStudyCatalogue(meta, type) {
    const chapters = meta.chapters || [];
    const hasExercises = chapters.some((ch) => ch.exercises?.status === "ready"
      || ch.sections.some((sec) => sec.exercises?.status === "ready"));
    const [book, exercises] = await Promise.all([
      type !== "习题" && meta.count ? (type ? fetchBook(meta.id) : ensureBook(meta.id)) : null,
      (!type || type === "习题") && hasExercises
        ? (type ? fetchExercises(meta.id) : ensureExercises(meta.id)) : {},
    ]);
    const sections = new Map();
    for (const chapter of book?.chapters || []) {
      for (const sec of chapter.sections) sections.set(sec.id, sec.items);
    }
    const rows = [];
    const add = (section, items, exercise = false) => {
      const prefix = `${meta.id}/${section}${exercise ? "/exercises" : ""}`;
      for (const item of items || []) {
        if (!type || item.type === type) rows.push({ key: `${prefix}/${item.anchor}`, item });
      }
    };
    for (const chapter of chapters) {
      for (const sec of chapter.sections) {
        add(sec.id, sections.get(sec.id));
        add(sec.id, exercises[sec.id]?.items, true);
      }
      const id = chapterExerciseId(chapter);
      add(id, exercises[id]?.items, true);
    }
    return rows;
  }

  async function renderBookEntries(book, type, token) {
    clearPicks();
    setExerciseView(false);
    if (mathObserver) { mathObserver.disconnect(); mathObserver = null; }
    window.StudyTimer?.clear();
    document.body.classList.remove("home-mode", "card-mode");
    current = null;
    mode = "read";
    document.querySelectorAll(".mode[data-mode]").forEach((button) =>
      button.classList.toggle("active", button.dataset.mode === "read"));
    markActive();
    if (!Array.from(bookEntryType.options).some((option) => option.value === type)) {
      $("#view").innerHTML = '<div class="empty">请在「命令」中选择条目类型。</div>';
      return;
    }
    bookEntryType.value = type;
    $("#crumbs").innerHTML = `<a class="crumb-home" href="#/${esc(book.id)}">${esc(book.title)}</a> · 全书${esc(type)}`;
    showLoading();
    if (window.scrollY) window.scrollTo({ top: 0, behavior: "instant" });
    const url = location.hash;
    let rows;
    try {
      rows = await loadStudyCatalogue(book, type);
    } catch (err) {
      if (token === loadToken && location.hash === url) {
        $("#view").innerHTML = `<div class="empty">加载失败：${esc(err.message)} <button type="button" class="ghost-btn" data-exercise-retry>重试</button></div>`;
      }
      return;
    }
    if (token !== loadToken || location.hash !== url) return;

    const pageSize = 24;
    const totalPages = Math.ceil(rows.length / pageSize);
    $("#view").innerHTML = pageHead({
      book,
      title: `全书${esc(type)}`,
      meta: `<span>${esc(book.title)}</span><span>共 ${rows.length} 条</span>`,
    }) + (rows.length ? `
      <div id="book-entries-items" tabindex="-1"></div>
      <div id="book-entries-tail" aria-hidden="true"></div>
      ${totalPages > 1 ? `<nav class="book-entries-controls" aria-label="筛选结果翻页">
        <button id="book-entries-prev" type="button" class="ghost-btn">上一页</button>
        <span id="book-entries-progress" role="status"></span>
        <button id="book-entries-next" type="button" class="ghost-btn">下一页</button>
      </nav>` : ""}` : '<div class="empty">本书没有这一类型的条目。</div>');
    if (!rows.length) return;

    const list = $("#book-entries-items");
    const tail = $("#book-entries-tail");
    const prev = $("#book-entries-prev");
    const next = $("#book-entries-next");
    const progress = $("#book-entries-progress");
    const active = () => token === loadToken && location.hash === url && list.isConnected;
    const exercise = type === "习题";
    const hasMath = typeof window.renderMathInElement === "function";
    const template = document.createElement("template");
    let page = 0;
    let offset = 0;
    let end = 0;
    let appendRequested = false;
    let frame = null;
    let observer = null;
    const pendingMath = new Set();

    function schedule() {
      if (frame === null && (pendingMath.size || appendRequested)) frame = requestAnimationFrame(paintMore);
    }

    function appendCards(count, eager = false) {
      const batch = document.createDocumentFragment();
      const limit = Math.min(offset + count, end);
      while (offset < limit) {
        const { key, item } = rows[offset++];
        const [, section] = key.split("/");
        const sectionId = exercise ? `${section}/exercises` : section;
        const href = `${sectionUrl(book.id, section, exercise)}/${encodeURIComponent(item.anchor)}`;
        const label = section.startsWith("chapter-") ? `第 ${section.slice(8)} 章习题`
          : exercise ? `${section} 习题` : section;
        template.innerHTML = itemHtml({ ...item, bookId: book.id, secId: sectionId },
          { href, label, showStudyTags: true, starlight: false });
        const card = template.content.firstElementChild;
        bookEntryItems.set(card, item);
        if (hasMath) {
          if (eager) {
            typeset(card);
            card.classList.add("math-done");
          } else if (observer) observer.observe(card);
          else pendingMath.add(card);
        }
        batch.append(card);
      }
      list.append(batch);
      if (offset < end) {
        if (observer) observer.observe(tail);
        else appendRequested = true;
      }
    }

    function paintMore() {
      frame = null;
      if (!active()) return;
      const deadline = performance.now() + 6;
      for (const card of pendingMath) {
        pendingMath.delete(card);
        observer?.unobserve(card);
        if (!card.classList.contains("math-done")) {
          typeset(card);
          card.classList.add("math-done");
        }
        if (performance.now() >= deadline) break;
      }
      if (appendRequested && performance.now() < deadline) {
        appendRequested = false;
        observer?.unobserve(tail);
        appendCards(4);
      }
      schedule();
    }

    function clearMath() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      observer?.disconnect();
      observer = null;
      pendingMath.clear();
      appendRequested = false;
    }

    function showPage(index, moveFocus = false) {
      if (!active() || index < 0 || index >= totalPages) return;
      clearMath();
      page = index;
      offset = page * pageSize;
      end = Math.min(offset + pageSize, rows.length);
      list.replaceChildren();
      if (progress) {
        progress.textContent = `第 ${page + 1} / ${totalPages} 页`;
        prev.disabled = page === 0;
        next.disabled = page === totalPages - 1;
      }
      if (moveFocus) {
        list.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      if (typeof IntersectionObserver === "function") {
        observer = new IntersectionObserver((entries, currentObserver) => {
          if (!active() || observer !== currentObserver) return;
          for (const entry of entries) {
            if (entry.target === tail) appendRequested = entry.isIntersecting && offset < end;
            else if (entry.isIntersecting) pendingMath.add(entry.target);
            else pendingMath.delete(entry.target);
          }
          schedule();
        }, { rootMargin: "240px 0px" });
      }
      appendCards(1, true);
      schedule();
    }

    turnBookEntries = (direction) => showPage(page + direction, true);
    if (prev) prev.onclick = () => turnBookEntries(-1);
    if (next) next.onclick = () => turnBookEntries(1);
    stopBookEntries = () => {
      clearMath();
      if (prev) prev.onclick = null;
      if (next) next.onclick = null;
      turnBookEntries = null;
      stopBookEntries = null;
    };
    showPage(0);
  }

  async function studyCard(row) {
    const parts = row.key.split("/");
    const [book, section, kind] = parts;
    let item = row.item || INDEX.get(row.key)?.item;
    if (!item && BOOKS.some((b) => b.id === book)) {
      if (kind === "exercises") await ensureExercises(book);
      else await ensureBook(book);
      item = INDEX.get(row.key)?.item;
    }
    if (!item) return "";
    const secId = kind === "exercises" ? `${section}/exercises` : section;
    return itemHtml({ ...item, bookId: book, secId }, { fog: true });
  }

  async function renderRoute() {
    stopExerciseLight?.();
    stopBookEntries?.();
    stopChapterContent?.();
    const token = ++loadToken;
    if (resumedTiming?.hash !== location.hash) resumedTiming = null;
    window.StudyTimer?.wait();
    updateDataLink();
    setPageCommands(null);
    document.body.classList.remove("network-home");
    if (!BOOKS.length) {
      $("#view").innerHTML = `<div class="empty">还没有任何书。请在 content/ 下新建书目录。</div>`;
      return;
    }
    const raw = location.hash.replace(/^#\/?/, "");
    const indexLink = $("#study-index-btn");
    if (studyIndexRoute() && window.StudyMarks) {
      clearPicks();
      setExerciseView(false);
      setPageCommands(null, true);
      document.body.classList.remove("home-mode", "card-mode");
      setBookBackground(null);
      current = null;
      mode = "read";
      document.querySelectorAll(".mode").forEach((button) => button.classList.remove("active"));
      indexLink.setAttribute("aria-current", "page");
      indexLink.href = location.hash;
      $("#crumbs").textContent = "个人索引";
      const [, book, range] = raw.split("/").map(decodeURIComponent);
      await window.StudyMarks.mountIndex({
        book, range, back: indexBack, load: loadStudyCatalogue, card: studyCard,
        loadGroups: loadBookGroups,
        rendered: () => typesetLazy($("#view"), ".item", scheduleFogAtlas),
        onBook: id => {
          if (token === loadToken) updateDataLink(id);
        },
        onPage: keys => {
          if (token !== loadToken) return;
          refreshReadingFog();
          if (keys.length) showStudyTimer(`index/${JSON.stringify(keys)}`);
          else window.StudyTimer?.clear();
        },
      });
      return;
    }
    indexBack = location.hash || "#/";
    if (indexLink && window.StudyMarks) {
      if (indexLink.hasAttribute("aria-current")) {
        document.querySelectorAll(".mode[data-mode]").forEach((button) =>
          button.classList.toggle("active", button.dataset.mode === mode));
      }
      indexLink.removeAttribute("aria-current");
      const entryBook = bookFromHash(location.hash);
      indexLink.href = "#/index" + (entryBook ? `/${encodeURIComponent(entryBook)}` : "");
    }
    const search = searchFromHash();
    if (search) {
      const sq = search.query;
      if (!sq) { history.replaceState(null, "", "#/"); renderHome(); return; }
      searchEl.value = sq;
      setSearchOpen(true);
      query = sq;
      renderSearch(sq);
      return;
    }
    if (!raw) { renderHome(); return; }
    if (randomRoute()) {
      const book = BOOKS.find((meta) => meta.id === parseHash().bookId);
      setMode("random");
      await renderRandom(book);
      return;
    }
    const { bookId, secId, anchor, exercises } = parseHash();
    const meta = BOOKS.find((b) => b.id === bookId) || BOOKS[0];
    if (secId === "entries" && bookFromHash(location.hash)) {
      if (currentMeta !== meta || !$("#books .book-btn.active")) setBook(meta);
      else setBookBackground(meta);
      await renderBookEntries(meta, anchor, token);
      return;
    }
    setBook(meta);
    if (!secId) { current = null; renderBookHome(meta); return; }
    if (secId === "selftest" && !exercises) {
      await renderSelftest(meta, token);
      return;
    }
    if (meta.id === "gailv" && secId === "network" && !exercises) {
      current = null; renderBookHome(meta, { network: true }); return;
    }
    const exerciseChapter = (meta.chapters || []).find((ch) => chapterExerciseId(ch) === secId);
    const legacyExercise = exercises && exerciseInfo(exerciseChapter || {}).status === "ready"
      && anchor && !anchor.includes("~");
    if (exerciseChapter && !legacyExercise) {
      const ch = exerciseChapter;
      const s = current = {
        id: secId, book: meta, scope: "chapter", chapter: ch.no, chapterTitle: ch.title,
        title: chapterTitle(ch), exerciseCount: chapterExerciseCount(ch), exercises: ch.exercises,
        parts: [], items: [],
      };
      setMode("read");
      setExerciseView(exercises);
      showLoading();
      try {
        if (exercises) {
          const records = s.exerciseCount ? await fetchExercises(meta.id) : {};
          if (token === loadToken) renderChapterPractice(s, ch, records, anchor);
        } else {
          const data = meta.count ? await fetchBook(meta.id) : null;
          if (token !== loadToken) return;
          const sections = data?.chapters.find((part) => String(part.no) === String(ch.no))?.sections || [];
          const metadata = new Map(ch.sections.map((part) => [part.id, part]));
          s.parts = sections.map((part) => ({ ...part, book: meta, exercises: metadata.get(part.id)?.exercises }));
          s.items = s.parts.flatMap((part) => part.items);
          renderChapter(s);
        }
      } catch (err) {
        if (token !== loadToken) return;
        if (exercises) renderChapterPractice(s, ch, {}, "", err.message);
        else $("#view").innerHTML = `<div class="empty" role="alert">${esc(err.message)} <button type="button" class="ghost-btn" data-exercise-retry>重新加载</button></div>`;
      }
      return;
    }
    if (exercises) {
      const chapter = exerciseChapter || (meta.chapters || []).find((ch) => ch.sections.some((s) => s.id === secId));
      const listed = exerciseChapter ? { id: secId, scope: "chapter", exercises: chapter.exercises, exerciseCount: chapterExerciseCount(chapter) }
        : chapter && chapter.sections.find((s) => s.id === secId);
      setExerciseView(true);
      if (!listed) {
        current = null;
        $("#view").innerHTML = `<div class="empty">没有找到这一节。<a href="#/${esc(meta.id)}">返回书目索引</a></div>`;
        return;
      }
      const section = { ...listed, book: meta, chapter: chapter.no, chapterTitle: chapter.title, items: [] };
      if (!exerciseChapter && exerciseInfo(section).chapter_id) {
        location.hash = `${sectionUrl(meta.id, exerciseInfo(section).chapter_id, true)}${anchor ? `/${encodeURIComponent(anchor)}` : ""}`;
        route();
        return;
      }
      current = section;
      if (exerciseInfo(section).status !== "ready") { renderExercises(section, null); return; }
      showLoading();
      try {
        const records = await ensureExercises(meta.id);
        if (token === loadToken) renderExercises(section, records[secId], anchor);
      } catch (err) {
        if (token === loadToken) renderExercises(section, null, "", err.message);
      }
      return;
    }
    setExerciseView(false);
    if (!meta.count) { current = null; renderEmptyBook(meta); return; }
    showLoading();
    try {
      const book = await ensureBook(meta.id);
      if (token !== loadToken) return;
      if (anchor) {
        const rec = INDEX.get(`${meta.id}/${secId}/${anchor}`);
        if (rec) {
          current = rec.section;
          if (!filterItems([rec.item]).length) typeFilter = "all";
          renderSection(rec.section);
          const el = document.getElementById(`i-${meta.id}-${secId}-${anchor}`);
          if (el) {
            el.classList.add("revealed", "flash");
            el.scrollIntoView({ block: "center" });
            el.focus({ preventScroll: true });
          }
          return;
        }
      }
      const s = book.sections.find((x) => x.id === secId) || book.sections[0];
      current = s;
      if (mode === "card") renderCard(0);
      else if (mode === "random") await renderRandom();
      else renderSection(s);
    } catch (err) {
      if (token === loadToken) $("#view").innerHTML = `<div class="empty">加载失败：${esc(err.message)}</div>`;
    }
  }

  /* ---------------- 交互 ---------------- */
  document.addEventListener("click", async (e) => {
    if (mode === "random" && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !(e.button > 0)) {
      const link = e.target.closest('a[href^="#/"]');
      if (link && link.hash === location.hash) {
        e.preventDefault();
        leaveRandom();
        route();
        return;
      }
    }
    if (e.target.closest(".study-read-tags")) return;
    if (e.target.closest("[data-exercise-retry]")) { route(); return; }
    const target = e.target.closest("[data-chapter-target]");
    if (target && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !(e.button > 0)) {
      e.preventDefault();
      scrollChapterTarget(target.dataset.chapterTarget);
      return;
    }
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) { copyText(entrySource(copyBtn.dataset.copy), copyBtn); return; }

    const copySrc = e.target.closest("[data-copy-src]");
    if (copySrc) {
      copyText(entrySource(copySrc.dataset.copySrc, bookEntryItems.get(copySrc.closest(".item"))), copySrc);
      return;
    }

    const pickBtn = e.target.closest("[data-pick]");
    if (pickBtn) { togglePick(pickBtn.dataset.pick); return; }

    const pickCopy = e.target.closest("[data-pick-copy]");
    if (pickCopy) {
      const text = selectedSource();
      if (text) copyText(text, pickCopy);
      return;
    }

    const pickClear = e.target.closest("[data-pick-clear]");
    if (pickClear) { clearPicks(); return; }

    const copySearch = e.target.closest("[data-copy-search]");
    if (copySearch) { copyText(searchMarkdown(searchState), copySearch); return; }
    const searchPage = e.target.closest("[data-search-page]");
    if (searchPage && searchState && !searchPage.disabled) {
      searchState.page += Number(searchPage.dataset.searchPage);
      paintSearchPage();
      window.scrollTo({ top: 0 });
      return;
    }

    const searchAllBtn = e.target.closest("[data-search-all]");
    if (searchAllBtn) { searchAll = true; renderSearch(lastSearch); return; }

    const selftestJump = e.target.closest("[data-selftest-jump]");
    if (selftestJump) {
      document.getElementById(selftestJump.dataset.selftestJump)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const copyChapterText = e.target.closest("[data-copy-chapter-text]");
    if (copyChapterText) {
      copyPageText(copyChapterText, async () => {
        const source = await chapterContext(current);
        return source ? chapterText(source) : "";
      });
      return;
    }

    const copyChapterAll = e.target.closest("[data-copy-chapter-all]");
    if (copyChapterAll) {
      copyPageText(copyChapterAll, async () => {
        const source = await chapterContext(current);
        return source ? chapterAllText(source) : "";
      });
      return;
    }

    const copyChosenSection = e.target.closest("[data-copy-chosen-section]");
    if (copyChosenSection) {
      const choice = $("#copy-section-choice");
      const part = current && (current.parts || []).find((item) => item.id === choice?.value)
        || current?.parts?.[0];
      if (part) copyPageText(copyChosenSection, () => sectionText(part));
      return;
    }

    const copySection = e.target.closest("[data-copy-section]");
    if (copySection) {
      if (!current) return;
      copyPageText(copySection, () => sectionText(current));
      return;
    }

    const copyExercises = e.target.closest("[data-copy-exercises]");
    if (copyExercises) {
      const ex = current && exerciseSectionSrc(current);
      if (ex) copyText(ex, copyExercises);
      return;
    }

    const cardBtn = e.target.closest("[data-card]");
    if (cardBtn) { renderCard(cardIdx + Number(cardBtn.dataset.card)); return; }

    const fogCard = e.target.closest("[data-reading-fog]");
    if (fogCard && !e.target.closest("button, a, input, .src")) {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) fogCard.classList.toggle("reading-fog-pinned");
      return;
    }

    if (e.target.closest("#reveal-reading")) {
      toggleReadingReveal();
      return;
    }

    const chip = e.target.closest("[data-filter]");
    if (chip) {
      typeFilter = chip.dataset.filter;
      clearPicks();
      if (current) { if (mode === "card") renderCard(0); else renderSection(current); }
      return;
    }

    const bookBtn = e.target.closest(".book-btn");
    if (bookBtn) {
      const b = BOOKS.find((x) => x.id === bookBtn.dataset.book);
      if (b) {
        closeSidebar();
        const target = `#/${b.id}`;
        if (location.hash === target) {
          leaveRandom();
          current = null;
          setBook(b);
          renderBookHome(b);
        } else {
          location.hash = target;
        }
      }
      return;
    }

    const reveal = e.target.closest(".reveal");
    if (reveal) revealItem(reveal.closest(".item"));
  });

  document.querySelectorAll(".mode").forEach((b) => {
    b.addEventListener("click", () => {
      const m = b.dataset.mode;
      if (m === "random") { enterRandom(); return; }
      if (!m || exerciseView) return;
      if (mode === "random") {
        const randomBook = currentMeta || BOOKS.find((meta) => meta.id === bookFromHash(location.hash));
        leaveRandom();
        const target = randomBook ? `#/${randomBook.id}` : "#/";
        if (location.hash === target) route();
        else location.hash = target;
        return;
      }
      if (studyIndexRoute() || bookEntriesRoute()) {
        const entriesBook = bookFromHash(location.hash);
        location.hash = entriesBook ? `#/${entriesBook}` : indexBack;
        return;
      }
      window.PageJump?.rememberTabPage?.();
      setMode(m);
      if (query) renderSearch(query);
      else if (!current) route();
      else if (m === "card") renderCard(0);
      else renderSection(current);
    });
  });

  const searchEl = $("#search");
  const searchToggle = $("#search-toggle");
  function setSearchOpen(open) {
    searchEl.hidden = !open;
    searchToggle.setAttribute("aria-expanded", String(open));
  }
  function openSearch() {
    setSearchOpen(true);
    searchEl.focus();
  }
  searchToggle.addEventListener("click", () => {
    if (searchEl.hidden) openSearch();
    else setSearchOpen(false);
  });
  const warmSearch = () => {
    if (SEARCH) return;
    const active = activeSearchBook();
    (active ? loadSearchBook(active) : loadSearch()).catch(() => {});
  };
  searchEl.addEventListener("focus", warmSearch, { once: true });
  searchEl.addEventListener("pointerenter", warmSearch, { once: true });
  searchEl.addEventListener("blur", (event) => {
    if (!searchEl.value && event.relatedTarget !== searchToggle) setSearchOpen(false);
  });
  let timer = null;

  function clearSearch() {
    clearTimeout(timer);
    query = "";
    lastSearch = "";
    searchAll = false;
    searchState = null;
    if (location.hash.startsWith("#/search/")) history.replaceState(null, "", searchOrigin || "#/");
    route();
  }

  searchEl.addEventListener("input", () => {
    clearTimeout(timer);
    const v = searchEl.value;
    timer = setTimeout(() => {
      query = v.trim();
      searchAll = false;
      if (!query) {
        clearSearch();
        return;
      }
      renderSearch(query);
    }, 160);
  });

  function jumpPage(dir) {
    if (!current || query) return;
    const { previous, next } = pageNeighbors(current, exerciseView);
    const target = dir < 0 ? previous : next;
    if (target) location.hash = target.href;
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && commandMenu.open) {
      e.preventDefault();
      commandMenu.open = false;
      commandToggle.focus();
      return;
    }
    if (e.key === " " && (e.defaultPrevented || e.target.closest("button, a, summary, [role=button]"))) return;
    if (e.target.matches("input, textarea, select, [contenteditable]")) {
      if (e.key === "Escape" && e.target === searchEl) {
        e.preventDefault();
        setSearchOpen(false);
        searchToggle.focus();
        if (searchEl.value || searchFromHash()) {
          searchEl.value = "";
          clearSearch();
        }
      }
      return;
    }
    const horizontal = e.key === "ArrowLeft" || e.key === "ArrowRight";
    const dir = e.key === "ArrowLeft" ? -1 : 1;
    if (horizontal && e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
      const selection = document.getSelection?.();
      if (!e.repeat && (!selection || selection.isCollapsed) && window.PageJump?.switchTab?.(dir)) e.preventDefault();
      return;
    }
    if (studyIndexRoute()) {
      if (horizontal && !e.altKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        if (!e.repeat) window.StudyMarks?.turnPage(dir);
        return;
      }
      if (e.key === "Escape") {
        location.hash = indexBack;
        return;
      }
    }
    if (e.key === "Escape") {
      $("#modal").hidden = true;
      if (!exerciseView && mode === "card" && current) {
        mode = "read";
        document.querySelectorAll(".mode[data-mode]").forEach((x) => x.classList.toggle("active", x.dataset.mode === "read"));
        renderSection(current);
      }
      return;
    }
    if (e.key === "/") {
      e.preventDefault();
      closeSidebar();
      openSearch(); return;
    }
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      if (e.key === "r") { enterRandom(); return; }
      if (e.key === "g") { e.preventDefault(); $("#jump-btn").click(); return; }
      if (e.key === "j" || e.key === "]" || e.key === "k" || e.key === "[") {
        e.preventDefault();
        const direction = e.key === "j" || e.key === "]" ? 1 : -1;
        if (turnBookEntries) {
          if (!e.repeat) turnBookEntries(direction);
        } else if (!turnRandomGroup?.(direction)) jumpPage(direction);
        return;
      }
    }
    if (exerciseView) {
      if (!e.altKey && !e.ctrlKey && !e.metaKey && horizontal) {
        e.preventDefault(); if (!e.repeat) jumpPage(dir);
      }
      return;
    }
    if (e.key === "s" && !bookEntriesRoute()) { e.preventDefault(); setSrcAll(!srcAll); return; }
    if (e.key === " ") {
      if (e.repeat) return;
      const card = spaceTarget(e.target);
      if (!card) return;
      e.preventDefault();
      if (mode === "random") revealItem(card);
      else card.classList.toggle("reading-fog-pinned");
      return;
    }
    if (horizontal) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (turnBookEntries) {
        e.preventDefault();
        if (!e.repeat) turnBookEntries(dir);
        return;
      }
      if (mode === "read") {
        if (!current) return;
        e.preventDefault();
        if (!e.repeat) jumpPage(dir);
      } else if (mode === "card" && current) {
        e.preventDefault();
        renderCard(cardIdx + dir);
      } else if (mode === "random") {
        if (!e.repeat && turnRandomGroup?.(dir)) e.preventDefault();
      }
    }
  });

  const lookBtn = $("#look-btn");
  const lookPanel = $("#look-panel");
  const commandMenu = $("#page-commands");
  const commandToggle = $("#command-toggle");
  const bookEntriesCommand = $("#book-entries-command");
  const bookEntryType = $("#book-entry-type");
  for (const input of document.querySelectorAll("[data-decoration]")) {
    const key = input.dataset.decoration;
    const settings = document.documentElement.dataset;
    const storageKey = `fduMath.decoration.${key}`;
    try {
      if (localStorage.getItem(storageKey) === "off") settings[key] = "";
    } catch (_) { /* Keep session settings when storage is unavailable. */ }
    input.checked = settings[key] === undefined;
    input.addEventListener("change", () => {
      if (input.checked) delete settings[key];
      else settings[key] = "";
      try { localStorage.setItem(storageKey, input.checked ? "on" : "off"); } catch (_) { /* Session only. */ }
      if (key === "noExerciseLight") {
        if (input.checked) startExerciseLight();
        else stopExerciseLight?.();
      } else if (input.checked && key === "noRoom") {
        scheduleReadingScene($("#view > [data-reading-section]"), location.hash);
      } else if (input.checked && (key === "noFog" || key === "noFogArt")) {
        scheduleFogAtlas();
      }
    });
  }
  bookEntriesCommand.addEventListener("submit", (event) => {
    event.preventDefault();
    const bookId = bookFromHash(location.hash);
    if (!bookId) return;
    commandMenu.open = false;
    commandToggle.focus({ preventScroll: true });
    const target = `#/${encodeURIComponent(bookId)}/entries/${encodeURIComponent(bookEntryType.value)}`;
    if (mode === "random" && location.hash === target) {
      leaveRandom();
      route();
    } else location.hash = target;
  });
  const THEMES = ["auto", "light", "dark"];
  function applyTheme(t) {
    if (t === "auto") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t;
    try { localStorage.setItem("fa.theme", t); } catch (_) { /* 忽略 */ }
    document.querySelectorAll("[data-theme-opt]").forEach((b) => b.classList.toggle("active", b.dataset.themeOpt === t));
  }
  function applyCardSize(s) {
    if (!["s", "m", "l", "xl"].includes(s)) s = "l";
    document.documentElement.dataset.cardSize = s;
    try { localStorage.setItem("fa.cardSize", s); } catch (_) { /* 忽略 */ }
    document.querySelectorAll("[data-card-size]").forEach((b) => b.classList.toggle("active", b.dataset.cardSize === s));
  }
  lookBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    commandMenu.open = false;
    lookPanel.hidden = !lookPanel.hidden;
    lookBtn.setAttribute("aria-expanded", String(!lookPanel.hidden));
  });
  lookPanel.addEventListener("click", (e) => {
    const t = e.target.closest("[data-theme-opt]");
    const c = e.target.closest("[data-card-size]");
    if (t) applyTheme(t.dataset.themeOpt);
    else if (c) applyCardSize(c.dataset.cardSize);
    else return;
    e.stopPropagation();
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".look")) lookPanel.hidden = true;
    if (!e.target.closest(".commands")) commandMenu.open = false;
    const b = e.target.closest("button");
    if (b && !b.closest("#look-panel, #open-pages, #page-tabs, #study-dialog, #study-pick, #study-quick, .study-index, .commands, [data-study-key], #study-timer, #search-toggle")) b.blur();
  });

  const srcBtn = $("#src-btn");
  function setSrcAll(v) {
    if (exerciseView) return;
    srcAll = v;
    srcBtn.classList.toggle("active", v);
    srcBtn.setAttribute("aria-pressed", String(v));
    srcBtn.textContent = v ? "恢复公式显示" : "显示整页源码";
    document.querySelectorAll(".item").forEach(paintCard);
    try {
      const u = new URL(location.href);
      if (v) u.searchParams.set("src", "1"); else u.searchParams.delete("src");
      history.replaceState(null, "", u);
    } catch (_) { /* file:// 等场景忽略 */ }
  }
  srcBtn.addEventListener("click", () => {
    setSrcAll(!srcAll);
    commandMenu.open = false;
    commandToggle.focus();
  });

  $("#about-btn").addEventListener("click", () => { closeSidebar(); $("#modal").hidden = false; });
  const goHome = () => {
    closeSidebar();
    leaveRandom();
    if (location.hash === "#/" || !location.hash) { renderHome(); } else { location.hash = "#/"; }
  };
  $(".brand").addEventListener("click", goHome);
  $(".brand").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goHome(); }
  });
  $("#modal-close").addEventListener("click", () => { $("#modal").hidden = true; });
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") $("#modal").hidden = true; });
  $("#menu-btn").addEventListener("click", () => {
    if (window.SiteDrawer) window.SiteDrawer.toggle();
    else $("#sidebar").classList.toggle("open");
  });
  $("#toc").addEventListener("click", (e) => {
    if (e.target.closest(".sec-link")) closeSidebar();
  });
  bindToc();

  window.addEventListener("hashchange", () => {
    clearTimeout(timer);
    query = "";
    searchEl.value = "";
    setSearchOpen(false);
    route();
  });

  /* ---------------- 启动 ---------------- */
  const trackChapterStarlight = watchStarlight();
  const refreshReadingFog = watchReadingFog();
  document.addEventListener("visibilitychange", () => {
    syncReadingReveal();
    if (!document.hidden) scheduleFogAtlas();
  });
  loadBooks()
    .then(() => {
      const qs = new URLSearchParams(location.search);
      const qm = qs.get("mode");
      if (["read", "card", "random"].includes(qm)) mode = qm;
      if (qm === "test") mode = "read";
      document.querySelectorAll(".mode[data-mode]").forEach((x) =>
        x.classList.toggle("active", x.dataset.mode === mode));
      let savedTheme = "auto", savedCard = "l";
      try {
        savedTheme = localStorage.getItem("fa.theme") || "auto";
        savedCard = localStorage.getItem("fa.cardSize") || "l";
      } catch (_) { /* 忽略 */ }
      const qt = qs.get("theme");
      applyTheme(THEMES.includes(qt) ? qt : savedTheme);
      const qtype = qs.get("type");
      if (["定理", "定义", "例", "其他"].includes(qtype)) typeFilter = qtype;
      applyCardSize(qs.get("card") || savedCard);
      if (qs.get("src") === "1") setSrcAll(true);
      const qq = qs.get("q");
      const qb = qs.get("book");
      if (qq) {
        searchEl.value = qq;
        setSearchOpen(true);
        query = qq;
        renderSearch(qq, BOOKS.find((book) => book.id === qb)?.id);
        return;
      }
      if (qb) {
        const b = BOOKS.find((x) => x.id === qb);
        if (b && !location.hash) { location.hash = `#/${b.id}`; return; }
      }
      if (!location.hash && mode === "read") {
        const savedPage = window.PageJump?.restoreLastTab?.();
        if (savedPage) history.replaceState(null, "", savedPage);
      }
      route();
    })
    .catch((err) => {
      $("#view").innerHTML = `<div class="empty">加载失败：${esc(err.message)}<br><br>
        如果是直接双击打开的本地文件，请改用本地服务器：<code>python -m http.server 8000 -d site</code></div>`;
    });
})();

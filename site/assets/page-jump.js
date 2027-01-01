/* 仅以目录元数据生成跳转入口；不读取正文或全文搜索索引。 */
(function () {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function entries(books) {
    const result=[];
    for(const b of books) {
      if (b.selftest) result.push({bookId:b.id,book:b.title,chapter:"",label:"全书快速自测",href:`#/${b.id}/selftest`,kind:"快速自测"});
      for(const ch of b.chapters || []) {
      function add(label,href,kind){result.push({bookId:b.id,book:b.title,chapter:ch.title,label,href,kind});}
      const ex=ch.exercises;
      const id=ex?.id || `chapter-${ch.no}`;
      const number=/^\d+$/.test(ch.no) ? `第${ch.no}章` : `附录 ${ch.no}`;
      const title=`${number} ${ch.title || ""}`.trim();
      add(title,`#/${b.id}/${id}`,'章正文');
      for(const s of ch.sections) {
        add(`${s.id} ${s.title}`,`#/${b.id}/${s.id}`,'正文');
        if(s.exercises && s.exercises.status==='ready') add(`${s.id} ${s.title} · 习题`,`#/${b.id}/${s.id}/exercises`,'习题');
      }
      if(ex?.status==='ready' || ch.sections.some(s=>s.exercises?.status==='ready')) {
        add(`${title} · 习题`,`#/${b.id}/${id}/exercises`,'章习题');
      }
      if(ex && ex.status==='ready') {
        for(const group of ex.groups || []) if(group.id!=='mixed') {
          add(`${number} · ${group.title}`,`#/${b.id}/${id}/exercises/topic-${group.id}`,'习题主题');
        }
      }
      }
    }
    return result;
  }
  function filter(items,query,bookId='') {
    const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter(item=>(!bookId || item.bookId===bookId) && words.every(word=>`${item.book} ${item.chapter} ${item.label} ${item.kind}`.toLowerCase().includes(word)));
  }
  function pageKey(hash) {
    try {
      return "#/" + hash.replace(/^#\/?/, "").split("/").filter(Boolean)
        .map(part => encodeURIComponent(decodeURIComponent(part))).join("/");
    } catch (_) {
      return "#/";
    }
  }

  function setupTabs(books, items, dialog, options) {
    const region = document.getElementById("page-tabs");
    const list = document.getElementById("page-tab-list");
    const bar = document.getElementById("open-pages");
    const barList = document.getElementById("open-page-list");
    const newTab = document.getElementById("new-page-tab");
    const closeOthers = document.getElementById("close-other-tabs");
    const trigger = document.getElementById("jump-btn");
    const storageKey = "fduMath.pageTabs";
    const titles = new Map(items.map(item => [pageKey(item.href), `${item.book} · ${item.label}`]));
    for (const book of books) {
      titles.set(pageKey(`#/${book.id}`), book.title);
    }
    function titleFor(key) {
      if (titles.has(key)) return titles.get(key);
      const end = key.lastIndexOf("/");
      const parent = key.slice(0, end);
      if (key.endsWith("/random") && titles.has(parent)) return `${titles.get(parent)} · 随机自测`;
      if (key.endsWith("/selftest") && titles.has(parent)) return `${titles.get(parent)} · 快速自测`;
      if (!titles.has(parent) || parent.split("/").length < 3) return "";
      return `${titles.get(parent)} · ${decodeURIComponent(key.slice(end + 1))}`;
    }

    function readTabs(raw) {
      const data = JSON.parse(raw || "null");
      const entries = Array.isArray(data) ? data : data?.tabs;
      const tabs = new Map();
      for (const entry of Array.isArray(entries) ? entries : []) {
        if (!Array.isArray(entry)) continue;
        const [key, position] = entry;
        if (typeof key === "string" && key === pageKey(key) && titleFor(key) && Number.isFinite(position?.top)) {
          tabs.set(key, position);
        }
      }
      return { tabs, active: tabs.has(data?.active) ? data.active : tabs.keys().next().value };
    }

    let saved = new Map();
    let lastActive;
    let rawTabs;
    try { rawTabs = localStorage.getItem(storageKey); } catch (_) { /* Try session storage below. */ }
    try {
      ({ tabs: saved, active: lastActive } = readTabs(rawTabs ?? sessionStorage.getItem(storageKey)));
    } catch (_) { /* Keep working when storage is unavailable. */ }
    let current = "#/";
    let ready = false;
    let revision = 0;
    let restoring = "";
    let currentTab = "#/";
    let closedHere = "";
    let choosingNew = false;
    let newDestination = "";
    let drag = null;

    function tabKey(key) {
      if (saved.has(key) || titles.has(key)) return key;
      const parent = key.slice(0, key.lastIndexOf("/"));
      return titleFor(key) ? parent : key;
    }

    function persist() {
      if (!saved.has(lastActive)) lastActive = saved.keys().next().value;
      const state = JSON.stringify({ active: lastActive, tabs: [...saved] });
      try { localStorage.setItem(storageKey, state); }
      catch (_) {
        try { sessionStorage.setItem(storageKey, state); } catch (_) { /* In-memory tabs remain usable. */ }
      }
    }

    function readingPosition() {
      const top = window.scrollY;
      for (const article of document.querySelectorAll("#view .item[id]")) {
        const rect = article.getBoundingClientRect();
        if (rect.bottom > 100 && rect.top < window.innerHeight) {
          return { top, item: article.id, offset: rect.top };
        }
      }
      return { top };
    }

    function remember() {
      if (!ready || !options.canPin() || !titleFor(current) || !saved.has(currentTab)) return;
      const timer = options.getTimer?.();
      saved.set(currentTab, { ...readingPosition(), href: current, ...(timer ? { timer } : {}) });
      persist();
    }

    function paint(moved = null) {
      if (drag) endDrag();
      const active = ready && options.canPin() && titleFor(current) ? currentTab : "";
      region.hidden = !saved.size;
      bar.hidden = !saved.size && !titleFor(current);
      closeOthers.hidden = saved.size < 2 || !saved.has(active);
      const html = [...saved.keys()].map((key, i) => {
        const title = esc(titleFor(key));
        const grip = saved.size > 1 ? `<button class="tab-grip" type="button" data-tab-grip="${esc(key)}"
          aria-label="调整标签顺序：${title}，第 ${i + 1} 项，共 ${saved.size} 项" aria-keyshortcuts="ArrowLeft ArrowRight"
          title="拖动换序，或聚焦后按左右键"></button>` : "";
        return `<li>${grip}<a href="${esc(tabHref(key))}" data-page-tab="${esc(key)}" draggable="false"
          title="${title}"${key === active ? ' aria-current="page"' : ""}>${title}</a><button type="button"
          data-close-tab="${esc(key)}" aria-label="关闭标签页：${title}">×</button></li>`;
      }).join("");
      if (dialog.open) list.innerHTML = html;
      const scroll = barList.scrollLeft;
      const hadFocus = barList.contains(document.activeElement);
      barList.innerHTML = html;
      barList.scrollLeft = scroll;
      const selected = barList.querySelector('[aria-current="page"]');
      if (selected && moved?.list !== barList) {
        const outer = barList.getBoundingClientRect(), inner = selected.parentElement.getBoundingClientRect();
        if (inner.left < outer.left) barList.scrollLeft += inner.left - outer.left;
        else if (inner.right > outer.right) barList.scrollLeft += inner.right - outer.right;
        if (hadFocus) selected.focus({ preventScroll: true });
      }
      if (moved?.focus) {
        const grip = [...moved.list.querySelectorAll("[data-tab-grip]")].find(button => button.dataset.tabGrip === moved.key);
        grip?.focus({ preventScroll: true });
        grip?.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    }

    function moveTab(key, before, source, focus = false) {
      if (!saved.has(key) || (before && !saved.has(before))) return;
      const previous = [...saved.keys()];
      const order = previous.filter(item => item !== key);
      const index = before ? order.indexOf(before) : order.length;
      if (index < 0 || previous[index] === key) return;
      order.splice(index, 0, key);
      saved = new Map(order.map(item => [item, saved.get(item)]));
      persist();
      paint({ list: source, key, focus });
    }

    function showDropTarget() {
      drag.marker?.removeAttribute("data-tab-drop");
      drag.marker = null;
      drag.before = null;
      const { top, bottom, left, right } = drag.list.getBoundingClientRect();
      drag.inside = drag.y >= top - 8 && drag.y <= bottom + 8 && drag.x >= left - 16 && drag.x <= right + 16;
      if (!drag.inside) return;
      const others = [...drag.list.children].filter(row => row !== drag.row);
      const next = others.find(row => {
        const rect = row.getBoundingClientRect();
        return drag.x < rect.left + rect.width / 2;
      });
      drag.before = next?.querySelector("[data-page-tab]").dataset.pageTab || null;
      drag.marker = next || others.at(-1);
      drag.marker?.setAttribute("data-tab-drop", next ? "before" : "after");
    }

    function scrollWhileDragging() {
      drag.frame = null;
      if (!drag.inside) return;
      const { left, right } = drag.list.getBoundingClientRect();
      const offset = drag.x < left + 25 ? -9 : drag.x > right - 25 ? 9 : 0;
      if (!offset) return;
      const previous = drag.list.scrollLeft;
      drag.list.scrollLeft += offset;
      if (drag.list.scrollLeft === previous) return;
      showDropTarget();
      drag.frame = window.requestAnimationFrame(scrollWhileDragging);
    }

    function endDrag() {
      const previous = drag;
      drag = null;
      if (previous.frame !== null) window.cancelAnimationFrame(previous.frame);
      previous.marker?.removeAttribute("data-tab-drop");
      previous.row.removeAttribute("data-tab-dragging");
      if (previous.grip.hasPointerCapture(previous.id)) previous.grip.releasePointerCapture(previous.id);
    }

    function bindTabReordering(source) {
      source.addEventListener("pointerdown", event => {
        const grip = event.target.closest("[data-tab-grip]");
        if (!grip || drag || event.button !== 0) return;
        drag = { list: source, grip, row: grip.parentElement, id: event.pointerId,
          key: grip.dataset.tabGrip, x: event.clientX, y: event.clientY, startX: event.clientX,
          active: false, inside: false, frame: null };
        grip.setPointerCapture(event.pointerId);
      });
      source.addEventListener("pointermove", event => {
        if (drag?.id !== event.pointerId) return;
        drag.x = event.clientX;
        drag.y = event.clientY;
        if (!drag.active) {
          if (Math.abs(drag.x - drag.startX) < 5) return;
          drag.active = true;
          drag.row.setAttribute("data-tab-dragging", "");
        }
        showDropTarget();
        if (drag.frame === null) scrollWhileDragging();
      });
      source.addEventListener("pointerup", event => {
        if (drag?.id !== event.pointerId) return;
        if (drag.active) {
          drag.x = event.clientX;
          drag.y = event.clientY;
          showDropTarget();
        }
        const { active, inside, before, key } = drag;
        endDrag();
        if (active && inside) moveTab(key, before, source);
      });
      for (const type of ["pointercancel", "lostpointercapture"]) {
        source.addEventListener(type, event => { if (drag?.id === event.pointerId) endDrag(); });
      }
      source.addEventListener("keydown", event => {
        const grip = event.target.closest("[data-tab-grip]");
        const dir = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
        if (!grip || !dir || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
        event.preventDefault();
        event.stopPropagation();
        const key = grip.dataset.tabGrip;
        const keys = [...saved.keys()];
        const index = keys.indexOf(key);
        if (keys[index + dir]) moveTab(key, keys[index + (dir < 0 ? -1 : 2)], source, true);
      });
    }

    function tabHref(key) {
      const href = saved.get(key)?.href;
      return typeof href === "string" && pageKey(href) === href && titleFor(href) ? href : key;
    }

    function openNew() {
      choosingNew = true;
      if (dialog.open) {
        heading();
        document.getElementById("jump-query").focus();
      } else trigger.click();
    }

    function heading() {
      document.getElementById("jump-title").textContent = choosingNew ? "新建标签页" : "快速跳转";
    }

    function openSaved(key) {
      if (dialog.open) dialog.close();
      if (ready && key === currentTab && titleFor(current) && options.canPin()) return;
      remember();
      ready = false;
      restoring = key;
      options.open(tabHref(key), saved.get(key)?.timer);
    }

    function closeTab(key, source = barList) {
      if (!saved.has(key)) return;
      const keys = [...saved.keys()];
      const index = keys.indexOf(key);
      const neighbor = keys[index + 1] || keys[index - 1];
      saved.delete(key);
      if (key === currentTab) closedHere = current;
      persist();
      paint();
      if (key === currentTab && neighbor) openSaved(neighbor);
      else {
        const nearby = [...source.querySelectorAll("[data-page-tab]")]
          .find(link => link.dataset.pageTab === neighbor);
        (nearby || document.getElementById(dialog.open ? "jump-query" : "jump-btn"))?.focus({ preventScroll: true });
      }
    }

    function handleTabClick(event) {
      const close = event.target.closest("[data-close-tab]");
      if (close) { closeTab(close.dataset.closeTab, event.currentTarget); return; }
      const link = event.target.closest("[data-page-tab]");
      if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      openSaved(link.dataset.pageTab);
    }
    newTab.addEventListener("click", openNew);
    closeOthers.addEventListener("click", () => {
      if (!saved.has(currentTab)) return;
      remember();
      saved = new Map([[currentTab, saved.get(currentTab)]]);
      persist();
      paint();
      list.querySelector('[aria-current="page"]')?.focus({ preventScroll: true });
    });
    list.addEventListener("click", handleTabClick);
    barList.addEventListener("click", handleTabClick);
    bindTabReordering(list);
    bindTabReordering(barList);
    window.addEventListener("pagehide", remember);
    window.addEventListener("storage", (event) => {
      if (event.storageArea !== localStorage || (event.key !== storageKey && event.key !== null)) return;
      try {
        ({ tabs: saved, active: lastActive } = readTabs(event.newValue));
        paint();
      } catch (_) { /* Ignore malformed external changes. */ }
    });
    function switchTab(dir) {
      const keys = [...saved.keys()];
      const next = keys[keys.indexOf(currentTab) + dir];
      if (!next) return false;
      openSaved(next);
      return true;
    }
    window.addEventListener("keydown", event => {
      if (!event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey || event.repeat ||
          event.target.matches?.("input, textarea, select, [contenteditable]")) return;
      if (document.querySelector("dialog[open]:not(#quick-jump)")) return;
      if (event.code === "KeyN") openNew();
      else if (event.code === "KeyW" && saved.has(currentTab)) closeTab(currentTab);
      else if (event.code === "ArrowLeft" || event.code === "ArrowRight") {
        if (!switchTab(event.code === "ArrowLeft" ? -1 : 1)) return;
      }
      else return;
      event.preventDefault();
      event.stopPropagation();
    }, true);

    return {
      paint,
      remember,
      switchTab,
      restore() {
        if (!lastActive) return "";
        restoring = lastActive;
        return tabHref(lastActive);
      },
      heading,
      cancelNew() { choosingNew = false; },
      choose(event, link) {
        if (!choosingNew || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        newDestination = pageKey(link.hash);
        options.open(link.hash);
      },
      begin(hash) {
        const next = pageKey(hash);
        if (next !== current) {
          remember();
          closedHere = "";
        }
        current = next;
        if (restoring !== tabKey(next)) restoring = "";
        if (newDestination !== next) newDestination = "";
        ready = false;
        if (current.startsWith("#/search/")) paint();
        return ++revision;
      },
      complete(token) {
        if (token !== revision) return;
        ready = true;
        const explicitNew = current === newDestination;
        newDestination = "";
        if (options.canPin() && titleFor(current) && (current !== closedHere || explicitNew)) {
          const nextTab = tabKey(current);
          const previous = saved.get(nextTab);
          const position = { ...previous, top: previous?.top ?? window.scrollY, href: current };
          if (!explicitNew && !restoring && !previous && saved.has(currentTab)) {
            saved = new Map([...saved].map(([key, value]) =>
              key === currentTab ? [nextTab, position] : [key, value]));
          } else {
            saved.set(nextTab, position);
          }
          currentTab = nextTab;
          lastActive = nextTab;
          persist();
        }
        paint();
        if (restoring !== currentTab) return;
        restoring = "";
        const position = saved.get(currentTab);
        if (!position) return;
        options.prepareScroll?.(position.item, position.top);
        const item = position.item && document.getElementById(position.item);
        const top = item && Number.isFinite(position.offset)
          ? item.getBoundingClientRect().top + window.scrollY - position.offset : position.top;
        window.scrollTo({ top, behavior: "instant" });
      },
    };
  }
  let initialized=false;
  let tabs;
  function init(books, options) {
    if(initialized) return;
    initialized=true;
    const dialog=document.getElementById('quick-jump'), trigger=document.getElementById('jump-btn');
    const input=document.getElementById('jump-query'), select=document.getElementById('jump-book');
    const results=document.getElementById('jump-results'), count=document.getElementById('jump-count');
    const items=entries(books);
    if (options) tabs = setupTabs(books, items, dialog, options);
    select.innerHTML='<option value="">全部书籍</option>'+books.map(b=>`<option value="${esc(b.id)}">${esc(b.title)}</option>`).join('');
    function paint(){
      const matches=filter(items,input.value,select.value), shown=matches.slice(0,120);
      count.textContent=`${matches.length} 个页面${matches.length>shown.length ? '，显示前 120 个；可选书籍或输入标题缩小范围' : ''}`;
      results.innerHTML=shown.length ? shown.map(item=>`<a href="${esc(item.href)}"><span class="jump-result-label">${esc(item.label)}</span><span class="jump-result-source">${esc(item.book)} · ${esc(item.kind)}</span></a>`).join('') : '<p class="jump-empty">没有匹配的页面标题。查题干或术语请使用页面内的全文搜索。</p>';
    }
    trigger.addEventListener('click',()=>{
      if(window.SiteDrawer) window.SiteDrawer.close(false);
      paint();tabs?.heading();dialog.showModal();tabs?.paint();trigger.setAttribute('aria-expanded','true');input.focus();
    });
    input.addEventListener('input',paint);select.addEventListener('change',paint);
    results.addEventListener('click',event=>{
      const link = event.target.closest('a[href]');
      if (link) { tabs?.choose(event, link); dialog.close(); }
    });
    dialog.addEventListener('close',()=>{tabs?.cancelNew();trigger.setAttribute('aria-expanded','false');trigger.focus({preventScroll:true});});
    dialog.addEventListener('click',event=>{
      if(event.target!==dialog) return;
      const r=dialog.getBoundingClientRect();
      if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)dialog.close();
    });
    dialog.addEventListener('keydown',event=>{
      if (event.target.closest("[data-tab-grip]") && !event.shiftKey && !event.ctrlKey && !event.altKey
          && !event.metaKey && (event.key === "ArrowLeft" || event.key === "ArrowRight")) return;
      event.stopPropagation();
      if(event.key==='Escape'){event.preventDefault();dialog.close();return;}
      const links=[...results.querySelectorAll('a[href]')];
      if(event.target===input && event.key==='Enter' && links[0]){event.preventDefault();links[0].click();}
      else if((event.key==='ArrowDown' || event.key==='ArrowUp') && links.length && (event.target===input || results.contains(event.target))){
        event.preventDefault();const i=links.indexOf(document.activeElement), forward=event.key==='ArrowDown';
        links[i<0 ? (forward ? 0 : links.length-1) : (i+(forward?1:-1)+links.length)%links.length].focus();
      }
    },true);
  }
  window.PageJump={
    entries, filter, init,
    beginTabPage: hash => tabs?.begin(hash),
    completeTabPage: token => tabs?.complete(token),
    rememberTabPage: () => tabs?.remember(),
    restoreLastTab: () => tabs?.restore(),
    switchTab: dir => tabs?.switchTab(dir),
  };
})();

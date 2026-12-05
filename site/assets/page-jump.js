/* 仅以目录元数据生成跳转入口；不读取正文或全文搜索索引。 */
(function () {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function entries(books) {
    const result=[];
    for(const b of books) for(const ch of b.chapters || []) {
      function add(label,href,kind){result.push({bookId:b.id,book:b.title,chapter:ch.title,label,href,kind});}
      for(const s of ch.sections) {
        add(`${s.id} ${s.title}`,`#/${b.id}/${s.id}`,'正文');
        if(s.exercises && s.exercises.status==='ready') add(`${s.id} ${s.title} · 习题`,`#/${b.id}/${s.id}/exercises`,'习题');
      }
      const ex=ch.exercises;
      if(ex && ex.status==='ready') {
        const id=ex.id || `chapter-${ch.no}`;
        add(`第${ch.no}章 ${ch.title} · 习题`,`#/${b.id}/${id}/exercises`,'章习题');
        for(const group of ex.groups || []) add(`第${ch.no}章 · ${group.title}`,`#/${b.id}/${id}/exercises/topic-${group.id}`,'习题主题');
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
    const pin = document.getElementById("pin-page");
    const list = document.getElementById("page-tab-list");
    const storageKey = "fduMath.pageTabs";
    const titles = new Map(items.map(item => [pageKey(item.href), `${item.book} · ${item.label}`]));
    for (const book of books) {
      titles.set(pageKey(`#/${book.id}`), book.title);
    }
    function titleFor(key) {
      if (titles.has(key)) return titles.get(key);
      const end = key.lastIndexOf("/");
      const parent = key.slice(0, end);
      if (!titles.has(parent) || parent.split("/").length < 3) return "";
      return `${titles.get(parent)} · ${decodeURIComponent(key.slice(end + 1))}`;
    }

    const saved = new Map();
    try {
      for (const [key, position] of JSON.parse(sessionStorage.getItem(storageKey) || "[]")) {
        if (typeof key === "string" && key === pageKey(key) && titleFor(key) && Number.isFinite(position?.top)) {
          saved.set(key, position);
        }
      }
    } catch (_) { /* Keep working when storage is unavailable. */ }
    let current = "#/";
    let ready = false;
    let revision = 0;
    let restoring = "";

    function persist() {
      try { sessionStorage.setItem(storageKey, JSON.stringify([...saved])); } catch (_) { /* In-memory tabs remain usable. */ }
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
      if (!ready || !options.canPin() || !saved.has(current)) return;
      saved.set(current, readingPosition());
      persist();
    }

    function paint() {
      const pinnable = ready && options.canPin() && Boolean(titleFor(current));
      region.hidden = !pinnable && !saved.size;
      pin.hidden = !pinnable;
      pin.disabled = saved.has(current);
      pin.textContent = pin.disabled ? "此页已保留" : "保留此页";
      list.innerHTML = [...saved.keys()].map(key => {
        const title = esc(titleFor(key));
        return `<li><a href="${esc(key)}" title="${title}"${pinnable && key === current ? ' aria-current="page"' : ""}>${title}</a><button type="button" data-close-tab="${esc(key)}" aria-label="关闭标签页：${title}">×</button></li>`;
      }).join("");
    }

    pin.addEventListener("click", () => {
      if (!ready || !titleFor(current) || !options.canPin()) return;
      saved.set(current, readingPosition());
      persist();
      paint();
      list.querySelector('[aria-current="page"]')?.focus();
    });
    list.addEventListener("click", event => {
      const close = event.target.closest("[data-close-tab]");
      if (close) {
        saved.delete(close.dataset.closeTab);
        persist();
        paint();
        (list.querySelector("a") || (pin.hidden ? dialog.querySelector("#jump-query") : pin))?.focus();
        return;
      }
      const link = event.target.closest("a");
      if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      dialog.close();
      if (ready && pageKey(link.hash) === current && options.canPin()) return;
      remember();
      ready = false;
      restoring = pageKey(link.hash);
      options.open(link.hash);
    });
    window.addEventListener("pagehide", remember);

    return {
      paint,
      remember,
      begin(hash) {
        const next = pageKey(hash);
        if (next !== current) remember();
        current = next;
        if (restoring !== next) restoring = "";
        ready = false;
        return ++revision;
      },
      complete(token) {
        if (token !== revision) return;
        ready = true;
        if (restoring !== current) return;
        restoring = "";
        const position = saved.get(current);
        if (!position) return;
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
      paint();tabs?.paint();dialog.showModal();trigger.setAttribute('aria-expanded','true');input.focus();
    });
    input.addEventListener('input',paint);select.addEventListener('change',paint);
    results.addEventListener('click',event=>{if(event.target.closest('a[href]'))dialog.close();});
    dialog.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');trigger.focus({preventScroll:true});});
    dialog.addEventListener('click',event=>{
      if(event.target!==dialog) return;
      const r=dialog.getBoundingClientRect();
      if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)dialog.close();
    });
    dialog.addEventListener('keydown',event=>{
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
  };
})();

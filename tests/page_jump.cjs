const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'site/assets/page-jump.js'),'utf8'),context);
const books=JSON.parse(fs.readFileSync(path.join(root,'site/data/books.json'),'utf8')).books;
const {entries,filter}=context.window.PageJump,items=entries(books);
const sectionCount=books.reduce((n,b)=>n+b.chapters.reduce((v,ch)=>v+ch.sections.length,0),0);
assert.equal(items.filter(i=>i.kind==='正文').length,sectionCount);
assert.equal(new Set(items.map(i=>i.href)).size,items.length);
assert(items.some(i=>i.href==='#/fanhan/1.1/exercises'));
assert(items.some(i=>i.href==='#/gailv/5.3/exercises'));
assert(items.some(i=>i.href==='#/gailv/5.3'));
assert(filter(items,'概率论 密度').some(i=>i.href==='#/gailv/5.3'));
assert(filter(items,'投影定理').every(i=>`${i.label} ${i.chapter}`.includes('投影定理')));
assert(filter(items,'习题','fanhan').every(i=>i.bookId==='fanhan'&&['习题','章习题'].includes(i.kind)));
assert(items.some(i=>i.href==='#/fanhan/chapter-1'&&i.kind==='章正文'));
assert(items.some(i=>i.href==='#/fanhan/chapter-1/exercises'&&i.kind==='章习题'));
assert(items.some(i=>i.href==='#/shufen/selftest'&&i.kind==='快速自测'&&i.label==='全书快速自测'));
assert(items.some(i=>i.href==='#/fanhan/selftest'&&i.kind==='快速自测'));
assert(items.some(i=>i.href==='#/gailv/selftest'&&i.kind==='快速自测'));
for(const item of items)assert(!('src' in item || 'html' in item),'Jump list must only use titles and metadata');
const html=fs.readFileSync(path.join(root,'site/index.html'),'utf8');
assert(html.indexOf('id="search"')>html.indexOf('<main id="main">'));
assert.equal((html.match(/id="search"/g)||[]).length,1);
console.log(`PASS: ${sectionCount} sections across all books, ${items.length} unique title/exercise links, filtering and one shared main-page search.`);

const storageKey = "fduMath.pageTabs";
const firstTab = "#/fanhan/1.1";
const secondTab = "#/gailv/5.3";
const local = new Map();
const session = new Map([[storageKey, JSON.stringify([[firstTab, { top: 315 }], [secondTab, { top: 90 }]])]]);
function startTabs(sessionData) {
  const nodes = new Map();
  const handlers = {};
  const scrolls = [];
  const doc = {
    querySelectorAll: () => [],
    getElementById(id) {
      if (!nodes.has(id)) {
        nodes.set(id, { addEventListener() {}, contains: () => false, querySelector: () => null });
      }
      return nodes.get(id);
    },
  };
  const win = {
    scrollY: 0,
    scrollTo: ({ top }) => scrolls.push(top),
    addEventListener: (type, handler) => { handlers[type] = handler; },
  };
  const storage = (map) => ({ getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value) });
  vm.runInNewContext(fs.readFileSync(path.join(root, "site/assets/page-jump.js"), "utf8"), {
    document: doc, window: win, localStorage: storage(local), sessionStorage: storage(sessionData),
  });
  const jump = win.PageJump;
  jump.init(books, { canPin: () => true, open: () => {} });
  return { jump, win, handlers, scrolls };
}

const old = startTabs(session);
assert.equal(old.jump.restoreLastTab(), firstTab);
old.jump.completeTabPage(old.jump.beginTabPage(firstTab));
assert.deepEqual(old.scrolls, [315]);
old.jump.completeTabPage(old.jump.beginTabPage(secondTab));
old.win.scrollY = 184;
old.handlers.pagehide();
const persisted = JSON.parse(local.get(storageKey));
assert.equal(persisted.active, secondTab);
assert.deepEqual(persisted.tabs.map(([key]) => key), [firstTab, secondTab]);
assert.equal(persisted.tabs[1][1].top, 184);

const reopened = startTabs(new Map());
assert.equal(reopened.jump.restoreLastTab(), secondTab);
reopened.jump.completeTabPage(reopened.jump.beginTabPage(secondTab));
assert.deepEqual(reopened.scrolls, [184]);
console.log("PASS: migrations and browser reopening preserve tabs, active tab and scroll position.");

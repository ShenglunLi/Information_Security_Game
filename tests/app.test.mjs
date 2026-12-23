import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const story = require('../src/story.js');
const { createEngine } = require('../src/engine.js');
const source = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

// Minimal DOM host for interaction checks, without controlling the user's browser.
function createApp({ reducedMotion = true, storage = new Map(), blocked = false } = {}) {
  const timeouts = new Map();
  const intervals = new Map();
  const windowEvents = {};
  let timerId = 0;
  class Element {
    constructor(tag = 'div') {
      this.tag = tag; this.children = []; this.events = {}; this.attributes = {};
      this.hidden = false; this.open = false; this.complete = true; this.naturalWidth = 100;
      this.classList = new Set();
      this.classList.remove = (...names) => names.forEach(name => this.classList.delete(name));
      this.classList.toggle = (name, enabled) => enabled ? this.classList.add(name) : this.classList.delete(name);
    }
    set textContent(value) { this.text = value; this.children = []; }
    get textContent() { return (this.text || '') + this.children.map(child => child.textContent).join(''); }
    get childElementCount() { return this.children.length; }
    set src(value) { this.attributes.src = value; }
    getAttribute(name) { return this.attributes[name]; }
    setAttribute(name, value) { this.attributes[name] = value; }
    removeAttribute(name) { delete this.attributes[name]; }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.children = children; this.text = ''; }
    addEventListener(type, handler) { (this.events[type] ||= []).push(handler); }
    focus() { document.activeElement = this; }
    closest(selector) { return selector === 'button' && this.tag === 'button' ? this : null; }
    showModal() { this.open = true; }
    close() { this.open = false; }
    click() { if (this.disabled) return; for (const handler of this.events.click || []) handler({ currentTarget: this, target: this }); }
  }
  const elements = new Map([...html.matchAll(/<([a-z]+)([^>]*\bid="([^"]+)"[^>]*)>/g)].map(([, tag, attributes, id]) => {
    const element = new Element(tag);
    element.hidden = /\bhidden\b/.test(attributes);
    element.disabled = /\bdisabled\b/.test(attributes);
    return [id, element];
  }));
  const document = {
    activeElement: null, events: {},
    getElementById(id) { assert.ok(elements.has(id), `Missing element ${id}`); return elements.get(id); },
    createElement(tag) { return new Element(tag); },
    addEventListener(type, handler) { this.events[type] = handler; }
  };
  const image = class { set src(value) { this.onload?.(); } };
  vm.runInNewContext(source, {
    window: { localStorage: { getItem(key) { if(blocked) throw Error('blocked'); return storage.get(key) ?? null; }, setItem(key,value) { if(blocked) throw Error('blocked'); storage.set(key,value); } }, VN_STORY: story, VN_ENGINE: { createEngine }, matchMedia: () => ({ matches: reducedMotion }), addEventListener(type, handler) { windowEvents[type] = handler; } },
    document, Image: image,
    setInterval: (callback, delay) => { const id = ++timerId; intervals.set(id, { callback, delay }); return id; }, clearInterval: id => intervals.delete(id),
    setTimeout: callback => { const id = ++timerId; timeouts.set(id, callback); return id; },
    clearTimeout: id => timeouts.delete(id)
  });
  return {
    storage,
    startAt(startId) {
      storage.set('before-the-rain-ends.progress',JSON.stringify({version:story.version,state:createEngine(story).start(startId)}));
      Object.assign(this,createApp({reducedMotion,storage,blocked}));
      this.get('continue-button').click();
    },
    get: id => document.getElementById(id),
    next() { const options=document.getElementById('choice-options'); if (!document.getElementById('choice-panel').hidden && options.children.length===4) options.children[3].click(); else document.getElementById('advance-button').click(); },
    key(key, extra = {}) { document.events.keydown({ key, target: document.activeElement || new Element(), preventDefault() {}, ...extra }); },
    release() { document.events.keyup({ key: 'Control' }); },
    blur() { windowEvents.blur(); },
    hide() { document.hidden = true; document.events.visibilitychange(); },
    skipTick() { for (const { callback, delay } of [...intervals.values()]) if (delay === 120) callback(); },
    async until(predicate) {
      for (let attempt = 0; attempt < 30; attempt++) {
        for (let microtask = 0; microtask < 6; microtask++) await Promise.resolve();
        if (predicate()) return;
        const pending = timeouts.entries().next().value;
        assert.ok(pending, 'Expected UI state was not reached');
        const [id, callback] = pending;
        timeouts.delete(id); callback();
      }
      throw Error('Expected UI state was not reached');
    },
    async settle() {
      for (let attempt = 0; attempt < 30; attempt++) {
        for (let microtask = 0; microtask < 6; microtask++) await Promise.resolve();
        if (!timeouts.size) return;
        const [id, callback] = timeouts.entries().next().value;
        timeouts.delete(id); callback();
      }
      throw Error('UI timers did not settle');
    }
  };
}

test('Log 敘述與內心獨白沒有姓名標籤，實際對話保留人名；關閉後不跳句', async () => {
  const app = createApp();
  app.startAt('chapter1-intro');
  await app.settle();
  for (let i = 0; i < 4; i++) app.next();
  assert.equal(app.get('dialogue-text').textContent, story.nodes['c03-observe'].text);
  app.get('log-button').click();
  const entries = app.get('log-content').children;
  assert.deepEqual(entries.map(entry => entry.children.filter(child => child.tag === 'h3').map(child => child.textContent)), [[], ['陳怡君'], [], [], []]);
  assert.equal(entries.at(-1).textContent, story.nodes['c03-observe'].text);
  app.key('ArrowRight');
  app.key('Escape');
  assert.equal(app.get('log-dialog').open, false);
  assert.equal(app.get('dialogue-text').textContent, story.nodes['c03-observe'].text);
});

test('淡出入期間忽略重複推進，直接進入首句；返回標題可取消未完成轉場', async () => {
  const app = createApp({ reducedMotion: false });
  app.startAt('chapter1-intro');
  app.get('start-button').click();
  app.get('advance-button').click();
  assert.ok(app.get('scene-transition').classList.has('is-active'));
  await app.settle();
  assert.ok(!app.get('scene-transition').classList.has('is-active'));
  app.get('log-button').click();
  assert.equal(app.get('log-content').children.length, 1);
  assert.equal(app.get('log-content').textContent, story.nodes.c01.text);
  app.get('log-close').click();
  app.key('Escape');
  app.startAt('chapter2-intro');
  app.key('Escape');
  await app.settle();
  assert.equal(app.get('title-screen').hidden, false);
  assert.equal(app.get('play-screen').hidden, true);
  assert.ok(!app.get('scene-transition').classList.has('is-active'));
});

test('第一幕切至第二幕自動過場後接續首句，Log 從第二幕首句開始', async () => {
  const app = createApp();
  app.startAt('chapter1-intro');
  await app.settle();
  for (let i = 0; i < 40 && app.get('dialogue-text').textContent !== story.nodes.d01.text; i++) {
    app.next();
    await app.settle();
  }
  assert.equal(app.get('dialogue-text').textContent, story.nodes.d01.text);
  app.get('log-button').click();
  assert.equal(app.get('log-content').textContent, story.nodes.d01.text);
  assert.ok(!html.includes('id="chapter-card"'));
});

test('跨幕淡出入不跳過首句，反向回溯也淡出至前一幕末句', async () => {
  const app = createApp({ reducedMotion: false });
  app.startAt('chapter1-intro');
  await app.settle();
  for (let i = 0; i < 90 && app.get('screenreader-line').textContent !== story.nodes.c24.text; i++) app.next();
  assert.equal(app.get('screenreader-line').textContent, story.nodes.c24.text);
  app.get('advance-button').click();
  app.get('advance-button').click();
  assert.ok(app.get('scene-transition').classList.has('is-active'));
  app.get('advance-button').click();
  await app.until(() => !app.get('scene-interlude').hidden && app.get('interlude-elapsed').textContent === '一週後');
  assert.equal(app.get('interlude-place').textContent, '晴川保經辦公室');
  await app.settle();
  assert.equal(app.get('screenreader-line').textContent, story.nodes.d01.text);
  app.key('ArrowLeft');
  assert.ok(app.get('scene-transition').classList.has('is-active'));
  await app.settle();
  assert.equal(app.get('screenreader-line').textContent, story.nodes.c24.text);
  app.get('log-button').click();
  assert.ok(!app.get('log-content').textContent.includes(story.nodes.d01.text));
});

test('序幕至第一幕在辦公室背景顯示三年後，過場期間隱藏人物與對話並阻擋推進', async () => {
  const app = createApp();
  app.get('start-button').click();
  for (let i = 0; i < 20 && app.get('screenreader-line').textContent !== story.nodes.p11.text; i++) app.next();
  assert.equal(app.get('screenreader-line').textContent, story.nodes.p11.text);
  app.get('advance-button').click();
  await app.until(() => !app.get('scene-interlude').hidden && app.get('interlude-elapsed').textContent === '三年後');
  assert.equal(app.get('background').getAttribute('src'), story.assets.office);
  assert.equal(app.get('interlude-place').textContent, '晴川保經辦公室');
  assert.equal(app.get('dialogue').hidden, true);
  assert.ok(!app.get('character-wrap').classList.has('visible'));
  app.key('ArrowRight');
  app.get('advance-button').click();
  app.get('log-button').click();
  assert.equal(app.get('log-dialog').open, false);
  await app.settle();
  assert.equal(app.get('scene-interlude').hidden, true);
  assert.equal(app.get('dialogue-text').textContent, story.nodes.c01.text);
});

test('安全問答已讀變淡仍可再次詢問，並能確認後繼續', async () => {
  const app = createApp();
  app.startAt('chapter1-intro');
  await app.settle();
  for (let i = 0; i < 40 && app.get('dialogue-text').textContent !== story.nodes.c11.text; i++) app.get('advance-button').click();
  assert.equal(app.get('dialogue-text').textContent, story.nodes.c11.text);
  app.get('advance-button').click();
  assert.equal(app.get('dialogue-text').textContent, story.nodes.c12.text);
  app.get('advance-button').click();
  assert.equal(app.get('speaker').textContent, '許映禾');
  assert.equal(app.get('dialogue-text').textContent, '「目前為止有問題想問嗎？」');
  assert.equal(app.get('choice-panel').hidden, true);
  assert.ok(app.get('character-wrap').classList.has('visible'));
  app.get('advance-button').click();
  assert.equal(app.get('choice-panel').hidden, false);
  for (let i = 0; i < 40 && app.get('choice-panel').hidden; i++) app.get('advance-button').click();
  assert.equal(app.get('choice-title').textContent, '目前為止有問題想問嗎？');
  const options = () => app.get('choice-options').children;
  assert.ok(!options()[0].classList.has('is-used'));
  for (const index of [0, 1, 2, 0]) {
    options()[index].click();
    assert.equal(app.get('speaker').textContent, '許映禾');
    for (let i = 0; i < 3; i++) app.get('advance-button').click();
    assert.equal(app.get('choice-panel').hidden, false);
    assert.ok(options()[index].classList.has('is-used'));
  }
  assert.ok(options()[0].classList.has('is-used'));
  assert.ok(options()[1].classList.has('is-used'));
  assert.ok(!options()[3].classList.has('is-used'));
  app.get('choice-log').click();
  assert.ok(app.get('log-content').textContent.includes('什麼是多因素驗證？'));
  app.get('log-close').click();
  options()[3].click();
  assert.equal(app.get('dialogue-text').textContent, story.nodes.c13.text);
  app.key('Escape');
  app.startAt('chapter1-intro');
  await app.settle();
  for (let i = 0; i < 40 && app.get('choice-panel').hidden; i++) app.get('advance-button').click();
  assert.ok(!options()[0].classList.has('is-used'));
});

test('按住 Ctrl 補完整句並連續推進，放開、失焦、隱藏頁面及快捷鍵都停止', async () => {
  for (const stop of [app => app.release(), app => app.blur(), app => app.hide(), app => app.key('l', { ctrlKey: true })]) {
    const app = createApp({ reducedMotion: false });
    app.get('start-button').click();
    await app.settle();
    app.key('Control', { ctrlKey: true });
    assert.equal(app.get('dialogue-text').textContent, story.nodes.p01.text);
    app.skipTick();
    assert.equal(app.get('dialogue-text').textContent, story.nodes.p02.text);
    app.skipTick();
    assert.equal(app.get('dialogue-text').textContent, story.nodes.p03.text);
    stop(app);
    app.skipTick();
    assert.equal(app.get('dialogue-text').textContent, story.nodes.p03.text);
  }
});

test('Ctrl 不代選選項，開啟 Log 後停止；過場期間放開不會重新啟動跳過', async () => {
  const app = createApp({ reducedMotion: false });
  app.startAt('chapter1-intro');
  await app.settle();
  app.key('Control', { ctrlKey: true });
  for (let i = 0; i < 40 && app.get('choice-panel').hidden; i++) app.skipTick();
  assert.equal(app.get('choice-panel').hidden, false);
  app.skipTick();
  app.key('Control', { ctrlKey: true, repeat: true });
  app.skipTick();
  assert.equal(app.get('choice-panel').hidden, false);
  app.get('choice-options').children[3].click();
  app.skipTick();
  assert.equal(app.get('screenreader-line').textContent, story.nodes.c13.text);
  app.release();
  app.key('Control', { ctrlKey: true });
  app.get('log-button').click();
  app.skipTick();
  assert.equal(app.get('screenreader-line').textContent, story.nodes.c13.text);
  app.get('log-close').click();
  app.skipTick();
  assert.equal(app.get('screenreader-line').textContent, story.nodes.c13.text);

  const crossing = createApp({ reducedMotion: false });
  crossing.get('start-button').click();
  await crossing.settle();
  crossing.key('Control', { ctrlKey: true });
  for (let i = 0; i < 10; i++) crossing.skipTick();
  assert.equal(crossing.get('screenreader-line').textContent, story.nodes.p11.text);
  crossing.skipTick();
  assert.ok(crossing.get('scene-transition').classList.has('is-active'));
  crossing.skipTick();
  crossing.release();
  await crossing.settle();
  assert.equal(crossing.get('screenreader-line').textContent, story.nodes.c01.text);
  crossing.skipTick();
  assert.equal(crossing.get('screenreader-line').textContent, story.nodes.c01.text);
});

test('繼續進度直接回到第二幕原句，不重播時間過場', async () => {
  const app=createApp();app.startAt('chapter2-intro');await app.settle();
  assert.equal(app.get('screenreader-line').textContent,story.nodes.d01.text);
  assert.equal(app.get('scene-interlude').hidden,true);
});

async function playToEnding(app, picks) {
  for (let step=0;step<350;step++) {
    await app.settle();
    if (!app.get('ending').hidden) return;
    if (!app.get('choice-panel').hidden) {
      const title=app.get('choice-title').textContent;
      const index=title==='目前為止有問題想問嗎？'?3:(picks[title]??0);
      app.get('choice-options').children[index].click();
    } else app.next();
  }
  throw Error('完整故事未抵達結局畫面');
}

test('三個結局皆可在介面讀完並開啟事件回顧，重玩從序幕開始', async () => {
  for (const ending of [1,2,3]) {
    const app=createApp();
    app.get('start-button').click();
    await playToEnding(app,{
      '下午的案件等著送出。你決定怎麼處理這封信？':ending!==1?1:0,
      '你願意補上完整經過嗎？':ending===3?1:0,
      '是否回到會議室，把尚未說出的部分補上？':1
    });
    assert.equal(app.get('ending-title').textContent,story.endings['ending'+ending].name);
    assert.equal(app.get('ending-summary').children.length,5);
    assert.equal(app.get('ending-reconsider').hidden,ending!==3);
    assert.equal(app.get('background').getAttribute('src'),ending===1?story.assets.officeEvening:ending===2?story.assets.officeCloudy:story.assets.meetingEmpty);
    app.get('ending-log').click();assert.equal(app.get('log-dialog').open,true);
    app.get('log-close').click();
    app.get('replay-button').click();await app.settle();
    assert.equal(app.get('screenreader-line').textContent,story.nodes.p01.text);
  }
});

test('結局三畫面的補述按鈕返回會議選項，背景及 Log 一起還原', async () => {
  const app=createApp();app.get('start-button').click();
  await playToEnding(app,{'下午的案件等著送出。你決定怎麼處理這封信？':1,'你願意補上完整經過嗎？':1,'是否回到會議室，把尚未說出的部分補上？':1});
  app.get('ending-reconsider').click();await app.settle();
  assert.equal(app.get('choice-title').textContent,'你願意補上完整經過嗎？');
  assert.equal(app.get('background').getAttribute('src'),story.assets.meeting);
  app.get('choice-log').click();
  assert(!app.get('log-content').textContent.includes('你說的時間，和紀錄對不起來'));
  app.get('log-close').click();app.get('choice-options').children[0].click();
  await playToEnding(app,{});
  assert.equal(app.get('ending-title').textContent,story.endings.ending2.name);
});

test('未經歷的前段事件不會在第六幕時間軸憑空補入', async () => {
  const app=createApp();app.startAt('chapter6-intro');await app.settle();
  assert.equal(app.get('background').getAttribute('src'),story.assets.meeting);
  app.next();
  assert(app.get('screenreader-line').textContent.includes('未經歷此段'));
});


test('自動儲存跨重新載入保留選項、Log 與回溯狀態，開始遊戲覆寫進度', async () => {
  const engine=createEngine(story);let state=engine.start('chapter2-intro');
  while(state.nodeId!=='platform-choice') state=engine.advance(state);
  state=engine.advance(state,1);
  const storage=new Map([['before-the-rain-ends.progress',JSON.stringify({version:story.version,state})]]);
  let app=createApp({storage});assert.equal(app.get('continue-button').disabled,false);
  app.get('continue-button').click();await app.settle();
  assert.equal(app.get('screenreader-line').textContent,engine.node(state).text);
  app.get('log-button').click();assert(app.get('log-content').textContent.includes('已選擇：'));
  app.get('log-close').click();app.key('ArrowLeft');await app.settle();
  let saved=JSON.parse(storage.get('before-the-rain-ends.progress'));
  assert.equal(saved.state.nodeId,'platform-choice');assert.equal(saved.state.flags.credentialExposureSuspected,undefined);
  app=createApp({storage});app.get('continue-button').click();await app.settle();
  assert.equal(app.get('choice-panel').hidden,false);
  app.get('choice-options').children[0].click();await app.settle();
  app.key('Escape');assert.equal(app.get('title-screen').hidden,false);
  app.get('continue-button').click();await app.settle();assert.equal(app.get('screenreader-line').textContent,story.nodes.dA01.text);
  app.key('Escape');app.get('start-button').click();await app.settle();
  saved=JSON.parse(storage.get('before-the-rain-ends.progress'));
  assert.equal(saved.state.nodeId,'p01');assert.deepEqual(saved.state.flags,{});
});

test('沒有進度、損壞或版本不符時無法繼續；儲存遭阻擋仍可遊玩', async () => {
  const key='before-the-rain-ends.progress';const engine=createEngine(story);
  const tampered=engine.start();tampered.flags.credentialExposureSuspected=true;
  for(const raw of [null,'broken',JSON.stringify({version:'old',state:engine.start()}),JSON.stringify({version:story.version,state:tampered})]) {
    const storage=new Map(raw?[[key,raw]]:[]);const app=createApp({storage});
    assert.equal(app.get('continue-button').disabled,true);
    app.get('start-button').click();await app.settle();assert.equal(app.get('screenreader-line').textContent,story.nodes.p01.text);
  }
  const app=createApp({blocked:true});app.get('start-button').click();await app.settle();app.next();
  assert.equal(app.get('screenreader-line').textContent,story.nodes.p02.text);
  app.key('Escape');assert.equal(app.get('continue-button').disabled,false);
  app.get('continue-button').click();await app.settle();assert.equal(app.get('screenreader-line').textContent,story.nodes.p02.text);
});

test('開頭僅保留開始與繼續兩個操作入口', () => {
  const title=html.slice(html.indexOf('<section id="title-screen"'),html.indexOf('<section id="play-screen"'));
  assert.equal([...title.matchAll(/<button /g)].length,2);
  assert(!title.includes('<select'));assert(title.includes('開始新遊戲'));assert(title.includes('繼續上次進度'));
});

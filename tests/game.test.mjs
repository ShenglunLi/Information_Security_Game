import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { access, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createAppServer } from '../server.mjs';

const require = createRequire(import.meta.url);
const story = require('../src/story.js');
const { createEngine } = require('../src/engine.js');
const engine = createEngine(story);

test('所有章節與素材連結有效，序章及第一章可抵達結尾', async () => {
  for (const asset of Object.values(story.assets)) await access(fileURLToPath(new URL('../' + asset, import.meta.url)));
  for (const node of Object.values(story.nodes)) {
    assert.ok(story.chapters[node.chapter]);
    if (node.character) assert.ok(story.assets[node.character]);
    if (node.type !== 'end') assert.ok(story.nodes[node.next]);
    assert.notEqual(node.type, 'choice', 'MVP 不包含新增的帳號設定互動');
  }
  for (const start of story.starts) {
    let state = engine.start(start);
    const visited = new Set();
    while (engine.node(state).type !== 'end') {
      assert.ok(!visited.has(state.nodeId), '劇情不能形成死循環');
      visited.add(state.nodeId);
      state = engine.advance(state);
    }
    assert.equal(state.nodeId, 'trial-end');
    assert.ok(visited.has('c24'));
    assert.equal(visited.has('p01'), start === 'prologue-intro');
  }
});

test('上一句能還原位置，返回後繼續不破壞原有狀態', () => {
  const start = engine.start();
  const first = engine.advance(start);
  const second = engine.advance(first);
  const previous = engine.back(second);
  assert.deepEqual(previous, first);
  assert.deepEqual(engine.advance(previous), second);
  assert.equal(start.history.length, 0);
  assert.strictEqual(engine.back(start), start);
});

test('劇情不包含臨時帳號分支，頁面無註冊或存檔欄位', async () => {
  assert.ok(!story.nodes['account-choice']);
  assert.ok(!story.nodes.safe01 && !story.nodes.rushed01);
  const app = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(app, /localStorage|sessionStorage|indexedDB/);
  assert.doesNotMatch(html, /<input|save-button|continue-button/);
  for (const match of app.matchAll(/byId\('([^']+)'\)/g)) assert.ok(html.includes(`id="${match[1]}"`), `缺少介面元素 ${match[1]}`);
});

test('靜態伺服器可載入頁面、程式與全部遊戲圖片', async t => {
  const server = createAppServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const file of ['/', '/src/story.js', '/src/engine.js', '/src/app.js', '/styles/game.css', ...Object.values(story.assets).map(asset => '/' + asset)]) {
    const response = await fetch(base + file, { method: 'HEAD' });
    assert.equal(response.status, 200, file);
    assert.ok(Number(response.headers.get('content-length')) > 0);
    assert.equal(response.headers.get('cache-control'), 'no-cache');
  }
  assert.equal((await fetch(base + '/package.json')).status, 404);
  assert.equal((await fetch(base + '/assets/%2e%2e%2fpackage.json')).status, 404);
});

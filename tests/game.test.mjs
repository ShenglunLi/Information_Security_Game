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

test('所有章節、條件路由與素材連結有效，七個起點皆可抵達完整結局', async () => {
  for (const asset of Object.values(story.assets)) await access(fileURLToPath(new URL('../' + asset, import.meta.url)));
  for (const node of Object.values(story.nodes)) {
    assert.ok(story.chapters[node.chapter]);
    if (node.character) assert.ok(story.assets[node.character]);
    if (node.character) assert.ok(story.characterNames[node.character]);
    if (node.type === 'choice') {
      assert.ok(node.choices.length >= 2);
      for (const choice of node.choices) assert.ok(story.nodes[choice.next]);
    } else if (node.type === 'route') {
      assert.ok(story.nodes[node.yes]); assert.ok(story.nodes[node.no]);
    } else if (node.type !== 'end') assert.ok(story.nodes[node.next]);
  }
  for (const start of story.starts) {
   for (const choiceIndex of [0, 1]) {
    let state = engine.start(start);
    const visited = new Set();
    while (engine.node(state).type !== 'end') {
      assert.equal(['line', 'choice'].includes(engine.node(state).type), true, '場景標記不應成為需要操作的節點');
      assert.ok(!visited.has(state.nodeId), '劇情不能形成死循環');
      visited.add(state.nodeId);
      state = engine.advance(state, state.nodeId === 'security-questions' ? 3 : engine.node(state).type === 'choice' ? choiceIndex : undefined);
    }
    assert.ok(['ending1-end', 'ending2-end', 'ending3-end'].includes(state.nodeId));
    assert.equal(visited.has('c24'), ['prologue-intro','chapter1-intro'].includes(start));
    assert.equal(visited.has('p01'), start === 'prologue-intro');
    if (['prologue-intro','chapter1-intro','chapter2-intro'].includes(start)) {
      assert.ok(visited.has(choiceIndex === 0 ? 'dA07' : 'dB11'));
      assert.ok(!visited.has(choiceIndex === 0 ? 'dB01' : 'dA01'));
      assert.equal(state.flags.credentialExposureSuspected, choiceIndex === 1);
    }
   }
  }
});

test('回到選項改選會撤回舊風險紀錄，且新遊戲沒有殘留狀態', () => {
  let choice = engine.start('chapter2-intro');
  while (engine.node(choice).type !== 'choice') choice = engine.advance(choice);
  assert.throws(() => engine.advance(choice), /請先選擇/);
  assert.throws(() => engine.advance(choice, 2), /請先選擇/);
  let risky = engine.advance(choice, 1);
  assert.equal(risky.flags.credentialExposureSuspected, true);
  while (risky.nodeId !== 'dB11') risky = engine.advance(risky);
  while (risky.nodeId !== choice.nodeId) risky = engine.back(risky);
  assert.deepEqual(risky, choice);
  let safe = engine.advance(risky, 0);
  while (safe.nodeId !== 'dA07') safe = engine.advance(safe);
  assert.equal(safe.flags.credentialExposureSuspected, false);
  assert.deepEqual(engine.start('chapter2-intro').flags, {});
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

test('Log 只顯示目前章節已讀至當前句的內容，跨章及重玩不混入紀錄', () => {
  let state = engine.start();
  assert.deepEqual(engine.log(state).map(entry => entry.text), [story.nodes.p01.text]);
  assert.ok(!engine.log(state).some(entry => entry.text === story.nodes.p02.text));
  while (engine.node(state).chapter !== 'chapter1') state = engine.advance(state, state.nodeId === 'security-questions' ? 3 : undefined);
  assert.deepEqual(engine.log(state).map(entry => entry.text), [story.nodes.c01.text]);
  assert.deepEqual(engine.log(engine.start('chapter2-intro')).map(entry => entry.text), [story.nodes.d01.text]);
});

test('各起點直接進入敘述，跨場景回溯回到上一場景末句', () => {
  for (const start of story.starts) assert.equal(engine.node(engine.start(start)).type, 'line');
  let state = engine.start();
  while (state.nodeId !== 'p11') state = engine.advance(state, state.nodeId === 'security-questions' ? 3 : undefined);
  const nextScene = engine.advance(state);
  assert.equal(nextScene.nodeId, 'c01');
  assert.deepEqual(engine.back(nextScene), state);
  while (state.nodeId !== 'c24') state = engine.advance(state, state.nodeId === 'security-questions' ? 3 : undefined);
  const secondScene = engine.advance(state);
  assert.equal(secondScene.nodeId, 'd01');
  assert.deepEqual(engine.back(secondScene), state);
});

test('Log 記錄實際選項與所走分支，回溯後不保留被撤回的內容，也不改變遊戲狀態', () => {
  let state = engine.start('chapter2-intro');
  while (engine.node(state).type !== 'choice') state = engine.advance(state, state.nodeId === 'security-questions' ? 3 : undefined);
  const unselected = engine.log(state).at(-1);
  assert.equal(unselected.type, 'choice');
  assert.equal(unselected.choiceLabel, '');
  state = engine.advance(state, 1);
  while (state.nodeId !== 'dB11') state = engine.advance(state);
  const snapshot = JSON.stringify(state);
  const entries = engine.log(state);
  assert.equal(JSON.stringify(state), snapshot);
  assert.equal(entries.find(entry => entry.type === 'choice').choiceLabel, story.nodes['platform-choice'].choices[1].label);
  assert.ok(entries.some(entry => entry.text === story.nodes.dB11.text));
  assert.ok(!entries.some(entry => entry.text === story.nodes.dA01.text));
  while (state.nodeId !== 'platform-choice') state = engine.back(state);
  assert.ok(!engine.log(state).some(entry => entry.text === story.nodes.dB01.text));
  state = engine.advance(state, 0);
  assert.equal(engine.log(state).find(entry => entry.type === 'choice').choiceLabel, story.nodes['platform-choice'].choices[0].label);
  assert.equal(engine.log(state).at(-1).text, story.nodes.dA01.text);
});

test('安全問答可循環詢問並保留已問標記，只有確認無問題才離開', () => {
  let state = engine.start('chapter1-intro');
  while (state.nodeId !== 'security-questions') state = engine.advance(state);
  const before = state;
  for (const index of [0, 1, 2, 0]) {
    state = engine.advance(state, index);
    let count = 0;
    while (state.nodeId !== 'security-questions') { state = engine.advance(state); assert.ok(++count < 10); }
    assert.equal(state.flags.askedMfa, true);
  }
  assert.equal(state.flags.askedPasswordManager, true);
  assert.equal(state.flags.askedPasswordReuse, true);
  assert.equal(engine.advance(state, 3).nodeId, 'c13');
  assert.ok(engine.log(state).some(entry => entry.text === story.nodes['mfa-explain-01'].text));
  while (state.history.length > before.history.length) state = engine.back(state);
  assert.deepEqual(state, before);
  assert.deepEqual(engine.start('chapter1-intro').flags, {});
});

test('劇情不包含臨時帳號設定操作，頁面無註冊或存檔欄位', async () => {
  assert.ok(!story.nodes['account-choice']);
  assert.ok(!story.nodes.safe01 && !story.nodes.rushed01);
  const app = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(app, /localStorage/);
  assert.doesNotMatch(html, /<input|save-button|chapter-select/);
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

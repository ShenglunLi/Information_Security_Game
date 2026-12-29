import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createWorkspaceServer } from '../server.mjs';

test('原故事版 207 個檔案搬移後內容逐一相符', async () => {
  const files = JSON.parse((await readFile(new URL('../docs/story-preservation.json', import.meta.url), 'utf8')).replace(/^\uFEFF/, ''));
  assert.equal(files.length, 207);
  for (const file of files) {
    const bytes = await readFile(new URL('../projects/story-game/' + file.original, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256, file.original);
  }
});

async function serve(t, options) {
  const server = createWorkspaceServer(options);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  return `http://127.0.0.1:${server.address().port}`;
}

test('工作區入口、兩版網頁與共用素材可存取，私有文件不公開', async t => {
  const base = await serve(t);
  for (const file of ['/', '/projects/story-game/', '/projects/story-game/src/app.js', '/projects/security-quiz/', '/projects/security-quiz/src/app.js', '/projects/security-quiz/src/engine.js', '/projects/security-quiz/src/questions.js', '/projects/security-quiz/src/result-image.js', '/projects/security-quiz/styles/quiz.css', '/projects/story-game/assets/characters/chen_yijun/yijun_03_talk_gentle_v02.png', '/projects/story-game/assets/backgrounds/bg_act01_office_morning_v01.png']) {
    const response = await fetch(base + file, { method: 'HEAD' }); assert.equal(response.status, 200, file); assert(Number(response.headers.get('content-length')) > 0);
  }
  for (const file of ['/package.json', '/docs/story-preservation.json', '/projects/security-quiz/package.json', '/projects/story-game/docs/story/v3/完整腳本.md', '/projects/story-game/archive/v1/index.html', '/projects/security-quiz/tests/engine.test.mjs', '/projects/security-quiz/src/%2e%2e%2fpackage.json', '/projects/security-quiz/assets/%5c..%5cpackage.json', '/projects/security-quiz/src/%00file.js', '/projects/security-quiz/src/%E0%A4%A']) assert.notEqual((await fetch(base + file)).status, 200, file);
  assert.equal((await fetch(base + '/', { method: 'POST' })).status, 405);
  const redirect = await fetch(base + '/projects/security-quiz', { redirect: 'manual' }); assert.equal(redirect.status, 308); assert.equal(redirect.headers.get('location'), '/projects/security-quiz/');
});

test('快速版獨立入口可解析相對程式與素材網址', async t => {
  const base = await serve(t, { defaultProject: 'security-quiz' });
  const home = await (await fetch(base + '/')).text(); assert(home.includes('資訊安全知多少'));
  const publicFiles = [...home.matchAll(/(?:src|href)="([^"]+)"/g)].map(match => match[1]).filter(url => !url.startsWith('#'));
  for (const relative of publicFiles) assert.equal((await fetch(new URL(relative, base + '/'), { method: 'HEAD' })).status, 200, relative);
  const cssUrl = base + '/styles/quiz.css', css = await (await fetch(cssUrl)).text();
  for (const [, relative] of css.matchAll(/url\('([^']+)'\)/g)) assert.equal((await fetch(new URL(relative, cssUrl), { method: 'HEAD' })).status, 200, relative);
  assert.equal((await fetch(base + '/src/engine.js')).headers.get('content-type'), 'text/javascript; charset=utf-8');
});

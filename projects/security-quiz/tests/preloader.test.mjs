import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PRELOAD_ASSETS, createAssetPreloader, loadBrowserImage } from '../src/preloader.js';
import { illustrations } from '../src/illustrations.js';

test('預載清單涵蓋十張插圖、辦公室背景與單色花朵，檔案皆存在', () => {
  assert.equal(PRELOAD_ASSETS.length, 12);
  assert.equal(new Set(PRELOAD_ASSETS).size, 12);
  assert(PRELOAD_ASSETS.some(url => url.endsWith('bg-ending03-office-midnight-v02.png')));
  assert(PRELOAD_ASSETS.some(url => url.endsWith('loading-flower.svg')));
  for (const artwork of Object.values(illustrations)) assert(PRELOAD_ASSETS.some(url => url.endsWith(artwork.src)));
  for (const url of PRELOAD_ASSETS) assert(existsSync(new URL(url)), url);
});

test('圖片下載完成後仍等待解碼，完成才回傳可顯示圖片', async () => {
  let releaseDecode, beginDecode, image;
  const decoding = new Promise(resolve => { beginDecode = resolve; });
  class ImageStub {
    constructor() { image = this; this.naturalWidth = 1024; }
    set src(value) { this.url = value; queueMicrotask(() => this.onload()); }
    decode() { beginDecode(); return new Promise(resolve => { releaseDecode = resolve; }); }
    removeAttribute() {}
  }
  let ready = false;
  const promise = loadBrowserImage('illustration.png', { ImageClass: ImageStub }).then(value => { ready = true; return value; });
  await decoding;
  assert.equal(ready, false);
  releaseDecode();
  assert.equal(await promise, image);
  assert.equal(image.decoding, 'async');
  assert.equal(image.onload, null);
  assert.equal(image.onerror, null);
});

test('下載失敗、零尺寸與解碼失敗皆回報失敗，清除事件及來源', async () => {
  for (const mode of ['network', 'empty', 'decode']) {
    let image;
    class ImageStub {
      constructor() { image = this; this.naturalWidth = mode === 'empty' ? 0 : 1024; }
      set src(value) { queueMicrotask(() => mode === 'network' ? this.onerror() : this.onload()); }
      decode() { return Promise.reject(Error('decode failed')); }
      removeAttribute(name) { this.removed = name; }
    }
    await assert.rejects(loadBrowserImage('failed.png', { ImageClass: ImageStub }));
    assert.equal(image.removed, 'src');
    assert.equal(image.onload, null);
    assert.equal(image.onerror, null);
  }
});

test('未回應的圖片載入會逾時結束，解碼卡住也不會無限等待', async () => {
  for (const mode of ['download', 'decode']) {
    let image;
    class ImageStub {
      constructor() { image = this; this.naturalWidth = 1024; }
      set src(value) { if (mode === 'decode') queueMicrotask(() => this.onload()); }
      decode() { return new Promise(() => {}); }
      removeAttribute(name) { this.removed = name; }
    }
    await assert.rejects(loadBrowserImage('slow.png', { ImageClass: ImageStub, timeoutMs: 5 }), /逾時/);
    assert.equal(image.removed, 'src');
    assert.equal(image.onload, null);
  }
});

test('全部圖片準備完成才就緒，失敗後只重試未成功項目，並合併重複呼叫', async () => {
  const attempts = new Map();
  const preloader = createAssetPreloader({
    urls: ['background', 'q1', 'q2', 'q2'],
    loadImage: async url => {
      const count = (attempts.get(url) || 0) + 1;
      attempts.set(url, count);
      if (url === 'q2' && count === 1) throw Error('網路暫時中斷');
      return { url };
    }
  });
  const first = preloader.load();
  assert.equal(preloader.load(), first);
  assert.deepEqual(await first, { ready: false, failed: ['q2'], loaded: 2, total: 3 });
  assert.deepEqual(await preloader.load(), { ready: true, failed: [], loaded: 3, total: 3 });
  assert.equal(attempts.get('background'), 1);
  assert.equal(attempts.get('q1'), 1);
  assert.equal(attempts.get('q2'), 2);
  await preloader.load();
  assert.equal(attempts.get('q2'), 2);
});

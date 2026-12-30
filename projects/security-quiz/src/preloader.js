import { illustrations } from './illustrations.js';

export const PRELOAD_ASSETS = [
  new URL('../../story-game/assets/backgrounds/bg-ending03-office-midnight-v02.png', import.meta.url).href,
  new URL('../assets/icons/loading-flower.svg', import.meta.url).href,
  ...Object.values(illustrations).map(artwork => new URL('../' + artwork.src, import.meta.url).href)
];

export function loadBrowserImage(url, { timeoutMs = 60000, ImageClass = globalThis.Image } = {}) {
  return new Promise((resolve, reject) => {
    const image = new ImageClass();
    let settled = false;
    const finish = error => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      image.onload = null;
      image.onerror = null;
      if (error) {
        image.removeAttribute('src');
        reject(error);
      } else resolve(image);
    };
    const timer = setTimeout(() => finish(Error('圖片載入逾時')), timeoutMs);
    image.decoding = 'async';
    image.onload = () => {
      Promise.resolve().then(() => {
        if (!image.naturalWidth) throw Error('圖片無法顯示');
        return image.decode?.();
      }).then(() => finish(), error => finish(error));
    };
    image.onerror = () => finish(Error('圖片載入失敗'));
    image.src = url;
  });
}

// 保留成功下載並解碼的圖片；重試只補載失敗項目。
export function createAssetPreloader({ urls = PRELOAD_ASSETS, loadImage = loadBrowserImage } = {}) {
  const sources = [...new Set(urls)];
  const images = new Map();
  let pending = null;
  return {
    load() {
      if (pending) return pending;
      pending = Promise.allSettled(sources.map(async url => {
        if (!images.has(url)) images.set(url, await loadImage(url));
      })).then(results => {
        const failed = sources.filter((url, index) => results[index].status === 'rejected');
        return { ready: failed.length === 0, failed, loaded: images.size, total: sources.length };
      }).finally(() => { pending = null; });
      return pending;
    }
  };
}

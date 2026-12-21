(function () {
  'use strict';
  const story = window.VN_STORY;
  const engine = window.VN_ENGINE.createEngine(story);
  const byId = id => document.getElementById(id);
  let state = null;
  let typingTimer = null;
  let fullText = '';
  let isTyping = false;
  let visualVersion = 0;
  let toastTimer;
  let openingHintShown = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function stopTyping() { clearInterval(typingTimer); typingTimer = null; isTyping = false; }
  function finishText() { stopTyping(); byId('dialogue-text').textContent = fullText; }
  function typeText(text) {
    stopTyping(); fullText = text;
    byId('screenreader-line').textContent = text;
    byId('dialogue-text').textContent = '';
    byId('dialogue-text').scrollTop = 0;
    if (reducedMotion) { finishText(); return; }
    const letters = Array.from(text);
    let position = 0;
    isTyping = true;
    typingTimer = setInterval(() => {
      position += 1;
      byId('dialogue-text').textContent = letters.slice(0, position).join('');
      if (position >= letters.length) stopTyping();
    }, 24);
  }
  function toast(message) {
    clearTimeout(toastTimer);
    byId('toast').textContent = message; byId('toast').hidden = false;
    toastTimer = setTimeout(() => { byId('toast').hidden = true; }, 4000);
  }
  function loadVisual(element, source, requestVersion, onReady) {
    if (element.getAttribute('src') === source && element.complete && element.naturalWidth) { onReady?.(); return; }
    const preload = new Image();
    preload.onload = () => {
      if (requestVersion !== visualVersion) return;
      element.src = source; onReady?.();
    };
    preload.onerror = () => { if (requestVersion === visualVersion) toast('圖片載入失敗，請確認 assets 資料夾與網頁放在一起。'); };
    preload.src = source;
  }
  function render() {
    stopTyping();
    byId('opening-hint').hidden = true;
    const current = engine.node(state);
    const chapter = story.chapters[current.chapter];
    const version = ++visualVersion;
    byId('chapter-label').textContent = chapter.name;
    byId('location-label').textContent = chapter.location;
    loadVisual(byId('background'), story.assets[chapter.background], version);
    const isLine = current.type === 'line';
    byId('chapter-card').hidden = current.type !== 'chapter';
    byId('dialogue').hidden = !isLine;
    byId('ending').hidden = current.type !== 'end';
    byId('back-button').disabled = !state.history.length;
    const wrap = byId('character-wrap');
    if (current.character && isLine) {
      loadVisual(byId('character'), story.assets[current.character], version, () => wrap.classList.add('visible'));
      const characterName = current.character === 'yinghe' ? '許映禾' : '陳怡君';
      wrap.classList.toggle('listening', current.speaker !== characterName);
    } else { wrap.classList.remove('visible', 'listening'); }
    if (current.type === 'chapter') {
      byId('chapter-number').textContent = chapter.number;
      byId('chapter-title').textContent = chapter.title;
      byId('chapter-subtitle').textContent = chapter.subtitle;
      byId('chapter-enter').focus({ preventScroll: true });
    }
    if (isLine) {
      const isMonologue = !current.speaker || (current.speaker === '林以澄' && current.role === '內心獨白');
      byId('dialogue-heading').hidden = isMonologue;
      byId('dialogue').classList.toggle('is-monologue', isMonologue);
      byId('speaker').textContent = isMonologue ? '' : current.speaker;
      typeText(current.text);
    }
    if (current.type === 'end') { byId('replay-button').focus({ preventScroll: true }); }
    document.title = chapter.name + '｜雨停之前，請先確認';
  }
  function start(startId) {
    state = engine.start(startId);
    byId('title-screen').hidden = true;
    byId('play-screen').hidden = false;
    byId('game').classList.add('is-playing');
    render();
    if (!openingHintShown) {
      byId('opening-hint').hidden = false;
      openingHintShown = true;
    }
  }
  function home() {
    stopTyping(); state = null;
    const version = ++visualVersion;
    byId('title-screen').hidden = false;
    byId('play-screen').hidden = true;
    byId('game').classList.remove('is-playing');
    byId('character-wrap').classList.remove('visible');
    byId('opening-hint').hidden = true;
    loadVisual(byId('background'), story.assets.station, version);
    document.title = '雨停之前，請先確認｜試玩版';
    byId('start-button').focus({ preventScroll: true });
  }
  function advance() {
    if (!state || engine.node(state).type === 'end') return;
    if (isTyping) { finishText(); return; }
    state = engine.advance(state); render();
  }
  function back() {
    if (!state || !state.history.length) return;
    state = engine.back(state); render();
  }
  byId('start-button').addEventListener('click', () => start('prologue-intro'));
  byId('chapter-button').addEventListener('click', () => start('chapter1-intro'));
  byId('replay-button').addEventListener('click', () => start('chapter1-intro'));
  ['home-button', 'controls-home', 'ending-home'].forEach(id => byId(id).addEventListener('click', home));
  byId('chapter-enter').addEventListener('click', advance);
  byId('advance-button').addEventListener('click', advance);
  byId('back-button').addEventListener('click', back);
  byId('play-screen').addEventListener('click', event => {
    if (!event.target.closest('button') && !event.target.closest('#ending')) advance();
  });
  document.addEventListener('keydown', event => {
    if (!state || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); back(); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); advance(); }
    else if ((event.key === ' ' || event.key === 'Enter') && !event.target.closest('button')) { event.preventDefault(); advance(); }
    else if (event.key === 'Escape') home();
  });
  // Preload locally bundled sprites; no server, registration, storage or external request is needed.
  Object.values(story.assets).forEach(source => { const image = new Image(); image.src = source; });
})();

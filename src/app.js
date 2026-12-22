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
  let logTrigger = null;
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
    const isChoice = current.type === 'choice';
    byId('chapter-card').hidden = current.type !== 'chapter';
    byId('dialogue').hidden = !isLine;
    byId('choice-panel').hidden = !isChoice;
    byId('ending').hidden = current.type !== 'end';
    const wrap = byId('character-wrap');
    if (current.character && isLine) {
      if (byId('character').getAttribute('src') !== story.assets[current.character]) wrap.classList.remove('visible');
      loadVisual(byId('character'), story.assets[current.character], version, () => wrap.classList.add('visible'));
      const characterName = story.characterNames[current.character];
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
      byId('advance-button').focus({ preventScroll: true });
    }
    if (isChoice) {
      byId('choice-title').textContent = current.text;
      byId('choice-options').replaceChildren();
      current.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'choice-button';
        button.textContent = String.fromCharCode(65 + index) + '．' + choice.label;
        button.addEventListener('click', () => {
          if (engine.node(state) !== current) return;
          state = engine.advance(state, index); render();
        });
        byId('choice-options').append(button);
      });
      byId('choice-title').focus({ preventScroll: true });
    }
    if (current.type === 'end') {
      byId('ending-record').textContent = state.flags.credentialExposureSuspected
        ? '本次紀錄：帳密疑似外洩，尚未處理。未核准驗證，不代表已輸入的帳密沒有風險。'
        : '本次紀錄：已從既有入口查證，並依公司流程回報可疑郵件。';
      byId('replay-button').focus({ preventScroll: true });
    }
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
    if (!state || byId('log-dialog').open || ['end', 'choice'].includes(engine.node(state).type)) return;
    if (isTyping) { finishText(); return; }
    state = engine.advance(state); render();
  }
  function back() {
    if (!state || byId('log-dialog').open || !state.history.length) return;
    state = engine.back(state); render();
  }
  function openLog(event) {
    if (!state || byId('log-dialog').open) return;
    if (isTyping) finishText();
    logTrigger = event.currentTarget;
    const current = engine.node(state);
    byId('log-title').textContent = story.chapters[current.chapter].name + ' · Log';
    const content = byId('log-content');
    content.replaceChildren();
    for (const entry of engine.log(state)) {
      const article = document.createElement('article');
      article.className = 'log-entry';
      const heading = document.createElement('h3');
      heading.textContent = entry.type === 'choice' ? '選擇' : entry.speaker || '旁白';
      if (entry.role === '內心獨白') heading.textContent += '（內心獨白）';
      const text = document.createElement('p');
      text.textContent = entry.text;
      article.append(heading, text);
      if (entry.choiceLabel) {
        const selected = document.createElement('p');
        selected.className = 'log-selected';
        selected.textContent = '已選擇：' + entry.choiceLabel;
        article.append(selected);
      }
      content.append(article);
    }
    if (!content.childElementCount) {
      const empty = document.createElement('p');
      empty.textContent = '本章尚無對話紀錄。';
      content.append(empty);
    }
    byId('log-dialog').showModal();
    content.scrollTop = content.scrollHeight;
  }
  function closeLog() {
    byId('log-dialog').close();
    logTrigger?.focus({ preventScroll: true });
  }
  byId('start-button').addEventListener('click', () => start('prologue-intro'));
  byId('chapter-button').addEventListener('click', () => start('chapter1-intro'));
  byId('chapter2-button').addEventListener('click', () => start('chapter2-intro'));
  byId('replay-button').addEventListener('click', () => start('chapter2-intro'));
  ['home-button', 'controls-home', 'ending-home'].forEach(id => byId(id).addEventListener('click', home));
  byId('chapter-enter').addEventListener('click', advance);
  byId('advance-button').addEventListener('click', advance);
  ['log-button', 'choice-log', 'ending-log'].forEach(id => byId(id).addEventListener('click', openLog));
  byId('log-close').addEventListener('click', closeLog);
  byId('log-dialog').addEventListener('cancel', event => { event.preventDefault(); closeLog(); });
  byId('play-screen').addEventListener('click', event => {
    if (!event.target.closest('button') && !event.target.closest('#ending')) advance();
  });
  document.addEventListener('keydown', event => {
    if (byId('log-dialog').open) {
      if (event.key === 'Escape') { event.preventDefault(); closeLog(); }
      return;
    }
    if (!state || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); back(); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); advance(); }
    else if ((event.key === ' ' || event.key === 'Enter') && !event.target.closest('button')) { event.preventDefault(); advance(); }
    else if (event.key === 'Escape') home();
  });
  // Preload locally bundled sprites; no server, registration, storage or external request is needed.
  Object.values(story.assets).forEach(source => { const image = new Image(); image.src = source; });
})();

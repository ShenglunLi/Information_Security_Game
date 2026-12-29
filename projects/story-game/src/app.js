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
  let transitioning = false;
  let transitionVersion = 0;
  let skipTimer = null;
  let selectedRole = null;
  let selectedRoleIndex = 0;
  const skipInterval = 120;
  const fadeDuration = 300;
  const interludeDuration = 2000;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const saveKey = story.saveKey || 'before-the-rain-ends.v2.progress';
  const hintKey = 'before-the-rain-ends.interaction-hints';
  let interactionHints = false;
  try { interactionHints = window.localStorage.getItem(hintKey) === 'true'; } catch {}
  byId('interaction-hints').checked = interactionHints;
  byId('game').classList.toggle('show-interaction-hints', interactionHints);
  byId('interaction-hints').addEventListener('change', () => {
    interactionHints = byId('interaction-hints').checked;
    byId('game').classList.toggle('show-interaction-hints', interactionHints);
    try { window.localStorage.setItem(hintKey, String(interactionHints)); } catch {}
  });
  let savedSession = null;
  let storageFailed = false;
  let saveNotice = '尚無儲存進度';
  function renderRoleSelection() {
    if (!story.roles?.length) return;
    const role = story.roles[selectedRoleIndex];
    selectedRole = role.id;
    const paintPortrait = (imageId, silhouetteId, person) => {
      const image = byId(imageId);
      image.hidden = !person.portrait;
      byId(silhouetteId).hidden = !!person.portrait;
      if (person.portrait) image.src = story.assets[person.portrait];
      image.alt = person.portrait ? person.name + '立繪' : '';
    };
    const previous = story.roles[(selectedRoleIndex - 1 + story.roles.length) % story.roles.length];
    const next = story.roles[(selectedRoleIndex + 1) % story.roles.length];
    paintPortrait('role-portrait', 'role-silhouette', role);
    paintPortrait('role-preview-prev-image', 'role-preview-prev-silhouette', previous);
    paintPortrait('role-preview-next-image', 'role-preview-next-silhouette', next);
    byId('role-preview-prev').setAttribute('aria-label', '切換至' + previous.name);
    byId('role-preview-next').setAttribute('aria-label', '切換至' + next.name);
    byId('role-name').textContent = role.name;
    byId('role-job').textContent = role.job;
    byId('role-description').textContent = role.description;
    byId('role-confirm').disabled = !role.available;
    byId('role-confirm').textContent = '選擇' + role.name;
    byId('role-selection-status').textContent = role.available ? '' : role.name + '的故事尚未開放。';
  }
  function showRoleSelection() {
    if (state || transitioning) return;
    if (!story.roles?.length) { start(story.starts[0]); return; }
    stopSkip();
    selectedRoleIndex = 0;
    renderRoleSelection();
    byId('title-screen').hidden = true;
    byId('role-section').hidden = false;
    byId('game').classList.add('is-selecting');
    byId('role-confirm').focus({ preventScroll: true });
  }
  function moveRole(direction) {
    if (byId('role-section').hidden || state || transitioning || !story.roles?.length) return;
    selectedRoleIndex = (selectedRoleIndex + direction + story.roles.length) % story.roles.length;
    renderRoleSelection();
  }
  function refreshContinue() {
    byId('continue-button').disabled = !savedSession;
    byId('continue-button').textContent = '繼續遊戲';
    byId('continue-button').classList.toggle('primary-button', !!savedSession);
    byId('continue-button').classList.toggle('text-button', !savedSession);
    byId('start-button').textContent = savedSession ? '開始新遊戲' : '開始遊戲';
    byId('start-button').classList.toggle('primary-button', !savedSession);
    byId('start-button').classList.remove('text-button');
    byId('start-button').classList.toggle('secondary-button', !!savedSession);
    byId('title-screen').classList.toggle('has-progress', !!savedSession);
    byId('save-status').textContent = storageFailed ? '無法保留關閉後的進度；本次仍可返回標題繼續。' : savedSession ? '上次進度：' + story.chapters[engine.node(savedSession.state).chapter].name + ' · 開始新遊戲將覆寫此進度' : saveNotice;
  }
  function saveProgress() {
    savedSession = { version:story.version, savedAt:new Date().toISOString(), state };
    try { window.localStorage.setItem(saveKey, JSON.stringify(savedSession)); }
    catch { if (!storageFailed) toast('瀏覽器無法儲存進度，關閉網頁後可能無法繼續。'); storageFailed = true; }
    refreshContinue();
  }
  try {
    const raw = window.localStorage.getItem(saveKey);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved.version === story.version || story.compatibleVersions?.includes(saved.version)) savedSession = { ...saved, version:story.version, state:engine.restoreVersioned(saved.state, saved.version) };
      else saveNotice = '故事已更新，請開始新遊戲。';
    }
  } catch { savedSession = null; saveNotice = '上次進度無法讀取，請開始新遊戲。'; }
  refreshContinue();
  const results = story.version.startsWith('v3') ? window.VN_RESULTS.create({story,engine,document,storage:{getItem:key=>window.localStorage.getItem(key),setItem:(key,value)=>window.localStorage.setItem(key,value)},onHome:home}) : null;
  byId('achievements-button').hidden = !results;
  if (results && savedSession && engine.node(savedSession.state).type === 'end') results.collect(savedSession.state);

  function stopTyping() { clearInterval(typingTimer); typingTimer = null; isTyping = false; }
  function renderInteractiveText() {
    const interactionState = state;
    const current = state && engine.node(state);
    if (!current?.interactions) return;
    const container = byId('dialogue-text');
    container.replaceChildren();
    let position = 0;
    const appendText = text => { const span = document.createElement('span'); span.textContent = text; container.append(span); };
    // Match labels in reading order, independent of the order used in story data.
    const links = current.interactions.map((item, index) => ({ ...item, index, position: fullText.indexOf(item.label) })).sort((a, b) => a.position - b.position);
    for (const item of links) {
      if (item.position < position) continue;
      appendText(fullText.slice(position, item.position));
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'inline-question';
      button.textContent = item.label;
      button.setAttribute('aria-label', item.label + '：查看說明' + (state.flags[item.completedFlag] ? '（已讀）' : ''));
      button.addEventListener('click', event => {
        event.stopPropagation();
        if (transitioning || state !== interactionState || isTyping) return;
        stopSkip();
        present(engine.advance(state, item.index));
      });
      container.append(button);
      position = item.position + item.label.length;
    }
    appendText(fullText.slice(position));
  }
  function finishText() { stopTyping(); byId('dialogue-text').textContent = fullText; renderInteractiveText(); }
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
      if (position >= letters.length) { stopTyping(); renderInteractiveText(); }
    }, 24);
  }
  function toast(message) {
    clearTimeout(toastTimer);
    byId('toast').textContent = message; byId('toast').hidden = false;
    toastTimer = setTimeout(() => { byId('toast').hidden = true; }, 4000);
  }
  function loadVisual(element, source, requestVersion, onReady) {
    if (element.getAttribute('src') === source && element.complete && element.naturalWidth) { onReady?.(); return Promise.resolve(); }
    return new Promise(resolve => {
      const preload = new Image();
      preload.onload = () => {
        if (requestVersion === visualVersion) { element.src = source; onReady?.(); }
        resolve();
      };
      preload.onerror = () => {
        if (requestVersion === visualVersion) toast('圖片載入失敗，請確認 assets 資料夾與網頁放在一起。');
        resolve();
      };
      preload.src = source;
    });
  }
  function render({ deferText = false } = {}) {
    stopTyping();
    byId('opening-hint').hidden = true;
    const current = engine.node(state);
    if (current.interactions) stopSkip();
    const chapter = story.chapters[current.chapter];
    const version = ++visualVersion;
    byId('chapter-label').textContent = chapter.name;
    const visual = engine.visual(state);
    const visualLoads = [loadVisual(byId('background'), story.assets[visual.background], version)];
    const isLine = current.type === 'line';
    const isChoice = current.type === 'choice';
    const isResults = current.type === 'end' && !!results;
    byId('game').classList.toggle('is-results', isResults);
    byId('legacy-ending').hidden = isResults;
    byId('learning-report').hidden = !isResults;
    byId('report-certificate').hidden = !isResults;
    byId('dialogue').hidden = !isLine;
    byId('choice-panel').hidden = !isChoice;
    byId('ending').hidden = current.type !== 'end';
    const wrap = byId('character-wrap');
    if (current.character && isLine) {
      if (byId('character').getAttribute('src') !== story.assets[current.character]) wrap.classList.remove('visible');
      visualLoads.push(loadVisual(byId('character'), story.assets[current.character], version, () => wrap.classList.add('visible')));
      const characterName = story.characterNames[current.character];
      wrap.classList.toggle('listening', current.speaker !== characterName);
    } else { wrap.classList.remove('visible', 'listening'); }
    if (isLine) {
      const isMonologue = !current.speaker || current.role === '內心獨白';
      byId('dialogue-heading').hidden = isMonologue;
      byId('dialogue').classList.toggle('is-monologue', isMonologue);
      byId('speaker').textContent = isMonologue ? '' : current.speaker + (current.role === '電話' ? ' · 電話' : '');
      if (deferText) {
        fullText = current.text;
        byId('dialogue-text').textContent = '';
        byId('screenreader-line').textContent = '';
      } else { typeText(current.text); }
      byId('advance-button').focus({ preventScroll: true });
    }
    if (isChoice) {
      const choiceState = state;
      byId('choice-title').textContent = current.text;
      byId('choice-options').replaceChildren();
      current.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'choice-button';
        if (choice.usedFlag && state.flags[choice.usedFlag]) {
          button.classList.add('is-used');
          button.setAttribute('aria-description', '已詢問，可再次查看說明');
        }
        button.textContent = String.fromCharCode(65 + index) + '．' + choice.label;
        button.addEventListener('click', () => {
          if (transitioning || state !== choiceState) return;
          present(engine.advance(state, index));
        });
        byId('choice-options').append(button);
      });
      byId('choice-title').focus({ preventScroll: true });
    }
    if (current.type === 'end') {
      const ending = story.endings[current.ending];
      byId('ending-overline').textContent = story.version.startsWith('v3') ? 'A 路線完成' : 'TO BE CONTINUED';
      byId('ending-title').textContent = ending.name;
      byId('ending-subtitle').textContent = ending.subtitle;
      byId('ending-description').textContent = ending.description;
      byId('ending-record').textContent = story.completionRecord || (story.anyRisk(state.flags) ? '本次路線保留曾發生的風險紀錄；通報與補救不會抹去事件。' : '本次路線未發生帳密、公開分享或未核對變更的風險事件。');
      byId('ending-summary').replaceChildren();
      for (const entry of story.review(state.flags)) {
        const article = document.createElement('article');
        const heading = document.createElement('h3'); heading.textContent = entry.title;
        const action = document.createElement('p'); action.textContent = entry.action;
        const impact = document.createElement('p'); impact.textContent = '影響：' + entry.impact;
        const alternative = document.createElement('p'); alternative.textContent = '可採取的做法：' + entry.alternative;
        article.append(heading, action, impact, alternative);
        byId('ending-summary').append(article);
      }
      byId('ending-reconsider').hidden = current.ending !== 'ending3';
      if (isResults) { results.renderReport(state); byId('game').scrollTop = 0; }
      byId(isResults ? 'report-certificate' : 'replay-button').focus({ preventScroll: true });
    }
    document.title = (isResults ? '本次學習成果' : chapter.name) + '｜雨停之前，請先確認';
    return Promise.all(visualLoads);
  }
  function showOpeningHint() {
    if (!state || engine.node(state).type !== 'line') return;
    if (!openingHintShown) {
      byId('opening-hint').hidden = false;
      openingHintShown = true;
    }
  }
  async function present(nextState, starting = false, resuming = false) {
    if (transitioning) return;
    const nextVisual = engine.visual(nextState);
    const previousVisual = state ? engine.visual(state) : null;
    const chapterChanged = starting || engine.node(state).chapter !== engine.node(nextState).chapter;
    const sceneChanged = chapterChanged || previousVisual.background !== nextVisual.background || previousVisual.location !== nextVisual.location;
    const chapter = story.chapters[engine.node(nextState).chapter];
    const isForwardEntry = starting || nextState.history.length > state.history.length;
    const interlude = !resuming && sceneChanged && isForwardEntry ? (engine.node(nextState).interlude || (chapterChanged ? chapter.interlude : null)) : null;
    const fade = () => reducedMotion ? Promise.resolve() : new Promise(resolve => setTimeout(resolve, fadeDuration));
    const enter = () => {
      state = nextState;
      saveProgress();
      if (starting) {
        byId('title-screen').hidden = true;
        byId('role-section').hidden = true;
        byId('game').classList.remove('is-selecting');
        byId('play-screen').hidden = false;
        byId('game').classList.add('is-playing');
      }
    };
    if (!sceneChanged || (reducedMotion && !interlude)) {
      enter(); render();
      if (starting) showOpeningHint();
      return;
    }
    const version = ++transitionVersion;
    transitioning = true;
    stopTyping();
    byId('opening-hint').hidden = true;
    byId('game').setAttribute('aria-busy', 'true');
    byId('scene-transition').classList.add('is-active');
    await fade();
    if (version !== transitionVersion) return;
    enter();
    if (interlude) {
      byId('dialogue').hidden = true;
      byId('choice-panel').hidden = true;
      byId('ending').hidden = true;
      byId('character-wrap').classList.remove('visible', 'listening');
      byId('screenreader-line').textContent = '';
      const visualRequest = ++visualVersion;
      await loadVisual(byId('background'), story.assets[nextVisual.background], visualRequest);
      if (version !== transitionVersion) return;
      byId('interlude-elapsed').textContent = interlude.elapsed;
      byId('interlude-place').textContent = interlude.place;
      byId('scene-interlude').hidden = false;
      byId('game').classList.add('is-interlude');
      byId('game').removeAttribute('aria-busy');
      byId('scene-transition').classList.remove('is-active');
      await fade();
      if (version !== transitionVersion) return;
      await new Promise(resolve => setTimeout(resolve, interludeDuration));
      if (version !== transitionVersion) return;
      byId('game').setAttribute('aria-busy', 'true');
      byId('scene-transition').classList.add('is-active');
      await fade();
      if (version !== transitionVersion) return;
      byId('scene-interlude').hidden = true;
      byId('game').classList.remove('is-interlude');
    }
    await render({ deferText: true });
    if (version !== transitionVersion) return;
    byId('scene-transition').classList.remove('is-active');
    await fade();
    if (version !== transitionVersion) return;
    transitioning = false;
    byId('game').removeAttribute('aria-busy');
    if (engine.node(state).type === 'line') typeText(engine.node(state).text);
    if (starting) showOpeningHint();
  }
  function start(startId) {
    stopSkip();
    if (!transitioning) present(engine.start(startId), true);
  }
  function home() {
    results?.closeAll();
    byId('game').classList.remove('is-results');
    byId('game').scrollTop = 0;
    stopSkip();
    ++transitionVersion;
    transitioning = false;
    byId('scene-transition').classList.remove('is-active');
    byId('scene-interlude').hidden = true;
    byId('game').classList.remove('is-interlude');
    byId('game').removeAttribute('aria-busy');
    stopTyping(); state = null;
    const version = ++visualVersion;
    byId('title-screen').hidden = false;
    byId('role-section').hidden = true;
    byId('game').classList.remove('is-selecting');
    byId('play-screen').hidden = true;
    byId('game').classList.remove('is-playing');
    byId('character-wrap').classList.remove('visible');
    byId('opening-hint').hidden = true;
    loadVisual(byId('background'), story.assets[story.titleBackground || 'station'], version);
    document.title = '雨停之前，請先確認';
    selectedRole = null;
    byId(savedSession ? 'continue-button' : 'start-button').focus({ preventScroll: true });
  }
  function advance() {
    if (!state || transitioning || byId('log-dialog').open || ['end', 'choice'].includes(engine.node(state).type)) return;
    if (isTyping) { finishText(); return; }
    present(engine.advance(state));
  }
  function back() {
    if (!state || transitioning || byId('log-dialog').open || !state.history.length) return;
    present(engine.back(state));
  }
  function openLog(event) {
    if (!state || transitioning || byId('log-dialog').open) return;
    stopSkip();
    if (isTyping) finishText();
    logTrigger = event.currentTarget;
    const current = engine.node(state);
    byId('log-title').textContent = story.chapters[current.chapter].name + ' · Log';
    const content = byId('log-content');
    content.replaceChildren();
    for (const entry of engine.log(state)) {
      const article = document.createElement('article');
      article.className = 'log-entry';
      const isNarration = !entry.speaker || entry.role === '內心獨白';
      if (entry.type === 'choice' || !isNarration) {
        const heading = document.createElement('h3');
        heading.textContent = entry.type === 'choice' ? '選擇' : entry.speaker;
        article.append(heading);
      }
      const text = document.createElement('p');
      text.textContent = entry.text;
      article.append(text);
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
  function stopSkip() { clearInterval(skipTimer); skipTimer = null; }
  function skipTick() {
    if (!state || byId('log-dialog').open || document.hidden) { stopSkip(); return; }
    if (transitioning) return;
    if (engine.node(state).type !== 'line' || engine.node(state).interactions) { stopSkip(); return; }
    finishText();
    present(engine.advance(state));
    if (!transitioning && engine.node(state).type === 'line') finishText();
    else if (!transitioning) stopSkip();
  }
  function startSkip() {
    if (skipTimer !== null || !state || byId('log-dialog').open || document.hidden) return;
    if (!transitioning && engine.node(state).type !== 'line') return;
    if (!transitioning && engine.node(state).interactions) { finishText(); return; }
    if (!transitioning) finishText();
    skipTimer = setInterval(skipTick, skipInterval);
  }
  byId('start-button').addEventListener('click', showRoleSelection);
  byId('role-close').addEventListener('click', home);
  byId('role-prev').addEventListener('click', () => moveRole(-1));
  byId('role-next').addEventListener('click', () => moveRole(1));
  byId('role-preview-prev').addEventListener('click', () => moveRole(-1));
  byId('role-preview-next').addEventListener('click', () => moveRole(1));
  byId('role-confirm').addEventListener('click', () => {
    if (byId('role-section').hidden) return;
    const role = story.roles?.find(role => role.id === selectedRole && role.available);
    if (role) start(role.start);
  });
  byId('continue-button').addEventListener('click', () => {
    if (!transitioning && savedSession) { stopSkip(); present(engine.restore(savedSession.state), true, true); }
  });
  byId('replay-button').addEventListener('click', () => {
    if (story.roles) { home(); showRoleSelection(); }
    else start(story.starts[0]);
  });
  byId('ending-reconsider').addEventListener('click', () => {
    if (!state || transitioning || engine.node(state).ending !== 'ending3') return;
    present(engine.rewind(state, 'disclosure-choice'));
  });
  ['home-button', 'controls-home', 'ending-home'].forEach(id => byId(id).addEventListener('click', home));
  byId('advance-button').addEventListener('click', advance);
  ['log-button', 'choice-log', 'ending-log'].forEach(id => byId(id).addEventListener('click', openLog));
  byId('log-close').addEventListener('click', closeLog);
  byId('log-dialog').addEventListener('cancel', event => { event.preventDefault(); closeLog(); });
  byId('play-screen').addEventListener('click', event => {
    if (!event.target.closest('button') && !event.target.closest('#ending')) advance();
  });
  document.addEventListener('keydown', event => {
    if (results?.handleKey(event)) return;
    if (!byId('role-section').hidden) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        moveRole(event.key === 'ArrowLeft' ? -1 : 1);
      } else if (event.key === 'Escape') {
        event.preventDefault(); home();
      } else if (event.key === 'Tab') {
        const controls = ['role-close', 'role-prev', 'role-next', 'role-confirm', 'role-guide-toggle'].map(byId).filter(item => !item.disabled);
        const current = controls.indexOf(document.activeElement);
        const next = current < 0 ? (event.shiftKey ? controls.length - 1 : 0) : (current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
        event.preventDefault(); controls[next].focus({ preventScroll: true });
      }
      return;
    }
    if (event.key === 'Control') {
      if (!event.repeat && !event.altKey && !event.metaKey && !event.shiftKey) startSkip();
      return;
    }
    if (event.ctrlKey) stopSkip();
    if (transitioning) {
      if (event.key === 'Escape') { event.preventDefault(); home(); }
      return;
    }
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
  document.addEventListener('keyup', event => { if (event.key === 'Control') stopSkip(); });
  window.addEventListener('blur', stopSkip);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopSkip(); });
  renderRoleSelection();
  // Preload locally bundled sprites; no registration or external request is needed.
  Object.entries(story.assets).filter(([key]) => [story.titleBackground || 'station','meeting','yijun','yinghe','yingheExplain',...(story.roles || []).map(role => role.portrait)].includes(key)).forEach(([, source]) => { const image = new Image(); image.src = source; });
})();

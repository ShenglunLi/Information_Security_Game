import { questions, STORAGE_KEY, PUBLIC_PLAY_URL } from './questions.js';
import { createSession, restoreSession, selectAnswer, submitAnswer, summarize, getPlayUrl, isLocalUrl, shareText } from './engine.js';
import { FULL_POINTS } from './scoring.js';
import { createResultImage } from './result-image.js';
import { resultLines } from './result-copy.js';
import { illustrations } from './illustrations.js';
import { createAssetPreloader } from './preloader.js';

const get = id => document.getElementById(id);
const labels = { 0: '有風險的選擇', 5: '部分處置，仍有重要缺口', 10: '完整的處置' };
let session = null, saved = null, storage = null, result = null, playUrl = '';
const assetPreloader = createAssetPreloader();
let preparing = false;

function element(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}
function show(screen, focusId) {
  for (const name of ['intro', 'challenge', 'results']) get(name).hidden = name !== screen;
  document.title = screen === 'results' ? `${result.score} 分｜資訊安全知多少` : '資訊安全知多少｜職場情境挑戰';
  if (focusId) { get(focusId).focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'auto' }); }
}
function persist() {
  saved = restoreSession(session);
  try {
    if (!storage) throw Error('儲存受阻');
    storage.setItem(STORAGE_KEY, JSON.stringify(saved));
    get('storage-status').textContent = '';
  } catch {
    get('storage-status').textContent = '此瀏覽器目前無法保存進度；你仍可完成本次挑戰並下載成果，關閉或重新整理後可能遺失。';
  }
}
function renderIntro(focus = false) {
  const hasAnswers = Boolean(saved?.answers.length || saved?.selected);
  get('resume').hidden = !hasAnswers;
  get('resume').textContent = saved?.phase === 'results' ? '查看上次成果' : '繼續挑戰';
  get('start').textContent = hasAnswers ? '開始新挑戰' : '開始挑戰';
  get('resume-note').textContent = hasAnswers ? `此瀏覽器保留了已送出 ${saved.answers.length}／${questions.length} 題的紀錄。${saved.selected ? '本題已選取、尚未送出。' : ''}重新開始會取代本版紀錄。` : '';
  show('intro', focus ? 'start' : null);
}
function renderQuestion(focus = true) {
  const index = session.answers.length;
  const question = questions[index];
  get('question-number').textContent = `${String(index + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
  get('completion').textContent = `已送出 ${session.answers.length}／${questions.length}`;
  get('progress').max = questions.length;
  get('progress').value = session.answers.length;
  get('scene').textContent = question.scene;
  get('scenario-index').textContent = String(index + 1).padStart(2, '0');
  get('question-title').textContent = question.title;
  get('speaker').textContent = question.speaker;
  get('situation').textContent = question.situation;
  const illustration = get('question-illustration');
  const artwork = illustrations[question.id];
  const hasIllustration = Boolean(artwork);
  get('situation-card').classList.toggle('has-illustration', hasIllustration);
  illustration.hidden = !hasIllustration;
  if (hasIllustration) {
    illustration.width = artwork.width;
    illustration.height = artwork.height;
    illustration.src = artwork.src;
  } else illustration.removeAttribute('src');
  get('choices').replaceChildren();
  const updateSelection = () => {
    for (const button of get('choices').children) {
      const selected = button.dataset.choiceId === session.selected;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    const selectedIndex = question.choices.findIndex(choice => choice.id === session.selected);
    get('submit-answer').hidden = selectedIndex < 0;
    get('submit-answer').disabled = selectedIndex < 0;
  };
  question.choices.forEach((choice, choiceIndex) => {
    const button = element('button', 'choice');
    button.type = 'button';
    button.dataset.choiceId = choice.id;
    button.append(element('span', 'choice-letter', String.fromCharCode(65 + choiceIndex)), element('span', '', choice.text));
    button.addEventListener('click', () => {
      if (session.phase !== 'question' || questions[session.answers.length].id !== question.id) return;
      session = selectAnswer(session, choice.id);
      persist(); updateSelection();
    });
    get('choices').append(button);
  });
  get('submit-answer').textContent = index === questions.length - 1 ? '送出答案，查看成果 →' : '送出答案 →';
  get('submit-answer').onclick = () => {
    if (session.phase !== 'question' || session.selected === null || questions[session.answers.length].id !== question.id) return;
    get('submit-answer').disabled = true;
    session = submitAnswer(session, question.id);
    persist();
    if (session.phase === 'results') renderResults(); else renderQuestion();
  };
  updateSelection();
  show('challenge', focus ? 'question-title' : null);
}
function updateNickname() {
  const nickname = get('nickname').value.trim().slice(0, 12);
  get('result-player').textContent = nickname ? `${nickname} 的資安判斷紀錄` : '這次挑戰的資安判斷紀錄';
  get('share-status').textContent = '';
}
function renderCardCopy(id, text) {
  get(id).replaceChildren(...resultLines(text).map(line => element('span', 'result-line', line)));
}
function renderResults() {
  result = summarize(session);
  if (!result.complete) throw Error('尚未完成挑戰');
  get('score').textContent = result.score;
  get('result-rank').textContent = result.title;
  renderCardCopy('result-evaluation', result.evaluation);
  renderCardCopy('result-focus-feedback', result.focusFeedback);
  get('best-count').textContent = result.best;
  get('partial-count').textContent = result.partial;
  get('risk-count').textContent = result.risk;
  get('result-focus').textContent = result.focus;
  get('focus-label').textContent = result.score === 100 ? '讓好習慣繼續' : '優先補強的觀念';
  get('scoring-note').textContent = `每題完整處置 10 分、部分處置 5 分、有風險 0 分\n本次合計 ${result.raw}／${result.max} 分。`;
  get('review-list').replaceChildren();
  for (const [index, { question, choice }] of result.items.entries()) {
    const detail = element('details', 'review-item');
    const summary = element('summary');
    const top = element('div', 'review-top');
    top.append(element('strong', '', `${String(index + 1).padStart(2, '0')} · ${question.topic}`), element('span', 'review-score', `${choice.points}／${FULL_POINTS} 分`));
    summary.append(top, element('span', 'review-choice', `你的選擇：${choice.text}`), element('span', 'review-toggle', '展開判斷與說明 ＋'));
    const body = element('div', 'review-body');
    const best = question.choices.find(item => item.points === FULL_POINTS);
    body.append(element('h3', '', question.title), element('p', '', question.situation), element('p', '', `${labels[choice.points]}：${choice.feedback}`), element('p', 'review-answer', `完整處置：${best.text}`), element('p', '', question.explanation));
    detail.append(summary, body); get('review-list').append(detail);
  }
  updateNickname();
  get('manual-copy').hidden = true;
  try {
    playUrl = getPlayUrl(window.location.href, PUBLIC_PLAY_URL);
    get('play-url').value = playUrl;
    get('local-note').hidden = !isLocalUrl(playUrl);
  } catch {
    playUrl = ''; get('play-url').value = '';
    get('share-status').textContent = '請透過本機伺服器或公開 HTTP／HTTPS 網址開啟，才能分享遊玩連結。';
    get('local-note').hidden = true;
  }
  show('results', 'results-title');
}
function start() {
  session = createSession(); result = null;
  get('nickname').value = ''; get('copy-text').value = '';
  persist(); renderQuestion();
}
async function copy(text, successMessage) {
  try {
    if (!navigator.clipboard?.writeText) throw Error('無剪貼簿權限');
    await navigator.clipboard.writeText(text);
    get('manual-copy').hidden = true;
    get('share-status').textContent = successMessage;
  } catch {
    get('manual-copy').hidden = false; get('copy-text').value = text;
    get('copy-text').focus(); get('copy-text').select();
    get('share-status').textContent = '瀏覽器未允許自動複製，請複製已選取的文字。';
  }
}
async function busy(button, action) {
  if (button.disabled) return;
  button.disabled = true;
  try { await action(); }
  catch { get('share-status').textContent = '此瀏覽器未能完成操作，可使用複製連結或直接截圖。'; }
  finally { button.disabled = false; }
}

get('start').addEventListener('click', start);
get('retry').addEventListener('click', start);
get('resume').addEventListener('click', () => { if (!saved) return; session = restoreSession(saved); if (session.phase === 'results') renderResults(); else renderQuestion(); });
get('pause').addEventListener('click', () => renderIntro(true));
get('result-home').addEventListener('click', () => renderIntro(true));
get('question-illustration').addEventListener('error', () => {
  get('question-illustration').hidden = true;
  get('situation-card').classList.remove('has-illustration');
});
get('nickname').addEventListener('input', updateNickname);
get('copy-link').addEventListener('click', () => busy(get('copy-link'), async () => {
  if (!playUrl) { get('share-status').textContent = '目前沒有可用的遊玩連結，請以伺服器網址開啟。'; return; }
  await copy(playUrl, isLocalUrl(playUrl) ? '已複製；目前是本機／內網網址，公開分享前需先部署。' : '遊玩連結已複製，貼給朋友一起挑戰。');
}));
get('share').addEventListener('click', () => busy(get('share'), async () => {
  if (!playUrl) { get('share-status').textContent = '請以伺服器網址開啟，或先下載成果圖。'; return; }
  const text = shareText(result);
  if (navigator.share) {
    try {
      await navigator.share({ title: '資訊安全知多少', text, url: playUrl });
      get('share-status').textContent = '已交由裝置的分享功能處理。'; return;
    } catch (error) {
      if (error.name === 'AbortError') { get('share-status').textContent = '已取消分享，成果仍保留於此頁。'; return; }
    }
  }
  await copy(`${text}\n${playUrl}`, isLocalUrl(playUrl) ? '成果文字已複製；其中為本機／內網網址，公開分享前需先部署。' : '成果與遊玩連結已複製，可以貼到你想分享的地方。');
}));
get('download').addEventListener('click', () => busy(get('download'), async () => {
  if (!playUrl) { get('share-status').textContent = '請透過伺服器網址開啟後下載，讓成果圖包含可用的遊玩連結。'; return; }
  const blob = await createResultImage(document, result, get('nickname').value.trim().slice(0, 12), playUrl);
  const objectUrl = URL.createObjectURL(blob), anchor = element('a');
  anchor.href = objectUrl; anchor.download = `資訊安全知多少-${result.score}分.png`;
  document.body.append(anchor); anchor.click(); anchor.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
  get('share-status').textContent = '成果圖已準備下載；若裝置改為開啟圖片，可長按儲存。';
}));

try {
  storage = window.localStorage;
  const raw = storage.getItem(STORAGE_KEY);
  if (raw) {
    try { saved = restoreSession(raw); }
    catch { get('storage-status').textContent = '原有挑戰紀錄不相容或已損壞，可重新開始。本版不會更動故事版進度。'; }
  }
} catch {
  get('storage-status').textContent = '此瀏覽器目前無法保存進度，仍可完成本次挑戰並下載成果。';
}
function enterIntro() {
  get('loading-screen').hidden = true;
  get('page-shell').hidden = false;
  get('backdrop').hidden = false;
  renderIntro(true);
}
async function prepareAssets() {
  if (preparing) return;
  preparing = true;
  document.title = '載入中｜資訊安全知多少';
  get('loading-screen').setAttribute('aria-busy', 'true');
  get('loading-screen').removeAttribute('data-failed');
  get('loading-problem').hidden = true;
  get('loading-retry').disabled = true;
  try {
    const [state] = await Promise.all([
      assetPreloader.load(),
      new Promise(resolve => setTimeout(resolve, 500))
    ]);
    if (state.ready) { enterIntro(); return; }
    get('loading-error').textContent = `有 ${state.failed.length} 張圖片尚未載入，可以重新載入，或先進入首頁繼續作答。`;
  } catch {
    get('loading-error').textContent = '圖片準備未完成，可以重新載入，或先進入首頁繼續作答。';
  } finally {
    preparing = false;
    get('loading-screen').setAttribute('aria-busy', 'false');
    get('loading-retry').disabled = false;
  }
  get('loading-screen').setAttribute('data-failed', '');
  get('loading-problem').hidden = false;
  get('loading-retry').focus({ preventScroll: true });
}
get('loading-retry').addEventListener('click', prepareAssets);
get('loading-continue').addEventListener('click', enterIntro);
prepareAssets();

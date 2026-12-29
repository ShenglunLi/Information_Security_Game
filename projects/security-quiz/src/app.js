import { questions, STORAGE_KEY, PUBLIC_PLAY_URL } from './questions.js';
import { createSession, restoreSession, submitAnswer, advance, summarize, getPlayUrl, isLocalUrl, shareText } from './engine.js';
import { createResultImage } from './result-image.js';

const get = id => document.getElementById(id);
const labels = ['有風險的選擇', '安全，但接續還不完整', '完整的處置'];
let session = null, saved = null, storage = null, result = null, playUrl = '';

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
  get('resume').hidden = !saved;
  get('resume').textContent = saved?.phase === 'results' ? '查看上次成果' : '繼續挑戰';
  get('start').textContent = saved ? '重新開始挑戰 →' : '開始挑戰 →';
  get('resume-note').textContent = saved ? `此瀏覽器保留了 ${saved.answers.length}／${questions.length} 題的紀錄。重新開始會取代本版紀錄。` : '';
  show('intro', focus ? 'start' : null);
}
function renderQuestion(focus = true) {
  const answered = session.phase === 'feedback';
  const index = session.answers.length - (answered ? 1 : 0);
  const question = questions[index];
  get('question-number').textContent = `${String(index + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
  get('completion').textContent = `已作答 ${session.answers.length}／${questions.length}`;
  get('progress').max = questions.length;
  get('progress').value = session.answers.length;
  get('scene').textContent = question.scene;
  get('scenario-index').textContent = String(index + 1).padStart(2, '0');
  get('question-title').textContent = question.title;
  get('speaker').textContent = question.speaker;
  get('situation').textContent = question.situation;
  get('choices').replaceChildren();
  question.choices.forEach((choice, choiceIndex) => {
    const selected = answered && session.answers[index] === choice.id;
    const button = element('button', `choice${selected ? ' selected' : ''}`);
    button.type = 'button'; button.disabled = answered;
    button.setAttribute('aria-pressed', String(selected));
    button.append(element('span', 'choice-letter', String.fromCharCode(65 + choiceIndex)), element('span', '', choice.text));
    button.addEventListener('click', () => {
      // The engine also rejects a second submission, including rapid repeated clicks.
      if (session.phase !== 'question') return;
      session = submitAnswer(session, choice.id); persist(); renderQuestion(false);
      get('feedback-title').focus({ preventScroll: true });
      get('feedback').scrollIntoView({ block: 'nearest', behavior: 'auto' });
    });
    get('choices').append(button);
  });
  get('feedback').hidden = !answered;
  if (answered) {
    const selected = question.choices.find(choice => choice.id === session.answers[index]);
    get('feedback-title').textContent = labels[selected.points];
    get('feedback-points').textContent = `＋${selected.points} 分`;
    get('feedback-copy').textContent = selected.feedback;
    get('explanation-copy').textContent = question.explanation;
    get('explanation').open = false;
    get('next').textContent = session.answers.length === questions.length ? '查看我的成果 →' : '下一個情境 →';
  }
  show('challenge', focus ? 'question-title' : null);
}
function updateNickname() {
  const nickname = get('nickname').value.trim().slice(0, 12);
  get('result-player').textContent = nickname ? `${nickname} 的資安判斷紀錄` : '這一次，你的資安判斷紀錄';
  get('share-status').textContent = '';
}
function renderResults() {
  result = summarize(session);
  if (!result.complete) throw Error('尚未完成挑戰');
  get('score').textContent = result.score;
  get('result-rank').textContent = result.title;
  get('best-count').textContent = result.best;
  get('partial-count').textContent = result.partial;
  get('risk-count').textContent = result.risk;
  get('result-focus').textContent = result.focus;
  get('focus-label').textContent = result.score === 100 ? '接下來，讓好習慣繼續' : '下一個值得留意的觀念';
  get('scoring-note').textContent = `原始得分 ${result.raw}／${result.max}，除以滿分後換算百分制並四捨五入。`;
  get('review-list').replaceChildren();
  for (const [index, { question, choice }] of result.items.entries()) {
    const detail = element('details', 'review-item');
    const summary = element('summary');
    const top = element('div', 'review-top');
    top.append(element('strong', '', `${String(index + 1).padStart(2, '0')} · ${question.topic}`), element('span', 'review-score', `${choice.points}／2 分`));
    summary.append(top, element('span', 'review-choice', `你的選擇：${choice.text}`), element('span', 'review-toggle', '展開判斷與說明 ＋'));
    const body = element('div', 'review-body');
    const best = question.choices.find(item => item.points === 2);
    body.append(element('p', '', question.situation), element('p', '', choice.feedback), element('p', 'review-answer', `完整處置：${best.text}`), element('p', '', question.explanation));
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
get('next').addEventListener('click', () => { if (session?.phase !== 'feedback') return; session = advance(session); persist(); if (session.phase === 'results') renderResults(); else renderQuestion(); });
get('pause').addEventListener('click', () => renderIntro(true));
get('result-home').addEventListener('click', () => renderIntro(true));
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
renderIntro();

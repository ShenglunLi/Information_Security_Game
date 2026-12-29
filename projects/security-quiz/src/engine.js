import { questions, QUIZ_VERSION } from './questions.js';

export function createSession() {
  return { version: QUIZ_VERSION, answers: [], phase: 'question' };
}
export function restoreSession(value) {
  const data = typeof value === 'string' ? JSON.parse(value) : value;
  if (!data || data.version !== QUIZ_VERSION || !Array.isArray(data.answers) || data.answers.length > questions.length) throw Error('挑戰紀錄不相容');
  if (!['question', 'feedback', 'results'].includes(data.phase)) throw Error('無效階段');
  if ((data.phase === 'question' && data.answers.length >= questions.length) || (data.phase === 'feedback' && !data.answers.length) || (data.phase === 'results' && data.answers.length !== questions.length)) throw Error('作答進度不完整');
  const answers = data.answers.map((id, index) => {
    if (typeof id !== 'string' || !questions[index].choices.some(choice => choice.id === id)) throw Error('無效作答');
    return id;
  });
  return { version: QUIZ_VERSION, answers, phase: data.phase };
}
export function submitAnswer(session, choiceId) {
  const current = restoreSession(session);
  if (current.phase !== 'question') throw Error('本題已提交');
  const question = questions[current.answers.length];
  if (!question.choices.some(choice => choice.id === choiceId)) throw Error('未知選項');
  return { ...current, answers: [...current.answers, choiceId], phase: 'feedback' };
}
export function advance(session) {
  const current = restoreSession(session);
  if (current.phase !== 'feedback') throw Error('請先完成本題');
  return { ...current, phase: current.answers.length === questions.length ? 'results' : 'question' };
}
export function summarize(session) {
  const current = restoreSession(session);
  const items = current.answers.map((id, index) => ({ question: questions[index], choice: questions[index].choices.find(choice => choice.id === id) }));
  const raw = items.reduce((sum, item) => sum + item.choice.points, 0);
  const max = questions.length * 2;
  const score = Math.round(raw / max * 100);
  const best = items.filter(item => item.choice.points === 2).length;
  const partial = items.filter(item => item.choice.points === 1).length;
  const risk = items.filter(item => item.choice.points === 0).length;
  const title = score === 100 ? '確認周全的守護者' : score >= 75 ? '穩健的資安實踐者' : score >= 50 ? '持續進步的查證者' : '從今天開始的學習者';
  const focus = items.find(item => item.choice.points === 0) || items.find(item => item.choice.points === 1);
  return { items, raw, max, score, best, partial, risk, title, focus: focus?.question.topic || '把確認化為工作習慣', complete: current.phase === 'results' };
}
export function getPlayUrl(href, configured = '') {
  const url = new URL(configured || href);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw Error('請使用 HTTP 或 HTTPS 遊玩網址');
  url.search = ''; url.hash = '';
  return url.href;
}
export function isLocalUrl(href) {
  const host = new URL(href).hostname;
  return host === 'localhost' || host.endsWith('.localhost') || host === '[::1]' || /^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host);
}
export function shareText(result) {
  return `資訊安全知多少｜我得到 ${result.score} 分，獲得「${result.title}」！\n八個職場情境，換你測試自己的資安判斷力。`;
}

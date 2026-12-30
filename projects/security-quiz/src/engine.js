import { questions, QUIZ_VERSION } from './questions.js';
import { FULL_POINTS, PARTIAL_POINTS, assessmentFor } from './scoring.js';

export function createSession() {
  return { version: QUIZ_VERSION, answers: [], phase: 'question', selected: null };
}
export function restoreSession(value) {
  const data = typeof value === 'string' ? JSON.parse(value) : value;
  if (!data || data.version !== QUIZ_VERSION || !Array.isArray(data.answers) || data.answers.length > questions.length) throw Error('挑戰紀錄不相容');
  if (!['question', 'results'].includes(data.phase)) throw Error('無效階段');
  if ((data.phase === 'question' && data.answers.length >= questions.length) || (data.phase === 'results' && data.answers.length !== questions.length)) throw Error('作答進度不完整');
  const answers = data.answers.map((id, index) => {
    if (typeof id !== 'string' || !questions[index].choices.some(choice => choice.id === id)) throw Error('無效作答');
    return id;
  });
  const selected = data.selected ?? null;
  if (selected !== null && (data.phase !== 'question' || typeof selected !== 'string' || !questions[answers.length].choices.some(choice => choice.id === selected))) throw Error('無效選取');
  return { version: QUIZ_VERSION, answers, phase: data.phase, selected };
}
export function selectAnswer(session, choiceId) {
  const current = restoreSession(session);
  if (current.phase !== 'question') throw Error('挑戰已完成');
  if (!questions[current.answers.length].choices.some(choice => choice.id === choiceId)) throw Error('未知選項');
  return { ...current, selected: choiceId };
}
export function submitAnswer(session, questionId) {
  const current = restoreSession(session);
  if (current.phase !== 'question') throw Error('挑戰已完成');
  if (questions[current.answers.length].id !== questionId) throw Error('本題已提交');
  if (current.selected === null) throw Error('請先選擇答案');
  const answers = [...current.answers, current.selected];
  return { ...current, answers, selected: null, phase: answers.length === questions.length ? 'results' : 'question' };
}
export function summarize(session) {
  const current = restoreSession(session);
  const items = current.answers.map((id, index) => ({ question: questions[index], choice: questions[index].choices.find(choice => choice.id === id) }));
  const raw = items.reduce((sum, item) => sum + item.choice.points, 0);
  const max = questions.length * FULL_POINTS;
  const score = Math.round(raw / max * 100);
  const best = items.filter(item => item.choice.points === FULL_POINTS).length;
  const partial = items.filter(item => item.choice.points === PARTIAL_POINTS).length;
  const risk = items.filter(item => item.choice.points === 0).length;
  const assessment = assessmentFor(score);
  const focus = items.find(item => item.choice.points === 0) || items.find(item => item.choice.points === PARTIAL_POINTS);
  return { items, raw, max, score, best, partial, risk, ...assessment, focus: focus?.question.topic || '把確認化為工作習慣', focusFeedback: focus?.choice.feedback || '持續在日常工作中落實查證、帳號保護與及早通報。', complete: current.phase === 'results' };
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
  return `資訊安全知多少｜我得到 ${result.score} 分，獲得「${result.title}」！\n十個職場情境，換你測試自己的資安判斷力。`;
}

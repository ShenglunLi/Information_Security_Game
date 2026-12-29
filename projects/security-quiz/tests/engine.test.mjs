import test from 'node:test';
import assert from 'node:assert/strict';
import { questions, QUIZ_VERSION, STORAGE_KEY } from '../src/questions.js';
import { createSession, restoreSession, submitAnswer, advance, summarize, getPlayUrl, isLocalUrl, shareText } from '../src/engine.js';

function run(picks) {
  let session = createSession();
  for (const pick of picks) session = advance(submitAnswer(session, questions[session.answers.length].choices[pick].id));
  return session;
}

test('八個情境都有完整、部分與風險方案，最佳答案位置有變化', () => {
  assert.equal(questions.length, 8);
  assert.equal(new Set(questions.map(question => question.id)).size, 8);
  const bestPositions = new Set();
  for (const question of questions) {
    assert.equal(question.choices.length, 3);
    assert.equal(new Set(question.choices.map(choice => choice.id)).size, 3);
    assert.deepEqual(question.choices.map(choice => choice.points).sort(), [0, 1, 2]);
    assert(question.situation && question.explanation);
    bestPositions.add(question.choices.findIndex(choice => choice.points === 2));
    for (const choice of question.choices) {
      assert(choice.feedback && choice.text);
      assert(!('requires' in choice));
    }
  }
  assert.equal(bestPositions.size, 3);
  assert(!STORAGE_KEY.startsWith('before-the-rain-ends'));
});

test('全部 6561 種作答組合可完成，百分制、分類與逐題紀錄一致', () => {
  for (let mask = 0; mask < 3 ** questions.length; mask++) {
    let value = mask, expectedRaw = 0;
    const picks = questions.map(question => {
      const pick = value % 3; value = Math.floor(value / 3);
      expectedRaw += question.choices[pick].points;
      return pick;
    });
    const session = run(picks), result = summarize(session);
    assert(result.complete);
    assert.equal(result.raw, expectedRaw);
    assert.equal(result.score, Math.round(expectedRaw / 16 * 100));
    assert.equal(result.best + result.partial + result.risk, 8);
    assert.equal(result.items.length, 8);
    assert.deepEqual(restoreSession(JSON.stringify(session)), session);
  }
});

test('提交後不可重複作答或跳過題目，重新挑戰不累加分數', () => {
  const before = createSession(), answered = submitAnswer(before, questions[0].choices[0].id);
  assert.equal(before.answers.length, 0);
  assert.equal(answered.phase, 'feedback');
  assert.throws(() => submitAnswer(answered, questions[0].choices[1].id));
  assert.throws(() => advance(before));
  assert.throws(() => submitAnswer(before, 'unknown'));
  assert.equal(advance(answered).phase, 'question');
  const perfect = run(questions.map(question => question.choices.findIndex(choice => choice.points === 2)));
  assert.equal(summarize(perfect).score, 100);
  assert.throws(() => submitAnswer(perfect, 'unknown'));
  assert.throws(() => advance(perfect));
  assert.equal(summarize(createSession()).raw, 0);
});

test('題目、回饋與成果階段皆可還原，拒絕損壞紀錄且不信任附加分數', () => {
  const question = createSession(), feedback = submitAnswer(question, questions[0].choices[0].id);
  for (const state of [question, feedback, advance(feedback)]) assert.deepEqual(restoreSession(JSON.stringify(state)), state);
  for (const bad of [null, '{', { ...question, version: 'old' }, { ...question, phase: 'results' }, { ...question, phase: 'feedback' }, { ...question, answers: ['unknown'] }, { ...question, answers: Array(9).fill('unknown') }, { ...question, answers: [null] }, { ...question, phase: 'oops' }]) assert.throws(() => restoreSession(bad));
  assert.deepEqual(restoreSession({ ...question, score: 999, nickname: '不應保存' }), { version: QUIZ_VERSION, answers: [], phase: 'question' });
  const finished = run(questions.map(() => 0));
  assert.throws(() => restoreSession({ ...finished, phase: 'question' }));
  assert.equal(summarize({ ...finished, score: 999 }).score, summarize(finished).score);
});

test('成果提示先指出風險，再指出不完整項目，全對時給維持習慣提示', () => {
  const picks = points => questions.map(question => question.choices.findIndex(choice => choice.points === points));
  const perfect = summarize(run(picks(2)));
  assert.equal(perfect.score, 100); assert.equal(perfect.best, 8);
  assert.equal(perfect.focus, '把確認化為工作習慣');
  const partial = summarize(run(picks(1)));
  assert.equal(partial.score, 50); assert.equal(partial.partial, 8); assert.equal(partial.focus, questions[0].topic);
  const mixed = picks(2); mixed[0] = questions[0].choices.findIndex(choice => choice.points === 1); mixed[3] = questions[3].choices.findIndex(choice => choice.points === 0);
  assert.equal(summarize(run(mixed)).focus, questions[3].topic);
  const risk = summarize(run(picks(0))); assert.equal(risk.score, 0); assert.equal(risk.risk, 8);
});

test('分享保留正確遊玩入口，移除參數，不含作答紀錄或暱稱', () => {
  assert.equal(getPlayUrl('https://example.org/projects/security-quiz/?score=100#results'), 'https://example.org/projects/security-quiz/');
  assert.equal(getPlayUrl('http://localhost:4174/', 'https://play.example.org/quiz/'), 'https://play.example.org/quiz/');
  for (const bad of ['file:///tmp/index.html', 'javascript:alert(1)', 'https://person:secret@example.org/']) assert.throws(() => getPlayUrl(bad));
  for (const local of ['http://localhost:4174/', 'http://127.0.0.1:4174/', 'http://[::1]:4174/', 'http://192.168.1.1/', 'http://10.0.0.1/', 'http://172.16.0.2/']) assert(isLocalUrl(local));
  assert(!isLocalUrl('https://example.org/quiz/'));
  const result = summarize(run(questions.map(() => 0))), text = shareText(result);
  assert(text.includes(String(result.score))); assert(text.includes(result.title)); assert(!text.includes('answers'));
});

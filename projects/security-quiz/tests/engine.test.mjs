import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questions, QUIZ_VERSION, STORAGE_KEY } from '../src/questions.js';
import { createSession, restoreSession, selectAnswer, submitAnswer, summarize, getPlayUrl, isLocalUrl, shareText } from '../src/engine.js';

function run(picks) {
  let session = createSession();
  for (const pick of picks) session = submitAnswer(selectAnswer(session, questions[session.answers.length].choices[pick].id), questions[session.answers.length].id);
  return session;
}

test('十個情境都有完整、部分與風險方案，最佳答案位置有變化', () => {
  assert.equal(questions.length, 10);
  assert.equal(new Set(questions.map(question => question.id)).size, 10);
  const bestPositions = new Set();
  for (const question of questions) {
    assert.equal(question.choices.length, 3);
    assert.equal(new Set(question.choices.map(choice => choice.id)).size, 3);
    assert.deepEqual(question.choices.map(choice => choice.points).sort((a, b) => a - b), [0, 5, 10]);
    assert(question.situation && question.explanation);
    bestPositions.add(question.choices.findIndex(choice => choice.points === 10));
    for (const choice of question.choices) {
      assert(choice.feedback && choice.text);
      assert(!('requires' in choice));
    }
  }
  assert.equal(bestPositions.size, 3);
  assert(!STORAGE_KEY.startsWith('before-the-rain-ends'));
});

test('全部 59049 種作答組合可完成，百分制、分類與逐題紀錄一致', () => {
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
    assert.equal(result.score, expectedRaw);
    assert.equal(result.best + result.partial + result.risk, 10);
    assert.equal(result.items.length, 10);
    assert.deepEqual(restoreSession(JSON.stringify(session)), session);
  }
});

test('選取可改選且不計入已作答，送出才進入下一題，拒絕重複提交', () => {
  const before = createSession();
  assert.throws(() => submitAnswer(before, questions[0].id));
  const selected = selectAnswer(before, questions[0].choices[0].id);
  assert.equal(before.selected, null);
  assert.equal(selected.answers.length, 0);
  assert.equal(selected.phase, 'question');
  const revised = selectAnswer(selected, questions[0].choices[1].id);
  assert.equal(revised.selected, questions[0].choices[1].id);
  const answered = submitAnswer(revised, questions[0].id);
  assert.deepEqual(answered.answers, [questions[0].choices[1].id]);
  assert.equal(answered.phase, 'question');
  assert.equal(answered.selected, null);
  assert.throws(() => submitAnswer(answered, questions[0].id));
  const nextSelected = selectAnswer(answered, questions[1].choices[0].id);
  assert.throws(() => submitAnswer(nextSelected, questions[0].id));
  assert.throws(() => selectAnswer(before, 'unknown'));
  assert.throws(() => selectAnswer(before, questions[1].choices[0].id));
  const perfect = run(questions.map(question => question.choices.findIndex(choice => choice.points === 10)));
  assert.equal(summarize(perfect).score, 100);
  assert.throws(() => submitAnswer(perfect, questions[9].id));
  assert.throws(() => selectAnswer(perfect, questions[9].choices[0].id));
  assert.equal(summarize(createSession()).raw, 0);
});

test('未選取、已選未送出、已送出與成果皆可還原，拒絕舊版及損壞紀錄', () => {
  const question = createSession(), selected = selectAnswer(question, questions[0].choices[0].id);
  const answered = submitAnswer(selected, questions[0].id);
  const finished = run(questions.map(() => 0));
  for (const state of [question, selected, answered, finished]) assert.deepEqual(restoreSession(JSON.stringify(state)), state);
  for (const bad of [null, '{', { ...question, version: 'quiz-v1' }, { ...question, phase: 'results' }, { ...question, phase: 'feedback' }, { ...question, selected: 'unknown' }, { ...question, selected: true }, { ...question, selected: questions[1].choices[0].id }, { ...question, answers: ['unknown'] }, { ...question, answers: Array(11).fill('unknown') }, { ...question, answers: [null] }, { ...question, phase: 'oops' }, { ...finished, selected: questions[9].choices[0].id }]) assert.throws(() => restoreSession(bad));
  assert.deepEqual(restoreSession({ ...question, score: 999, nickname: '不應保存' }), { version: QUIZ_VERSION, answers: [], phase: 'question', selected: null });
  assert.throws(() => restoreSession({ ...finished, phase: 'question' }));
  assert.equal(summarize({ ...finished, score: 999 }).score, summarize(finished).score);
});

test('成果提示先指出風險，再指出不完整項目，全對時給維持習慣提示', () => {
  const picks = points => questions.map(question => question.choices.findIndex(choice => choice.points === points));
  const perfect = summarize(run(picks(10)));
  assert.equal(perfect.score, 100); assert.equal(perfect.best, 10);
  assert.equal(perfect.focus, '把確認化為工作習慣');
  const partial = summarize(run(picks(5)));
  assert.equal(partial.score, 50); assert.equal(partial.partial, 10); assert.equal(partial.focus, questions[0].topic);
  const mixed = picks(10); mixed[0] = questions[0].choices.findIndex(choice => choice.points === 5); mixed[3] = questions[3].choices.findIndex(choice => choice.points === 0);
  assert.equal(summarize(run(mixed)).focus, questions[3].topic);
  const risk = summarize(run(picks(0))); assert.equal(risk.score, 0); assert.equal(risk.risk, 10);
});

test('分享保留正確遊玩入口，移除參數，不含作答紀錄或暱稱', () => {
  assert.equal(getPlayUrl('https://example.org/projects/security-quiz/?score=100#results'), 'https://example.org/projects/security-quiz/');
  assert.equal(getPlayUrl('http://localhost:4174/', 'https://play.example.org/quiz/'), 'https://play.example.org/quiz/');
  for (const bad of ['file:///tmp/index.html', 'javascript:alert(1)', 'https://person:secret@example.org/']) assert.throws(() => getPlayUrl(bad));
  for (const local of ['http://localhost:4174/', 'http://127.0.0.1:4174/', 'http://[::1]:4174/', 'http://192.168.1.1/', 'http://10.0.0.1/', 'http://172.16.0.2/']) assert(isLocalUrl(local));
  assert(!isLocalUrl('https://example.org/quiz/'));
  const result = summarize(run(questions.map(() => 0))), text = shareText(result);
  assert(text.includes(String(result.score))); assert(text.includes(result.title)); assert(!text.includes('answers'));
  assert(text.includes('十個職場情境'));
});

test('四級評價涵蓋全部可得分數，50、75、100 分邊界不重疊', () => {
  for (let score = 0; score <= 100; score += 5) {
    let remaining = score;
    const picks = questions.map(question => {
      const points = Math.min(10, remaining);
      remaining -= points;
      return question.choices.findIndex(choice => choice.points === points);
    });
    const result = summarize(run(picks));
    assert.equal(result.score, score);
    const expected = score === 100 ? '資安小尖兵' : score >= 75 ? '團隊資安守護者' : score >= 50 ? '資安基礎養成中' : '資安觀念待加強';
    assert.equal(result.title, expected);
    assert(result.evaluation && result.focusFeedback);
    assert.equal(result.max, 100);
  }
});

test('十題題幹、選項、配分與回饋均與勝倫的第二版主稿一致', () => {
  const md = readFileSync(new URL('../docs/第二版問答內容參考.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const [prompts, answers] = md.split('## 審閱用答案、評分與解說');
  const blocks = [...prompts.matchAll(/### 第 (\d+) 題｜([^\n]+)\n+([^]*?)(?=\n### |\n---|$)/g)];
  const reviews = [...answers.matchAll(/### 第 (\d+) 題｜參考答案 ([ABC])\n+([^]*?)(?=\n### |$)/g)];
  assert.equal(blocks.length, 10); assert.equal(reviews.length, 10);
  for (const [index, question] of questions.entries()) {
    assert.equal(question.title, blocks[index][2]);
    assert.equal(question.situation, blocks[index][3].split('\nA.')[0].trim());
    const choices = [...blocks[index][3].matchAll(/^([ABC])\. (.+)$/gm)];
    const feedback = [...reviews[index][3].matchAll(/^- ([ABC])：([0-9]+) 分。(.+)$/gm)];
    assert.equal(choices.length, 3); assert.equal(feedback.length, 3);
    for (const [choiceIndex, choice] of question.choices.entries()) {
      assert.equal(choice.text, choices[choiceIndex][2]);
      assert.equal(choice.points, Number(feedback[choiceIndex][2]));
      assert.equal(choice.feedback, feedback[choiceIndex][3]);
    }
    assert.equal(question.explanation, reviews[index][3].split('解說：')[1].trim());
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const story = require('../src/story.js');
const { createEngine } = require('../src/engine.js');
const engine = createEngine(story);

function run(choices, { stop, state = engine.start() } = {}) {
  const visited = [];
  for (let i = 0; i < 500; i++) {
    const current = engine.node(state);
    if (stop?.(state) || current.type === 'end') return { state, visited };
    visited.push({ id:state.nodeId, text:current.text, flags:{...state.flags} });
    const index = state.nodeId === 'security-questions' ? 3 : (choices[state.nodeId] ?? (state.nodeId === 'social-choice' ? choices['report-choice'] : undefined) ?? 0);
    state = engine.advance(state, current.type === 'choice' ? index : undefined);
  }
  throw Error('路線未在預期步數內結束');
}

test('48 種主要選擇組合正確分流，所有歷史風險及通報選擇保留到結局', () => {
  const counts = {};
  for (const mail of [0,1]) for (const data of [0,1]) for (const report of [0,1,2]) for (const bank of [0,1]) for (const disclosure of [0,1]) {
    const {state,visited} = run({'platform-choice':mail,'data-choice':data,'report-choice':report,'bank-choice':bank,'disclosure-choice':disclosure,'ending3-reconsider':1});
    const expected = mail || data || bank ? disclosure ? 'ending3' : 'ending2' : 'ending1';
    assert.equal(state.nodeId, expected+'-end');
    assert.equal(state.flags.credentialExposureSuspected, !!mail);
    assert.equal(state.flags.customerDataExposureSuspected, !!data);
    assert.equal(state.flags.unverifiedChangeSubmitted, !!bank);
    assert.equal(state.flags.reportingRequired, !!(mail || data));
    assert.equal(state.flags.reportedImmediately, mail || data ? report !== 2 : undefined);
    assert.equal(visited.some(n=>n.id.startsWith('epilogueYinghe-')), expected==='ending1' && report===0);
    assert.equal(visited.some(n=>n.id.startsWith('epilogueYijun-')), expected==='ending1' && report===1);
    assert(visited.some(n=>n.text===story.nodes['act6-02'].text || n.id==='act6-02' || n.id==='act6safe-02'));
    counts[expected]=(counts[expected]||0)+1;
  }
  assert.deepEqual(counts,{ending1:6,ending3:21,ending2:21});
});

test('條件段落只呈現實際風險，時間軸及電話畫面依目前路線產生', () => {
  const safe=run({}).visited;
  const risky=run({'platform-choice':1,'data-choice':1}).visited;
  assert(!safe.some(n=>n.text?.startsWith('她請我不要再使用可疑頁面')));
  assert(!safe.some(n=>n.text?.startsWith('她請我停止繼續分享')));
  assert(risky.some(n=>n.text?.startsWith('她請我不要再使用可疑頁面')));
  assert(risky.some(n=>n.text?.startsWith('她請我停止繼續分享')));
  assert(safe.find(n=>n.id==='phone-status').text.includes('待辦'));
  const phone=risky.find(n=>n.id==='phone-status').text;
  assert(phone.includes('登入驗證') && phone.includes('分享連結'));
  assert(risky.find(n=>n.id==='act6-02').text.includes('曾在可疑頁面輸入帳密'));
  assert(!run({'report-choice':1}).visited.some(n=>n.text?.startsWith('映禾說，及早接獲訊息')));
});

test('結局三返回第五選項時還原路線、旗標與 Log，完整坦白仍保留先前風險', () => {
  for(const risky of [true]) {
    const choices={'platform-choice':risky?1:0,'disclosure-choice':1};
    const before=run(choices,{stop:s=>s.nodeId==='disclosure-choice'}).state;
    const reconsider=run(choices,{stop:s=>s.nodeId==='ending3-reconsider'}).state;
    const restored=engine.advance(reconsider,0);
    assert.deepEqual(restored,before);
    assert(!engine.log(restored).some(e=>e.text?.includes('時間，和紀錄對不起來')));
    const result=run({'disclosure-choice':0},{state:restored}).state;
    assert.equal(result.nodeId,risky?'ending2-end':'ending1-end');
  }
});

test('同幕切換騎樓與空會談室有正確背景，映禾電話不借用現場立繪', () => {
  const result=run({'platform-choice':1,'report-choice':1,'disclosure-choice':1,'ending3-reconsider':1});
  const outdoor=result.visited.find(n=>n.text?.startsWith('我們在下一站下車'));
  assert.equal(engine.visual({nodeId:outdoor.id,flags:outdoor.flags}).background,'arcade');
  assert.equal(engine.visual(result.state).background,'meetingEmpty');
  for(const n of Object.values(story.nodes).filter(n=>n.id?.startsWith('act4a-') && n.speaker==='許映禾')) {
    assert.equal(n.character,undefined); assert.equal(n.role,'電話');
  }
  const missing=Object.values(story.nodes).filter(n=>n.speaker==='陳月琴' && n.role!=='手機訊息');
  assert(missing.length>0); assert(missing.every(n=>!n.character));
});

test('後續腳本文字來自主稿，條件分支及全部結局段落沒有遺漏', async () => {
  const source=await readFile(new URL('../雨停之前，請先確認_第一版腳本.md',import.meta.url),'utf8');
  const content=require('../src/story-scenes.js');
  for(const entries of Object.values(content.sections)) for(const entry of entries) {
    if(!entry.textKey) { assert(entry.text.trim().length>0); assert(source.includes(entry.text),entry.text); }
  }
  assert.equal(Object.keys(content.sections).length,23);
  assert.equal(story.starts.length,7);
  assert.equal(Object.keys(story.endings).length,3);
});


test('第四幕依當下事件顯示通報或日常選項，日常支線保留尾聲且回顧不受第五幕風險改寫', () => {
  for (const mail of [0,1]) for (const data of [0,1]) for (const pick of [0,1,2]) for (const bank of [0,1]) {
    const risky=!!(mail||data);
    const {state,visited}=run({'platform-choice':mail,'data-choice':data,'report-choice':pick,'bank-choice':bank});
    const fourth=visited.filter(n=>story.nodes[n.id].chapter==='chapter4');
    assert.equal(fourth.some(n=>n.id==='report-choice'),risky);
    assert.equal(fourth.some(n=>n.id==='social-choice'),!risky);
    const timeline=visited.find(n=>n.id==='act6-02'||n.id==='act6safe-02').text;
    const report=story.review(state.flags)[2];
    assert(timeline.includes(report.action));
    if (!risky) {
      assert(!fourth.some(n=>/坦白|妳不生氣|事情穩定|停止分享|帳號處置|犯錯|往後推/.test(n.text)));
      assert.equal(state.flags.reportedImmediately,undefined);
      assert(report.action.includes('無須新增事件通報'));
      assert(!report.action.includes('未即時通報'));
      assert(!visited.some(n=>n.text?.startsWith('時間軸上多出一段沒有通報的空白')));
      assert(!visited.some(n=>n.text?.startsWith('映禾說，及早接獲訊息')));
    } else {
      assert.equal(report.action.includes('未即時通報'),pick===2);
      assert.equal(visited.some(n=>n.text?.startsWith('時間軸上多出一段沒有通報的空白')),pick===2);
    }
  }
});

test('第四幕回溯改選會還原通報紀錄、日常交流及角色支線', () => {
  for (const risky of [false,true]) {
    const id=risky?'report-choice':'social-choice';
    const before=run({'platform-choice':risky?1:0},{stop:s=>s.nodeId===id}).state;
    let state=engine.advance(before,0);
    while(state.nodeId!==id) state=engine.back(state);
    assert.deepEqual(state,before);
    const result=run({[id]:1},{state});
    assert.equal(result.state.flags.reportRoute,'yijun');
    assert.equal(result.state.flags.reportedImmediately,risky?true:undefined);
    assert(!result.visited.some(n=>n.id.startsWith(risky?'act4a-':'act4safea-')));
  }
  const direct=run({}, {state:engine.start('chapter6-intro')});
  assert.equal(story.review(direct.state.flags)[2].action,'未經歷此段。');
});


test('全程安全時兩種工作回顧皆進結局一，角色尾聲保留且無隱瞞或事故處置台詞', () => {
  for (const role of [0,1,2]) for (const pick of [0,1]) {
    const {state,visited}=run({'social-choice':role,'work-choice':pick});
    assert.equal(state.nodeId,'ending1-end');assert.equal(state.flags.fullDisclosure,undefined);
    assert.equal(visited.some(n=>n.id==='disclosure-choice'),false);
    assert.equal(state.flags.workReview,pick?'learning':'planning');
    const sixth=visited.filter(n=>story.nodes[n.id].chapter==='chapter6');
    assert(!sixth.some(n=>/坦白|沒說的|補上完整|配合調查|被發現|隱瞞/.test(n.text)));
    assert.equal(story.review(state.flags)[4].title,'工作回顧與後續安排');
    assert.equal(visited.some(n=>n.id.startsWith('epilogueYinghe-')),role===0);
    assert.equal(visited.some(n=>n.id.startsWith('epilogueYijun-')),role===1);
    assert.deepEqual(engine.restore(state),state);
  }
});

test('結局二僅描述實際發生的風險，不將疑似資料暴露寫成已確認外洩', () => {
  for(const mail of [0,1]) for(const data of [0,1]) for(const bank of [0,1]) {
    if(!mail&&!data&&!bank) continue;
    const {visited}=run({'platform-choice':mail,'data-choice':data,'bank-choice':bank});
    const ending=visited.filter(n=>story.nodes[n.id].chapter==='ending2').map(n=>n.text).join('');
    assert.equal(ending.includes('映禾持續檢查帳號'),!!mail);
    assert.equal(ending.includes('文件的存取與流向需要追查'),!!data);
    assert.equal(ending.includes('覆核已攔下未核對的帳戶變更'),!!bank);
    assert.equal(ending.includes('向受影響的客戶說明'),!!data);
    assert(!ending.includes('已經流出去的資料'));
  }
});

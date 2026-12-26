import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createApp} from './app-host.mjs';

const require=createRequire(import.meta.url);
const story=require('../src/story.js');
const engine=require('../src/engine.js').createEngine(story);
const key='before-the-rain-ends.v3.progress';
const save=app=>JSON.parse(app.storage.get(key));
async function begin(app){app.get('start-button').click();app.get('role-confirm').click();await app.settle();}
async function to(app,predicate){
 for(let i=0;i<500;i++){
  await app.settle();
  if(predicate())return;
  if(!app.get('choice-panel').hidden)app.get('choice-options').children[0].click();else app.next();
 }
 throw Error('未到達目標');
}

test('起始畫面先保留，開始後才開輪播；方向鍵與箭頭切換不建立存檔',async()=>{
 const app=createApp();
 assert(!app.get('title-screen').hidden);
 assert(app.get('role-section').hidden);
 assert(!app.get('start-button').disabled);
 app.get('start-button').click();
 assert(app.get('title-screen').hidden);
 assert(!app.get('role-section').hidden);
 assert.equal(app.get('role-name').textContent,'陳怡君');
 assert(!app.get('role-portrait').hidden);
 assert(!app.get('role-preview-next-image').hidden);
 assert(app.get('role-portrait').src.endsWith('yijun_03_talk_gentle_v02.png'));
 assert(app.get('role-preview-prev-image').src.endsWith('shuheng_01_folder_smile_v02.png'));
 assert(app.get('role-preview-next-image').src.endsWith('zhiyuan_01_phone_smile_v03.png'));
 app.key('ArrowRight');
 assert.equal(app.get('role-name').textContent,'沈知遠');
 assert(app.get('role-confirm').disabled);
 assert(!app.get('role-portrait').hidden);
 assert(app.get('role-silhouette').hidden);
 assert(app.get('role-portrait').src.endsWith('zhiyuan_01_phone_smile_v03.png'));
 app.get('role-next').click();
 assert.equal(app.get('role-name').textContent,'許映禾');
 assert(app.get('role-portrait').src.endsWith('yinghe_03_talk_composed_v02.png'));
 app.get('role-prev').click();
 app.key('ArrowLeft');
 assert.equal(app.get('role-name').textContent,'陳怡君');
 app.key('ArrowLeft');
 assert.equal(app.get('role-name').textContent,'葉書衡');
 assert(app.get('role-portrait').src.endsWith('shuheng_01_folder_smile_v02.png'));
 app.get('role-preview-next').click();
 assert.equal(app.get('role-name').textContent,'陳怡君');
 assert(!/第一幕|第二幕|開放到/.test(app.get('role-selection-status').textContent));
 assert(!app.storage.has(key));
 app.get('role-confirm').click();await app.settle();
 assert.equal(save(app).state.nodeId,'v3-a-act1-start-001');
 assert.equal(save(app).state.flags.roleId,'A');
 assert(app.get('title-screen').hidden);
 assert(app.get('role-section').hidden);
 assert(!app.get('play-screen').hidden);
 assert.equal(app.get('chapter-label').textContent,'第一幕');
 assert(app.get('background').src.includes('meeting_room'));
});

test('略過知識可完整結束，維持現職及檢討報告不補發學習；重玩先回選角',async()=>{
 const app=createApp();await begin(app);
 await to(app,()=>!app.get('ending').hidden);
 assert.equal(app.get('ending-title').textContent,'怡君・把缺口補起來');
 assert.equal(app.get('ending-summary').children.length,20);
 assert(app.get('ending-record').textContent.includes('主管評價與回顧不補發學習'));
 assert(!Object.keys(save(app).state.flags).some(key=>key.startsWith('learned_')));
 const finished=app.storage.get(key);
 app.get('replay-button').click();await app.settle();
 assert(app.get('title-screen').hidden);
 assert(!app.get('role-section').hidden);
 assert.equal(app.storage.get(key),finished);
 app.get('role-next').click();
 assert.equal(app.storage.get(key),finished);
 app.key('ArrowLeft');
 app.get('role-confirm').click();await app.settle();
 assert.equal(save(app).state.nodeId,'v3-a-act1-start-001');
});

test('知識完成與返回入口前的回溯可存讀，內心獨白與立繪符合怡君視角',async()=>{
 const app=createApp();await begin(app);
 await to(app,()=>engine.node(save(app).state).role==='內心獨白');
 assert(app.get('dialogue-heading').hidden);
 await to(app,()=>app.get('dialogue-text').children.some(child=>child.tag==='button'));
 const hub=save(app).state;
 app.get('dialogue-text').children.find(child=>child.tag==='button').click();await app.settle();
 assert(!save(app).state.flags.learned_D01);
 assert.equal(app.get('speaker').textContent,'陳怡君');
 assert(app.get('character').src.includes('yinghe_01_explain'));
 await to(app,()=>!!save(app).state.flags.learned_D01);
 const again=createApp({storage:app.storage});again.get('continue-button').click();await again.settle();
 assert(save(again).state.flags.learned_D01);
 while(save(again).state.history.length>hub.history.length){again.key('ArrowLeft');await again.settle();}
 assert.deepEqual(save(again).state,hub);
 assert(!save(again).state.flags.learned_D01);
 again.get('log-button').click();
 assert(again.get('log-content').children.every(entry=>!entry.textContent.includes('林以澄')));
});

test('v3 不覆寫 v1／v2；返回選角與更改提示不覆寫故事位置',async()=>{
 const storage=new Map([['before-the-rain-ends.progress','v1'],['before-the-rain-ends.v2.progress','v2']]);
 const app=createApp({storage});assert(app.get('continue-button').disabled);await begin(app);
 app.next();await app.settle();const before=storage.get(key);
 app.key('Escape');await app.settle();
 assert(app.get('background').src.includes('station_rain'));
 app.get('interaction-hints').checked=true;
 for(const handler of app.get('interaction-hints').events.change)handler();
 app.get('start-button').click();
 app.get('role-next').click();
 app.key('Escape');
 assert(!app.get('title-screen').hidden);
 assert(app.get('role-section').hidden);
 assert.equal(storage.get(key),before);
 const again=createApp({storage});assert(again.get('interaction-hints').checked);
 again.get('continue-button').click();await again.settle();
 assert.equal(save(again).state.nodeId,JSON.parse(before).state.nodeId);
 assert.equal(storage.get('before-the-rain-ends.progress'),'v1');
 assert.equal(storage.get('before-the-rain-ends.v2.progress'),'v2');
});

test('錯誤版本與偽造學習無法讀取；儲存受阻仍可在本次返回繼續',async()=>{
 const forged=engine.start();forged.flags.learned_D01=true;
 for(const raw of ['invalid',JSON.stringify({version:'v2-02',state:engine.start()}),JSON.stringify({version:story.version,state:forged})]){
  assert(createApp({storage:new Map([[key,raw]])}).get('continue-button').disabled);
 }
 const app=createApp({blocked:true});await begin(app);app.next();await app.settle();
 const text=app.get('dialogue-text').textContent;
 app.key('Escape');await app.settle();assert(!app.get('continue-button').disabled);
 app.get('continue-button').click();await app.settle();assert.equal(app.get('dialogue-text').textContent,text);
});

test('v3-01 舊進度經完整路徑驗證可繼續，取消選角不覆寫，焦點留在選角介面',async()=>{
 const old=JSON.stringify({version:'v3-01',state:engine.start()});
 const storage=new Map([[key,old]]);
 const app=createApp({storage});
 assert(!app.get('continue-button').disabled);
 app.get('start-button').click();
 app.key('Tab');
 app.key('ArrowRight');
 app.key('Tab',{shiftKey:true});
 assert.equal(storage.get(key),old);
 app.get('role-close').click();
 assert(!app.get('title-screen').hidden);
 assert(app.get('role-section').hidden);
 assert.equal(storage.get(key),old);
 app.get('continue-button').click();await app.settle();
 assert(app.get('role-section').hidden);
 assert.equal(save(app).version,'v3-04');
 const tampered=engine.start();tampered.flags.learned_D01=true;
 assert(createApp({storage:new Map([[key,JSON.stringify({version:'v3-01',state:tampered})]])}).get('continue-button').disabled);
});

test('Ctrl 在入口停止、Log 阻止誤推進，逐字及一般轉場亦可開始',async()=>{
 const app=createApp();await begin(app);
 await to(app,()=>app.get('dialogue-text').children.some(child=>child.tag==='button'));
 const before=app.storage.get(key);
 app.key('Control');app.skipTick();await app.settle();app.release();
 assert.equal(app.storage.get(key),before);
 app.get('log-button').click();app.key('ArrowRight');assert.equal(app.storage.get(key),before);
 app.key('Escape');assert(!app.get('log-dialog').open);
 const animated=createApp({reducedMotion:false});await begin(animated);
 assert.equal(save(animated).state.nodeId,'v3-a-act1-start-001');
 animated.typingTick();assert(animated.get('dialogue-text').textContent.length>0);
 animated.next();assert.equal(save(animated).state.nodeId,'v3-a-act1-start-001');
 animated.next();await animated.settle();assert.notEqual(save(animated).state.nodeId,'v3-a-act1-start-001');
});

test('有有效進度時繼續為主按鈕、新遊戲保留完整邊框；損壞進度不切換主次',async()=>{
 const app=createApp();
 assert(app.get('start-button').classList.has('primary-button'));
 assert(!app.get('start-button').classList.has('secondary-button'));
 await begin(app);app.key('Escape');await app.settle();
 assert.equal(app.get('continue-button').textContent,'繼續遊戲');
 assert(app.get('continue-button').classList.has('primary-button'));
 assert.equal(app.get('start-button').textContent,'開始新遊戲');
 assert(app.get('start-button').classList.has('secondary-button'));
 assert(!app.get('start-button').classList.has('primary-button'));
 const again=createApp({storage:app.storage});
 assert(again.get('continue-button').classList.has('primary-button'));
 const invalid=createApp({storage:new Map([[key,'broken']])});
 assert(invalid.get('continue-button').disabled);
 assert(invalid.get('start-button').classList.has('primary-button'));
});

test('第二幕只呈現已解鎖方案，點擊正確方案並可回溯重選，不重複積分',async()=>{
 const app=createApp();await begin(app);
 await to(app,()=>!app.get('choice-panel').hidden);
 assert.equal(save(app).state.nodeId,'a2-d01');
 assert.equal(app.get('choice-options').children.length,2);
 assert(!app.get('choice-options').children.some(button=>button.textContent.includes('辨識資料內容')));
 app.get('choice-options').children[1].click();await app.settle();
 assert(save(app).state.flags.privateCopyOutstanding);
 app.key('ArrowLeft');await app.settle();
 assert.equal(save(app).state.nodeId,'a2-d01');
 assert(!save(app).state.flags.privateCopyMade);
 app.get('choice-options').children[0].click();await app.settle();
 assert.equal(save(app).state.flags.securityScore,1);
 assert.equal(save(app).state.flags['action_a2-d01'],'ask');
 const again=createApp({storage:app.storage});again.get('continue-button').click();await again.settle();
 assert.equal(save(again).state.flags.securityScore,1);
});

test('第三幕正式評價及完整回顧可存讀，學完並最佳處置才能看到升職結局',async()=>{
 const app=createApp();await begin(app);
 for(let step=0;step<600&&app.get('ending').hidden;step++){
  await app.settle();
  if(!app.get('choice-panel').hidden)app.get('choice-options').children[0].click();
  else {
   const question=app.get('dialogue-text').children.find(child=>child.tag==='button');
   if(question)question.click();else app.next();
  }
 }
 await app.settle();
 assert(!app.get('ending').hidden);
 assert.equal(app.get('ending-title').textContent,'怡君・升職與新的責任');
 assert.equal(app.get('ending-overline').textContent,'A 路線完成');
 assert(app.get('ending-subtitle').textContent.includes('資深業務專員'));
 assert.equal(save(app).state.flags.assessment,'promoted');
 assert.equal(save(app).state.flags.securityScore,8);
 assert.equal(app.get('ending-summary').children.length,20);
 assert(app.get('ending-summary').children.at(-1).textContent.includes('下個月晉升資深業務專員'));
 const again=createApp({storage:app.storage});again.get('continue-button').click();await again.settle();
 assert.equal(again.get('ending-title').textContent,'怡君・升職與新的責任');
 assert.equal(save(again).state.flags.assessment,'promoted');
});

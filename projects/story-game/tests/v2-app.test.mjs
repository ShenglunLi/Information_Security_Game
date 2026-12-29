import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createApp as createHost} from './app-host.mjs';
import {v2Story as story} from './v2-fixture.mjs';
const createApp=options=>createHost({...options,story});
const require=createRequire(import.meta.url),engine=require('../src/engine.js').createEngine(story);
const key='before-the-rain-ends.v2.progress';
const save=app=>JSON.parse(app.storage.get(key));
async function to(app,predicate){for(let i=0;i<650;i++){await app.settle();if(predicate())return;if(!app.get('choice-panel').hidden)app.get('choice-options').children[0].click();else app.next();}throw Error('未到達目標');}
test('保留的 v2 路線從序章推進至第二章待續，不判假結局',async()=>{
 const app=createApp();app.get('start-button').click();await app.settle();assert.equal(save(app).state.nodeId,'v2-p-start-001');
 await to(app,()=>!app.get('ending').hidden);assert.equal(app.get('ending-title').textContent,'第二章・待續');assert.equal(app.get('ending-summary').children.length,3);assert(app.get('ending-record').textContent.includes('不作升遷'));
 app.get('ending-log').click();assert(app.get('log-dialog').open);app.get('log-close').click();app.get('replay-button').click();await app.settle();assert.equal(save(app).state.nodeId,'v2-p-start-001');
});
test('隱藏提問開啟不立即學習，提示設定保留且不影響進度',async()=>{
 const app=createApp();app.get('start-button').click();await to(app,()=>app.get('dialogue-text').children.some(x=>x.tag==='button'));
 const hub=save(app).state.nodeId;const button=app.get('dialogue-text').children.find(x=>x.tag==='button');button.click();await app.settle();assert(!save(app).state.flags.learned_C01);
 await to(app,()=>!!save(app).state.flags.learned_C01);assert.equal(save(app).state.nodeId,hub);
 app.key('Escape');app.get('interaction-hints').checked=true;for(const h of app.get('interaction-hints').events.change)h();assert.equal(app.storage.get('before-the-rain-ends.interaction-hints'),'true');
 const again=createApp({storage:app.storage});assert.equal(again.get('interaction-hints').checked,true);again.get('continue-button').click();await again.settle();assert(save(again).state.flags.learned_C01);
});
test('存讀及回溯還原好感，v2 不覆寫 v1 紀錄',async()=>{
 const old='original v1 saved data';const storage=new Map([['before-the-rain-ends.progress',old]]);const app=createApp({storage});assert(app.get('continue-button').disabled);app.get('start-button').click();
 await to(app,()=>!app.get('choice-panel').hidden);const before=save(app).state;app.get('choice-options').children[2].click();await app.settle();assert.equal(save(app).state.flags.affection_shuheng,1);
 const restored=createApp({storage});restored.get('continue-button').click();await restored.settle();assert.equal(save(restored).state.flags.affection_shuheng,1);restored.key('ArrowLeft');await restored.settle();assert.deepEqual(save(restored).state,before);
 restored.get('choice-options').children[0].click();await restored.settle();assert.equal(save(restored).state.flags.affection_shuheng,0);assert.equal(save(restored).state.flags.affection_yijun,1);assert.equal(storage.get('before-the-rain-ends.progress'),old);
});
test('損壞、版本錯誤及遭竄改進度停用繼續，儲存受阻仍可暫存遊玩',async()=>{
 const tampered=engine.start();tampered.flags.affection_yijun=9;
 for(const raw of ['bad',JSON.stringify({version:'v2-01',state:engine.start()}),JSON.stringify({version:story.version,state:tampered})])assert(createApp({storage:new Map([[key,raw]])}).get('continue-button').disabled);
 const app=createApp({blocked:true});app.get('start-button').click();await app.settle();app.next();await app.settle();const text=app.get('dialogue-text').textContent;app.key('Escape');assert(!app.get('continue-button').disabled);app.get('continue-button').click();await app.settle();assert.equal(app.get('dialogue-text').textContent,text);
});
test('Ctrl 在提問與選項停止，Log 開啟時不推進',async()=>{
 const app=createApp();app.get('start-button').click();await to(app,()=>app.get('dialogue-text').children.some(x=>x.tag==='button'));const before=save(app).state.nodeId;app.key('Control');app.skipTick();await app.settle();assert.equal(save(app).state.nodeId,before);app.release();
 app.get('log-button').click();app.key('ArrowRight');assert.equal(save(app).state.nodeId,before);app.key('Escape');assert(!app.get('log-dialog').open);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createApp} from './app-host.mjs';
const require=createRequire(import.meta.url);
const story=require('../src/story.js');
const engine=require('../src/engine.js').createEngine(story);
const {catalog,storageKey,createCollection,askedTopics,badgeSvg}=require('../src/achievements.js');
const progressKey=story.saveKey;
const local=map=>({getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value)});
function complete(best){
 let state=engine.start();
 for(let i=0;i<600;i++){
  const node=engine.node(state);if(node.type==='end')return state;
  state=engine.advance(state,node.type==='choice'?0:best&&node.interactions?0:undefined);
 }
 throw Error('未結束');
}
const normal=complete(false),best=complete(true);

test('八格稱號：一般完成取得一枚，最佳同時取得兩枚，重玩與較差結果不覆寫收藏',()=>{
 const map=new Map(),collection=createCollection(story,engine,local(map));
 assert.equal(catalog.length,8);assert.equal(new Set(catalog.map(item=>item.id)).size,8);
 assert.equal(collection.list().filter(item=>item.record).length,0);
 assert.deepEqual(collection.award(engine.start()),[]);
 assert.deepEqual(collection.award(normal,'2026-12-26T01:00:00.000Z'),['A-pass']);
 const first=map.get(storageKey);
 assert.deepEqual(collection.award(normal),[]);assert.equal(map.get(storageKey),first);
 assert.deepEqual(collection.award(best,'2026-12-26T02:00:00.000Z'),['A-best']);
 assert.deepEqual(collection.award(normal),[]);
 const again=createCollection(story,engine,local(map));
 assert.equal(again.list().filter(item=>item.record).length,2);
 assert.equal(again.get('A-pass').earnedAt,'2026-12-26T01:00:00.000Z');
 assert.equal(again.stateFor('A-pass').flags.assessment,'retained');
 assert.equal(again.stateFor('A-best').flags.assessment,'promoted');
 assert(again.list().filter(item=>item.route!=='A').every(item=>!item.record));
});

test('成就必須有完整可重播路徑：偽造最佳、未完成、錯誤選項與未開放路線均不解鎖',()=>{
 const seed=new Map(),collection=createCollection(story,engine,local(seed));collection.award(normal);
 const valid=JSON.parse(seed.get(storageKey)).records[0];
 const variants=[{...valid,id:'A-best'},{...valid,id:'B-pass'}, {...valid,receipt:{...valid.receipt,steps:[]}}, {...valid,receipt:{...valid.receipt,steps:valid.receipt.steps.map((item,index)=>index===0?{...item,nodeId:'missing'}:item)}}];
 for(const record of variants){
  const map=new Map([[storageKey,JSON.stringify({version:1,records:[record]})]]);
  const loaded=createCollection(story,engine,local(map));assert.equal(loaded.list().filter(item=>item.record).length,0);assert(loaded.warning());
 }
 const map=new Map([[storageKey,'broken']]);assert.equal(createCollection(story,engine,local(map)).list().filter(item=>item.record).length,0);
 const blocked=createCollection(story,engine,{getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}});
 assert.deepEqual(blocked.award(best),['A-pass','A-best']);assert.equal(blocked.list().filter(item=>item.record).length,2);assert(blocked.warning().includes('無法儲存'));
});

test('提問與讀完分開判定，回溯會還原實際提問紀錄；各路線勳章不同',()=>{
 let state=engine.start();while(!engine.node(state).interactions)state=engine.advance(state);
 const hub=state;state=engine.advance(state,0);
 assert(askedTopics(state,story).has('D01'));assert(!state.flags.learned_D01);
 assert(!askedTopics(engine.back(state),story).has('D01'));assert.deepEqual(engine.back(state),hub);
 assert.equal(new Set(catalog.map(item=>badgeSvg(item.route,item.tier))).size,8);
 assert(badgeSvg('A','pass',true).includes('M43 42'));
});

test('首頁成就頁有八格盾牌問號，檢視與返回不建立或覆寫遊戲進度',async()=>{
 const app=createApp();app.get('achievements-button').click();
 assert(!app.get('achievements-page').hidden);assert(app.get('game').classList.has('has-results-overlay'));
 assert.equal(app.get('achievement-grid').children.length,8);
 assert(app.get('achievement-grid').children.every(button=>button.disabled));
 assert(app.get('achievement-grid').children.every(button=>button.children.find(item=>item.tag==='img').alt.includes('問號')));
 assert.equal(app.get('achievement-count').textContent,'0／8 個稱號');
 assert(!app.storage.has(progressKey));app.key('Escape');await app.settle();assert(app.get('achievements-page').hidden);assert(!app.get('title-screen').hidden);
 assert(!app.storage.has(progressKey));
});

test('既有完成進度可補領；收藏證書、暱稱與截圖模式不改進度，返回原收藏頁',async()=>{
 const raw=JSON.stringify({version:story.version,state:normal});
 const storage=new Map([[progressKey,raw]]),app=createApp({storage});
 app.get('achievements-button').click();
 assert.equal(app.get('achievement-count').textContent,'1／8 個稱號');
 app.get('achievement-grid').children[0].click();
 assert(!app.get('certificate-page').hidden);assert.equal(app.get('certificate-title').textContent,'資安學習者');
 app.get('certificate-nickname').value='勝倫';for(const handler of app.get('certificate-nickname').events.input)handler();
 assert.equal(app.get('certificate-player').textContent,'勝倫');
 app.get('certificate-capture').click();assert(app.get('certificate-page').classList.has('capture-mode'));
 app.key('Escape');assert(!app.get('certificate-page').classList.has('capture-mode'));assert(!app.get('certificate-page').hidden);
 app.key('Escape');assert(app.get('certificate-page').hidden);assert(!app.get('achievements-page').hidden);
 app.get('achievement-close').click();await app.settle();assert(!app.get('title-screen').hidden);
 assert.equal(storage.get(progressKey),raw);assert(!storage.get(storageKey).includes('勝倫'));
 const again=createApp({storage});again.get('achievements-button').click();assert.equal(again.get('achievement-count').textContent,'1／8 個稱號');
});

test('正式成果使用實際紀錄，最佳證書與兩枚稱號可存讀，重開新遊戲不清除',async()=>{
 const storage=new Map([[progressKey,JSON.stringify({version:story.version,state:best})]]),app=createApp({storage});
 app.get('continue-button').click();await app.settle();
 assert(app.get('game').classList.has('is-results'));assert(!app.get('learning-report').hidden);assert(app.get('legacy-ending').hidden);
 assert(app.get('learning-report').textContent.includes('✓主動提問'));assert(!app.get('learning-report').textContent.includes('範例'));
 app.get('report-certificate').click();assert.equal(app.get('certificate-title').textContent,'資安小尖兵');
 assert.equal(app.get('certificate-subtitle').textContent,'觀念清楚的第一線人員');assert(app.get('certificate-result').textContent.includes('最佳處置 8／8'));
 app.get('certificate-close').click();assert(app.get('certificate-page').hidden);assert(app.get('game').classList.has('is-results'));
 const awards=storage.get(storageKey);app.get('replay-button').click();await app.settle();app.get('role-confirm').click();await app.settle();
 assert.equal(storage.get(storageKey),awards);assert.equal(JSON.parse(storage.get(progressKey)).state.history.length,0);
 app.key('Escape');await app.settle();app.get('achievements-button').click();assert.equal(app.get('achievement-count').textContent,'2／8 個稱號');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createAppServer} from '../server.mjs';
const require=createRequire(import.meta.url), story=require('../src/story.js'), engine=require('../src/engine.js').createEngine(story);
function run(picks=[0,0,0,0],learn=false,start=story.starts[0]){
 let state=engine.start(start),choices=0;const visited=[];
 for(let i=0;i<1200;i++){
  const n=engine.node(state);visited.push(n.id);
  if(n.type==='end')return {state,visited};
  const topic=learn&&n.interactions?.findIndex(t=>!state.flags[t.completedFlag]);
  state=engine.advance(state,n.type==='choice'?picks[choices++]??0:Number.isInteger(topic)&&topic>=0?topic:undefined);
 }
 throw Error('流程未結束');
}
test('v2 主稿同步可重現，v1 封存逐檔相符',async()=>{
 const before=await readFile(new URL('../src/story-scenes.js',import.meta.url));
 execFileSync(process.execPath,['scripts/build-story-content.cjs']);
 assert.deepEqual(await readFile(new URL('../src/story-scenes.js',import.meta.url)),before);
 const inv=JSON.parse(await readFile(new URL('../archive/v1/inventory.json',import.meta.url)));
 for(const f of inv.files){const buf=await readFile(new URL('../archive/v1/'+f.file,import.meta.url));assert.equal(createHash('sha256').update(buf).digest('hex'),f.sha256,f.file);}
 assert.equal(story.version,'v2-02');assert.equal(story.starts.length,3);
});
test('所有節點、提問文字、主稿文字與素材有效',async()=>{
 const source=await readFile(new URL('../docs/story/v2/完整腳本.md',import.meta.url),'utf8');
 for(const file of Object.values(story.assets))await access(new URL('../'+file,import.meta.url));
 for(const n of Object.values(story.nodes)){
  assert(story.chapters[n.chapter]);if(n.character)assert(story.characterNames[n.character]);
  if(n.type!=='end'&&n.type!=='choice')assert(story.nodes[n.next],n.id);
  if(n.type==='line'){assert(source.includes(n.text));assert(n.text.length<=64);assert(!/[\n\\]/.test(n.text));}
  for(const q of n.interactions||[]){assert(n.text.includes(q.label));assert(story.nodes[q.next]);assert(q.completedFlag.startsWith('learned_'));}
  for(const c of n.choices||[]){assert(story.nodes[c.next]);assert.equal(Object.values(c.add)[0],1);}
 }
 assert(!source.includes('陳月琴'));assert(!source.includes('早餐店'));
});
test('256 種交流組合在略過／完成提問下皆可結束，好感獨立且知識不靠戀愛取得',()=>{
 for(let mask=0;mask<256;mask++)for(const learn of [false,true]){
  const picks=[0,1,2,3].map(i=>(mask>>(i*2))&3);const {state,visited}=run(picks,learn);
  assert.equal(state.nodeId,'v2-preview-end');
  const names=['yijun','yinghe','shuheng','zhiyuan'];for(let i=0;i<4;i++)assert.equal(state.flags['affection_'+names[i]],picks.filter(x=>x===i).length);
  assert.equal(state.flags.securityScore,0);assert.equal(state.flags.lastClose,names[picks[3]]);
  assert.equal(Object.keys(state.flags).filter(k=>k.startsWith('learned_')).length,learn?22:0);
  assert(!visited.some(id=>/act[3456]|ending[123]/.test(id)));
 }
});
test('提問最後一段推進才記錄，回溯還原，重遇已學主題不灌入其他知識',()=>{
 let state=engine.start();while(!engine.node(state).interactions)state=engine.advance(state);
 const hub=state,item=engine.node(state).interactions[0];state=engine.advance(state,0);assert(!state.flags[item.completedFlag]);
 while(engine.node(state).next!==hub.nodeId){assert(!state.flags[item.completedFlag]);state=engine.advance(state);}
 const last=state;state=engine.advance(state);assert(state.flags[item.completedFlag]);assert.deepEqual(engine.back(state),last);
 while(state.history.length>hub.history.length)state=engine.back(state);assert.deepEqual(state,hub);
 const skipped=run();assert(!['D03','D04','E01','E02'].some(id=>skipped.state.flags['learned_'+id]));
});
test('好感、提問及歷史可存讀／還原，竄改資料被拒絕，改選不刷好感',()=>{
 let state=engine.start();while(engine.node(state).type!=='choice')state=engine.advance(state);
 const before=state;const after=engine.advance(state,0);assert.equal(after.flags.affection_yijun,1);assert.deepEqual(engine.back(after),before);
 const other=engine.advance(engine.back(after),2);assert.equal(other.flags.affection_yijun,0);assert.equal(other.flags.affection_shuheng,1);
 assert.deepEqual(engine.restore(other),other);assert.deepEqual(engine.restore(run([3,2,1,0],true).state),run([3,2,1,0],true).state);
 const bad=structuredClone(other);bad.flags.affection_yijun=99;assert.throws(()=>engine.restore(bad));
 assert.deepEqual(engine.start().flags,story.initialFlags);
});
test('Log 只保留當章與實際路線，三個測試起點各自可結束',()=>{
 for(const start of story.starts){const {state}=run([0,0,0,0],true,start);assert.equal(state.nodeId,'v2-preview-end');assert(engine.log(state).every(x=>!x.text?.includes('父親留下的手錶')));}
 let state=engine.start();const first=engine.log(state);assert.equal(first.length,1);assert.equal(first[0].speaker,'');
 while(engine.node(state).type!=='choice')state=engine.advance(state);state=engine.advance(state,1);assert(engine.log(state).some(x=>x.choiceLabel));
});
test('HTTP 主系統、程式與所有新人物圖片正常載入，封存不對外暴露',async t=>{
 const server=createAppServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));t.after(()=>new Promise(r=>{server.close(r);server.closeAllConnections();}));
 const base='http://127.0.0.1:'+server.address().port;
 for(const file of ['/','/src/story.js','/src/story-scenes.js','/src/engine.js','/src/app.js','/styles/game.css',...Object.values(story.assets).map(x=>'/'+x)])assert.equal((await fetch(base+file,{method:'HEAD'})).status,200,file);
 for(const file of ['/archive/v1/index.html','/package.json','/assets/%2e%2e%2fpackage.json'])assert.equal((await fetch(base+file)).status,404);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFile,access} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';

const require=createRequire(import.meta.url);
const story=require('../src/story.js');
const engine=require('../src/engine.js').createEngine(story);
const ids=['D01','D03','B03','C04','D04','E02','H01','B02'];

function run(mask=0, choose=()=>0){
 let state=engine.start();
 for(let step=0;step<600;step++){
  const node=engine.node(state);
  if(node.type==='end')return state;
  const index=node.interactions?.findIndex(item=>!state.flags[item.completedFlag] && (mask & 1<<ids.indexOf(item.completedFlag.slice(8))));
  state=engine.advance(state,node.type==='choice'?choose(node,state):index>=0?index:undefined);
 }
 throw Error('怡君第一幕未結束');
}

test('v3 主稿與載入資料同步，角色選擇只開放怡君，無序幕或好感分流',async()=>{
 const before=await readFile(new URL('../src/story-scenes.js',import.meta.url));
 execFileSync(process.execPath,['scripts/build-story-content.cjs']);
 assert.deepEqual(await readFile(new URL('../src/story-scenes.js',import.meta.url)),before);
 assert.equal(story.version,'v3-04');
 assert.deepEqual(story.starts,['v3-a-act1-start']);
 assert.equal(story.roles.length,4);
 assert.deepEqual(story.roles.filter(role=>role.available).map(role=>role.id),['A']);
 assert.equal(story.roles[0].name,'陳怡君');
 assert.equal(story.roles[0].job,'第一線保險經紀業務');
 assert(story.roles[0].description.includes('到職第一年'));
 assert.deepEqual(story.roles.map(role=>role.name),['陳怡君','沈知遠','許映禾','葉書衡']);
 assert.deepEqual(story.roles.map(role=>story.assets[role.portrait].split('/').pop()),['yijun_03_talk_gentle_v02.png','zhiyuan_01_phone_smile_v03.png','yinghe_03_talk_composed_v02.png','shuheng_01_folder_smile_v02.png']);
 assert.deepEqual(Object.keys(story.chapters),['act1','act2','act3']);
 assert.deepEqual(Object.keys(story.topics),ids);
 assert(!Object.values(story.nodes).some(node=>node.chapter==='act1'&&node.type==='choice' || node.chapter==='prologue'));
 assert(!Object.keys(story.initialFlags).some(key=>key.startsWith('affection_')));
 for(const asset of Object.values(story.assets)) await access(new URL('../'+asset,import.meta.url));
});

test('八個入口均以問句結束，知識分段不超長，角色台詞不提介面操作',async()=>{
 const source=await readFile(new URL('../docs/story/v3/完整腳本.md',import.meta.url),'utf8');
 let hubs=0;
 for(const node of Object.values(story.nodes)){
  if(node.type==='choice'){for(const choice of node.choices)assert(story.nodes[choice.next],node.id);}else if(node.type!=='end') assert(story.nodes[node.next],node.id);
  if(node.type!=='line')continue;
  assert(source.includes(node.text));
  assert(node.text.length<=64,node.id);
  assert(!/[\n\\]/.test(node.text));
  if(node.speaker && node.role!=='內心獨白')assert(!/點選|點開提問|互動提示|Tab|回溯|按空白鍵|知識入口/.test(node.text),node.text);
  assert.notEqual(node.character,'yijun','怡君第一人稱保留對面映禾立繪');
  if(node.role==='內心獨白')assert.equal(node.speaker,'陳怡君');
  for(const item of node.interactions||[]){
   hubs++;
   assert(node.text.endsWith('？'));
   assert(node.text.includes(item.label));
   assert(story.nodes[item.next]);
  }
 }
 assert.equal(hubs,8);
 assert(source.includes('在我講解的過程中，有不懂的地方就盡量提問，不用客氣。'));
});

test('八項知識全部256種學習組合均可結束，略過不補發，依實際行動完成考核',()=>{
 for(let mask=0;mask<256;mask++){
  const state=run(mask);
  assert.equal(state.nodeId,'v3-a-end');
  assert.equal(state.flags.roleId,'A');
  assert.equal(story.outcome(state.flags).actions.length,8);
  assert.equal(state.flags.securityScore,story.outcome(state.flags).actions.filter(a=>a.selected.safe).length);
  for(const [i,id] of ids.entries())assert.equal(!!state.flags['learned_'+id],!!(mask&1<<i),id);
  assert.equal(story.review(state.flags).length,20);
  assert.equal(state.flags.assessment,mask===255?'promoted':'retained');
  assert.equal(state.flags.reportRequired,mask!==255);
 }
});

test('學習最後一段後才完成，回溯可重建混合閱讀狀態，存檔不接受偽造紀錄',()=>{
 let state=engine.start();
 while(!engine.node(state).interactions)state=engine.advance(state);
 const hub=state;
 const portrait=engine.node(hub).character;
 state=engine.advance(state,0);
 assert(!state.flags.learned_D01);
 while(engine.node(state).next!==hub.nodeId){assert(!state.flags.learned_D01);state=engine.advance(state);}
 assert(!state.flags.learned_D01);
 const last=state;
 state=engine.advance(state);
 assert(state.flags.learned_D01);
 assert.equal(engine.node(state).character,'yinghe');
 assert.equal(portrait,'yingheExplain');
 assert.deepEqual(engine.back(state),last);
 while(state.history.length>hub.history.length)state=engine.back(state);
 assert.deepEqual(state,hub);
 const finished=run(0b10101010);
 assert.deepEqual(engine.restore(JSON.parse(JSON.stringify(finished))),finished);
 const forged=structuredClone(finished);forged.flags.learned_D01=true;
 assert.throws(()=>engine.restore(forged));
 assert.throws(()=>engine.start('v2-p-start'));
 assert(engine.log(finished).every(entry=>!entry.text?.includes('林以澄')));
});

function pickById(overrides={}){
 return node=>{
  const index=node.choices.findIndex(option=>option.id===(overrides[node.id]||story.decisions[node.id].options.find(item=>item.best).id));
  assert(index>=0,'方案應已解鎖：'+node.id);
  return index;
 };
}

test('八項完整學習逐項解鎖，最佳路徑保留八分與受控風險，主管讀完才記錄升遷',()=>{
 const finished=run(255,pickById());
 const result=story.outcome(finished.flags);
 assert.equal(result.score,8);
 assert(result.allBest&&result.riskControlled&&result.readyForAssessment);
 assert.deepEqual(result.pending,[]);
 assert.deepEqual(result.risk,{confidentiality:0,integrity:0,availability:0});
 assert(!story.anyRisk(finished.flags));
 assert.equal(finished.flags.assessment,'promoted');
 assert.equal(engine.node(finished).ending,'promoted');
 assert(!finished.flags.reportRequired);
 assert.deepEqual(engine.restore(structuredClone(finished)),finished);
 for(let mask=0;mask<256;mask++)run(mask,(node,state)=>{
  const decision=story.decisions[node.id];
  for(const option of decision.options){
   const available=option.requires.every(id=>state.flags['learned_'+id]);
   assert.equal(node.choices.some(choice=>choice.id===option.id),available);
  }
  return 0;
 });
});

test('早期完整通報只補救當時的風險，後續揭露不被自動清除',()=>{
 const early=run(255,pickById({'a2-d01':'private','a2-d03':'send','a2-b02':'login'}));
 assert(early.flags.privateCopyMade&&early.flags.privateCopyRemoved);
 assert(early.flags.familyDisclosureMade&&early.flags.familyReceiptFollowedUp);
 assert(early.flags.credentialsEntered&&early.flags.accountContained);
 assert(!early.flags.privateCopyOutstanding&&!early.flags.familyFollowupOutstanding&&!early.flags.accountOutstanding);
 assert.equal(story.outcome(early.flags).risk.confidentiality,1);
 assert(!story.outcome(early.flags).allBest);
 const late=run(255,pickById({'a2-b03':'follow','a2-d04':'provide','a2-e02':'link'}));
 assert(late.flags.reportComplete);
 assert(late.flags.impersonationOutstanding&&late.flags.purposeOutstanding&&late.flags.shareOutstanding);
 assert.equal(story.outcome(late.flags).risk.confidentiality,2);
 assert(!story.outcome(late.flags).riskControlled);
});

test('驗證未處理時交付留草稿，不虛構發布或讀取；只開連結亦不等同帳密外洩',()=>{
 const draft=run(255,pickById({'a2-c04':'code','a2-e02':'link'}));
 assert(draft.flags.publicShareConfigured&&draft.flags.deliveryPending&&draft.flags.accountOutstanding);
 assert(!draft.flags.publicShareMade&&!draft.flags.shareOutstanding&&!draft.flags.deliveryMade);
 assert(story.outcome(draft.flags).pending.some(item=>item.includes('安全交付')));
 const opened=run(255,pickById({'a2-b02':'open'}));
 assert(opened.flags.linkOpened&&!opened.flags.credentialsEntered);
 assert(!opened.flags.accountOutstanding);
 assert(story.review(opened.flags).some(entry=>entry.impact.includes('沒有記錄輸入帳密')));
 const general=run(0);
 assert(general.flags.securityScore>0);
 assert(!story.outcome(general.flags).allBest);
 assert(!story.outcome(general.flags).readyForAssessment);
});

test('決策回溯與重選還原積分、風險及行動，偽造解鎖選項無法載入',()=>{
 let state=engine.start();
 while(engine.node(state).type!=='choice')state=engine.advance(state);
 const before=state;
 assert(!engine.node(state).choices.some(choice=>choice.id==='protected'));
 state=engine.advance(state,engine.node(state).choices.findIndex(choice=>choice.id==='private'));
 assert(state.flags.privateCopyOutstanding);
 assert.deepEqual(engine.back(state),before);
 state=engine.advance(engine.back(state),0);
 assert.equal(state.flags.securityScore,1);
 assert(!state.flags.privateCopyMade);
 assert.equal(state.flags['action_a2-d01'],'ask');
 assert.deepEqual(engine.restore(structuredClone(state)),state);
 const forged=structuredClone(state);
 forged.history.at(-1).choiceLabel=story.decisions['a2-d01'].options.find(option=>option.best).label;
 assert.throws(()=>engine.restore(forged));
 const altered=structuredClone(state);altered.flags.securityScore=8;
 assert.throws(()=>engine.restore(altered));
});

test('舊版第一幕結束進度完成驗證後接到第二幕，學習與歷史不補發',()=>{
 const legacyNodes=Object.fromEntries(Object.entries(story.nodes).filter(([,node])=>node.chapter==='act1').map(([id,node])=>[id,{...node}]));
 legacyNodes['v3-preview-end']={id:'v3-preview-end',type:'end',chapter:'act1',ending:'preview'};
 for(const node of Object.values(legacyNodes))if(node.next&&!legacyNodes[node.next])node.next='v3-preview-end';
 const legacy=require('../src/engine.js').createEngine({...story,nodes:legacyNodes});
 let saved=legacy.start();
 for(let i=0;i<400&&legacy.node(saved).type!=='end';i++){
  const node=legacy.node(saved);
  saved=legacy.advance(saved,node.interactions&&node.interactions[0].completedFlag==='learned_D01'?0:undefined);
 }
 assert.equal(saved.nodeId,'v3-preview-end');
 for(const version of ['v3-01','v3-02']){
  const migrated=engine.restoreVersioned(structuredClone(saved),version);
  assert.equal(engine.node(migrated).chapter,'act2');
  assert(migrated.flags.learned_D01);
  assert.equal(Object.keys(migrated.flags).filter(key=>key.startsWith('learned_')).length,1);
  assert.deepEqual(migrated.history,saved.history);
  assert.deepEqual(engine.restore(migrated),migrated);
 }
 const forged=structuredClone(saved);forged.flags.learned_D03=true;
 assert.throws(()=>engine.restoreVersioned(forged,'v3-02'));
});

function finishFrom(initial, runner=engine){
 let state=initial;
 for(let step=0;step<600&&runner.node(state).type!=='end';step++)state=runner.advance(state,runner.node(state).type==='choice'?0:undefined);
 assert.equal(runner.node(state).type,'end');
 return state;
}

test('第三幕依八項選擇個別回饋；八分但非全程最佳仍維持現職',()=>{
 const safeIncomplete=run(255,pickById({'a2-d01':'ask'}));
 assert.equal(safeIncomplete.flags.securityScore,8);
 assert.equal(story.outcome(safeIncomplete.flags).pending.length,0);
 assert.equal(story.outcome(safeIncomplete.flags).risk.confidentiality,0);
 assert.equal(safeIncomplete.flags.assessment,'retained');
 assert(safeIncomplete.flags.reportRequired);
 assert(engine.log(safeIncomplete).some(entry=>entry.text.includes('後來妳跟映禾完成了歸檔')));
 assert(!engine.log(safeIncomplete).some(entry=>entry.text.includes('我核定妳晉升')));
 for(const decision of Object.values(story.decisions))for(const option of decision.options){
  const state=run(255,pickById({[decision.id]:option.id}));
  assert.equal(state.flags.assessment,option.best?'promoted':'retained',decision.id+'/'+option.id);
  assert.equal(state.flags.reportRequired,!option.best);
  assert.equal(engine.node(state).ending,state.flags.assessment);
  const logs=engine.log(state).map(entry=>entry.text).join('');
  assert(logs.includes(option.best?'我核定妳晉升':'明天下班前繳交檢討報告'));
  assert(!logs.includes(option.best?'我決定讓妳維持現職':'我核定妳晉升'));
 }
 const repaired=run(255,pickById({'a2-d01':'private','a2-d03':'send','a2-b02':'login'}));
 const repairedText=engine.log(repaired).map(entry=>entry.text).join('');
 assert(repairedText.includes('這項補救要肯定')&&repairedText.includes('停止使用與轉傳'));
 assert(!repairedText.includes('副本還需要依流程處理'));
 assert.equal(repaired.flags.assessment,'retained');
 const draft=run(255,pickById({'a2-c04':'code','a2-e02':'link'}));
 const draftText=engine.log(draft).map(entry=>entry.text).join('');
 assert(draftText.includes('未發布草稿')&&draftText.includes('共用範圍也要先修正'));
 assert(!draftText.includes('這個連結已送出'));
 assert(draft.flags.accountOutstanding&&draft.flags.deliveryPending);
});

test('主管評價讀完才記錄，回溯至第二幕改選會重新計算評價與待辦',()=>{
 const finished=run(255,pickById());
 let state=finished;
 while(!engine.node(state).set?.assessment)state=engine.back(state);
 const verdict=state;
 assert.equal(engine.node(verdict).set.assessment,'promoted');
 assert(!verdict.flags.assessment);
 state=engine.advance(verdict);
 assert.equal(state.flags.assessment,'promoted');
 assert.deepEqual(engine.back(state),verdict);
 const forged=structuredClone(finished);forged.flags.assessment='retained';
 assert.throws(()=>engine.restore(forged));
 state=finished;
 while(state.nodeId!=='a2-e02')state=engine.back(state);
 assert(!state.flags.assessment);
 state=engine.advance(state,engine.node(state).choices.findIndex(option=>option.id==='link'));
 const revised=finishFrom(state);
 assert.equal(revised.flags.assessment,'retained');
 assert.equal(revised.flags.securityScore,7);
 assert(revised.flags.publicShareMade&&revised.flags.shareOutstanding);
 assert.deepEqual(engine.restore(structuredClone(revised)),revised);
});

test('v3-03 第二幕幕中與幕末存檔通過舊圖驗證，可接第三幕且不預先給評價',()=>{
 const legacyNodes=Object.fromEntries(Object.entries(story.nodes).filter(([,node])=>['act1','act2'].includes(node.chapter)).map(([id,node])=>[id,{...node}]));
 legacyNodes['v3-preview-end']={id:'v3-preview-end',type:'end',chapter:'act2',ending:'preview'};
 for(const node of Object.values(legacyNodes))if(node.next&&!legacyNodes[node.next])node.next='v3-preview-end';
 const legacy=require('../src/engine.js').createEngine({...story,nodes:legacyNodes});
 for(const learn of [false,true]){
  let saved=legacy.start(),middle;
  for(let step=0;step<500&&legacy.node(saved).type!=='end';step++){
   const node=legacy.node(saved);
   if(node.id==='a2-c04')middle=structuredClone(saved);
   saved=legacy.advance(saved,node.type==='choice'?0:learn&&node.interactions?0:undefined);
  }
  assert.equal(saved.nodeId,'v3-preview-end');
  const migrated=engine.restoreVersioned(saved,'v3-03');
  assert.equal(engine.node(migrated).chapter,'act3');
  assert.deepEqual(migrated.flags,saved.flags);
  assert.deepEqual(migrated.history,saved.history);
  assert(!migrated.flags.assessment);
  assert.deepEqual(engine.restoreVersioned(middle,'v3-03'),middle);
  assert.equal(finishFrom(migrated).flags.assessment,learn?'promoted':'retained');
  const tampered=structuredClone(saved);tampered.flags.assessment='promoted';
  assert.throws(()=>engine.restoreVersioned(tampered,'v3-03'));
 }
});

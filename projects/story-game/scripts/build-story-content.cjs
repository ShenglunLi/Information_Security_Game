// Compile an editable manuscript into browser/CommonJS story data.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function compile(version = 'v3') {
if (!['v2','v3'].includes(version)) throw Error('未知故事版本');
const source = fs.readFileSync(path.join(root, `docs/story/${version}/完整腳本.md`), 'utf8').replace(/^\uFEFF/, '');
const protagonist = version === 'v3' ? '怡君' : '以澄';
const assets = {
 station:'assets/backgrounds/bg_prologue_station_rain_morning_v04.png',
 office:'assets/backgrounds/bg_act01_office_morning_v01.png',
 evening:'assets/backgrounds/bg-act05-office-evening-v01.png',
 meeting:'assets/backgrounds/bg_ending03_meeting_room_empty_v01.png',
 bus:'assets/backgrounds/bg_act04_bus_rain_afternoon_v02.png',
 arcade:'assets/backgrounds/bg_act04_arcade_rain_afternoon_v01.png',
 yijunTowel:'assets/characters/chen_yijun/yijun_act01_welcome_v03.png',
 yijun:'assets/characters/chen_yijun/yijun_03_talk_gentle_v01.png',
 yinghe:'assets/characters/xu_yinghe/yinghe_03_talk_composed_v01.png',
 yingheExplain:'assets/characters/xu_yinghe/yinghe_01_explain_v01.png',
 mingda:'assets/characters/zhou_mingda/mingda_01_mug_smile_v01.png',
 shuheng:'assets/characters/ye_shuheng/shuheng_01_folder_smile_v01.png',
 zhiyuan:'assets/characters/shen_zhiyuan/zhiyuan_01_phone_smile_v02.png',
 rongchang:'assets/characters/chen_rongchang/rongchang_01_folder_smile_v01.png'
};
const names={yijun:'陳怡君',yinghe:'許映禾',mingda:'周明達',shuheng:'葉書衡',zhiyuan:'沈知遠',rongchang:'陳榮昌',yijunTowel:'陳怡君',yingheExplain:'許映禾'};
const aliases={'以澄':'林以澄','怡君':'陳怡君','映禾':'許映禾','明達':'周明達','書衡':'葉書衡','知遠':'沈知遠','榮昌':'陳榮昌','品安（電話）':'陳品安','映禾（電話）':'許映禾','榮昌（電話）':'陳榮昌','明達（電話）':'周明達','來電者（電話）':'來電者'};
const portraits={'怡君':'yijun','映禾':'yinghe','明達':'mingda','書衡':'shuheng','知遠':'zhiyuan','榮昌':'rongchang'};
const chapters=version === 'v3' ? {
 act1:{name:'第一幕',number:'ACT 01',title:'映禾的流程表',location:'晴川保經小會議室 · 上午',background:'meeting',start:'v3-a-act1-start'},
 act2:{name:'第二幕',number:'ACT 02',title:'今天可以處理好嗎？',location:'晴川保經辦公室 · 上午',background:'office',start:'v3-a-act2-start',interlude:{elapsed:'隔天上午',place:'晴川保經辦公室'}},
 act3:{name:'第三幕',number:'ACT 03',title:'把責任接起來',location:'晴川保經小會議室 · 上午',background:'meeting',start:'v3-a-act3-start',interlude:{elapsed:'隔天上午',place:'晴川保經小會議室'}}
} : {
 prologue:{name:'序章',number:'PROLOGUE',title:'那些交到手上的明天',location:'車站月台 · 清晨',background:'station',start:'v2-p-start'},
 chapter1:{name:'第一章',number:'CHAPTER 01',title:'同一張桌子的不同位置',location:'晴川保經 · 上午',background:'office',start:'v2-c1-start',interlude:{elapsed:'三年後',place:'晴川保經辦公室'}},
 chapter2:{name:'第二章',number:'CHAPTER 02',title:'可以慢慢問的事',location:'晴川保經 · 第二週',background:'office',start:'v2-c2-start',interlude:{elapsed:'到職第二週',place:'晴川保經辦公室'}}
};
const nodes={}, topics={}, decisions={};
const conditionStack=[];
let condition={};
let portraitOverrides={};
let scene,chapter,background,location,portrait,count=0,pending=[],ask=null,choice=null,option=null,lastMain=null;
function id(){return scene+'-'+String(++count).padStart(3,'0');}
function add(node, incoming=pending){if(nodes[node.id])throw Error('重複節點 '+node.id);for(const tail of incoming)nodes[tail].next=node.id;nodes[node.id]=node;}
for(const [index,raw] of source.split(/\r?\n/).entries()){
 const line=raw.trim();if(!line||line.startsWith('#')||line.startsWith('>'))continue;
 const fail=message=>{throw Error('腳本第 '+(index+1)+' 行：'+message);};
 if(line.startsWith('場景：')){
  if(ask||choice||conditionStack.length)fail('場景不能出現在未結束的提問／選擇／條件內');
  [scene,chapter,background,location]=line.slice(3).split('|');if(!chapters[chapter]||!assets[background])fail('未知章節或背景');
  portraitOverrides={};portrait=undefined;count=0;const n={id:scene,type:'scene',chapter,background,location};add(n);pending=[scene];lastMain=null;continue;
 }
 if(line.startsWith('立繪：')){
  if(ask||choice)fail('立繪指示須放在共通場景');
  const [who,asset]=line.slice(3).split('|');
  if(!portraits[who]||names[asset]!==aliases[who])fail('立繪與角色不符');
  portraitOverrides[who]=asset;
  if(portrait&&names[portrait]===aliases[who])portrait=asset;
  continue;
 }
 if(line.startsWith('條件開始：')){
  if(version!=='v3'||ask||choice)fail('條件只能用於 v3 共通對話');
  let when;try{when=JSON.parse(line.slice(5));}catch{fail('條件 JSON 無效');}
  if(!when||Array.isArray(when)||typeof when!=='object'||Object.values(when).some(value=>!['boolean','string','number'].includes(typeof value)))fail('條件值須為基本型別');
  conditionStack.push({condition,portrait});condition={...condition,...when};continue;
 }
 if(line==='條件結束'){
  if(!conditionStack.length)fail('沒有對應的條件開始');
  ({condition,portrait}=conditionStack.pop());continue;
 }
 if(line.startsWith('評價紀錄：')){
  if(version!=='v3'||chapter!=='act3'||ask||choice||!lastMain||nodes[lastMain].type!=='line')fail('評價紀錄須接在第三幕共通或條件台詞後');
  const result=line.slice(5);
  if(!['promoted','retained'].includes(result)||condition.canPromote!==(result==='promoted'))fail('評價紀錄須與升遷條件一致');
  nodes[lastMain].set={assessment:result,reportRequired:result==='retained'};continue;
 }
 if(line.startsWith('決策開始：')){
  if(version!=='v3'||ask||choice||conditionStack.length||!scene)fail('決策位置錯誤');
  const [key,knowledge,text]=line.slice(5).split('|');
  if(!key||!topics[knowledge]||!text||text.length>64)fail('決策須對應已提供的知識且題目不可過長');
  if(decisions[key])fail('重複決策 ID');
  decisions[key]={id:key,knowledge,text,options:[]};
  choice={id:key,kind:'decision',knowledge,tails:[],portraitAtStart:portrait};
  add({id:key,type:'choice',decisionId:key,chapter,text,background,location,choices:[]});pending=[];lastMain=null;continue;
 }
 if(line.startsWith('方案開始：')){
  if(choice?.kind!=='decision'||option)fail('方案位置錯誤');
  const [key,label]=line.slice(5).split('|');
  if(!key||!label||label.length>64||decisions[choice.id].options.some(item=>item.id===key||item.label===label))fail('方案 ID／文字無效或重複');
  option={key,label,tail:null,attributes:null};portrait=choice.portraitAtStart;continue;
 }
 if(line.startsWith('方案屬性：')){
  if(choice?.kind!=='decision'||!option||option.attributes||option.tail)fail('方案屬性位置錯誤');
  let attributes;try{attributes=JSON.parse(line.slice(5));}catch{fail('方案屬性 JSON 無效');}
  if(typeof attributes.safe!=='boolean'||typeof attributes.best!=='boolean'||(attributes.best&&!attributes.safe)||!attributes.impact||!attributes.alternative)fail('方案須定義安全、最佳、影響與改善說明');
  attributes.requires ||= [];
  if(!Array.isArray(attributes.requires)||attributes.requires.some(id=>!topics[id]))fail('方案引用未知知識');
  if(attributes.best&&!attributes.requires.includes(choice.knowledge))fail('最佳方案須要求本決策主要知識');
  const changes=[attributes.set||{},...(attributes.setWhen||[]).map(rule=>rule.set||{})];
  for(const change of changes)for(const [key,value] of Object.entries(change))if(/^(learned_|affection_|action_)/.test(key)||key==='securityScore'||!['boolean','string','number'].includes(typeof value))fail('方案不能補發學習、直接設定積分或使用巢狀狀態');
  option.attributes=attributes;continue;
 }
 if(line==='方案結束'){
  if(choice?.kind!=='decision'||!option?.tail)fail('空方案或方案位置錯誤');
  choice.tails.push(option.tail);option=null;continue;
 }
 if(line==='決策結束'){
  if(choice?.kind!=='decision'||option||nodes[choice.id].choices.length<2)fail('決策至少需要兩個方案');
  if(!decisions[choice.id].options.some(item=>item.best)||!nodes[choice.id].choices.some(item=>!Object.keys(item.when||{}).length))fail('決策須有最佳方案與無知識門檻的一般行動');
  pending=choice.tails;portrait=choice.portraitAtStart;choice=null;lastMain=null;continue;
 }
 if(line.startsWith('提問開始：')){
  if(ask||choice||!lastMain)fail('提問位置錯誤');const [label,topic]=line.slice(5).split('|');
  if(!nodes[lastMain].text.includes(label))fail('提問文字不在前一句');
  if(version === 'v3' && !nodes[lastMain].text.endsWith('？'))fail('知識入口對話須以問句結尾');
  if(!/^[A-J]\d{2}$/.test(topic))fail('無效的知識 ID');
  if((nodes[lastMain].interactions||[]).some(q=>q.label.includes(label)||label.includes(q.label)))fail('提問入口重疊');
  ask={hub:lastMain,label,topic,tail:null,first:null,portraitAtHub:portrait};continue;
 }
 if(line==='提問結束'){
  if(!ask?.tail)fail('空提問');const n=nodes[ask.tail];n.set={...n.set,['learned_'+ask.topic]:true};n.next=ask.hub;
  (nodes[ask.hub].interactions ||= []).push({label:ask.label,next:ask.first,completedFlag:'learned_'+ask.topic});
  topics[ask.topic] ||= {label:ask.label,chapter};portrait=ask.portraitAtHub;ask=null;continue;
 }
 if(line.startsWith('選擇開始：')){
  if(ask||choice)fail('巢狀選擇');const [key,text]=line.slice(5).split('|');choice={id:key,tails:[]};
  add({id:key,type:'choice',chapter,text,background,location,choices:[]});pending=[];continue;
 }
 if(line.startsWith('選項開始：')){
  if(!choice||option)fail('選項位置錯誤');const [person,label]=line.slice(5).split('|');if(!['yijun','yinghe','shuheng','zhiyuan'].includes(person))fail('未知好感角色');
  option={person,label,tail:null};portrait=undefined;continue;
 }
 if(line==='選項結束'){
  if(!option?.tail)fail('空分支');choice.tails.push(option.tail);option=null;continue;
 }
 if(line==='選擇結束'){
  if(!choice||option||nodes[choice.id].choices.length!==4)fail('自由交流須有四個分支');pending=choice.tails;choice=null;portrait=undefined;lastMain=null;continue;
 }
 const match=line.match(/^([^：]+)：(.+)$/);if(!match||!scene)fail('無法解析段落');
 const [,who,text]=match;if(text.length>64||/[\r\n\\]/.test(text))fail('對話過長或含強制換行');
 const n={id:id(),type:'line',chapter,text,background,location};
 if(Object.keys(condition).length)n.when={...condition};
 if(who==='心聲'){n.speaker=aliases[protagonist];n.role='內心獨白';}else if(who!=='敘述'){
  if(!aliases[who])fail('未知說話者 '+who);n.speaker=aliases[who];
  if(who.includes('電話')){n.role='電話';portrait=undefined;}else if(portraits[who] && !(version === 'v3' && who === protagonist))portrait=portraitOverrides[who]||portraits[who];
 }
 if(portrait)n.character=portrait;
 if(ask){add(n,ask.tail?[ask.tail]:[]);ask.first ||= n.id;ask.tail=n.id;}
 else if(option){
  add(n,option.tail?[option.tail]:[]);
  if(!option.tail){
   if(choice.kind==='decision'){
    if(!option.attributes)fail('方案缺少屬性');
    const attributes=option.attributes;
    const when={...attributes.when,...Object.fromEntries(attributes.requires.map(id=>['learned_'+id,true]))};
    nodes[choice.id].choices.push({id:option.key,label:option.label,next:n.id,decisionId:choice.id,when,set:{...attributes.set,['action_'+choice.id]:option.key},setWhen:attributes.setWhen||[],add:attributes.safe?{securityScore:1}:{}});
    decisions[choice.id].options.push({id:option.key,label:option.label,requires:attributes.requires,safe:attributes.safe,best:attributes.best,impact:attributes.impact,alternative:attributes.alternative});
   }else nodes[choice.id].choices.push({label:option.label,next:n.id,add:{['affection_'+option.person]:1},set:{lastClose:option.person}});
  }
  option.tail=n.id;
 }
 else{add(n);pending=[n.id];lastMain=n.id;}
}
if(ask||choice||option||conditionStack.length)throw Error('腳本區塊未結束');
add(version==='v3'?{id:'v3-a-end',type:'end',chapter:'act3',ending:'retained',endingFlag:'assessment'}:{id:'v2-preview-end',type:'end',chapter:'chapter2',ending:'preview'});
for(const n of Object.values(nodes)){if(n.next&&!nodes[n.next])throw Error('缺少接續 '+n.next);}
const data={version:'v2-02',title:'雨停之前，請先確認',assets,characterNames:names,chapters,nodes,topics,
 starts:Object.values(chapters).map(c=>c.start),
 initialFlags:{affection_yijun:0,affection_yinghe:0,affection_shuheng:0,affection_zhiyuan:0,securityScore:0},
 endings:{preview:{name:'第二章・待續',subtitle:'v2｜序章至第二章',description:'目前開放內容已讀畢。第三章及後續危機尚未接入；本次學習與相處紀錄已隨進度保存。此處不是 HE／BD 或第六章考核。'}},
 completionRecord:'這是 v2 階段閱讀紀錄，不預判尚未發生的事件，也不作升遷或戀愛結局判定。'};
data.saveKey=`before-the-rain-ends.${version}.progress`;
data.titleBackground='station';
if(version==='v3') {
 data.version='v3-04';
 data.compatibleVersions=['v3-01','v3-02','v3-03'];
 data.previousPreview={chapter:'act1',endId:'v3-preview-end'};
 data.previousPreviews={'v3-03':{chapters:['act1','act2'],endId:'v3-preview-end'}};
 data.decisions=decisions;
 data.starts=['v3-a-act1-start'];
 data.initialFlags={roleId:'A',securityScore:0};
 Object.assign(data.assets,{
  selectYijun:'assets/characters/chen_yijun/yijun_03_talk_gentle_v02.png',
  selectZhiyuan:'assets/characters/shen_zhiyuan/zhiyuan_01_phone_smile_v03.png',
  selectYinghe:'assets/characters/xu_yinghe/yinghe_03_talk_composed_v02.png',
  selectShuheng:'assets/characters/ye_shuheng/shuheng_01_folder_smile_v02.png'
 });
 data.roles=[
  {id:'A',name:'陳怡君',job:'第一線保險經紀業務',description:'到職第一年，需要接受客戶個資保護相關的訓練，並實際面對客戶的需求與急件。',portrait:'selectYijun',start:'v3-a-act1-start',available:true},
  {id:'zhiyuan',name:'沈知遠',job:'合作平台服務與營運協調專員',description:'往返公司與合作平台，協調服務需求，確認聯繫窗口與工作交接。',portrait:'selectZhiyuan',available:false},
  {id:'yinghe',name:'許映禾',job:'資訊與行政管理專員',description:'管理公司資訊與行政流程，協助同事釐清問題，維護資料與系統的安全。',portrait:'selectYinghe',available:false},
  {id:'shuheng',name:'葉書衡',job:'作業與覆核專員',description:'熟悉文件與交接流程，重視資料來源、版本一致性，以及每項作業的依據。',portrait:'selectShuheng',available:false}
 ];
 data.topics.E02.label='權限最小化';
 data.endings={
  promoted:{name:'怡君・升職與新的責任',subtitle:'A 路線完成｜晉升資深業務專員',description:'明達肯定妳在急件中完成必要查證、通報與適當交付，核定下個月晉升資深業務專員。接下來，妳也將協助新同事熟悉客戶資料保護流程。'},
  retained:{name:'怡君・把缺口補起來',subtitle:'A 路線完成｜維持現職・繳交檢討報告',description:'明達依本次實際行動及未完成事項，決定維持現職，要求明天下班前繳交檢討報告。必要處置與客戶接續仍需辦理，報告不取代通報或補救。'}
 };
 data.completionRecord='本次考核依逐項行動、必要事項及風險處理結果判定。補救保留歷史影響，主管評價與回顧不補發學習或積分；未完成事項仍須接續。';
 if(Object.keys(topics).length!==8)throw Error('怡君第一幕須有八項知識');
 if(Object.values(nodes).some(n=>n.chapter==='act1'&&n.type==='choice'))throw Error('第一幕不應有強制問答或感情選擇');
 if(Object.keys(decisions).length!==8||new Set(Object.values(decisions).map(item=>item.knowledge)).size!==8)throw Error('第二幕須有八個逐項對應的決策');
 for(const result of ['promoted','retained'])if(Object.values(nodes).filter(n=>n.set?.assessment===result&&n.when?.canPromote===(result==='promoted')).length!==1)throw Error('第三幕須各有一個與條件一致的正式評價紀錄');
}
return data;
}
module.exports={compile};
if(require.main===module) {
 const data=compile();
 fs.writeFileSync(path.join(root,'src/story-scenes.js'),'// Generated from docs/story/v3/完整腳本.md by npm run sync:story.\n(function(root){const data='+JSON.stringify(data,null,2)+';if(typeof module!=="undefined"&&module.exports)module.exports=data;else root.VN_STORY_SCENES=data;})(typeof globalThis!=="undefined"?globalThis:this);\n');
 console.log('v3 已同步：'+Object.keys(data.nodes).length+' 節點，'+Object.keys(data.topics).length+' 項知識。');
}

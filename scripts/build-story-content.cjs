// Compile the v2 editable manuscript into browser/CommonJS story data.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'docs/story/v2/完整腳本.md'), 'utf8').replace(/^\uFEFF/, '');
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
const aliases={'以澄':'林以澄','怡君':'陳怡君','映禾':'許映禾','明達':'周明達','書衡':'葉書衡','知遠':'沈知遠','榮昌':'陳榮昌','品安（電話）':'陳品安','映禾（電話）':'許映禾'};
const portraits={'怡君':'yijun','映禾':'yinghe','明達':'mingda','書衡':'shuheng','知遠':'zhiyuan','榮昌':'rongchang'};
const chapters={
 prologue:{name:'序章',number:'PROLOGUE',title:'那些交到手上的明天',location:'車站月台 · 清晨',background:'station',start:'v2-p-start'},
 chapter1:{name:'第一章',number:'CHAPTER 01',title:'同一張桌子的不同位置',location:'晴川保經 · 上午',background:'office',start:'v2-c1-start',interlude:{elapsed:'三年後',place:'晴川保經辦公室'}},
 chapter2:{name:'第二章',number:'CHAPTER 02',title:'可以慢慢問的事',location:'晴川保經 · 第二週',background:'office',start:'v2-c2-start',interlude:{elapsed:'到職第二週',place:'晴川保經辦公室'}}
};
const nodes={}, topics={};
let portraitOverrides={};
let scene,chapter,background,location,portrait,count=0,pending=[],ask=null,choice=null,option=null,lastMain=null;
function id(){return scene+'-'+String(++count).padStart(3,'0');}
function add(node, incoming=pending){if(nodes[node.id])throw Error('重複節點 '+node.id);for(const tail of incoming)nodes[tail].next=node.id;nodes[node.id]=node;}
for(const [index,raw] of source.split(/\r?\n/).entries()){
 const line=raw.trim();if(!line||line.startsWith('#')||line.startsWith('>'))continue;
 const fail=message=>{throw Error('腳本第 '+(index+1)+' 行：'+message);};
 if(line.startsWith('場景：')){
  if(ask||choice)fail('場景不能出現在未結束的提問／選擇內');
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
 if(line.startsWith('提問開始：')){
  if(ask||choice||!lastMain)fail('提問位置錯誤');const [label,topic]=line.slice(5).split('|');
  if(!nodes[lastMain].text.includes(label))fail('提問文字不在前一句');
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
 if(who==='心聲'){n.speaker='林以澄';n.role='內心獨白';}else if(who!=='敘述'){
  if(!aliases[who])fail('未知說話者 '+who);n.speaker=aliases[who];
  if(who.includes('電話')){n.role='電話';portrait=undefined;}else if(portraits[who])portrait=portraitOverrides[who]||portraits[who];
 }
 if(portrait)n.character=portrait;
 if(ask){add(n,ask.tail?[ask.tail]:[]);ask.first ||= n.id;ask.tail=n.id;}
 else if(option){add(n,option.tail?[option.tail]:[]);if(!option.tail)nodes[choice.id].choices.push({label:option.label,next:n.id,add:{['affection_'+option.person]:1},set:{lastClose:option.person}});option.tail=n.id;}
 else{add(n);pending=[n.id];lastMain=n.id;}
}
if(ask||choice||option)throw Error('腳本區塊未結束');
add({id:'v2-preview-end',type:'end',chapter:'chapter2',ending:'preview'});
for(const n of Object.values(nodes)){if(n.next&&!nodes[n.next])throw Error('缺少接續 '+n.next);}
const data={version:'v2-02',title:'雨停之前，請先確認',assets,characterNames:names,chapters,nodes,topics,
 starts:Object.values(chapters).map(c=>c.start),
 initialFlags:{affection_yijun:0,affection_yinghe:0,affection_shuheng:0,affection_zhiyuan:0,securityScore:0},
 endings:{preview:{name:'第二章・待續',subtitle:'v2｜序章至第二章',description:'目前開放內容已讀畢。第三章及後續危機尚未接入；本次學習與相處紀錄已隨進度保存。此處不是 HE／BD 或第六章考核。'}},
 completionRecord:'這是 v2 階段閱讀紀錄，不預判尚未發生的事件，也不作升遷或戀愛結局判定。'};
fs.writeFileSync(path.join(root,'src/story-scenes.js'),'// Generated from docs/story/v2/完整腳本.md by npm run sync:story.\n(function(root){const data='+JSON.stringify(data,null,2)+';if(typeof module!=="undefined"&&module.exports)module.exports=data;else root.VN_STORY_SCENES=data;})(typeof globalThis!=="undefined"?globalThis:this);\n');
console.log('v2 已同步：'+Object.keys(nodes).length+' 節點，'+Object.keys(topics).length+' 項知識。');

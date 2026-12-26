(function(root){
  'use strict';
  const storageKey='before-the-rain-ends.v3.achievements';
  const routes=[
    {id:'A',label:'第一線人員',role:'陳怡君',pass:'資安學習者',passSubtitle:'完成第一線資安體驗',best:'資安小尖兵',bestSubtitle:'觀念清楚的第一線人員'},
    {id:'B',label:'團隊主管',pass:'團隊資安學習者',passSubtitle:'完成主管資安體驗',best:'責任領航者',bestSubtitle:'守住團隊的主管'},
    {id:'C',label:'系統管理者',pass:'系統資安學習者',passSubtitle:'完成系統管理資安體驗',best:'權限守門員',bestSubtitle:'謹慎管理系統的守護者'},
    {id:'D',label:'外包廠商',pass:'協作資安學習者',passSubtitle:'完成外包協作資安體驗',best:'可信協作夥伴',bestSubtitle:'守好委託範圍的協作者'}
  ];
  const catalog=routes.flatMap(route=>['pass','best'].map(tier=>({id:route.id+'-'+tier,route:route.id,routeLabel:route.label,role:route.role||'',tier,tierLabel:tier==='best'?'最佳通過':'一般通過',title:route[tier],subtitle:route[tier+'Subtitle'],description:tier==='best'?'逐項採取最佳處置，完成必要事項，並使風險受控。':'完成本路線的學習、事件處理與主管評價，留下繼續改善的依據。'})));
  function receipt(state,story){return {storyVersion:story.version,startId:state.startId,steps:state.history.map(entry=>({nodeId:entry.nodeId,choiceLabel:entry.choiceLabel}))};}
  function replay(proof,story,engine){
    if(!proof||!(proof.storyVersion===story.version||story.compatibleVersions?.includes(proof.storyVersion))||!Array.isArray(proof.steps)||proof.steps.length>2000)throw Error('無效的成就紀錄');
    let state=engine.start(proof.startId);
    for(const entry of proof.steps){
      const node=engine.node(state);
      if(!entry||entry.nodeId!==node.id||node.type==='end')throw Error('成就路徑不符');
      const choices=node.interactions||node.choices;
      let index;
      if(entry.choiceLabel!==null){
        index=choices?.findIndex(choice=>choice.label===entry.choiceLabel&&!choice.rewind);
        if(!Number.isInteger(index)||index<0)throw Error('成就選項不符');
      }else if(node.type==='choice')throw Error('成就缺少選擇');
      state=engine.advance(state,index);
    }
    if(engine.node(state).type!=='end'||!['promoted','retained'].includes(state.flags.assessment)||story.outcome(state.flags).actions.length!==8)throw Error('成就尚未完成');
    return state;
  }
  function createCollection(story,engine,storage){
    const records=new Map();
    let warning='';
    function validRecord(record){
      const item=catalog.find(item=>item.id===record?.id);
      if(!item||typeof record.earnedAt!=='string'||!Number.isFinite(Date.parse(record.earnedAt)))throw Error('成就資料無效');
      const state=replay(record.receipt,story,engine);
      if(state.flags.roleId!==item.route||!story.roles?.some(role=>role.id===item.route&&role.available))throw Error('成就路線不符');
      if(item.tier==='best'&&(state.flags.assessment!=='promoted'||!story.outcome(state.flags).readyForAssessment))throw Error('尚未達最佳標準');
      return {id:item.id,earnedAt:record.earnedAt,receipt:receipt(state,story)};
    }
    function refresh(){
      try{
        const raw=storage.getItem(storageKey);
        if(!raw)return;
        const saved=JSON.parse(raw);
        if(saved.version!==1||!Array.isArray(saved.records)||saved.records.length>8)throw Error('成就版本無效');
        for(const record of saved.records){
          try{const validated=validRecord(record);if(!records.has(validated.id))records.set(validated.id,validated);}
          catch{warning='部分成就紀錄無法驗證，未列入收藏。';}
        }
      }catch{warning='成就紀錄無法讀取；本次取得的稱號仍可在此工作階段檢視。';}
    }
    function award(state,earnedAt=new Date().toISOString()){
      if(!story.version.startsWith('v3')||engine.node(state).type!=='end')return [];
      // A completed path is revalidated before it can become a persistent award.
      const checked=engine.restore(state),outcome=story.outcome(checked.flags);
      if(outcome.actions.length!==8||!['promoted','retained'].includes(checked.flags.assessment))return [];
      refresh();
      const route=checked.flags.roleId;
      const tiers=checked.flags.assessment==='promoted'&&outcome.readyForAssessment?['pass','best']:['pass'];
      const earned=[];
      for(const tier of tiers){
        const id=route+'-'+tier;
        if(!catalog.some(item=>item.id===id))continue;
        if(!records.has(id)){records.set(id,{id,earnedAt,receipt:receipt(checked,story)});earned.push(id);}
      }
      if(earned.length){
        try{storage.setItem(storageKey,JSON.stringify({version:1,records:[...records.values()]}));}
        catch{warning='瀏覽器無法儲存稱號；本次仍可檢視及截圖，關閉後可能無法保留。';}
      }
      return earned;
    }
    refresh();
    return {award,refresh,get:id=>records.get(id),list:()=>catalog.map(item=>({...item,record:records.get(item.id)||null})),warning:()=>warning,stateFor:id=>{const item=records.get(id);return item?replay(item.receipt,story,engine):null;}};
  }
  function askedTopics(state,story){
    const asked=new Set();
    for(const entry of state.history){
      const interaction=story.nodes[entry.nodeId]?.interactions?.find(item=>item.label===entry.choiceLabel);
      if(interaction)asked.add(interaction.completedFlag.slice(8));
    }
    return asked;
  }
  function badgeSvg(route,tier,locked=false){
    const color=locked?'#a4b2bd':tier==='best'?'#ddc592':'#aac9df';
    const center={A:'<path d="M40 34h24v30H40zM46 43h12M46 49h12M46 55h8"/>',B:'<circle cx="52" cy="41" r="7"/><path d="M38 63v-5c0-10 28-10 28 0v5M33 39v16M71 39v16"/>',C:'<path d="M34 35h36v13H34zM34 54h36v13H34zM41 41h1M41 60h1M50 41h12M50 60h12"/>',D:'<path d="M47 39l-8 8a9 9 0 0013 13l5-5M57 61l8-8a9 9 0 00-13-13l-5 5M45 56l14-14"/>'};
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 120"><g fill="none" stroke="'+color+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M52 7L89 21v35c0 25-22 45-37 54C37 101 15 81 15 56V21z"/>'+(tier==='best'&&!locked?'<path d="M52 16l29 11v29c0 19-16 36-29 45-13-9-29-26-29-45V27z"/><path d="M52 76l2 5 6 1-5 4 1 6-4-3-5 3 1-6-4-4 6-1z"/>':'')+(locked?'<path d="M43 42c0-13 20-13 20-1 0 8-11 9-11 18M52 70h.1"/>':center[route]||center.A)+'</g></svg>';
  }
  const api={storageKey,catalog,createCollection,askedTopics,badgeSvg};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.VN_ACHIEVEMENTS=api;
})(typeof globalThis!=='undefined'?globalThis:this);

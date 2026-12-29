(function(){
  'use strict';
  const story=window.VN_STORY;
  const engine=window.VN_ENGINE.createEngine(story);
  const byId=id=>document.getElementById(id);
  // Generate reproducible examples with the real story rules; never access saves.
  function makeSample(promoted){
    let state=engine.start();
    const overrides=promoted?{}:{'a2-d01':'private','a2-d03':'refer','a2-c04':'dismiss','a2-e02':'link'};
    for(let step=0;step<600;step++){
      const node=engine.node(state);
      if(node.type==='end')return state;
      let index;
      if(node.type==='choice'){
        const wanted=overrides[node.id]||story.decisions[node.id].options.find(option=>option.best).id;
        index=node.choices.findIndex(option=>option.id===wanted);
        if(index<0)throw Error('預覽範例選項尚未解鎖：'+node.id);
      }else if(node.interactions&&(promoted||!['D03','E02'].includes(node.interactions[0].completedFlag.slice(8))))index=0;
      state=engine.advance(state,index);
    }
    throw Error('範例未能到達成果頁');
  }
  const samples={retained:makeSample(false),promoted:makeSample(true)};
  const titles={D01:'個資與健康資料',D03:'代理關係與授權',B03:'獨立可信管道查證',C04:'驗證碼與核准保護',D04:'目的限制與最小化',E02:'共用權限最小化',H01:'有疑慮即可通報',B02:'釣魚網站與不明連結'};
  const order=['D01','D03','B03','C04','D04','E02','H01','B02'];
  const brief={
    'a2-d01/private':'另存私人手機，後續已處理副本',
    'a2-d03/refer':'暫不寄送，授權程序仍待接續',
    'a2-c04/dismiss':'拒絕通知，仍待正式查核',
    'a2-e02/link':'已發布持有連結即可開啟的設定',
    'a2-d01/protected':'留在核准案件空間',
    'a2-d03/verify':'區分送件與接收授權',
    'a2-b03/callback':'原有聯絡方式確認要求',
    'a2-c04/refuse':'拒絕驗證，正式確認並回報',
    'a2-d04/limit':'新用途另確認，原案繼續',
    'a2-e02/scoped':'必要檔案、指定人、最低權限',
    'a2-h01/complete':'首次疑慮即完整回報',
    'a2-b02/official':'從既有入口查詢案件'
  };
  function element(tag,className,text){const item=document.createElement(tag);if(className)item.className=className;if(text!==undefined)item.textContent=text;return item;}
  function render(kind){
    const state=samples[kind],flags=state.flags,result=story.outcome(flags),promoted=flags.assessment==='promoted',asked=window.VN_ACHIEVEMENTS.askedTopics(state,story);
    document.querySelectorAll('[data-sample]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.sample===kind)));
    byId('assessment-title').textContent=promoted?'升職及鼓勵':'維持現職';
    byId('assessment-description').textContent=promoted?'下個月晉升資深業務專員，接續協助新同事熟悉流程。':'明天下班前繳交檢討報告，先接續尚未處理的風險。';
    byId('assessment-reason').textContent=promoted?'八項皆採最佳處置，必要事項完成，風險受控。':'八項決策中仍有處置缺口，部分必要事項尚未完成。';
    const values={learned:Object.keys(story.topics).filter(id=>flags['learned_'+id]).length,safe:result.score,best:result.actions.filter(action=>action.selected.best).length};
    for(const [key,value] of Object.entries(values)){
      byId(key+'-count').textContent=value;
      const track=document.querySelector('[data-metric="'+key+'"] .segments');
      track.replaceChildren(...Array.from({length:8},(_,index)=>element('i',index<value?'filled':'')));
      track.setAttribute('aria-valuenow',String(value));
    }
    const reviews=story.review(flags);
    byId('knowledge-grid').replaceChildren(...order.map((id,index)=>{
      const action=result.actions.find(item=>item.knowledge===id),chosen=action.selected;
      const status=chosen.best?'best':chosen.safe?'incomplete':'risk';
      const statusLabel=chosen.best?'最佳處置':chosen.safe?'安全但未完整':'有風險的選擇';
      const read=!!flags['learned_'+id];
      const topic=element('details','topic');
      const summary=element('summary');
      const heading=element('div','topic-heading');
      heading.append(element('span','topic-index',String(index+1).padStart(2,'0')),element('span','topic-title',titles[id]),element('span','read-tag'+(asked.has(id)?'':' unread'),asked.has(id)?'✓主動提問':'— 未主動提問'));
      const bottom=element('div','topic-bottom'),tag=element('span','action-tag '+status);
      const dot=element('i','dot');dot.setAttribute('aria-hidden','true');tag.append(dot,document.createTextNode(statusLabel));
      const expand=element('span','expand-indicator','＋');expand.setAttribute('aria-hidden','true');
      bottom.append(tag,element('span','topic-brief',brief[action.id+'/'+chosen.id]||chosen.label),expand);
      summary.append(heading,bottom);
      const content=element('div','topic-detail');
      content.append(element('p','',read?'補充內容已讀完。':'補充內容尚未讀完，不計入完成學習。'));
      const entry=reviews.find(item=>item.title==='事件・'+story.topics[id].label);
      for(const [label,text] of [['這次選擇',chosen.label],['實際影響',entry.impact],['下次怎麼做',chosen.alternative]]){
        const paragraph=element('p');paragraph.append(element('strong','',label+'：'),document.createTextNode(text));content.append(paragraph);
      }
      topic.append(summary,content);return topic;
    }));
    const levels=['受控','需追蹤','未受控'],colors=['best','incomplete','risk'];
    byId('risk-list').replaceChildren(...[['confidentiality','資料接觸','機密性'],['integrity','內容與權限','完整性'],['availability','服務接續','可用性']].map(([key,label,term])=>{
      const level=result.risk[key],row=element('div','risk-row'),name=element('span','risk-label',label);
      name.append(element('small','',term));const status=element('span','risk-state '+colors[level]);
      const dot=element('i','dot');dot.setAttribute('aria-hidden','true');status.append(dot,document.createTextNode(levels[level]));row.append(name,status);return row;
    }));
    byId('next-title').textContent=promoted?'接下來，保持這些習慣':'下一步，先做這些事';
    const next=promoted?['持續查證臨時要求與接收授權','交付維持必要範圍及最低權限','有疑慮及早回報，保留接續紀錄']:['限制已發布的共用權限，查核接觸紀錄','接續家屬授權與收件程序','從正式窗口查核不明驗證要求'];
    byId('next-actions').replaceChildren(...next.map(text=>element('li','',text)));
    byId('next-note').textContent=promoted?'新職務不取代資訊與法規窗口的權責；不確定時仍可求助。':'報告需列改善措施、負責窗口、完成期限與確認方式。';
    byId('feedback-text').textContent=promoted?'在客戶催促下，仍逐項完成必要查證、通報與適當交付，讓案件有清楚的接續依據。':'首次疑慮就完整通報，並依指示處理私人副本；原先另存的紀錄仍保留。';
  }
  document.querySelectorAll('[data-sample]').forEach(button=>button.addEventListener('click',()=>render(button.dataset.sample)));
  render('retained');
})();

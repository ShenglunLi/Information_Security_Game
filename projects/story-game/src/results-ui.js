(function(root){
  'use strict';
  function create({story,engine,document,storage,onHome}){
    const api=root.VN_ACHIEVEMENTS,collection=api.createCollection(story,engine,storage);
    const get=id=>document.getElementById(id),game=get('game');
    let overlay='',certificateOrigin='report',reportState=null;
    const names={D01:'個資與健康資料',D03:'代理關係與授權',B03:'獨立可信管道查證',C04:'驗證碼與核准保護',D04:'目的限制與最小化',E02:'共用權限最小化',H01:'有疑慮即可通報',B02:'釣魚網站與不明連結'};
    const order=['D01','D03','B03','C04','D04','E02','H01','B02'];
    function el(tag,className,text){const item=document.createElement(tag);if(className)item.className=className;if(text!==undefined)item.textContent=String(text);return item;}
    function badge(item,locked=false){const image=el('img','achievement-badge');image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(api.badgeSvg(item.route,item.tier,locked));image.alt=locked?'盾牌與問號：尚未取得':item.route+' 路線・'+item.tierLabel+'勳章';return image;}
    function heading(number,title){const h=el('h3','lr-heading');h.append(el('span','lr-number',number),el('span','',title));return h;}
    function closeAll(){overlay='';get('achievements-page').hidden=true;get('certificate-page').hidden=true;get('certificate-page').classList.remove('capture-mode');game.classList.remove('has-results-overlay');}
    function renderReport(state){
      reportState=state;
      const flags=state.flags,outcome=story.outcome(flags),asked=api.askedTopics(state,story),reviews=story.review(flags);
      const earned=collection.award(state);
      const host=get('learning-report');host.replaceChildren();
      const header=el('header','lr-header'),intro=el('div');
      intro.append(el('p','lr-eyebrow','雨停之前　請先確認 ／ 學習回顧'),el('h2','lr-title','本次學習成果'),el('p','lr-subtitle','從讀懂知識，到做出適當的選擇。'));
      const player=el('div','lr-player');player.append(el('span','lr-eyebrow','A 路線'),el('strong','','陳怡君'),el('span','lr-job','第一線保險經紀業務'));header.append(intro,player);
      const assessment=el('section','lr-assessment');
      assessment.append(el('span','lr-eyebrow','主管評價'),el('h3','',flags.assessment==='promoted'?'升職及鼓勵':'維持現職'),el('p','',flags.assessment==='promoted'?'下個月晉升資深業務專員，接續協助新同事熟悉流程。':'明天下班前繳交檢討報告，先接續尚未處理的風險。'));
      const metricRow=el('section','lr-metrics');metricRow.setAttribute('aria-label','學習與應用總覽');
      const learned=Object.keys(story.topics).filter(id=>flags['learned_'+id]).length;
      for(const [label,count,note] of [['知識補充讀完',learned,'主動提問，並完成閱讀'],['安全選擇次數',outcome.score,'本次資安積分'],['最佳處置完成',outcome.actions.filter(item=>item.selected.best).length,'兼顧安全、查證與必要接續']]){
        const metric=el('article','lr-metric'),value=el('p','lr-value');value.append(el('strong','',count),el('span','','／8'));
        const track=el('div','lr-segments');track.setAttribute('role','progressbar');track.setAttribute('aria-label',label);track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','8');track.setAttribute('aria-valuenow',String(count));
        for(let i=0;i<8;i++)track.append(el('i',i<count?'filled':''));
        metric.append(el('p','',label),value,track,el('small','',note));metricRow.append(metric);
      }
      host.append(header,assessment,metricRow,el('p','lr-note','主動提問與完成閱讀分開記錄；安全積分不單獨決定升職。'));
      const knowledge=el('section','lr-knowledge'),grid=el('div','lr-topics');knowledge.append(heading('01','八項知識，這次如何運用'),el('p','lr-note','展開可看實際選擇、影響與改善方向。'));
      for(const id of order){
        const action=outcome.actions.find(item=>item.knowledge===id);if(!action)continue;
        const selected=action.selected,status=selected.best?'best':selected.safe?'incomplete':'risk';
        const item=el('details','lr-topic'),summary=el('summary'),top=el('div','lr-topic-top');
        top.append(el('strong','',names[id]),el('span','lr-question',asked.has(id)?'✓主動提問':'— 未主動提問'));
        summary.append(top,el('span','lr-status '+status,selected.best?'● 最佳處置':selected.safe?'● 安全但未完整':'● 有風險的選擇'),el('span','lr-topic-choice',selected.label));
        const explanation=el('div','lr-explanation'),entry=reviews.find(entry=>entry.title==='事件・'+story.topics[id].label);
        explanation.append(el('p','',flags['learned_'+id]?'補充內容已讀完。':'補充內容尚未讀完，本項不計入完成學習。'),el('p','',entry.impact),el('p','','改善方向：'+selected.alternative));
        item.append(summary,explanation);grid.append(item);
      }
      knowledge.append(grid);host.append(knowledge);
      const followup=el('div','lr-followup'),risk=el('section'),next=el('section');risk.append(heading('02','目前的風險狀態'));
      const levels=['受控','需追蹤','未受控'];
      for(const [key,label] of [['confidentiality','機密性・資料接觸'],['integrity','完整性・內容與權限'],['availability','可用性・服務接續']]){
        const line=el('p','lr-risk-row');line.append(el('span','',label),el('strong',['best','incomplete','risk'][outcome.risk[key]],levels[outcome.risk[key]]));risk.append(line);
      }
      risk.append(el('p','lr-note','補救保留歷史影響；未受控不等於已證實全部資料外洩。'));
      next.append(heading('03',outcome.pending.length?'下一步，先做這些事':'接下來，保持這些習慣'));
      const list=el('ol','lr-next');
      for(const text of outcome.pending.length?outcome.pending:['持續查證臨時要求與接收授權','交付維持必要範圍及最低權限','有疑慮及早回報，保留接續紀錄'])list.append(el('li','',text));
      next.append(list);if(flags.reportRequired)next.append(el('p','lr-note','報告需列改善措施、負責窗口、完成期限與確認方式。'));
      followup.append(risk,next);host.append(followup);
      const award=el('aside','lr-award');award.append(el('strong','','本路線取得的稱號'),el('p','',flags.assessment==='promoted'?'一般通過 ＋ 最佳通過':'一般通過・完成三幕體驗'));
      award.append(el('p','lr-note','一般通過代表完成本路線；主管是否升職，仍依實際處置與風險判定。'));
      if(earned.length)award.append(el('p','lr-note','新稱號已加入首頁的「成就稱號」。'));
      if(collection.warning())award.append(el('p','lr-note',collection.warning()));host.append(award);
    }
    function showCollection(){
      collection.refresh();overlay='collection';game.classList.add('has-results-overlay');get('achievements-page').hidden=false;get('certificate-page').hidden=true;
      const grid=get('achievement-grid');grid.replaceChildren();
      for(const item of collection.list()){
        const button=el('button','achievement-card'+(item.record?' earned':' locked'));button.type='button';button.disabled=!item.record;
        button.append(el('span','achievement-route',item.route+' 路線・'+item.routeLabel),badge(item,!item.record),el('span','achievement-tier',item.tierLabel),el('strong','',item.record?item.title:'尚未取得'),el('span','achievement-subtitle',item.record?item.subtitle:'？'));
        if(item.record)button.addEventListener('click',()=>showCertificate(item.id,'collection'));grid.append(button);
      }
      get('achievement-count').textContent=collection.list().filter(item=>item.record).length+'／8 個稱號';
      get('achievement-storage-note').textContent=collection.warning()||'稱號保存在此瀏覽器，重新開始遊戲不會清除；清除網站資料會移除收藏。';
      get('achievement-close').focus({preventScroll:true});document.title='成就稱號｜雨停之前，請先確認';
    }
    function updateNickname(){get('certificate-player').textContent=get('certificate-nickname').value?.trim().slice(0,12)||'完成本路線的你';}
    function showCertificate(id,origin){
      const item=collection.list().find(item=>item.id===id&&item.record);if(!item)return;
      const snapshot=collection.stateFor(id),outcome=story.outcome(snapshot.flags);certificateOrigin=origin;overlay='certificate';
      game.classList.add('has-results-overlay');get('certificate-page').hidden=false;get('achievements-page').hidden=true;get('certificate-page').classList.remove('capture-mode');
      get('certificate-badge').src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(api.badgeSvg(item.route,item.tier));get('certificate-badge').alt=item.title+'專屬勳章';
      get('certificate-title').textContent=item.title;get('certificate-subtitle').textContent=item.subtitle;get('certificate-description').textContent=item.description;
      get('certificate-route').textContent=item.route+' 路線・'+item.routeLabel+(item.role?' ／ 扮演角色：'+item.role:'');
      get('certificate-result').textContent='取得時成果：補充讀完 '+Object.keys(story.topics).filter(id=>snapshot.flags['learned_'+id]).length+'／8 項・最佳處置 '+outcome.actions.filter(action=>action.selected.best).length+'／8 項';
      get('certificate-date').textContent='取得日期 '+new Date(item.record.earnedAt).toLocaleDateString('zh-TW');
      get('certificate-tier').textContent=item.tierLabel;updateNickname();get('certificate-close').focus({preventScroll:true});document.title=item.title+'｜學習紀念證書';
    }
    function closeCertificate(){
      if(get('certificate-page').classList.contains('capture-mode')){get('certificate-page').classList.remove('capture-mode');get('certificate-capture').focus({preventScroll:true});return;}
      if(certificateOrigin==='collection'){showCollection();return;}
      closeAll();get('report-certificate').focus({preventScroll:true});document.title='本次學習成果｜雨停之前，請先確認';
    }
    get('achievements-button').addEventListener('click',showCollection);
    get('achievement-close').addEventListener('click',()=>{closeAll();onHome();get('achievements-button').focus({preventScroll:true});});
    get('certificate-close').addEventListener('click',closeCertificate);
    get('certificate-nickname').addEventListener('input',updateNickname);
    get('certificate-capture').addEventListener('click',()=>{get('certificate-page').classList.add('capture-mode');get('certificate-card').focus({preventScroll:true});});
    get('certificate-card').addEventListener('click',()=>get('certificate-page').classList.remove('capture-mode'));
    get('report-certificate').addEventListener('click',()=>{if(reportState)showCertificate(reportState.flags.roleId+'-'+(reportState.flags.assessment==='promoted'?'best':'pass'),'report');});
    function handleKey(event){
      if(!overlay)return false;
      if(event.key==='Escape'){event.preventDefault();if(overlay==='certificate')closeCertificate();else{closeAll();onHome();get('achievements-button').focus({preventScroll:true});}}
      return true;
    }
    return {renderReport,closeAll,handleKey,collect:state=>collection.award(state),collection,hasOverlay:()=>!!overlay};
  }
  root.VN_RESULTS={create};
})(typeof globalThis!=='undefined'?globalThis:this);

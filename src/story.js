/* Runtime helpers. Narrative data is generated from the editable manuscript. */
(function(root){
  'use strict';
  const data=typeof module!=='undefined'&&module.exports?require('./story-scenes.js'):root.VN_STORY_SCENES;
  function createStory(data){
  const people={yijun:'陳怡君',yinghe:'許映禾',shuheng:'葉書衡',zhiyuan:'沈知遠'};
  function outcome(flags){
    const actions=Object.values(data.decisions||{}).flatMap(decision=>{
      const selected=decision.options.find(option=>option.id===flags['action_'+decision.id]);
      return selected?[{...decision,selected}]:[];
    });
    const pending=[];
    for(const [key,label] of Object.entries({privateCopyOutstanding:'私人裝置副本處理',familyFollowupOutstanding:'家屬收件範圍與後續處理',accountOutstanding:'帳號存取及復原查核',impersonationOutstanding:'陌生信箱收件對象與資料影響',purposeOutstanding:'新增用途資料提供追蹤',shareOutstanding:'已發布共用權限限制與存取查核',intakePending:'收件資料辨識與歸檔',familyAuthorizationPending:'家屬接收授權的接續確認',identityPending:'臨時要求的獨立查證',verificationPending:'不明驗證要求的正式查核',deliveryPending:'帳號確認後的安全交付'})) if(flags[key])pending.push(label);
    if(flags.phishingPaused)pending.push('可疑補件通知的來源確認');
    if(flags.excessShareConfigured&&!flags.excessShareMade||flags.publicShareConfigured&&!flags.publicShareMade)pending.push('發布前修正草稿的共用範圍與權限');
    if(flags.serviceFollowupPending&&!flags.deliveryMade)pending.push('原案件服務安排');
    if(actions.length&&!flags.reportComplete)pending.push('完整事件經過與實際操作的通報補充');
    const privacyOpen=['privateCopyOutstanding','familyFollowupOutstanding','impersonationOutstanding','purposeOutstanding','shareOutstanding'].some(key=>flags[key]);
    const privacyHistory=['privateCopyMade','familyDisclosureMade','impersonationDisclosureMade','purposeDisclosureMade','excessShareMade','publicShareMade'].some(key=>flags[key]);
    const accountHistory=!!(flags.credentialsEntered||flags.verificationDisclosed||flags.verificationApproved);
    const risk={confidentiality:privacyOpen||flags.accountOutstanding?2:privacyHistory||accountHistory||flags.linkOpened?1:0,integrity:flags.accountOutstanding?2:accountHistory||flags.excessShareMade?1:0,availability:flags.accountOutstanding||flags.deliveryPending?2:flags.intakePending||flags.familyAuthorizationPending||flags.serviceFollowupPending&&!flags.deliveryMade?1:0};
    const allBest=actions.length===8&&actions.every(action=>action.selected.best);
    const riskControlled=Object.values(risk).every(level=>level<2);
    return {actions,pending,risk,allBest,riskControlled,readyForAssessment:allBest&&riskControlled&&!pending.length,score:flags.securityScore||0};
  }
  function conditionValue(flags,key){
    if(key==='canPromote')return outcome(flags).readyForAssessment;
    if(key==='hasPending')return outcome(flags).pending.length>0;
    if(key==='riskControlled')return outcome(flags).riskControlled;
    if(key==='hasLearningGap')return Object.keys(data.topics).some(id=>!flags['learned_'+id]);
    if(key==='hasRemediation')return !!(flags.privateCopyRemoved||flags.familyReceiptFollowedUp||flags.accountContained);
    return flags[key];
  }
  function resolution(flags,knowledge){
    if(knowledge==='D01'&&flags.privateCopyRemoved)return '私人副本已依指示處理，曾另存的紀錄保留。';
    if(knowledge==='D03'&&flags.familyReceiptFollowedUp)return '已聯絡家屬停止使用及轉傳，接收影響仍須由權責窗口追蹤。';
    if(knowledge==='B02'&&flags.accountContained)return '帳號可疑存取已限制，是否曾有資料被讀取仍待查核。';
    if(knowledge==='E02'&&flags.deliveryPending)return '這份設定實際仍為未發布草稿，不能算作已外洩；交付及不當設定仍須接續。';
    return '';
  }
  function review(flags){
    const learned=Object.keys(data.topics).filter(id=>flags['learned_'+id]);
    if(data.version.startsWith('v3')) {
      const result=outcome(flags),levels=['受控','需追蹤','未受控'];
      return [
        {title:'怡君・教育訓練與事件紀錄',action:`已讀完 ${learned.length}／8 項補充；已完成 ${result.actions.length}／8 項決策；資安積分 ${result.score}。`,impact:`逐項最佳行動 ${result.actions.filter(action=>action.selected.best).length}／8。閱讀、實際處置與風險分開判定。`,alternative:'安全但未完成查核或交接的行動可得積分，仍不等同全程最佳。'},
        ...Object.entries(data.topics).map(([id,topic])=>({title:topic.label,action:flags['learned_'+id]?'已完成補充提問。':'尚未完成補充提問。',impact:flags['learned_'+id]?'知識已解鎖，實際應用另依事件選擇記錄。':'未開放對應的完整處置選項；一般行動仍可繼續。',alternative:'主動提問並讀完內容，才能建立知識紀錄；回顧不補發。'})),
        ...result.actions.map(({knowledge,selected})=>({title:'事件・'+data.topics[knowledge].label,action:selected.label,impact:selected.impact+resolution(flags,knowledge)+'（'+(selected.best?'最佳處置':selected.safe?'安全的一般處置':'有風險的處置')+'）',alternative:selected.alternative})),
        {title:'風險與查核範圍',action:`機密性：${levels[result.risk.confidentiality]}；完整性：${levels[result.risk.integrity]}；可用性：${levels[result.risk.availability]}。`,impact:'已交付與未發布草稿分開記錄；開啟連結不直接認定完整外洩，帳號驗證風險也不等於已證實資料遭竄改。補救保留歷史影響。',alternative:'依實際紀錄查明接觸、操作與影響，不以單一分數判定事件已結束。'},
        {title:'待辦與後續追蹤',action:result.pending.length?result.pending.join('、'):'目前已知的必要處置均已完成，保留案件與事件紀錄。',impact:'這些項目依第二幕實際狀態保留；主管提出處理要求不等同已完成補救。',alternative:'及早通報之後仍需追加新資訊；先前通報不會自動處理後來發生的揭露。'},
        {title:'主管評價',action:flags.assessment==='promoted'?'升職及鼓勵：下個月晉升資深業務專員。':flags.assessment==='retained'?'維持現職：明天下班前繳交檢討報告。':'尚未完成主管評價。',impact:flags.assessment==='promoted'?'八項皆採最佳處置，必要事項完成，風險受控；新職務仍以業務及客戶資料保護為責任範圍。':flags.assessment==='retained'?'依實際錯誤、處置缺口或未完成事項維持現職；已完成的通報及補救仍予肯定。':'最終評價必須讀完第三幕的主管決定。',alternative:flags.reportRequired?'報告須列事件時間序、各次決定與原因、涉及資料、已做補救、未完成事項、負責窗口與完成期限；先接續必要處置，再追蹤報告。':'延續查證、適當交付及通報習慣，協助新同事時仍遵守權限與責任範圍。'}
      ];
    }
    return [
      {title:'主動提問',action:learned.length?learned.map(id=>id+' '+data.topics[id].label).join('、'):'本次未完成補充提問。',impact:'只有實際讀完的項目記錄為已學習。',alternative:'日常對話中的文字可點選提問；也可在標題開啟互動提示。'},
      {title:'相處紀錄',action:Object.entries(people).map(([id,name])=>name+'：'+(flags['affection_'+id]||0)).join('、'),impact:'好感與學習紀錄分開保存，尚未進行第三章末的路線判定。',alternative:'自由交流依想了解的對象選擇；沒有必須以戀愛換取的知識。'},
      {title:'資料風險辨識',action:['D03','D04','E01','E02'].some(id=>flags['learned_'+id])?'已取得至少一項資料提供的辨識知識。':'尚未完成資料提供風險的相關提問。',impact:'第四章尚未實作，本次不預判處置結果。',alternative:'後續章節會依已學項目及人物關係呈現可用行動。'}
    ];
  }
  const story={...data,outcome,conditionValue,anyRisk:flags=>Object.values(outcome(flags).risk).some(level=>level>0),review,describe:()=>''};
  return story;
  }
  const story=createStory(data);
  story.createStory=createStory;
  if(typeof module!=='undefined'&&module.exports)module.exports=story;else root.VN_STORY=story;
})(typeof globalThis!=='undefined'?globalThis:this);

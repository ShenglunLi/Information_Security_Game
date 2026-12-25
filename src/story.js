/* v2 runtime helpers. Narrative data is generated from the editable manuscript. */
(function(root){
  'use strict';
  const data=typeof module!=='undefined'&&module.exports?require('./story-scenes.js'):root.VN_STORY_SCENES;
  const people={yijun:'陳怡君',yinghe:'許映禾',shuheng:'葉書衡',zhiyuan:'沈知遠'};
  function review(flags){
    const learned=Object.keys(data.topics).filter(id=>flags['learned_'+id]);
    return [
      {title:'主動提問',action:learned.length?learned.map(id=>id+' '+data.topics[id].label).join('、'):'本次未完成補充提問。',impact:'只有實際讀完的項目記錄為已學習。',alternative:'日常對話中的文字可點選提問；也可在標題開啟互動提示。'},
      {title:'相處紀錄',action:Object.entries(people).map(([id,name])=>name+'：'+(flags['affection_'+id]||0)).join('、'),impact:'好感與學習紀錄分開保存，尚未進行第三章末的路線判定。',alternative:'自由交流依想了解的對象選擇；沒有必須以戀愛換取的知識。'},
      {title:'資料風險辨識',action:['D03','D04','E01','E02'].some(id=>flags['learned_'+id])?'已取得至少一項資料提供的辨識知識。':'尚未完成資料提供風險的相關提問。',impact:'第四章尚未實作，本次不預判處置結果。',alternative:'後續章節會依已學項目及人物關係呈現可用行動。'}
    ];
  }
  const story={...data,anyRisk:()=>false,review,describe:()=>''};
  if(typeof module!=='undefined'&&module.exports)module.exports=story;else root.VN_STORY=story;
})(typeof globalThis!=='undefined'?globalThis:this);

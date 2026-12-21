/* No build step: this data file also works when index.html is opened directly. */
(function (root) {
  'use strict';
  const assets = {
    station: 'assets/backgrounds/bg_prologue_station_rain_morning_v04.png',
    office: 'assets/backgrounds/bg_act01_office_morning_v01.png',
    yijunTowel: 'assets/characters/chen_yijun/yijun_act01_welcome_v03.png',
    yijunGentle: 'assets/characters/chen_yijun/yijun_03_talk_gentle_v01.png',
    yijunPlayful: 'assets/characters/chen_yijun/yijun_04_talk_playful_v01.png',
    yijunFocused: 'assets/characters/chen_yijun/yijun_05_talk_focused_v01.png',
    yinghe: 'assets/characters/xu_yinghe/yinghe_act01_explain_v01.png'
  };
  const chapters = {
    prologue: { name: '序章', number: 'PROLOGUE', title: '有人把明天交給你', subtitle: '清晨的月台，雨還沒有停。', location: '車站月台 · 清晨', start: 'prologue-intro', background: 'station' },
    chapter1: { name: '第一章', number: 'CHAPTER 01', title: '雨傘借給沒有準備的人', subtitle: '晴川保經，你的第一個星期一。', location: '晴川保經 · 上午', start: 'chapter1-intro', background: 'office' }
  };
  const nodes = {};
  function addSequence(chapter, entries, lastNext) {
    entries.forEach((entry, i) => {
      nodes[entry.id] = { type: 'line', chapter, ...entry, next: entries[i + 1]?.id || lastNext };
    });
  }
  nodes['prologue-intro'] = { type: 'chapter', chapter: 'prologue', next: 'p01' };
  addSequence('prologue', [
    { id: 'p01', text: '父親留下的東西並不多。' },
    { id: 'p02', text: '一只走慢三分鐘的手錶、一疊收據，還有一張被摺過四次的保單。' },
    { id: 'p03', text: '那時我不知道，原來一個人的離開，會留下這麼多需要填寫的欄位。' },
    { id: 'p04', text: '姓名。日期。關係。' },
    { id: 'p05', text: '以及每次寫到都必須停筆的——事故原因。' },
    { id: 'p06', text: '後來，協助母親的保險經紀人來到家裡。他沒有說太多安慰的話，只把每份文件依序排好。' },
    { id: 'p07', speaker: '保險經紀人', role: '回憶中的聲音', text: '「今天先完成這些就好。」' },
    { id: 'p08', text: '我記住了那句話。' },
    { id: 'p09', text: '所以，當晴川的面試官問我為什麼想做這一行，我回答：' },
    { id: 'p10', speaker: '林以澄', role: '你', text: '「我想成為能替別人把事情整理好的人。」' },
    { id: 'p11', text: '當時我以為，整理好，就是不要讓人等待。' }
  ], 'chapter1-intro');
  nodes['chapter1-intro'] = { type: 'chapter', chapter: 'chapter1', next: 'c01' };
  addSequence('chapter1', [
    { id: 'c01', text: '推開晴川的門，雨傘收攏的聲音落在腳邊。辦公室裡，比月台暖了一些。' },
    { id: 'c02', character: 'yijunTowel', speaker: '陳怡君', role: '資深業務同事', text: '「你就是林以澄？」' },
    { id: 'c03', character: 'yijunTowel', text: '她遞來一條乾毛巾，袖口繡著很小的黃色花朵。' },
    { id: 'c04', character: 'yijunTowel', speaker: '林以澄', role: '你', text: '「謝謝。這也是新人配備？」' },
    { id: 'c05', character: 'yijunPlayful', speaker: '陳怡君', role: '資深業務同事', text: '「不是。新人配備只有帳號、識別證，還有月底看不懂的報表。」' },
    { id: 'c06', character: 'yijunGentle', text: '她把椅子往旁邊挪了半格。' },
    { id: 'c07', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「坐這裡。下午會漏光進來，冬天很好看。」' },
    { id: 'c08', character: 'yinghe', text: '另一側，映禾把一張帳號啟用說明放在桌上。' },
    { id: 'c09', character: 'yinghe', speaker: '許映禾', role: '資訊與行政管理專員', text: '「公司系統從這裡進。先設定專用密碼，再完成多因素驗證。密碼管理工具已經裝好了。」' },
    { id: 'c10', character: 'yinghe', speaker: '林以澄', role: '你', text: '「我原本有一組很熟的——」' },
    { id: 'c11', character: 'yinghe', speaker: '許映禾', role: '資訊與行政管理專員', text: '「留給原本那個帳號。」' },
    { id: 'c12', character: 'yijunPlayful', text: '怡君笑了。' }
  ], 'c13');
  addSequence('chapter1', [
    { id: 'c13', character: 'yinghe', text: '映禾指向螢幕上的通報按鈕。' },
    { id: 'c14', character: 'yinghe', speaker: '許映禾', role: '資訊與行政管理專員', text: '「遇到可疑訊息，或不小心做了什麼，從這裡找我。急的話直接打電話。」' },
    { id: 'c15', character: 'yinghe', speaker: '林以澄', role: '你', text: '「如果最後只是我想太多？」' },
    { id: 'c16', character: 'yinghe', speaker: '許映禾', role: '資訊與行政管理專員', text: '「那就花五分鐘確認。比花五天猜測好。」' },
    { id: 'c17', character: 'yijunGentle', text: '桌面另一端，怡君的手機亮起。' },
    { id: 'c18', character: 'yijunGentle', speaker: '陳月琴', role: '手機訊息', text: '「醫院說資料可以領了，下午方便嗎？」' },
    { id: 'c19', character: 'yijunGentle', text: '她回覆之前，先看了一眼行事曆。' },
    { id: 'c20', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「以澄，下午跟我去見一位客戶。她先生住院了，最近比較急，你先聽就好。」' },
    { id: 'c21', character: 'yijunGentle', speaker: '林以澄', role: '你', text: '「我會努力幫上忙。」' },
    { id: 'c22', character: 'yijunFocused', speaker: '陳怡君', role: '資深業務同事', text: '「那先學第一件事。」' },
    { id: 'c23', character: 'yijunFocused', text: '她指了指我螢幕上尚未完成的設定。' },
    { id: 'c24', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「把自己的門關好。」' }
  ], 'trial-end');
  nodes['trial-end'] = { type: 'end', chapter: 'chapter1' };
  const story = { version: 'trial-01', title: '雨停之前，請先確認', assets, chapters, nodes, starts: ['prologue-intro', 'chapter1-intro'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = story;
  else root.VN_STORY = story;
})(typeof globalThis !== 'undefined' ? globalThis : this);

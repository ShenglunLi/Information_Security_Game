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
    yinghe: 'assets/characters/xu_yinghe/yinghe_01_explain_v01.png',
    yinghePoint: 'assets/characters/xu_yinghe/yinghe_02_point_focused_v01.png',
    yingheTalk: 'assets/characters/xu_yinghe/yinghe_03_talk_composed_v01.png',
    yingheConcerned: 'assets/characters/xu_yinghe/yinghe_04_talk_concerned_v01.png',
    mingda: 'assets/characters/zhou_mingda/mingda_01_mug_smile_v01.png'
  };
  const characterNames = {
    yijunTowel: '陳怡君', yijunGentle: '陳怡君', yijunPlayful: '陳怡君', yijunFocused: '陳怡君',
    yinghe: '許映禾', yinghePoint: '許映禾', yingheTalk: '許映禾', yingheConcerned: '許映禾', mingda: '周明達'
  };
  const chapters = {
    prologue: { name: '序章', number: 'PROLOGUE', title: '有人把明天交給你', subtitle: '清晨的月台，雨還沒有停。', location: '車站月台 · 清晨', start: 'prologue-intro', background: 'station' },
    chapter1: { name: '第一章', number: 'CHAPTER 01', title: '雨傘借給沒有準備的人', subtitle: '晴川保經，你的第一個星期一。', location: '晴川保經 · 上午', start: 'chapter1-intro', background: 'office', interlude: { elapsed: '三年後', place: '晴川保經辦公室' } },
    chapter2: { name: '第二章', number: 'CHAPTER 02', title: '長得很像的門', subtitle: '熟悉的標誌，陌生的入口。', location: '晴川保經 · 上午十一點四十分', start: 'chapter2-intro', background: 'office', interlude: { elapsed: '一週後', place: '晴川保經辦公室' } }
  };
  const nodes = {};
  function addSequence(chapter, entries, lastNext) {
    entries.forEach((entry, i) => {
      nodes[entry.id] = { type: 'line', chapter, ...entry, next: entries[i + 1]?.id || lastNext };
    });
  }
  nodes['prologue-intro'] = { type: 'scene', chapter: 'prologue', next: 'p01' };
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
  nodes['chapter1-intro'] = { type: 'scene', chapter: 'chapter1', next: 'c01' };
  addSequence('chapter1', [
    { id: 'c01', text: '推開晴川的門，雨傘收攏的聲音落在腳邊。辦公室裡，比月台暖了一些。' },
    { id: 'c02', character: 'yijunTowel', speaker: '陳怡君', role: '資深業務同事', text: '「你就是林以澄？」' },
    { id: 'c03', character: 'yijunTowel', text: '她遞來一條乾毛巾，袖口繡著很小的黃色花朵。' },
    { id: 'c03-intro', character: 'yijunTowel', speaker: '林以澄', role: '內心獨白', text: '陳怡君。報到通知上寫著，這位資深業務同事會帶我熟悉工作。我原本把幾個問題都背好了，見面時卻只顧著擦乾頭髮。' },
    { id: 'c03-observe', character: 'yijunTowel', speaker: '林以澄', role: '內心獨白', text: '她的深棕長髮垂在米白色外套旁，遞出毛巾時，先替我讓開了進門的位置。我低頭看著自己滴水的袖口，總算敢把一直僵著的肩膀放下來。' },
    { id: 'c04', character: 'yijunTowel', speaker: '林以澄', role: '你', text: '「謝謝。這也是新人配備？」' },
    { id: 'c05', character: 'yijunPlayful', speaker: '陳怡君', role: '資深業務同事', text: '「不是。新人配備只有帳號、識別證，還有月底看不懂的報表。」' },
    { id: 'c06', character: 'yijunGentle', text: '她把椅子往旁邊挪了半格。' },
    { id: 'c07', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「坐這裡。下午會漏光進來，冬天很好看。」' },
    { id: 'c07-observe', character: 'yijunGentle', speaker: '林以澄', role: '內心獨白', text: '我順著她的手看向窗邊。來之前，我只想過座位離主管多遠、電話該怎麼接；她卻先告訴我，這裡什麼時候會有陽光。' },
    { id: 'c08', character: 'yinghe', text: '另一側，映禾把一張帳號啟用說明放在桌上。' },
    { id: 'c08-intro', character: 'yinghe', speaker: '林以澄', role: '內心獨白', text: '許映禾，負責公司的資訊與行政管理。剛才領識別證時，我已經在簽收單上看過她的名字，沒想到連電腦和帳號也是她先替我準備好的。' },
    { id: 'c08-observe', character: 'yinghe', speaker: '林以澄', role: '內心獨白', text: '她留著俐落的黑色短髮，銀框眼鏡後的目光在我和螢幕之間停了停。我坐正了一點。她沒有催，只把說明紙轉到我看得清楚的方向。' },
    { id: 'c09', character: 'yinghe', speaker: '許映禾', role: '資訊與行政管理專員', text: '「公司系統從這裡進。先設定專用密碼，再完成多因素驗證。密碼管理工具已經裝好了。」' },
    { id: 'c10', character: 'yinghe', speaker: '林以澄', role: '你', text: '「我原本有一組很熟的——」' },
    { id: 'c11', character: 'yingheTalk', speaker: '許映禾', role: '資訊與行政管理專員', text: '「留給原本那個帳號。」' },
    { id: 'c12', character: 'yijunPlayful', text: '怡君笑了。' }
  ], 'c13');
  addSequence('chapter1', [
    { id: 'c13', character: 'yinghePoint', text: '映禾指向螢幕上的通報按鈕。' },
    { id: 'c14', character: 'yinghePoint', speaker: '許映禾', role: '資訊與行政管理專員', text: '「遇到可疑訊息，或不小心做了什麼，從這裡找我。急的話直接打電話。」' },
    { id: 'c15', character: 'yingheTalk', speaker: '林以澄', role: '你', text: '「如果最後只是我想太多？」' },
    { id: 'c16', character: 'yingheTalk', speaker: '許映禾', role: '資訊與行政管理專員', text: '「那就花五分鐘確認。比花五天猜測好。」' },
    { id: 'c16-observe', character: 'yingheTalk', speaker: '林以澄', role: '內心獨白', text: '我又看了一眼那個通報按鈕。剛才還擔心，問得太多會不會顯得什麼都不懂；聽她這樣說，我把原本想關掉的說明頁留在了螢幕上。' },
    { id: 'c17', character: 'yijunGentle', text: '桌面另一端，怡君的手機亮起。' },
    { id: 'c18', character: 'yijunGentle', speaker: '陳月琴', role: '手機訊息', text: '「醫院說資料可以領了，下午方便嗎？」' },
    { id: 'c19', character: 'yijunGentle', text: '她回覆之前，先看了一眼行事曆。' },
    { id: 'c20', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「以澄，下午跟我去見一位客戶。她先生住院了，最近比較急，你先聽就好。」' },
    { id: 'c21', character: 'yijunGentle', speaker: '林以澄', role: '你', text: '「我會努力幫上忙。」' },
    { id: 'c22', character: 'yijunFocused', speaker: '陳怡君', role: '資深業務同事', text: '「那先學第一件事。」' },
    { id: 'c23', character: 'yijunFocused', text: '她指了指我螢幕上尚未完成的設定。' },
    { id: 'c24', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「把自己的門關好。」' }
  ], 'chapter2-intro');
  nodes['c12'].next = 'security-question-intro';
  nodes['security-question-intro'] = {
    type: 'line', chapter: 'chapter1', character: 'yingheTalk', speaker: '許映禾',
    text: '「目前為止有問題想問嗎？」', next: 'security-questions'
  };
  nodes['security-questions'] = {
    type: 'choice', chapter: 'chapter1', text: '目前為止有問題想問嗎？',
    choices: [
      { label: '什麼是多因素驗證？', next: 'mfa-explain-01', usedFlag: 'askedMfa', set: { askedMfa: true } },
      { label: '密碼管理工具？', next: 'password-manager-01', usedFlag: 'askedPasswordManager', set: { askedPasswordManager: true } },
      { label: '為什麼不能沿用之前的密碼？', next: 'password-reuse-01', usedFlag: 'askedPasswordReuse', set: { askedPasswordReuse: true } },
      { label: '沒有問題，收到！', next: 'c13' }
    ]
  };
  addSequence('chapter1', [
    { id: 'mfa-explain-01', character: 'yingheTalk', speaker: '許映禾', text: '「多因素驗證，也有人叫多因子驗證。意思是登入時，要用兩種以上不同類型的證明，確認操作的人是你。」' },
    { id: 'mfa-explain-02', character: 'yingheTalk', speaker: '許映禾', text: '「像密碼是你知道的東西，手機上的驗證器則可以證明你持有那部裝置。指紋也是一種。輸入兩組密碼，仍然只是同一類。」' },
    { id: 'mfa-explain-03', character: 'yingheTalk', speaker: '許映禾', text: '「如果突然收到不是你發起的登入驗證，先不要核准，直接找我確認。驗證碼也不要交給別人。」' }
  ], 'security-questions');
  addSequence('chapter1', [
    { id: 'password-manager-01', character: 'yingheTalk', speaker: '許映禾', text: '「它可以替不同帳號產生、保存不同的長密碼，需要登入時再協助填入。你就不用為了記得住，每個地方都用同一組。」' },
    { id: 'password-manager-02', character: 'yingheTalk', speaker: '許映禾', text: '「不過，用來解鎖管理工具的主密碼要獨立、夠長，也要保護好。公司的帳號請用公司核准的工具，照啟用說明完成設定。」' },
    { id: 'password-manager-03', character: 'yingheTalk', speaker: '許映禾', text: '「如果工具沒有像平常一樣填入密碼，先確認網址與登入入口。密碼管理工具能幫忙，但查證與通報還是要做。」' }
  ], 'security-questions');
  addSequence('chapter1', [
    { id: 'password-reuse-01', character: 'yingheTalk', speaker: '許映禾', text: '「如果別的網站曾經外洩你用過的密碼，公司帳號又用同一組，就可能一起受到影響。你不一定會立刻知道那個網站出過事。」' },
    { id: 'password-reuse-02', character: 'yingheTalk', speaker: '許映禾', text: '「所以每個帳號都要有不同的密碼，公司帳號也不要沿用私人帳號的。只在舊密碼後面加個數字或公司名稱，仍然容易被猜到。」' },
    { id: 'password-reuse-03', character: 'yingheTalk', speaker: '許映禾', text: '「不用全部靠自己記。讓密碼管理工具產生並保存不同的長密碼，再搭配多因素驗證，就能減少一個帳號出事、其他帳號也跟著受影響的風險。」' }
  ], 'security-questions');
  nodes['chapter2-intro'] = { type: 'scene', chapter: 'chapter2', next: 'd01' };
  addSequence('chapter2', [
    { id: 'd01', text: '到職後的第二個星期一，上午十一點四十分。電子郵件跳出通知。' },
    { id: 'd02', text: '主旨：合作保險公司作業平台升級——請於今日完成驗證\n\n內文：逾時未更新，將暫停案件送件權限。請由下方入口登入。' },
    { id: 'd03', text: '信末有熟悉的公司標誌，也寫著主管的名字。' },
    { id: 'd04', character: 'mingda', text: '明達手裡拿著杯子，看了一眼時間。' },
    { id: 'd04-intro', character: 'mingda', speaker: '林以澄', role: '內心獨白', text: '周明達，負責我們這組的業務主管，第一次見面就覺得這位大叔似曾相識。這一週的晨會，他總是拿著那只杯子，一邊聽進度，一邊把下午要送的案件圈出來。' },
    { id: 'd04-observe', character: 'mingda', speaker: '林以澄', role: '內心獨白', text: '前幾天有件補件卡住，他替同事打了幾通電話，才回頭提醒我們下次提早處理。聽見他催進度，我也下意識想先把手上的事做完。' },
    { id: 'd05', character: 'mingda', speaker: '周明達', text: '「下午的案件別卡住，能先處理的就先處理。」' },
    { id: 'd06', text: '我把游標移到按鈕上。' },
    { id: 'd07', text: '顯示的網址與平常使用的不同。' },
    { id: 'd08', text: '怡君正在通話；映禾的座位空著。' },
    { id: 'd09', text: '畫面右下角，十二點的會議提醒開始閃爍。' }
  ], 'platform-choice');
  nodes['platform-choice'] = {
    type: 'choice', chapter: 'chapter2', text: '下午的案件等著送出。你決定怎麼處理這封信？',
    choices: [
      { label: '從既有書籤進入平台，再以既有聯絡方式查證。', next: 'dA01', set: { credentialExposureSuspected: false } },
      { label: '主管正在催，先用信中的入口完成登入。', next: 'dB01', set: { credentialExposureSuspected: true } }
    ]
  };
  addSequence('chapter2', [
    { id: 'dA01', text: '原本的平台沒有升級公告。' },
    { id: 'dA02', text: '我撥給合作窗口。對方查證後，告訴我他們並未寄出這封信。' },
    { id: 'dA03', character: 'yingheTalk', text: '映禾回來時，我正透過公司流程回報可疑郵件。' },
    { id: 'dA04', character: 'yingheTalk', speaker: '林以澄', text: '「標誌、署名都有，連語氣都很像。」' },
    { id: 'dA05', character: 'yingheTalk', speaker: '許映禾', text: '「外觀可以複製。要確認的是它要求你做什麼，以及你能不能從另一條可信任的路找到同一件事。」' },
    { id: 'dA06', character: 'yijunPlayful', text: '怡君結束通話，將一顆牛奶糖放到我桌上。' },
    { id: 'dA07', character: 'yijunPlayful', speaker: '陳怡君', text: '「恭喜，今天第一件完成的工作，是沒有急著完成工作。」' }
  ], 'trial-end');
  addSequence('chapter2', [
    { id: 'dB01', text: '頁面和我早上看過的幾乎一樣。' },
    { id: 'dB02', text: '我輸入公司帳號與密碼。' },
    { id: 'dB03', text: '接著，手機突然出現一筆登入驗證要求。\n\n但頁面仍停在「連線中」。' },
    { id: 'dB04', text: '我看著手機上不熟悉的登入資訊，手指停住了，沒有核准。' },
    { id: 'dB05', speaker: '林以澄', text: '「奇怪……」' },
    { id: 'dB06', text: '我關掉頁面，以為只要沒完成驗證，就還來得及。' },
    { id: 'dB07', character: 'yingheConcerned', text: '映禾經過，注意到我的表情。' },
    { id: 'dB08', character: 'yingheConcerned', speaker: '許映禾', text: '「出什麼事了？」' },
    { id: 'dB09', character: 'yingheConcerned', speaker: '林以澄', text: '「可能只是網站壞掉。」' },
    { id: 'dB10', character: 'yingheConcerned', text: '話一出口，我自己都覺得太輕。' },
    { id: 'dB11', text: '【事件紀錄】\n發生「帳密疑似外洩」；尚未處理。' }
  ], 'trial-end');
  nodes['trial-end'] = { type: 'end', chapter: 'chapter2' };
  const story = { version: 'trial-02', title: '雨停之前，請先確認', assets, characterNames, chapters, nodes, starts: ['prologue-intro', 'chapter1-intro', 'chapter2-intro'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = story;
  else root.VN_STORY = story;
})(typeof globalThis !== 'undefined' ? globalThis : this);

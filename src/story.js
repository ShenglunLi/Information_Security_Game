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
    { id: 'c01', text: '推開晴川的門，雨傘收攏的聲音落在腳邊。辦公室裡，比戶外陰冷的空氣溫暖許多。' },
    { id: 'c02', character: 'yijunTowel', speaker: '陳怡君', role: '資深業務同事', text: '「你就是林以澄？」' },
    { id: 'c03', character: 'yijunTowel', text: '她遞來一條乾毛巾，袖口繡著很小的黃色花朵。' },
    { id: 'c03-intro', character: 'yijunTowel', speaker: '林以澄', role: '內心獨白', text: '陳怡君。報到通知上寫著，這位資深業務同事會帶我熟悉工作。我原本把幾個問題都背好了，見面時卻只顧著擦乾頭髮。' },
    { id: 'c03-observe', character: 'yijunTowel', speaker: '林以澄', role: '內心獨白', text: '她的深棕長髮垂在米白色外套旁，遞出毛巾時，先替我讓開了進門的位置。我低頭看著自己滴水的袖口，總算敢把一直僵著的肩膀放鬆一些。' },
    { id: 'c04', character: 'yijunTowel', speaker: '林以澄', role: '你', text: '「謝謝。這也是新人配備？」' },
    { id: 'c05', character: 'yijunPlayful', speaker: '陳怡君', role: '資深業務同事', text: '「不是。新人配備只有帳號、識別證，還有月底看不懂的報表。」' },
    { id: 'c06', character: 'yijunGentle', text: '她把椅子往旁邊挪了半格。' },
    { id: 'c07', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「坐這裡。下午會漏光進來，窗景很美，冬天也比較不會冷。」' },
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
    { id: 'c16', character: 'yingheTalk', speaker: '許映禾', role: '資訊與行政管理專員', text: '「那就花五分鐘確認，總比整天提心吊膽好。」' },
    { id: 'c16-observe', character: 'yingheTalk', speaker: '林以澄', role: '內心獨白', text: '我又看了一眼那個通報按鈕。剛才還擔心，問得太多會不會顯得什麼都不懂；聽她這樣說，我把原本想關掉的說明頁留在了螢幕上。' },
    { id: 'c17', character: 'yijunGentle', text: '桌面另一端，怡君的手機亮起。' },
    { id: 'c18', character: 'yijunGentle', speaker: '陳月琴', role: '手機訊息', text: '「醫院說資料可以領了，下午方便嗎？」' },
    { id: 'c19', character: 'yijunGentle', text: '她回覆之前，先看了一眼行事曆。' },
    { id: 'c20', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「以澄，下午跟我去見一位客戶。她先生住院了，最近比較急，你先聽就好。」' },
    { id: 'c21', character: 'yijunGentle', speaker: '林以澄', role: '你', text: '「我會努力幫上忙。」' },
    { id: 'c22', character: 'yijunFocused', speaker: '陳怡君', role: '資深業務同事', text: '「那先學第一件事。」' },
    { id: 'c23', character: 'yijunFocused', text: '她指了指我螢幕上尚未完成的設定。' },
    { id: 'c24', character: 'yijunGentle', speaker: '陳怡君', role: '資深業務同事', text: '「記得登出帳號，把自己的門關好。」' }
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
  const content = typeof module !== 'undefined' && module.exports ? require('./story-scenes.js') : root.VN_STORY_SCENES;
  Object.assign(assets, {
    breakfastRain: 'assets/backgrounds/bg_act03_breakfast_shop_rain_afternoon_v05.png',
    breakfastSunny: 'assets/backgrounds/bg_ending01_breakfast_shop_sunny_v02.png',
    bus: 'assets/backgrounds/bg_act04_bus_rain_afternoon_v02.png',
    arcade: 'assets/backgrounds/bg_act04_arcade_rain_afternoon_v01.png',
    officeEvening: 'assets/backgrounds/bg-act05-office-evening-v01.png',
    officeCloudy: 'assets/backgrounds/bg-ending02-office-cloudy-v01.png',
    officeMidnight: 'assets/backgrounds/bg-ending03-office-midnight-v02.png',
    meeting: 'assets/backgrounds/bg_act06_meeting_room_review_v01.png',
    meetingEmpty: 'assets/backgrounds/bg_ending03_meeting_room_empty_v01.png',
    yijunRelieved: 'assets/characters/chen_yijun/yijun_02_towel_relieved_v01.png',
    yijunListening: 'assets/characters/chen_yijun/yijun_06_talk_listening_v01.png',
    yijunDisappointed: 'assets/characters/chen_yijun/yijun_07_talk_disappointed_v01.png',
    yijunPhone: 'assets/characters/chen_yijun/magnific_yijun-08-phone-focused-v01_jUugdPkLD0.png',
    yijunPhoneConcerned: 'assets/characters/chen_yijun/yijun_09_phone_concerned_v02.png',
    yijunUmbrella: 'assets/characters/chen_yijun/yijun_10_umbrella_gentle_v08.png',
    yijunRegretful: 'assets/characters/chen_yijun/yijun_11_umbrella_regretful_v06.png',
    yijunClosedUmbrella: 'assets/characters/chen_yijun/yijun_12_closed_umbrella_gentle_v02.png',
    yingheMemo: 'assets/characters/xu_yinghe/yinghe_07_memo_explain_v01.png',
    yingheAsking: 'assets/characters/xu_yinghe/yinghe_08_memo_asking_v01.png',
    yingheSerious: 'assets/characters/xu_yinghe/yinghe_09_memo_serious_v01.png'
  });
  for (const key of Object.keys(assets)) {
    if (key.startsWith('yijun')) characterNames[key] = '陳怡君';
    if (key.startsWith('yinghe')) characterNames[key] = '許映禾';
  }
  function chapter(id, name, title, location, background, elapsed, place) {
    chapters[id] = { name, title, location, background, start: id + '-intro', interlude: { elapsed, place } };
  }
  chapter('chapter3', '第三幕', '照片裡的人，照片外的人', '早餐店 · 午後', 'breakfastRain', '當天下午', '陳阿姨的早餐店');
  chapter('chapter4', '第四幕', '你最想先告訴誰', '返回公司的公車', 'bus', '回程途中', '公車上');
  chapter('chapter5', '第五幕', '主管的聲音', '晴川保經 · 傍晚', 'officeEvening', '當天傍晚', '晴川保經辦公室');
  chapter('chapter6', '第六幕', '今天還沒有結束', '晴川保經 · 小會議室', 'meeting', '稍後', '晴川保經小會議室');
  chapter('ending1', '結局一', '確認之後的明天', '陳阿姨的早餐店 · 上午', 'breakfastSunny', '兩天後上午', '陳阿姨的早餐店');
  chapter('ending2', '結局二', '尚未修好的晴天', '晴川保經 · 陰天', 'officeCloudy', '事件處理後一週', '晴川保經辦公室');
  chapter('ending3', '結局三', '被延後的明天', '晴川保經 · 深夜', 'officeMidnight', '當天深夜', '晴川保經辦公室');

  const destinations = {
    act3: ['chapter3', 'data-choice'], act3a: ['chapter3', 'chapter4-intro'], act3b: ['chapter3', 'chapter4-intro'],
    act4: ['chapter4', 'report-entry'], act4a: ['chapter4', 'chapter5-intro'], act4b: ['chapter4', 'chapter5-intro'], act4c: ['chapter4', 'chapter5-intro'],
    act4safea: ['chapter4', 'chapter5-intro'], act4safeb: ['chapter4', 'chapter5-intro'], act4safec: ['chapter4', 'chapter5-intro'],
    act5: ['chapter5', 'bank-choice'], act5a: ['chapter5', 'chapter6-intro'], act5b: ['chapter5', 'chapter6-intro'],
    act6: ['chapter6', 'disclosure-choice'], act6safe: ['chapter6', 'work-choice'], act6safea: ['chapter6', 'ending1-intro'], act6safeb: ['chapter6', 'ending1-intro'], ending1: ['ending1', 'epilogue-route'],
    epilogueYinghe: ['ending1', 'ending1close-01'], epilogueYijun: ['ending1', 'ending1close-01'], ending1close: ['ending1', 'ending1-end'],
    ending2: ['ending2', 'ending2-end'], ending3: ['ending3', 'ending3-reconsider']
  };
  for (const [key, [chapterId, next]] of Object.entries(destinations)) {
    let outdoor = false;
    let returned = false;
    const entries = content.sections[key].map((entry, index) => {
      const result = { id: key + '-' + String(index + 1).padStart(2, '0'), ...entry };
      if (key === 'act3a' && entry.text.startsWith('離開早餐店後')) outdoor = true;
      if ((key === 'act4b' && entry.text.startsWith('我們在下一站下車')) || (key === 'act4safeb' && entry.text.startsWith('我們下車後'))) outdoor = true;
      if ((key === 'act4c' || key === 'act4safec') && entry.text.startsWith('回到公司後')) returned = true;
      if (outdoor) { result.background = 'arcade'; result.location = '街邊騎樓 · 午後'; }
      if (returned || key === 'act4safea') { result.background = 'officeEvening'; result.location = '晴川保經 · 傍晚'; }
      if (key === 'act4safea' && index === 0) result.interlude = { elapsed: '回到公司', place: '晴川保經辦公室' };
      if (entry.emptyRoom) { result.background = 'meetingEmpty'; result.location = '晴川保經 · 客戶會談室'; }
      if (entry.emptyRoom && !content.sections[key][index - 1]?.emptyRoom) result.interlude = { elapsed: '數日後', place: '空著的客戶會談室' };
      if (key.startsWith('epilogue') || key === 'ending1close') { result.background = 'officeEvening'; result.location = '晴川保經 · 下班前'; }
      if (key === 'epilogueYinghe' && index === 0) result.interlude = { elapsed: '下班前', place: '晴川保經辦公室' };
      if (key === 'epilogueYijun' && index === 0) result.interlude = { elapsed: '下班前', place: '晴川保經辦公室門口' };
      const speaker = entry.speaker;
      if (speaker === '陳月琴' || speaker === '覆核人員' || speaker === '來電聲音') {
        // No substitute sprite for a character whose artwork is still pending.
        if (speaker === '覆核人員' || speaker === '來電聲音') result.role = '電話';
      } else if (key === 'act4a') {
        // Yinghe is on the phone, not physically present on the bus.
        if (speaker === '許映禾') result.role = '電話';
      } else if (key === 'act4safea') result.character = 'yingheTalk';
      else if (key === 'act4safeb') result.character = 'yijunGentle';
      else if (key === 'act4b') result.character = 'yijunPhoneConcerned';
      else if (key === 'act4') result.character = 'yijunPhone';
      else if (key === 'act3' || key === 'act3a') result.character = outdoor ? 'yijunGentle' : 'yijunListening';
      else if (key === 'act3b') result.character = 'yijunPhoneConcerned';
      else if (key.startsWith('act6')) result.character = speaker === '周明達' ? 'mingda' : 'yingheMemo';
      else if (key === 'act5a') {
        if (index < 4) { if (speaker === '周明達') result.role = '電話'; }
        else result.character = 'yingheTalk';
      } else if (key === 'act5b' && index >= 4) result.character = 'mingda';
      else if (key === 'ending1' && speaker !== '陳月琴') result.character = 'yijunGentle';
      else if (key === 'epilogueYijun') result.character = 'yijunClosedUmbrella';
      else if (key === 'ending2') {
        if (speaker === '周明達') result.character = 'mingda';
        else if (entry.text.startsWith('怡君把那條') || index > content.sections[key].findIndex(e => e.text.startsWith('怡君把那條'))) result.character = 'yijunRelieved';
        else if (speaker !== '陳月琴') result.character = 'yingheMemo';
      } else if (key === 'ending3' && !entry.emptyRoom) {
        result.character = index < 2 ? 'yingheSerious' : index < 6 ? 'yingheAsking' : 'yijunDisappointed';
      }
      return result;
    });
    addSequence(chapterId, entries, next);
  }
  nodes['act4-03'].next = 'phone-status';
  nodes['phone-status'] = { type: 'line', chapter: 'chapter4', textKey: 'phone', next: 'act4-04' };
  for (const [id, section] of Object.entries({chapter3:'act3',chapter4:'act4',chapter5:'act5',chapter6:'act6',ending1:'ending1',ending2:'ending2',ending3:'ending3'})) {
    nodes[id + '-intro'] = { type: 'scene', chapter: id, next: section + '-01' };
  }
  nodes['chapter6-intro'] = { type:'route', chapter:'chapter6', flag:'anyRisk', yes:'act6-01', no:'act6safe-01' };
  nodes.dA07.next = 'chapter3-intro';
  nodes.dB11.next = 'chapter3-intro';
  function choice(id, chapterId, text, labels, targets, sets) {
    nodes[id] = { type: 'choice', chapter: chapterId, text, choices: labels.map((label, i) => ({ label, next: targets[i], set: sets[i] })) };
  }
  choice('data-choice', 'chapter3', '這些文件，現在可以交給誰？', content.choices.data, ['act3a-01', 'act3b-01'], [{customerDataExposureSuspected:false}, {customerDataExposureSuspected:true}]);
  choice('report-choice', 'chapter4', '這件事，你想先告訴誰？', content.choices.report, ['act4a-01', 'act4b-01', 'act4c-01'], [{reportingRequired:true,reportedImmediately:true,reportRoute:'yinghe'}, {reportingRequired:true,reportedImmediately:true,reportRoute:'yijun'}, {reportingRequired:true,reportedImmediately:false,reportRoute:'withheld'}]);
  nodes['report-entry'] = { type:'route', chapter:'chapter4', flag:'anyRisk', yes:'report-choice', no:'social-choice' };
  choice('social-choice', 'chapter4', '回公司的路上，你想怎麼利用這段時間？', content.choices.social, ['act4safea-01', 'act4safeb-01', 'act4safec-01'], [{reportingRequired:false,reportRoute:'yinghe'}, {reportingRequired:false,reportRoute:'yijun'}, {reportingRequired:false,reportRoute:'routine'}]);
  choice('bank-choice', 'chapter5', '熟悉的聲音催促你送件，你決定怎麼做？', content.choices.bank, ['act5a-01', 'act5b-01'], [{unverifiedChangeSubmitted:false}, {unverifiedChangeSubmitted:true}]);
  choice('disclosure-choice', 'chapter6', '你願意補上完整經過嗎？', content.choices.disclosure, ['ending-route', 'ending3-intro'], [{fullDisclosure:true}, {fullDisclosure:false}]);
  choice('work-choice', 'chapter6', '今天的確認都已留下紀錄，接下來你想先做什麼？', content.choices.work, ['act6safea-01', 'act6safeb-01'], [{workReview:'planning'}, {workReview:'learning'}]);
  nodes['ending-route'] = { type:'route', chapter:'chapter6', flag:'anyRisk', yes:'ending2-intro', no:'ending1-intro' };
  nodes['epilogue-route'] = { type:'route', chapter:'ending1', flag:'reportRoute', equals:'yinghe', yes:'epilogueYinghe-01', no:'epilogue-yijun-route' };
  nodes['epilogue-yijun-route'] = { type:'route', chapter:'ending1', flag:'reportRoute', equals:'yijun', yes:'epilogueYijun-01', no:'ending1close-01' };
  nodes['ending3-reconsider'] = { type:'choice', chapter:'ending3', text:'是否回到會議室，把尚未說出的部分補上？', background:'meetingEmpty', location:'晴川保經 · 客戶會談室', choices:[
    {label:'回到選項五。',next:'disclosure-choice',rewind:true}, {label:'結束本次故事，查看事件回顧。',next:'ending3-end'}
  ] };
  const endings = {
    ending1:{ name:'確認之後的明天', subtitle:'雨停之前，請先確認', description:'你留下了確認的時間，也守住了交到手上的信任。' },
    ending2:{ name:'尚未修好的晴天', subtitle:'裂縫仍然有人接住', description:'風險曾經發生。完整說明之後，處置與修復才有機會繼續。' },
    ending3:{ name:'被延後的明天', subtitle:'沒有回覆的訊息', description:'尚未說出的細節，讓別人只能在不完整的資訊下繼續工作。' }
  };
  for (const id of Object.keys(endings)) nodes[id+'-end'] = { type:'end',chapter:id,ending:id,...(id==='ending3'?{background:'meetingEmpty',location:'晴川保經 · 客戶會談室'}:id==='ending1'?{background:'officeEvening',location:'晴川保經 · 下班前'}:{}) };
  function anyRisk(flags) { return !!(flags.credentialExposureSuspected || flags.customerDataExposureSuspected || flags.unverifiedChangeSubmitted); }
  function review(flags) {
    const seen = key => Object.prototype.hasOwnProperty.call(flags, key);
    const report = !seen('reportingRequired')
      ? { title:'第四幕通報與交流', action:'未經歷此段。', impact:'沒有本段選擇紀錄。', alternative:'有疑似外洩時立即通報；日常問題可依需要請教。' }
      : flags.reportingRequired
        ? { title:'通報時間', action:flags.reportedImmediately?(flags.reportRoute==='yijun'?'向怡君坦白，一起立即聯絡映禾。':'立即向映禾完整說明。'):'選擇先不說，未即時通報。', impact:flags.reportedImmediately?'團隊能提早確認與處置；歷史風險仍保留。':'延後通報可能增加調查與處置的困難。', alternative:'先通報已知經過與不確定處，不必等自己查清楚。' }
        : { title:'第四幕日常交流', action:'當時未發生帳密或客戶資料疑似外洩，無須新增事件通報。'+(flags.reportRoute==='yinghe'?'向映禾請教後續流程。':flags.reportRoute==='yijun'?'與怡君交流客戶會面的心得。':'整理待辦事項，依原定流程繼續工作。'), impact:'日常請教與正常工作均不構成延誤通報；可疑郵件的查證回報另行記錄。', alternative:'依需要請教同事；若後續發現異常，再立即通報。' };
    return [
      { title:'可疑郵件', action:!seen('credentialExposureSuspected')?'未經歷此段。':flags.credentialExposureSuspected?'曾在可疑頁面輸入帳密，沒有核准驗證。':'由既有書籤與聯絡方式查證並回報。', impact:flags.credentialExposureSuspected?'未核准驗證仍須處理帳密風險。':'避免把熟悉外觀當成可信任入口。', alternative:'以既有入口查證，誤輸帳密時立即通報。' },
      { title:'客戶資料', action:!seen('customerDataExposureSuspected')?'未經歷此段。':flags.customerDataExposureSuspected?'曾將整包客戶文件放入公開分享連結。':'先確認身分、客戶意願與授權，依程序提供必要資料。', impact:flags.customerDataExposureSuspected?'撤銷連結也不能保證先前沒有下載。':'客戶保有決定資料提供範圍的權利。', alternative:'確認收件人、授權及必要範圍，使用核准的傳送方式。' },
      report,
      { title:'冒名指示與變更申請', action:!seen('unverifiedChangeSubmitted')?'未經歷此段。':flags.unverifiedChangeSubmitted?'未核對就送出帳戶變更，已由覆核攔下。':'透過既有電話回撥，發現冒名指示並停止變更。', impact:flags.unverifiedChangeSubmitted?'未進入後續撥款，但仍保留未核對即送件的紀錄。':'熟悉聲音與案件細節不能單獨證明身分。', alternative:'回撥既有電話，依程序確認申請人與帳戶。' },
      !anyRisk(flags) ? { title:'工作回顧與後續安排', action:!seen('workReview')?'尚未完成日常回顧。':flags.workReview==='planning'?'確認後續工作與客戶聯繫安排。':'整理今天學到的查證重點。', impact:'以正常工作回顧銜接後續服務。', alternative:'留下核對紀錄與負責窗口，遇到新的要求再確認。' } : { title:'完整說明', action:!seen('fullDisclosure')?'尚未進入會議選擇。':flags.fullDisclosure?'補上完整經過與不確定之處。':'只說已被發現的部分。', impact:flags.fullDisclosure?'團隊可以依完整經過繼續處置；曾發生的事件不會因此消失。':'缺漏的時間軸讓團隊難以確認實際影響。', alternative:'完整說明已知與未知，配合調查及後續聯繫。' }
    ];
  }
  function describe(key, flags) {
    if (key === 'timeline') return review(flags).slice(0,4).map(entry=>entry.title+'：'+entry.action).join('\n\n');
    if (key === 'phone') {
      const lines=[];
      if(flags.credentialExposureSuspected) lines.push('先前那筆未核准的登入驗證通知，還留在手機裡。');
      if(flags.customerDataExposureSuspected) lines.push('剛送出的分享連結停在對話裡，我還沒確認誰看過。');
      return lines.length?lines.join('\n\n'):'下午的待辦清單還有幾項沒有完成。';
    }
    return '';
  }
  const story = { version: 'full-03', title: '雨停之前，請先確認', assets, characterNames, chapters, nodes, endings, anyRisk, review, describe, starts: ['prologue-intro', 'chapter1-intro', 'chapter2-intro', 'chapter3-intro', 'chapter4-intro', 'chapter5-intro', 'chapter6-intro'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = story;
  else root.VN_STORY = story;
})(typeof globalThis !== 'undefined' ? globalThis : this);

// Generated from docs/story/v2/完整腳本.md by npm run sync:story.
(function(root){const data={
  "version": "v2-02",
  "title": "雨停之前，請先確認",
  "assets": {
    "station": "assets/backgrounds/bg_prologue_station_rain_morning_v04.png",
    "office": "assets/backgrounds/bg_act01_office_morning_v01.png",
    "evening": "assets/backgrounds/bg-act05-office-evening-v01.png",
    "meeting": "assets/backgrounds/bg_ending03_meeting_room_empty_v01.png",
    "bus": "assets/backgrounds/bg_act04_bus_rain_afternoon_v02.png",
    "arcade": "assets/backgrounds/bg_act04_arcade_rain_afternoon_v01.png",
    "yijunTowel": "assets/characters/chen_yijun/yijun_act01_welcome_v03.png",
    "yijun": "assets/characters/chen_yijun/yijun_03_talk_gentle_v01.png",
    "yinghe": "assets/characters/xu_yinghe/yinghe_03_talk_composed_v01.png",
    "yingheExplain": "assets/characters/xu_yinghe/yinghe_01_explain_v01.png",
    "mingda": "assets/characters/zhou_mingda/mingda_01_mug_smile_v01.png",
    "shuheng": "assets/characters/ye_shuheng/shuheng_01_folder_smile_v01.png",
    "zhiyuan": "assets/characters/shen_zhiyuan/zhiyuan_01_phone_smile_v02.png",
    "rongchang": "assets/characters/chen_rongchang/rongchang_01_folder_smile_v01.png"
  },
  "characterNames": {
    "yijun": "陳怡君",
    "yinghe": "許映禾",
    "mingda": "周明達",
    "shuheng": "葉書衡",
    "zhiyuan": "沈知遠",
    "rongchang": "陳榮昌",
    "yijunTowel": "陳怡君",
    "yingheExplain": "許映禾"
  },
  "chapters": {
    "prologue": {
      "name": "序章",
      "number": "PROLOGUE",
      "title": "那些交到手上的明天",
      "location": "車站月台 · 清晨",
      "background": "station",
      "start": "v2-p-start"
    },
    "chapter1": {
      "name": "第一章",
      "number": "CHAPTER 01",
      "title": "同一張桌子的不同位置",
      "location": "晴川保經 · 上午",
      "background": "office",
      "start": "v2-c1-start",
      "interlude": {
        "elapsed": "三年後",
        "place": "晴川保經辦公室"
      }
    },
    "chapter2": {
      "name": "第二章",
      "number": "CHAPTER 02",
      "title": "可以慢慢問的事",
      "location": "晴川保經 · 第二週",
      "background": "office",
      "start": "v2-c2-start",
      "interlude": {
        "elapsed": "到職第二週",
        "place": "晴川保經辦公室"
      }
    }
  },
  "nodes": {
    "v2-p-start": {
      "id": "v2-p-start",
      "type": "scene",
      "chapter": "prologue",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-001"
    },
    "v2-p-start-001": {
      "id": "v2-p-start-001",
      "type": "line",
      "chapter": "prologue",
      "text": "父親留下的手錶，總是慢三分鐘。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-002"
    },
    "v2-p-start-002": {
      "id": "v2-p-start-002",
      "type": "line",
      "chapter": "prologue",
      "text": "母親催過他幾次，他總說慢一點沒關係。那只手錶便一直沒有送修。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-003"
    },
    "v2-p-start-003": {
      "id": "v2-p-start-003",
      "type": "line",
      "chapter": "prologue",
      "text": "他走的那個冬天，我才知道一個人的離開，會留下多少需要填寫的欄位。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-004"
    },
    "v2-p-start-004": {
      "id": "v2-p-start-004",
      "type": "line",
      "chapter": "prologue",
      "text": "餐桌上放著診斷證明、收據，還有一張被摺過四次的保單。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-005"
    },
    "v2-p-start-005": {
      "id": "v2-p-start-005",
      "type": "line",
      "chapter": "prologue",
      "text": "母親照著清單找文件。我拿著電話，在幾個窗口之間來回說明同一件事。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-006"
    },
    "v2-p-start-006": {
      "id": "v2-p-start-006",
      "type": "line",
      "chapter": "prologue",
      "text": "每次對方說稍等，我都盯著父親的手錶。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-007"
    },
    "v2-p-start-007": {
      "id": "v2-p-start-007",
      "type": "line",
      "chapter": "prologue",
      "text": "如果我再快一點，是不是就能讓她少等一次？",
      "background": "station",
      "location": "車站月台 · 清晨",
      "speaker": "林以澄",
      "role": "內心獨白",
      "next": "v2-p-start-008"
    },
    "v2-p-start-008": {
      "id": "v2-p-start-008",
      "type": "line",
      "chapter": "prologue",
      "text": "有一天，母親把一張申請書推過來，問這裡簽下去，接下來會怎麼樣。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-009"
    },
    "v2-p-start-009": {
      "id": "v2-p-start-009",
      "type": "line",
      "chapter": "prologue",
      "text": "我讀了兩遍，還是不知道該怎麼回答她。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-010"
    },
    "v2-p-start-010": {
      "id": "v2-p-start-010",
      "type": "line",
      "chapter": "prologue",
      "text": "後來，協助我們的經紀人把文件分開，留下當天需要處理的幾份。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-011"
    },
    "v2-p-start-011": {
      "id": "v2-p-start-011",
      "type": "line",
      "chapter": "prologue",
      "text": "他沒有承諾馬上完成，只把下一次聯絡的日期寫在紙上。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-012"
    },
    "v2-p-start-012": {
      "id": "v2-p-start-012",
      "type": "line",
      "chapter": "prologue",
      "text": "母親把那張紙收進資料夾。那天晚上，她終於沒有再把所有文件攤滿桌面。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-013"
    },
    "v2-p-start-013": {
      "id": "v2-p-start-013",
      "type": "line",
      "chapter": "prologue",
      "text": "我記住了母親收好資料後，終於鬆了一口氣的樣子。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-014"
    },
    "v2-p-start-014": {
      "id": "v2-p-start-014",
      "type": "line",
      "chapter": "prologue",
      "text": "三年後，晴川保經的面試官問我，為什麼想做這份工作。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-015"
    },
    "v2-p-start-015": {
      "id": "v2-p-start-015",
      "type": "line",
      "chapter": "prologue",
      "text": "我想成為能替別人把事情整理好的人。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "speaker": "林以澄",
      "next": "v2-p-start-016"
    },
    "v2-p-start-016": {
      "id": "v2-p-start-016",
      "type": "line",
      "chapter": "prologue",
      "text": "回答時，我把左手藏在桌下。父親的手錶戴在那裡，錶帶還有一點鬆。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-017"
    },
    "v2-p-start-017": {
      "id": "v2-p-start-017",
      "type": "line",
      "chapter": "prologue",
      "text": "錄取通知寄來時，我第一個念頭，是終於能讓別人不必像我們那樣等待。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "next": "v2-p-start-018"
    },
    "v2-p-start-018": {
      "id": "v2-p-start-018",
      "type": "line",
      "chapter": "prologue",
      "text": "我想，至少這次能由我來幫忙，讓別人少一點慌張。",
      "background": "station",
      "location": "車站月台 · 清晨",
      "speaker": "林以澄",
      "role": "內心獨白",
      "next": "v2-c1-start"
    },
    "v2-c1-start": {
      "id": "v2-c1-start",
      "type": "scene",
      "chapter": "chapter1",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "next": "v2-c1-start-001"
    },
    "v2-c1-start-001": {
      "id": "v2-c1-start-001",
      "type": "line",
      "chapter": "chapter1",
      "text": "推開門時，雨傘上的水沿著手背滑進袖口。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "next": "v2-c1-start-002"
    },
    "v2-c1-start-002": {
      "id": "v2-c1-start-002",
      "type": "line",
      "chapter": "chapter1",
      "text": "你就是林以澄？先擦一下，毛巾是乾淨的。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "陳怡君",
      "character": "yijunTowel",
      "next": "v2-c1-start-003"
    },
    "v2-c1-start-003": {
      "id": "v2-c1-start-003",
      "type": "line",
      "chapter": "chapter1",
      "text": "她遞來一條毛巾。針織衫的袖口繡著一朵小黃花。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "yijunTowel",
      "next": "v2-c1-start-004"
    },
    "v2-c1-start-004": {
      "id": "v2-c1-start-004",
      "type": "line",
      "chapter": "chapter1",
      "text": "陳怡君。報到通知上寫著，這位資深同事會帶我熟悉工作。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "yijunTowel",
      "next": "v2-c1-start-005"
    },
    "v2-c1-start-005": {
      "id": "v2-c1-start-005",
      "type": "line",
      "chapter": "chapter1",
      "text": "我原本想好要怎麼打招呼，這時卻只顧著擦乾頭髮。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "yijunTowel",
      "next": "v2-c1-start-006"
    },
    "v2-c1-start-006": {
      "id": "v2-c1-start-006",
      "type": "line",
      "chapter": "chapter1",
      "text": "謝謝。我有帶傘，沒想到袖子還是濕了。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "character": "yijunTowel",
      "next": "v2-c1-start-007"
    },
    "v2-c1-start-007": {
      "id": "v2-c1-start-007",
      "type": "line",
      "chapter": "chapter1",
      "text": "今天風大，撐傘也擋不住。坐下來慢慢擦。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "陳怡君",
      "character": "yijunTowel",
      "next": "v2-c1-start-008"
    },
    "v2-c1-start-008": {
      "id": "v2-c1-start-008",
      "type": "line",
      "chapter": "chapter1",
      "text": "她指了指窗旁的位子。桌面很乾淨，連插座的位置都先留好了。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "yijunTowel",
      "next": "v2-c1-start-009"
    },
    "v2-c1-start-009": {
      "id": "v2-c1-start-009",
      "type": "line",
      "chapter": "chapter1",
      "text": "坐這邊。下午會有陽光，冬天比較不冷。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "陳怡君",
      "character": "yijunTowel",
      "next": "v2-c1-start-010"
    },
    "v2-c1-start-010": {
      "id": "v2-c1-start-010",
      "type": "line",
      "chapter": "chapter1",
      "text": "來之前，我只想過座位離主管多遠。她卻先告訴我，這裡什麼時候曬得到太陽。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "yijunTowel",
      "next": "v2-c1-start-011"
    },
    "v2-c1-start-011": {
      "id": "v2-c1-start-011",
      "type": "line",
      "chapter": "chapter1",
      "text": "先別把包包放在主機旁邊，那裡等一下要接線。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-012"
    },
    "v2-c1-start-012": {
      "id": "v2-c1-start-012",
      "type": "line",
      "chapter": "chapter1",
      "text": "她把帳號啟用說明轉向我，隔著銀框眼鏡看了看我的螢幕，沒有催促的意思。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "yingheExplain",
      "next": "v2-c1-start-013"
    },
    "v2-c1-start-013": {
      "id": "v2-c1-start-013",
      "type": "line",
      "chapter": "chapter1",
      "text": "許映禾，負責公司的資訊與行政管理。剛才領識別證時，我已在簽收單上看過她的名字。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "yingheExplain",
      "next": "v2-c1-start-014"
    },
    "v2-c1-start-014": {
      "id": "v2-c1-start-014",
      "type": "line",
      "chapter": "chapter1",
      "text": "沒想到連座位上的電腦，也是她先替我準備好的。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "yingheExplain",
      "next": "v2-c1-start-015"
    },
    "v2-c1-start-015": {
      "id": "v2-c1-start-015",
      "type": "line",
      "chapter": "chapter1",
      "text": "包包可以先放椅子旁邊。等線接好了，我們再一起看設定。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-016"
    },
    "v2-c1-start-016": {
      "id": "v2-c1-start-016",
      "type": "line",
      "chapter": "chapter1",
      "text": "好，麻煩妳了。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "character": "yingheExplain",
      "next": "v2-c1-start-017"
    },
    "v2-c1-start-017": {
      "id": "v2-c1-start-017",
      "type": "line",
      "chapter": "chapter1",
      "text": "我挪好包包，將毛巾摺起來放在桌角。映禾接好線，確認螢幕亮了，才指向說明紙上的第一項。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "yingheExplain",
      "next": "v2-c1-start-018"
    },
    "v2-c1-start-018": {
      "id": "v2-c1-start-018",
      "type": "line",
      "chapter": "chapter1",
      "text": "帳號設定先用專用密碼。密碼管理工具已經準備好，接著做多因素驗證。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "專用密碼",
          "next": "v2-c1-start-019",
          "completedFlag": "learned_C01"
        },
        {
          "label": "密碼管理工具",
          "next": "v2-c1-start-023",
          "completedFlag": "learned_C02"
        },
        {
          "label": "多因素驗證",
          "next": "v2-c1-start-028",
          "completedFlag": "learned_C04"
        }
      ],
      "next": "v2-c1-start-032"
    },
    "v2-c1-start-019": {
      "id": "v2-c1-start-019",
      "type": "line",
      "chapter": "chapter1",
      "text": "專用，是不能跟其他網站相同的意思嗎？",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "character": "yingheExplain",
      "next": "v2-c1-start-020"
    },
    "v2-c1-start-020": {
      "id": "v2-c1-start-020",
      "type": "line",
      "chapter": "chapter1",
      "text": "對。每個帳號各用不同的密碼，公司帳號也不要沿用私人帳號的。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-021"
    },
    "v2-c1-start-021": {
      "id": "v2-c1-start-021",
      "type": "line",
      "chapter": "chapter1",
      "text": "某個網站的保護出了問題，至少不會因為重複使用，連其他帳號也一起受影響。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-022"
    },
    "v2-c1-start-022": {
      "id": "v2-c1-start-022",
      "type": "line",
      "chapter": "chapter1",
      "text": "只在同一組後面加年份或網站名稱，仍是容易預測的變形。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_C01": true
      },
      "next": "v2-c1-start-018"
    },
    "v2-c1-start-023": {
      "id": "v2-c1-start-023",
      "type": "line",
      "chapter": "chapter1",
      "text": "每個地方都不同，真的記得住嗎？",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "character": "yingheExplain",
      "next": "v2-c1-start-024"
    },
    "v2-c1-start-024": {
      "id": "v2-c1-start-024",
      "type": "line",
      "chapter": "chapter1",
      "text": "不用全靠自己記。核准的工具可以產生、保存不同的長密碼，需要時協助填入。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-025"
    },
    "v2-c1-start-025": {
      "id": "v2-c1-start-025",
      "type": "line",
      "chapter": "chapter1",
      "text": "用來解鎖工具的主密碼要獨立、夠長，復原方式也要保護好。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-026"
    },
    "v2-c1-start-026": {
      "id": "v2-c1-start-026",
      "type": "line",
      "chapter": "chapter1",
      "text": "不用刻意堆滿符號。避免短而好猜的組合，依公司的帳號規範設定。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-027"
    },
    "v2-c1-start-027": {
      "id": "v2-c1-start-027",
      "type": "line",
      "chapter": "chapter1",
      "text": "自動填入與否都不是網站可信的保證。有異常時，仍要核對入口。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_C02": true
      },
      "next": "v2-c1-start-018"
    },
    "v2-c1-start-028": {
      "id": "v2-c1-start-028",
      "type": "line",
      "chapter": "chapter1",
      "text": "多因素，是多輸入一組密碼嗎？",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "character": "yingheExplain",
      "next": "v2-c1-start-029"
    },
    "v2-c1-start-029": {
      "id": "v2-c1-start-029",
      "type": "line",
      "chapter": "chapter1",
      "text": "需要不同類型的證明。密碼是你知道的東西，驗證器可以證明你持有裝置。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-030"
    },
    "v2-c1-start-030": {
      "id": "v2-c1-start-030",
      "type": "line",
      "chapter": "chapter1",
      "text": "兩組密碼仍是同一類。沒有發起登入，卻收到驗證要求，就不要核准。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v2-c1-start-031"
    },
    "v2-c1-start-031": {
      "id": "v2-c1-start-031",
      "type": "line",
      "chapter": "chapter1",
      "text": "驗證碼也不要交給別人。如果已在可疑頁面輸入密碼，即使沒核准仍須通報。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_C04": true
      },
      "next": "v2-c1-start-018"
    },
    "v2-c1-start-032": {
      "id": "v2-c1-start-032",
      "type": "line",
      "chapter": "chapter1",
      "text": "我先照這份說明完成。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "character": "yingheExplain",
      "next": "v2-c1-start-033"
    },
    "v2-c1-start-033": {
      "id": "v2-c1-start-033",
      "type": "line",
      "chapter": "chapter1",
      "text": "我照著說明進入公司系統。映禾確認登入畫面正常，才將說明紙留在桌上。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "yingheExplain",
      "next": "v2-c1-start-034"
    },
    "v2-c1-start-034": {
      "id": "v2-c1-start-034",
      "type": "line",
      "chapter": "chapter1",
      "text": "以澄，坐得還習慣嗎？有不懂的就問，別一個人卡到下班。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v2-c1-start-035"
    },
    "v2-c1-start-035": {
      "id": "v2-c1-start-035",
      "type": "line",
      "chapter": "chapter1",
      "text": "拿著粉紅色杯子的主管走到桌旁，笑著看了看我還沒整理好的座位。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "mingda",
      "next": "v2-c1-start-036"
    },
    "v2-c1-start-036": {
      "id": "v2-c1-start-036",
      "type": "line",
      "chapter": "chapter1",
      "text": "周明達，帶我們這一組的業務主管。面試時，就是他聽我說了想來晴川的原因。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "mingda",
      "next": "v2-c1-start-037"
    },
    "v2-c1-start-037": {
      "id": "v2-c1-start-037",
      "type": "line",
      "chapter": "chapter1",
      "text": "他又帶我認了一下附近的同事，交代下午會有人帶我看收件資料。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "mingda",
      "next": "v2-c1-start-038"
    },
    "v2-c1-start-038": {
      "id": "v2-c1-start-038",
      "type": "line",
      "chapter": "chapter1",
      "text": "他下午可以幫忙整理收件吧？我跟他一起做。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c1-start-039"
    },
    "v2-c1-start-039": {
      "id": "v2-c1-start-039",
      "type": "line",
      "chapter": "chapter1",
      "text": "我還沒開口，她已經在自己的清單旁寫下我的名字。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "yijun",
      "next": "v2-c1-start-040"
    },
    "v2-c1-start-040": {
      "id": "v2-c1-start-040",
      "type": "line",
      "chapter": "chapter1",
      "text": "先讓他熟悉。做不完就告訴我，我來排順序。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v2-c1-start-041"
    },
    "v2-c1-start-041": {
      "id": "v2-c1-start-041",
      "type": "line",
      "chapter": "chapter1",
      "text": "好，我看著時間。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c1-start-042"
    },
    "v2-c1-start-042": {
      "id": "v2-c1-start-042",
      "type": "line",
      "chapter": "chapter1",
      "text": "怡君拿起我放在桌腳的濕傘，替我移到門邊的傘架。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "character": "yijun",
      "next": "v2-c1-start-043"
    },
    "v2-c1-start-043": {
      "id": "v2-c1-start-043",
      "type": "line",
      "chapter": "chapter1",
      "text": "我本來想問下午會做多久，見她又替我收傘，一時不好意思開口。",
      "background": "office",
      "location": "晴川保經 · 星期一上午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "yijun",
      "next": "v2-c1-password"
    },
    "v2-c1-password": {
      "id": "v2-c1-password",
      "type": "scene",
      "chapter": "chapter1",
      "background": "office",
      "location": "晴川保經 · 午前",
      "next": "v2-c1-password-001"
    },
    "v2-c1-password-001": {
      "id": "v2-c1-password-001",
      "type": "line",
      "chapter": "chapter1",
      "text": "登入設定告一段落後，我拿出手機，準備補交報到用的進修證明。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "next": "v2-c1-password-002"
    },
    "v2-c1-password-002": {
      "id": "v2-c1-password-002",
      "type": "line",
      "chapter": "chapter1",
      "text": "收據還放在以前上課的網站裡。我找到原先存下的網址，卻想不起密碼。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "next": "v2-c1-password-003"
    },
    "v2-c1-password-003": {
      "id": "v2-c1-password-003",
      "type": "line",
      "chapter": "chapter1",
      "text": "我確認是原來的網站，按下忘記密碼，照著畫面完成信箱驗證。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "next": "v2-c1-password-004"
    },
    "v2-c1-password-004": {
      "id": "v2-c1-password-004",
      "type": "line",
      "chapter": "chapter1",
      "text": "官方寄來的信裡沒有重設連結，直接列出我原本使用的密碼。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "next": "v2-c1-password-005"
    },
    "v2-c1-password-005": {
      "id": "v2-c1-password-005",
      "type": "line",
      "chapter": "chapter1",
      "text": "這組我認得。以前好像不只在這裡用過。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "林以澄",
      "role": "內心獨白",
      "next": "v2-c1-password-006"
    },
    "v2-c1-password-006": {
      "id": "v2-c1-password-006",
      "type": "line",
      "chapter": "chapter1",
      "text": "收到了？先別把含密碼的畫面分享出去。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-007"
    },
    "v2-c1-password-007": {
      "id": "v2-c1-password-007",
      "type": "line",
      "chapter": "chapter1",
      "text": "它直接寄了原本那組給我。我還以為會叫我重新設定。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "林以澄",
      "character": "yinghe",
      "interactions": [
        {
          "label": "原本那組",
          "next": "v2-c1-password-008",
          "completedFlag": "learned_C03"
        }
      ],
      "next": "v2-c1-password-015"
    },
    "v2-c1-password-008": {
      "id": "v2-c1-password-008",
      "type": "line",
      "chapter": "chapter1",
      "text": "這封確實是官方寄來的。這樣處理有問題嗎？",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c1-password-009"
    },
    "v2-c1-password-009": {
      "id": "v2-c1-password-009",
      "type": "line",
      "chapter": "chapter1",
      "text": "寄回原密碼，表示網站能取回或重現它，也讓信箱多留下一份可讀的密碼。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-010"
    },
    "v2-c1-password-010": {
      "id": "v2-c1-password-010",
      "type": "line",
      "chapter": "chapter1",
      "text": "較妥善的做法，是驗證身分後讓你設定新的，不把舊密碼直接寄回來。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-011"
    },
    "v2-c1-password-011": {
      "id": "v2-c1-password-011",
      "type": "line",
      "chapter": "chapter1",
      "text": "光看這封信，還不能斷定網站實際怎麼保存。但這種回傳方式有風險。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-012"
    },
    "v2-c1-password-012": {
      "id": "v2-c1-password-012",
      "type": "line",
      "chapter": "chapter1",
      "text": "如果其他帳號也用過呢？",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c1-password-013"
    },
    "v2-c1-password-013": {
      "id": "v2-c1-password-013",
      "type": "line",
      "chapter": "chapter1",
      "text": "從各自可信任的入口改成不同密碼。刪掉這封信，不能取代處理重複使用的帳號。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-014"
    },
    "v2-c1-password-014": {
      "id": "v2-c1-password-014",
      "type": "line",
      "chapter": "chapter1",
      "text": "這也是不同網站要用專用密碼的原因。不同地方的保護品質，可能差很多。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_C03": true
      },
      "next": "v2-c1-password-007"
    },
    "v2-c1-password-015": {
      "id": "v2-c1-password-015",
      "type": "line",
      "chapter": "chapter1",
      "text": "其他帳號和復原信箱也可以一起整理。先別急著把信轉給任何人。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "其他帳號",
          "next": "v2-c1-password-016",
          "completedFlag": "learned_C01"
        },
        {
          "label": "復原信箱",
          "next": "v2-c1-password-019",
          "completedFlag": "learned_C05"
        }
      ],
      "next": "v2-c1-password-023"
    },
    "v2-c1-password-016": {
      "id": "v2-c1-password-016",
      "type": "line",
      "chapter": "chapter1",
      "text": "只改這個網站，其他地方可以先放著嗎？",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c1-password-017"
    },
    "v2-c1-password-017": {
      "id": "v2-c1-password-017",
      "type": "line",
      "chapter": "chapter1",
      "text": "如果用的是同一組，就要分別處理。換成彼此不同的密碼，減少連帶風險。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-018"
    },
    "v2-c1-password-018": {
      "id": "v2-c1-password-018",
      "type": "line",
      "chapter": "chapter1",
      "text": "別只在舊組合加一個符號。需要時用公司核准的工具管理工作帳號。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_C01": true
      },
      "next": "v2-c1-password-015"
    },
    "v2-c1-password-019": {
      "id": "v2-c1-password-019",
      "type": "line",
      "chapter": "chapter1",
      "text": "連復原用的信箱也要檢查？",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c1-password-020"
    },
    "v2-c1-password-020": {
      "id": "v2-c1-password-020",
      "type": "line",
      "chapter": "chapter1",
      "text": "它可能決定誰能重新取得帳號。確認仍由你掌握，也保護好信箱本身。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-021"
    },
    "v2-c1-password-021": {
      "id": "v2-c1-password-021",
      "type": "line",
      "chapter": "chapter1",
      "text": "帳號有異常時，不只看密碼。登入紀錄、復原方式與現有工作階段都可能需要檢查。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-022"
    },
    "v2-c1-password-022": {
      "id": "v2-c1-password-022",
      "type": "line",
      "chapter": "chapter1",
      "text": "改密碼是否會讓所有登入失效，要看服務設計。公司的帳號交由權責人員協助。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_C05": true
      },
      "next": "v2-c1-password-015"
    },
    "v2-c1-password-023": {
      "id": "v2-c1-password-023",
      "type": "line",
      "chapter": "chapter1",
      "text": "我將手機收回來，重新看了一遍信件。映禾坐在旁邊，繼續確認公司的設定。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "character": "yinghe",
      "next": "v2-c1-password-024"
    },
    "v2-c1-password-024": {
      "id": "v2-c1-password-024",
      "type": "line",
      "chapter": "chapter1",
      "text": "妳先忙沒關係，我可以自己整理。快中午了，別耽誤妳吃飯。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c1-password-025"
    },
    "v2-c1-password-025": {
      "id": "v2-c1-password-025",
      "type": "line",
      "chapter": "chapter1",
      "text": "現在還沒到午休。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-password-026"
    },
    "v2-c1-password-026": {
      "id": "v2-c1-password-026",
      "type": "line",
      "chapter": "chapter1",
      "text": "她看了一眼時鐘，才補了一句。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "character": "yinghe",
      "next": "v2-c1-password-027"
    },
    "v2-c1-password-027": {
      "id": "v2-c1-password-027",
      "type": "line",
      "chapter": "chapter1",
      "text": "不過，謝謝你提醒我。忙起來真的會忘記看時間。",
      "background": "office",
      "location": "晴川保經 · 午前",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-folder"
    },
    "v2-c1-folder": {
      "id": "v2-c1-folder",
      "type": "scene",
      "chapter": "chapter1",
      "background": "office",
      "location": "晴川保經 · 午後",
      "next": "v2-c1-folder-001"
    },
    "v2-c1-folder-001": {
      "id": "v2-c1-folder-001",
      "type": "line",
      "chapter": "chapter1",
      "text": "午休後，書衡拿著文件夾來到我桌旁。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "next": "v2-c1-folder-002"
    },
    "v2-c1-folder-002": {
      "id": "v2-c1-folder-002",
      "type": "line",
      "chapter": "chapter1",
      "text": "葉書衡，負責作業與覆核。早上明達介紹同事時，說我之後交出去的資料會先經過他。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "林以澄",
      "role": "內心獨白",
      "next": "v2-c1-folder-003"
    },
    "v2-c1-folder-003": {
      "id": "v2-c1-folder-003",
      "type": "line",
      "chapter": "chapter1",
      "text": "先看這幾份，讓你熟悉格式。裡面的姓名和資料都已經換過了。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-004"
    },
    "v2-c1-folder-004": {
      "id": "v2-c1-folder-004",
      "type": "line",
      "chapter": "chapter1",
      "text": "我以為會先收到一疊退件。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-folder-005"
    },
    "v2-c1-folder-005": {
      "id": "v2-c1-folder-005",
      "type": "line",
      "chapter": "chapter1",
      "text": "那要等你先交過來。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-006"
    },
    "v2-c1-folder-006": {
      "id": "v2-c1-folder-006",
      "type": "line",
      "chapter": "chapter1",
      "text": "我抬頭看他，才發現他也在笑，原本繃著的肩膀鬆了一點。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "character": "shuheng",
      "next": "v2-c1-folder-007"
    },
    "v2-c1-folder-007": {
      "id": "v2-c1-folder-007",
      "type": "line",
      "chapter": "chapter1",
      "text": "你負責的範圍先到這裡。整個部門共用資料，不代表每個人都需要全部內容。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "interactions": [
        {
          "label": "負責的範圍",
          "next": "v2-c1-folder-008",
          "completedFlag": "learned_E01"
        }
      ],
      "next": "v2-c1-folder-012"
    },
    "v2-c1-folder-008": {
      "id": "v2-c1-folder-008",
      "type": "line",
      "chapter": "chapter1",
      "text": "是因為我還是新人嗎？",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-folder-009"
    },
    "v2-c1-folder-009": {
      "id": "v2-c1-folder-009",
      "type": "line",
      "chapter": "chapter1",
      "text": "依工作需要分配。資歷深的人，也不會因此有權看所有客戶的資料。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-010"
    },
    "v2-c1-folder-010": {
      "id": "v2-c1-folder-010",
      "type": "line",
      "chapter": "chapter1",
      "text": "先確認誰需要知道、需要做什麼，再給足夠的權限；帳號與權限不要互相借用。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-011"
    },
    "v2-c1-folder-011": {
      "id": "v2-c1-folder-011",
      "type": "line",
      "chapter": "chapter1",
      "text": "能打開，不等於這次工作就能使用或提供出去。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "set": {
        "learned_E01": true
      },
      "next": "v2-c1-folder-007"
    },
    "v2-c1-folder-012": {
      "id": "v2-c1-folder-012",
      "type": "line",
      "chapter": "chapter1",
      "text": "範例先看這次需要的文件，再核對正式來源。不要為了備用，把整包一起收進來。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "interactions": [
        {
          "label": "這次需要的文件",
          "next": "v2-c1-folder-013",
          "completedFlag": "learned_D04"
        },
        {
          "label": "正式來源",
          "next": "v2-c1-folder-016",
          "completedFlag": "learned_G01"
        }
      ],
      "next": "v2-c1-folder-019"
    },
    "v2-c1-folder-013": {
      "id": "v2-c1-folder-013",
      "type": "line",
      "chapter": "chapter1",
      "text": "先收齊，之後不是比較不會漏？",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-folder-014"
    },
    "v2-c1-folder-014": {
      "id": "v2-c1-folder-014",
      "type": "line",
      "chapter": "chapter1",
      "text": "先確認用途與必要範圍。多收的部分，也多了一份保存及誤傳的風險。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-015"
    },
    "v2-c1-folder-015": {
      "id": "v2-c1-folder-015",
      "type": "line",
      "chapter": "chapter1",
      "text": "這次申請取得的資料，不代表以後可以改作其他用途。目的改變要重新確認依據。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "set": {
        "learned_D04": true
      },
      "next": "v2-c1-folder-012"
    },
    "v2-c1-folder-016": {
      "id": "v2-c1-folder-016",
      "type": "line",
      "chapter": "chapter1",
      "text": "檔名有日期，找最新的就可以嗎？",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-folder-017"
    },
    "v2-c1-folder-017": {
      "id": "v2-c1-folder-017",
      "type": "line",
      "chapter": "chapter1",
      "text": "日期只是線索。還要看來源、誰修改、改了什麼，以及哪一版已經確認。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-018"
    },
    "v2-c1-folder-018": {
      "id": "v2-c1-folder-018",
      "type": "line",
      "chapter": "chapter1",
      "text": "別人轉來的更新版，不一定就是目前獲授權使用的版本。遇到差異先核對。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "set": {
        "learned_G01": true
      },
      "next": "v2-c1-folder-012"
    },
    "v2-c1-folder-019": {
      "id": "v2-c1-folder-019",
      "type": "line",
      "chapter": "chapter1",
      "text": "他把兩份內容相近的範例並排放好，等我找出其中一處不同，再一起核對。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "character": "shuheng",
      "next": "v2-c1-folder-020"
    },
    "v2-c1-folder-020": {
      "id": "v2-c1-folder-020",
      "type": "line",
      "chapter": "chapter1",
      "text": "你每天都要看這些細節？",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-folder-021"
    },
    "v2-c1-folder-021": {
      "id": "v2-c1-folder-021",
      "type": "line",
      "chapter": "chapter1",
      "text": "有些細節，只要前面的人問過一次，後面就能少猜很多次。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-022"
    },
    "v2-c1-folder-022": {
      "id": "v2-c1-folder-022",
      "type": "line",
      "chapter": "chapter1",
      "text": "他的筆記本邊角磨白了，裡頭夾著一張舊書店的收據。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "character": "shuheng",
      "next": "v2-c1-folder-023"
    },
    "v2-c1-folder-023": {
      "id": "v2-c1-folder-023",
      "type": "line",
      "chapter": "chapter1",
      "text": "明達之後會請你整理合作摘要？",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-024"
    },
    "v2-c1-folder-024": {
      "id": "v2-c1-folder-024",
      "type": "line",
      "chapter": "chapter1",
      "text": "他提過，正式內容還沒交給我。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-folder-025"
    },
    "v2-c1-folder-025": {
      "id": "v2-c1-folder-025",
      "type": "line",
      "chapter": "chapter1",
      "text": "好。到時先確認附件由誰保管，別把不同用途放在同一份裡。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-folder-026"
    },
    "v2-c1-folder-026": {
      "id": "v2-c1-folder-026",
      "type": "line",
      "chapter": "chapter1",
      "text": "他問得自然，我也只把它記成另一項交接提醒。",
      "background": "office",
      "location": "晴川保經 · 午後",
      "character": "shuheng",
      "next": "v2-c1-platform"
    },
    "v2-c1-platform": {
      "id": "v2-c1-platform",
      "type": "scene",
      "chapter": "chapter1",
      "background": "office",
      "location": "晴川保經 · 下午",
      "next": "v2-c1-platform-001"
    },
    "v2-c1-platform-001": {
      "id": "v2-c1-platform-001",
      "type": "line",
      "chapter": "chapter1",
      "text": "下午開會前，一個拿著手機的男人在門邊向明達打了招呼。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "next": "v2-c1-platform-002"
    },
    "v2-c1-platform-002": {
      "id": "v2-c1-platform-002",
      "type": "line",
      "chapter": "chapter1",
      "text": "知遠，這邊坐。以澄也一起看，之後有些平台問題會需要你們聯絡。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v2-c1-platform-003"
    },
    "v2-c1-platform-003": {
      "id": "v2-c1-platform-003",
      "type": "line",
      "chapter": "chapter1",
      "text": "沈知遠，合作平台的服務協調窗口。會議通知上有他的名字，原來本人這麼年輕。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "mingda",
      "next": "v2-c1-platform-004"
    },
    "v2-c1-platform-004": {
      "id": "v2-c1-platform-004",
      "type": "line",
      "chapter": "chapter1",
      "text": "你就是以澄？映禾說今天會帶你一起看平台。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-platform-005"
    },
    "v2-c1-platform-005": {
      "id": "v2-c1-platform-005",
      "type": "line",
      "chapter": "chapter1",
      "text": "對，我還有很多地方不熟，之後可能要常麻煩你。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c1-platform-006"
    },
    "v2-c1-platform-006": {
      "id": "v2-c1-platform-006",
      "type": "line",
      "chapter": "chapter1",
      "text": "沒問題，先把聯絡方式留著。有問題再一起看。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-platform-007"
    },
    "v2-c1-platform-007": {
      "id": "v2-c1-platform-007",
      "type": "line",
      "chapter": "chapter1",
      "text": "他笑著放下名片，把正式服務頁面與原有聯絡方式留給我。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "character": "zhiyuan",
      "next": "v2-c1-platform-008"
    },
    "v2-c1-platform-008": {
      "id": "v2-c1-platform-008",
      "type": "line",
      "chapter": "chapter1",
      "text": "窗口異動會依公司程序通知。真有不清楚的事，先從原有聯絡方式找回來。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "interactions": [
        {
          "label": "原有聯絡方式",
          "next": "v2-c1-platform-009",
          "completedFlag": "learned_B03"
        }
      ],
      "next": "v2-c1-platform-012"
    },
    "v2-c1-platform-009": {
      "id": "v2-c1-platform-009",
      "type": "line",
      "chapter": "chapter1",
      "text": "對方如果直接給我新的查證電話呢？",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c1-platform-010"
    },
    "v2-c1-platform-010": {
      "id": "v2-c1-platform-010",
      "type": "line",
      "chapter": "chapter1",
      "text": "那仍是同一個來源提供的。先用既有通訊錄或已確認的官方管道核對。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-platform-011"
    },
    "v2-c1-platform-011": {
      "id": "v2-c1-platform-011",
      "type": "line",
      "chapter": "chapter1",
      "text": "熟悉帳號也可能被冒用。不要只回問同一個可疑帳號，得到一句是本人就放行。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "set": {
        "learned_B03": true
      },
      "next": "v2-c1-platform-008"
    },
    "v2-c1-platform-012": {
      "id": "v2-c1-platform-012",
      "type": "line",
      "chapter": "chapter1",
      "text": "官方入口先存好。網址是不是 HTTPS，也可以一起看，但別只看到那幾個字。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "interactions": [
        {
          "label": "HTTPS",
          "next": "v2-c1-platform-013",
          "completedFlag": "learned_F01"
        }
      ],
      "next": "v2-c1-platform-017"
    },
    "v2-c1-platform-013": {
      "id": "v2-c1-platform-013",
      "type": "line",
      "chapter": "chapter1",
      "text": "有加密，不就代表安全嗎？",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c1-platform-014"
    },
    "v2-c1-platform-014": {
      "id": "v2-c1-platform-014",
      "type": "line",
      "chapter": "chapter1",
      "text": "它保護你與那個網站之間的傳輸，不保證經營網站的人可信。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-platform-015"
    },
    "v2-c1-platform-015": {
      "id": "v2-c1-platform-015",
      "type": "line",
      "chapter": "chapter1",
      "text": "假的網站也可能使用 HTTPS。網址、來源與它要求你做的事，都要確認。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-platform-016"
    },
    "v2-c1-platform-016": {
      "id": "v2-c1-platform-016",
      "type": "line",
      "chapter": "chapter1",
      "text": "遇到憑證警告就停止並找人確認，不要自行略過。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "set": {
        "learned_F01": true
      },
      "next": "v2-c1-platform-012"
    },
    "v2-c1-platform-017": {
      "id": "v2-c1-platform-017",
      "type": "line",
      "chapter": "chapter1",
      "text": "等一下只分享示範用的視窗，其他案件我先關掉。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-platform-018"
    },
    "v2-c1-platform-018": {
      "id": "v2-c1-platform-018",
      "type": "line",
      "chapter": "chapter1",
      "text": "收到。分享畫面之前，先把私人通知也收起來。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "interactions": [
        {
          "label": "分享畫面",
          "next": "v2-c1-platform-019",
          "completedFlag": "learned_J02"
        }
      ],
      "next": "v2-c1-platform-022"
    },
    "v2-c1-platform-019": {
      "id": "v2-c1-platform-019",
      "type": "line",
      "chapter": "chapter1",
      "text": "只給合作窗口看，也需要先整理嗎？",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c1-platform-020"
    },
    "v2-c1-platform-020": {
      "id": "v2-c1-platform-020",
      "type": "line",
      "chapter": "chapter1",
      "text": "先確認對方與工具來源，再分享必要範圍。整個桌面可能把其他資料一起帶出去。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-platform-021"
    },
    "v2-c1-platform-021": {
      "id": "v2-c1-platform-021",
      "type": "line",
      "chapter": "chapter1",
      "text": "結束後停止分享及遠端存取。錄影、截圖也要考慮提供對象與保存方式。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_J02": true
      },
      "next": "v2-c1-platform-018"
    },
    "v2-c1-platform-022": {
      "id": "v2-c1-platform-022",
      "type": "line",
      "chapter": "chapter1",
      "text": "會議準時結束。知遠一邊收拾，一邊又答應替另一個單位追一項需求。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "character": "zhiyuan",
      "next": "v2-c1-platform-023"
    },
    "v2-c1-platform-023": {
      "id": "v2-c1-platform-023",
      "type": "line",
      "chapter": "chapter1",
      "text": "你今天真的還有空？",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-platform-024"
    },
    "v2-c1-platform-024": {
      "id": "v2-c1-platform-024",
      "type": "line",
      "chapter": "chapter1",
      "text": "我先排看看。不能做到的，我會回覆。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-platform-025"
    },
    "v2-c1-platform-025": {
      "id": "v2-c1-platform-025",
      "type": "line",
      "chapter": "chapter1",
      "text": "他說得很輕快，手機卻在桌上亮了第三次。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "character": "zhiyuan",
      "next": "v2-c1-evening"
    },
    "v2-c1-evening": {
      "id": "v2-c1-evening",
      "type": "scene",
      "chapter": "chapter1",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "next": "v2-c1-evening-001"
    },
    "v2-c1-evening-001": {
      "id": "v2-c1-evening-001",
      "type": "line",
      "chapter": "chapter1",
      "text": "過了幾天，我漸漸認得大家的習慣。聽見有人走到桌旁，也不用每次都急著抬頭。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "next": "v2-c1-evening-002"
    },
    "v2-c1-evening-002": {
      "id": "v2-c1-evening-002",
      "type": "line",
      "chapter": "chapter1",
      "text": "怡君常回完客戶訊息才想起午餐。映禾桌上的薄荷則越長越歪，朝著窗戶伸出去。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "next": "v2-c1-evening-003"
    },
    "v2-c1-evening-003": {
      "id": "v2-c1-evening-003",
      "type": "line",
      "chapter": "chapter1",
      "text": "書衡的筆記總是整整齊齊。知遠週五又來確認平台設定，順便給我們看了幾張路上拍的照片。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "next": "v2-c1-evening-004"
    },
    "v2-c1-evening-004": {
      "id": "v2-c1-evening-004",
      "type": "line",
      "chapter": "chapter1",
      "text": "有疑慮的事從這裡通報。還不確定，也可以先說。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "通報",
          "next": "v2-c1-evening-005",
          "completedFlag": "learned_H01"
        }
      ],
      "next": "v2-c1-evening-008"
    },
    "v2-c1-evening-005": {
      "id": "v2-c1-evening-005",
      "type": "line",
      "chapter": "chapter1",
      "text": "要等知道真的出事了再找妳嗎？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c1-evening-006"
    },
    "v2-c1-evening-006": {
      "id": "v2-c1-evening-006",
      "type": "line",
      "chapter": "chapter1",
      "text": "不用等自己查清楚。時間、做過的操作、涉及資料、目前看到的情況先說明。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-evening-007"
    },
    "v2-c1-evening-007": {
      "id": "v2-c1-evening-007",
      "type": "line",
      "chapter": "chapter1",
      "text": "不知道的就說不知道。及早有訊息，我們才好安排處置。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_H01": true
      },
      "next": "v2-c1-evening-004"
    },
    "v2-c1-evening-008": {
      "id": "v2-c1-evening-008",
      "type": "line",
      "chapter": "chapter1",
      "text": "下週臨時協作的範圍，我會再跟你核對，不用先把全部資料打開。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "interactions": [
        {
          "label": "臨時協作的範圍",
          "next": "v2-c1-evening-009",
          "completedFlag": "learned_E01"
        }
      ],
      "next": "v2-c1-evening-012"
    },
    "v2-c1-evening-009": {
      "id": "v2-c1-evening-009",
      "type": "line",
      "chapter": "chapter1",
      "text": "同組的人也需要分開嗎？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-evening-010"
    },
    "v2-c1-evening-010": {
      "id": "v2-c1-evening-010",
      "type": "line",
      "chapter": "chapter1",
      "text": "看這次工作的必要性。職務、案件及要做的事不同，能接觸的範圍就不同。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-evening-011"
    },
    "v2-c1-evening-011": {
      "id": "v2-c1-evening-011",
      "type": "line",
      "chapter": "chapter1",
      "text": "不要共用帳號，也別替別人提供超出自己授權的資料。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "set": {
        "learned_E01": true
      },
      "next": "v2-c1-evening-008"
    },
    "v2-c1-evening-012": {
      "id": "v2-c1-evening-012",
      "type": "line",
      "chapter": "chapter1",
      "text": "今天還有一點空檔。我想先找個人坐一會兒。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "shuheng",
      "next": "v2-c1-close-a"
    },
    "v2-c1-close-a": {
      "id": "v2-c1-close-a",
      "type": "choice",
      "chapter": "chapter1",
      "text": "這段空檔留給誰？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "choices": [
        {
          "label": "陪怡君把午餐熱好。",
          "next": "v2-c1-evening-013",
          "add": {
            "affection_yijun": 1
          },
          "set": {
            "lastClose": "yijun"
          }
        },
        {
          "label": "陪映禾照顧薄荷。",
          "next": "v2-c1-evening-018",
          "add": {
            "affection_yinghe": 1
          },
          "set": {
            "lastClose": "yinghe"
          }
        },
        {
          "label": "問書衡常去的書店。",
          "next": "v2-c1-evening-023",
          "add": {
            "affection_shuheng": 1
          },
          "set": {
            "lastClose": "shuheng"
          }
        },
        {
          "label": "和知遠聊天空照片。",
          "next": "v2-c1-evening-029",
          "add": {
            "affection_zhiyuan": 1
          },
          "set": {
            "lastClose": "zhiyuan"
          }
        }
      ]
    },
    "v2-c1-evening-013": {
      "id": "v2-c1-evening-013",
      "type": "line",
      "chapter": "chapter1",
      "text": "你怎麼知道這是午餐？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c1-evening-014"
    },
    "v2-c1-evening-014": {
      "id": "v2-c1-evening-014",
      "type": "line",
      "chapter": "chapter1",
      "text": "盒子從中午就一直在那裡。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c1-evening-015"
    },
    "v2-c1-evening-015": {
      "id": "v2-c1-evening-015",
      "type": "line",
      "chapter": "chapter1",
      "text": "我拿了雙筷子放在餐盒旁，將旁邊的椅子拉過來。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "yijun",
      "next": "v2-c1-evening-016"
    },
    "v2-c1-evening-016": {
      "id": "v2-c1-evening-016",
      "type": "line",
      "chapter": "chapter1",
      "text": "好，我先吃。你坐一下，不用替我工作。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c1-evening-017"
    },
    "v2-c1-evening-017": {
      "id": "v2-c1-evening-017",
      "type": "line",
      "chapter": "chapter1",
      "text": "她挪出旁邊的位置，這回先等我自己拉開椅子。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "yijun",
      "next": "v2-c1-evening-034"
    },
    "v2-c1-evening-018": {
      "id": "v2-c1-evening-018",
      "type": "line",
      "chapter": "chapter1",
      "text": "它前兩天已經被我換過位置。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-evening-019"
    },
    "v2-c1-evening-019": {
      "id": "v2-c1-evening-019",
      "type": "line",
      "chapter": "chapter1",
      "text": "我可以先問它比較喜歡哪邊。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c1-evening-020"
    },
    "v2-c1-evening-020": {
      "id": "v2-c1-evening-020",
      "type": "line",
      "chapter": "chapter1",
      "text": "她看著我，過了一會兒才把花盆往前推。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "yinghe",
      "next": "v2-c1-evening-021"
    },
    "v2-c1-evening-021": {
      "id": "v2-c1-evening-021",
      "type": "line",
      "chapter": "chapter1",
      "text": "那你幫它挑挑看。別太靠近窗戶，下雨時有時會潑進來。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-evening-022"
    },
    "v2-c1-evening-022": {
      "id": "v2-c1-evening-022",
      "type": "line",
      "chapter": "chapter1",
      "text": "我只移了半個盆寬。她沒有急著把它移回去。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "yinghe",
      "next": "v2-c1-evening-034"
    },
    "v2-c1-evening-023": {
      "id": "v2-c1-evening-023",
      "type": "line",
      "chapter": "chapter1",
      "text": "你筆記本裡那張收據，是附近的書店嗎？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "next": "v2-c1-evening-024"
    },
    "v2-c1-evening-024": {
      "id": "v2-c1-evening-024",
      "type": "line",
      "chapter": "chapter1",
      "text": "對，就在車站後面。你也會逛舊書店？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-evening-025"
    },
    "v2-c1-evening-025": {
      "id": "v2-c1-evening-025",
      "type": "line",
      "chapter": "chapter1",
      "text": "偶爾。看到你留著收據，有點好奇是哪一家。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-evening-026"
    },
    "v2-c1-evening-026": {
      "id": "v2-c1-evening-026",
      "type": "line",
      "chapter": "chapter1",
      "text": "有些書比工作說明還難讀，但讀不完也不會被退回。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-evening-027"
    },
    "v2-c1-evening-027": {
      "id": "v2-c1-evening-027",
      "type": "line",
      "chapter": "chapter1",
      "text": "他把書名寫在便條上，這次沒有加上任何期限。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "shuheng",
      "next": "v2-c1-evening-028"
    },
    "v2-c1-evening-028": {
      "id": "v2-c1-evening-028",
      "type": "line",
      "chapter": "chapter1",
      "text": "那我找找看。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-evening-034"
    },
    "v2-c1-evening-029": {
      "id": "v2-c1-evening-029",
      "type": "line",
      "chapter": "chapter1",
      "text": "只拍到一角？我那時正好趕著換車。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-evening-030"
    },
    "v2-c1-evening-030": {
      "id": "v2-c1-evening-030",
      "type": "line",
      "chapter": "chapter1",
      "text": "等不趕時間的時候，再拍張完整的給我看。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c1-evening-031"
    },
    "v2-c1-evening-031": {
      "id": "v2-c1-evening-031",
      "type": "line",
      "chapter": "chapter1",
      "text": "他收起原本要拿給我看的工作頁面，重新翻出那張照片。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "zhiyuan",
      "next": "v2-c1-evening-032"
    },
    "v2-c1-evening-032": {
      "id": "v2-c1-evening-032",
      "type": "line",
      "chapter": "chapter1",
      "text": "好。下次我試著站著不動，拍完整一點。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-evening-033"
    },
    "v2-c1-evening-033": {
      "id": "v2-c1-evening-033",
      "type": "line",
      "chapter": "chapter1",
      "text": "他把照片放大給我看，難得沒有馬上切回工作訊息。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "zhiyuan",
      "next": "v2-c1-evening-034"
    },
    "v2-c1-evening-034": {
      "id": "v2-c1-evening-034",
      "type": "line",
      "chapter": "chapter1",
      "text": "晚一點，大家陸續收好手邊的工作。我穿上外套，離下班還有一點時間。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "next": "v2-c1-close-b"
    },
    "v2-c1-close-b": {
      "id": "v2-c1-close-b",
      "type": "choice",
      "chapter": "chapter1",
      "text": "離開前，想找誰？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "choices": [
        {
          "label": "問怡君的下班安排。",
          "next": "v2-c1-evening-035",
          "add": {
            "affection_yijun": 1
          },
          "set": {
            "lastClose": "yijun"
          }
        },
        {
          "label": "等映禾收好桌面。",
          "next": "v2-c1-evening-041",
          "add": {
            "affection_yinghe": 1
          },
          "set": {
            "lastClose": "yinghe"
          }
        },
        {
          "label": "和書衡一起走到門口。",
          "next": "v2-c1-evening-046",
          "add": {
            "affection_shuheng": 1
          },
          "set": {
            "lastClose": "shuheng"
          }
        },
        {
          "label": "陪知遠慢慢走一段。",
          "next": "v2-c1-evening-051",
          "add": {
            "affection_zhiyuan": 1
          },
          "set": {
            "lastClose": "zhiyuan"
          }
        }
      ]
    },
    "v2-c1-evening-035": {
      "id": "v2-c1-evening-035",
      "type": "line",
      "chapter": "chapter1",
      "text": "本來想先打兩通電話。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c1-evening-036"
    },
    "v2-c1-evening-036": {
      "id": "v2-c1-evening-036",
      "type": "line",
      "chapter": "chapter1",
      "text": "我是問，下班以後。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c1-evening-037"
    },
    "v2-c1-evening-037": {
      "id": "v2-c1-evening-037",
      "type": "line",
      "chapter": "chapter1",
      "text": "她把手機轉了一圈，好像這個問題需要想得比工作更久。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "yijun",
      "next": "v2-c1-evening-038"
    },
    "v2-c1-evening-038": {
      "id": "v2-c1-evening-038",
      "type": "line",
      "chapter": "chapter1",
      "text": "想買晚餐，不是一邊走一邊吃的那種。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c1-evening-039"
    },
    "v2-c1-evening-039": {
      "id": "v2-c1-evening-039",
      "type": "line",
      "chapter": "chapter1",
      "text": "那今天記得吃完再回訊息，妳的晚餐也很重要。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c1-evening-040"
    },
    "v2-c1-evening-040": {
      "id": "v2-c1-evening-040",
      "type": "line",
      "chapter": "chapter1",
      "text": "好。我會記得。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c1-evening-056"
    },
    "v2-c1-evening-041": {
      "id": "v2-c1-evening-041",
      "type": "line",
      "chapter": "chapter1",
      "text": "你可以先走，不用等我。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-evening-042"
    },
    "v2-c1-evening-042": {
      "id": "v2-c1-evening-042",
      "type": "line",
      "chapter": "chapter1",
      "text": "我只是想跟妳說聲謝謝，今天問了妳好多事。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c1-evening-043"
    },
    "v2-c1-evening-043": {
      "id": "v2-c1-evening-043",
      "type": "line",
      "chapter": "chapter1",
      "text": "她停下手邊的動作，轉過身看我。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "yinghe",
      "next": "v2-c1-evening-044"
    },
    "v2-c1-evening-044": {
      "id": "v2-c1-evening-044",
      "type": "line",
      "chapter": "chapter1",
      "text": "不會。明天有問題再問，路上小心。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c1-evening-045"
    },
    "v2-c1-evening-045": {
      "id": "v2-c1-evening-045",
      "type": "line",
      "chapter": "chapter1",
      "text": "門快關上時，她又提醒我帶傘。那把傘其實就在我手上。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "yinghe",
      "next": "v2-c1-evening-056"
    },
    "v2-c1-evening-046": {
      "id": "v2-c1-evening-046",
      "type": "line",
      "chapter": "chapter1",
      "text": "範例明天再看也來得及。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-evening-047"
    },
    "v2-c1-evening-047": {
      "id": "v2-c1-evening-047",
      "type": "line",
      "chapter": "chapter1",
      "text": "我沒有打算問工作。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c1-evening-048"
    },
    "v2-c1-evening-048": {
      "id": "v2-c1-evening-048",
      "type": "line",
      "chapter": "chapter1",
      "text": "他原本停在文件夾上的手鬆開了。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "shuheng",
      "next": "v2-c1-evening-049"
    },
    "v2-c1-evening-049": {
      "id": "v2-c1-evening-049",
      "type": "line",
      "chapter": "chapter1",
      "text": "那你平常走哪條路回去？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c1-evening-050"
    },
    "v2-c1-evening-050": {
      "id": "v2-c1-evening-050",
      "type": "line",
      "chapter": "chapter1",
      "text": "這次換他問，我也不用先想出正確答案。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "shuheng",
      "next": "v2-c1-evening-056"
    },
    "v2-c1-evening-051": {
      "id": "v2-c1-evening-051",
      "type": "line",
      "chapter": "chapter1",
      "text": "我看起來很像還會繼續接電話？",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-evening-052"
    },
    "v2-c1-evening-052": {
      "id": "v2-c1-evening-052",
      "type": "line",
      "chapter": "chapter1",
      "text": "你一直把手機握得很緊。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c1-evening-053"
    },
    "v2-c1-evening-053": {
      "id": "v2-c1-evening-053",
      "type": "line",
      "chapter": "chapter1",
      "text": "他低頭，把手機放回外套口袋。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "zhiyuan",
      "next": "v2-c1-evening-054"
    },
    "v2-c1-evening-054": {
      "id": "v2-c1-evening-054",
      "type": "line",
      "chapter": "chapter1",
      "text": "好，走到車站再看。今天的雨好像也快停了。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c1-evening-055"
    },
    "v2-c1-evening-055": {
      "id": "v2-c1-evening-055",
      "type": "line",
      "chapter": "chapter1",
      "text": "他在門邊等我拿好傘，才和我一起下樓。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "character": "zhiyuan",
      "next": "v2-c1-evening-056"
    },
    "v2-c1-evening-056": {
      "id": "v2-c1-evening-056",
      "type": "line",
      "chapter": "chapter1",
      "text": "第一週就這樣過去了。還有不少工作不熟悉，但想到明天會再見到大家，心裡踏實了些。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "next": "v2-c1-evening-057"
    },
    "v2-c1-evening-057": {
      "id": "v2-c1-evening-057",
      "type": "line",
      "chapter": "chapter1",
      "text": "父親的手錶還慢三分鐘。我今天第一次沒有一直看它。",
      "background": "evening",
      "location": "晴川保經 · 第一週傍晚",
      "speaker": "林以澄",
      "role": "內心獨白",
      "next": "v2-c2-start"
    },
    "v2-c2-start": {
      "id": "v2-c2-start",
      "type": "scene",
      "chapter": "chapter2",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "next": "v2-c2-start-001"
    },
    "v2-c2-start-001": {
      "id": "v2-c2-start-001",
      "type": "line",
      "chapter": "chapter2",
      "text": "第二週，怡君帶著一份預約資料來找我。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "next": "v2-c2-start-002"
    },
    "v2-c2-start-002": {
      "id": "v2-c2-start-002",
      "type": "line",
      "chapter": "chapter2",
      "text": "下午有位客戶要來，你跟我一起接待，好嗎？先陪我看一下資料。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-start-003"
    },
    "v2-c2-start-003": {
      "id": "v2-c2-start-003",
      "type": "line",
      "chapter": "chapter2",
      "text": "預約表上寫著陳榮昌，職業欄還留著董事長三個字。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "character": "yijun",
      "next": "v2-c2-start-004"
    },
    "v2-c2-start-004": {
      "id": "v2-c2-start-004",
      "type": "line",
      "chapter": "chapter2",
      "text": "是這間公司的董事長？",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c2-start-005"
    },
    "v2-c2-start-005": {
      "id": "v2-c2-start-005",
      "type": "line",
      "chapter": "chapter2",
      "text": "以前是。他已經退休了，這次來整理自己的保單和理賠資料。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-start-006"
    },
    "v2-c2-start-006": {
      "id": "v2-c2-start-006",
      "type": "line",
      "chapter": "chapter2",
      "text": "他以前在大陸設廠，常常兩邊跑。現在回臺灣休養，女兒也會幫他安排事情。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-start-007"
    },
    "v2-c2-start-007": {
      "id": "v2-c2-start-007",
      "type": "line",
      "chapter": "chapter2",
      "text": "會談室留好了。先聽他最在意什麼，不用急著把每一件事都問完。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v2-c2-start-008"
    },
    "v2-c2-start-008": {
      "id": "v2-c2-start-008",
      "type": "line",
      "chapter": "chapter2",
      "text": "我翻了翻預約表。除了文件清單，怡君還記著陳先生不喝太燙的水。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "mingda",
      "next": "v2-c2-start-009"
    },
    "v2-c2-start-009": {
      "id": "v2-c2-start-009",
      "type": "line",
      "chapter": "chapter2",
      "text": "映禾拿著收件表過來，陪我確認下午會用到的欄位。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "character": "mingda",
      "next": "v2-c2-start-010"
    },
    "v2-c2-start-010": {
      "id": "v2-c2-start-010",
      "type": "line",
      "chapter": "chapter2",
      "text": "用途說明在這裡。診斷資料另外有收件欄，別跟一般附件混在一起。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "用途說明",
          "next": "v2-c2-start-011",
          "completedFlag": "learned_D02"
        },
        {
          "label": "診斷資料",
          "next": "v2-c2-start-015",
          "completedFlag": "learned_D01"
        }
      ],
      "next": "v2-c2-start-019"
    },
    "v2-c2-start-011": {
      "id": "v2-c2-start-011",
      "type": "line",
      "chapter": "chapter2",
      "text": "這一段要跟客戶說明到什麼程度？",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-start-012"
    },
    "v2-c2-start-012": {
      "id": "v2-c2-start-012",
      "type": "line",
      "chapter": "chapter2",
      "text": "誰收資料、為了什麼、需要哪些內容，以及不提供會有什麼影響，都要說清楚。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-start-013"
    },
    "v2-c2-start-013": {
      "id": "v2-c2-start-013",
      "type": "line",
      "chapter": "chapter2",
      "text": "利用期間、地區、對象、方式，還有當事人權利與聯絡方式，也要依規範告知。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-start-014"
    },
    "v2-c2-start-014": {
      "id": "v2-c2-start-014",
      "type": "line",
      "chapter": "chapter2",
      "text": "公司核准的文件會完整列出。告知與使用資料的適法依據，都要確認，不能只拿個勾選。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_D02": true
      },
      "next": "v2-c2-start-010"
    },
    "v2-c2-start-015": {
      "id": "v2-c2-start-015",
      "type": "line",
      "chapter": "chapter2",
      "text": "它和其他證件，有需要特別注意的地方嗎？",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-start-016"
    },
    "v2-c2-start-016": {
      "id": "v2-c2-start-016",
      "type": "line",
      "chapter": "chapter2",
      "text": "醫療資料有特別的保護要求，不能因為是在替客戶辦事，就隨意提供。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-start-017"
    },
    "v2-c2-start-017": {
      "id": "v2-c2-start-017",
      "type": "line",
      "chapter": "chapter2",
      "text": "病歷、醫療、基因、性生活、健康檢查及犯罪前科，是個資法特別列舉的資料。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-start-018"
    },
    "v2-c2-start-018": {
      "id": "v2-c2-start-018",
      "type": "line",
      "chapter": "chapter2",
      "text": "身分證號和帳戶也需要保護，但不是所有重要資料都屬於同一類。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_D01": true
      },
      "next": "v2-c2-start-010"
    },
    "v2-c2-start-019": {
      "id": "v2-c2-start-019",
      "type": "line",
      "chapter": "chapter2",
      "text": "再對一下這次需要的部分。客戶帶來的文件，先分清楚哪些要收。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "這次需要的部分",
          "next": "v2-c2-start-020",
          "completedFlag": "learned_D04"
        }
      ],
      "next": "v2-c2-start-023"
    },
    "v2-c2-start-020": {
      "id": "v2-c2-start-020",
      "type": "line",
      "chapter": "chapter2",
      "text": "如果都帶來了，多留一份以後會不會比較方便？",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-start-021"
    },
    "v2-c2-start-021": {
      "id": "v2-c2-start-021",
      "type": "line",
      "chapter": "chapter2",
      "text": "先看這次用途需要什麼。用不到的，不要只是為了方便就全部保存。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-start-022"
    },
    "v2-c2-start-022": {
      "id": "v2-c2-start-022",
      "type": "line",
      "chapter": "chapter2",
      "text": "多一份資料，就多一份保存或誤傳的風險。以後改作其他用途，也要重新確認依據。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_D04": true
      },
      "next": "v2-c2-start-019"
    },
    "v2-c2-start-023": {
      "id": "v2-c2-start-023",
      "type": "line",
      "chapter": "chapter2",
      "text": "品安會幫她爸爸找指定的文件、排聯絡時間，我先把電話留在聯絡表上。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-start-024"
    },
    "v2-c2-start-024": {
      "id": "v2-c2-start-024",
      "type": "line",
      "chapter": "chapter2",
      "text": "好，代為整理的部分也記在這裡。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "代為整理",
          "next": "v2-c2-start-025",
          "completedFlag": "learned_D03"
        }
      ],
      "next": "v2-c2-start-029"
    },
    "v2-c2-start-025": {
      "id": "v2-c2-start-025",
      "type": "line",
      "chapter": "chapter2",
      "text": "家屬願意幫忙，就可以把整份資料交給她嗎？",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-start-026"
    },
    "v2-c2-start-026": {
      "id": "v2-c2-start-026",
      "type": "line",
      "chapter": "chapter2",
      "text": "先確認資料是誰的、對方有什麼代理或授權關係，再看這次能協助到哪裡。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-start-027"
    },
    "v2-c2-start-027": {
      "id": "v2-c2-start-027",
      "type": "line",
      "chapter": "chapter2",
      "text": "親屬關係、熟悉病情或手上有文件，都不能單獨當成取得所有資料的依據。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-start-028"
    },
    "v2-c2-start-028": {
      "id": "v2-c2-start-028",
      "type": "line",
      "chapter": "chapter2",
      "text": "例如只同意女兒安排時間，就不能直接推成連全部醫療資料也能交給她。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_D03": true
      },
      "next": "v2-c2-start-024"
    },
    "v2-c2-start-029": {
      "id": "v2-c2-start-029",
      "type": "line",
      "chapter": "chapter2",
      "text": "我在聯絡表旁寫下要確認的事項，把下午會用的表單依序放好。",
      "background": "office",
      "location": "晴川保經 · 到職第二週上午",
      "character": "yinghe",
      "next": "v2-c2-client"
    },
    "v2-c2-client": {
      "id": "v2-c2-client",
      "type": "scene",
      "chapter": "chapter2",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "next": "v2-c2-client-001"
    },
    "v2-c2-client-001": {
      "id": "v2-c2-client-001",
      "type": "line",
      "chapter": "chapter2",
      "text": "下午，怡君帶著一位頭髮灰白的先生走進會談室。我起身替他拉開椅子。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "next": "v2-c2-client-002"
    },
    "v2-c2-client-002": {
      "id": "v2-c2-client-002",
      "type": "line",
      "chapter": "chapter2",
      "text": "陳榮昌。剛才看的資料上寫著，他的公司在臺灣和中國大陸都有營運據點。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "林以澄",
      "role": "內心獨白",
      "next": "v2-c2-client-003"
    },
    "v2-c2-client-003": {
      "id": "v2-c2-client-003",
      "type": "line",
      "chapter": "chapter2",
      "text": "本人比我想像中親切，進門後先問我們有沒有吃過午餐。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "林以澄",
      "role": "內心獨白",
      "next": "v2-c2-client-004"
    },
    "v2-c2-client-004": {
      "id": "v2-c2-client-004",
      "type": "line",
      "chapter": "chapter2",
      "text": "小陳說今天會有新同事一起。林先生，麻煩你了。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳榮昌",
      "character": "rongchang",
      "next": "v2-c2-client-005"
    },
    "v2-c2-client-005": {
      "id": "v2-c2-client-005",
      "type": "line",
      "chapter": "chapter2",
      "text": "叫我以澄就好。您先坐，要不要喝點水？",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "林以澄",
      "character": "rongchang",
      "next": "v2-c2-client-006"
    },
    "v2-c2-client-006": {
      "id": "v2-c2-client-006",
      "type": "line",
      "chapter": "chapter2",
      "text": "好，謝謝。也不用一直叫我董事長，我現在只是偶爾幫家裡看看事情。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳榮昌",
      "character": "rongchang",
      "next": "v2-c2-client-007"
    },
    "v2-c2-client-007": {
      "id": "v2-c2-client-007",
      "type": "line",
      "chapter": "chapter2",
      "text": "他把皮革文件夾放到桌上，抽出一張自己寫的清單。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "character": "rongchang",
      "next": "v2-c2-client-008"
    },
    "v2-c2-client-008": {
      "id": "v2-c2-client-008",
      "type": "line",
      "chapter": "chapter2",
      "text": "醫生說之後按時追蹤就好。我想先知道這次申請還缺什麼，才不用一直找文件。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳榮昌",
      "character": "rongchang",
      "next": "v2-c2-client-009"
    },
    "v2-c2-client-009": {
      "id": "v2-c2-client-009",
      "type": "line",
      "chapter": "chapter2",
      "text": "好，我們照您的問題一項一項看。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-client-010"
    },
    "v2-c2-client-010": {
      "id": "v2-c2-client-010",
      "type": "line",
      "chapter": "chapter2",
      "text": "我把收件表轉向他，先確認要處理的申請，再依表單說明並整理文件。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "character": "yijun",
      "next": "v2-c2-client-011"
    },
    "v2-c2-client-011": {
      "id": "v2-c2-client-011",
      "type": "line",
      "chapter": "chapter2",
      "text": "這張診斷證明，先放你們這裡嗎？",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳榮昌",
      "character": "rongchang",
      "next": "v2-c2-client-012"
    },
    "v2-c2-client-012": {
      "id": "v2-c2-client-012",
      "type": "line",
      "chapter": "chapter2",
      "text": "先讓我們確認一下。今天會收的文件，我們等一下列給您。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-client-013"
    },
    "v2-c2-client-013": {
      "id": "v2-c2-client-013",
      "type": "line",
      "chapter": "chapter2",
      "text": "他點點頭，將其他資料先留在自己的文件夾裡。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "character": "yijun",
      "next": "v2-c2-family"
    },
    "v2-c2-family": {
      "id": "v2-c2-family",
      "type": "scene",
      "chapter": "chapter2",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "next": "v2-c2-family-001"
    },
    "v2-c2-family-001": {
      "id": "v2-c2-family-001",
      "type": "line",
      "chapter": "chapter2",
      "text": "品安有空時會幫我找文件，不過病情的部分，我想找個時間自己跟她說。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳榮昌",
      "character": "rongchang",
      "next": "v2-c2-family-002"
    },
    "v2-c2-family-002": {
      "id": "v2-c2-family-002",
      "type": "line",
      "chapter": "chapter2",
      "text": "好，聯絡安排我先記下來。如果還需要其他資料，再跟您確認。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "林以澄",
      "character": "rongchang",
      "next": "v2-c2-family-003"
    },
    "v2-c2-family-003": {
      "id": "v2-c2-family-003",
      "type": "line",
      "chapter": "chapter2",
      "text": "我把品安協助的事項寫好，讓陳先生看過。他拿起筆，在旁邊補上方便聯絡的時間。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "character": "rongchang",
      "next": "v2-c2-family-004"
    },
    "v2-c2-family-004": {
      "id": "v2-c2-family-004",
      "type": "line",
      "chapter": "chapter2",
      "text": "以前大陸公司的行政窗口也常替我收東西。你們忙的話，我可以找他們幫忙。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳榮昌",
      "character": "rongchang",
      "next": "v2-c2-family-005"
    },
    "v2-c2-family-005": {
      "id": "v2-c2-family-005",
      "type": "line",
      "chapter": "chapter2",
      "text": "您先別多跑，我們把清單整理好，再告訴您接下來怎麼做。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-family-006"
    },
    "v2-c2-family-006": {
      "id": "v2-c2-family-006",
      "type": "line",
      "chapter": "chapter2",
      "text": "我只是怕你們為了我，又多了不少事情。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳榮昌",
      "character": "rongchang",
      "next": "v2-c2-family-007"
    },
    "v2-c2-family-007": {
      "id": "v2-c2-family-007",
      "type": "line",
      "chapter": "chapter2",
      "text": "怡君打開行事曆，確認了下一次聯絡的日期。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "character": "rongchang",
      "next": "v2-c2-family-008"
    },
    "v2-c2-family-008": {
      "id": "v2-c2-family-008",
      "type": "line",
      "chapter": "chapter2",
      "text": "不會，這本來就是我們要幫您處理的。現在先把您最擔心的問完。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-family-009"
    },
    "v2-c2-family-009": {
      "id": "v2-c2-family-009",
      "type": "line",
      "chapter": "chapter2",
      "text": "送陳先生離開時，我將收件明細和他的文件夾一起遞給他。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "character": "yijun",
      "next": "v2-c2-family-010"
    },
    "v2-c2-family-010": {
      "id": "v2-c2-family-010",
      "type": "line",
      "chapter": "chapter2",
      "text": "那就麻煩你們了。有進度再告訴我，不用讓我一直猜。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳榮昌",
      "character": "rongchang",
      "next": "v2-c2-family-011"
    },
    "v2-c2-family-011": {
      "id": "v2-c2-family-011",
      "type": "line",
      "chapter": "chapter2",
      "text": "回到會談室，映禾過來收確認好的表單，問起今天的聯絡安排。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "character": "rongchang",
      "next": "v2-c2-family-012"
    },
    "v2-c2-family-012": {
      "id": "v2-c2-family-012",
      "type": "line",
      "chapter": "chapter2",
      "text": "陳先生還提到以前認識的窗口，說我們忙的話可以找他們幫忙。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳怡君",
      "character": "yijun",
      "interactions": [
        {
          "label": "以前認識",
          "next": "v2-c2-family-013",
          "completedFlag": "learned_B01"
        }
      ],
      "next": "v2-c2-family-017"
    },
    "v2-c2-family-013": {
      "id": "v2-c2-family-013",
      "type": "line",
      "chapter": "chapter2",
      "text": "是熟人介紹的要求，也需要特別留意嗎？",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c2-family-014"
    },
    "v2-c2-family-014": {
      "id": "v2-c2-family-014",
      "type": "line",
      "chapter": "chapter2",
      "text": "認識很久，有時更不好意思拒絕。對方一急，就容易想著先做再說。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-family-015"
    },
    "v2-c2-family-015": {
      "id": "v2-c2-family-015",
      "type": "line",
      "chapter": "chapter2",
      "text": "熟悉、權威、急迫或熱心，都可能讓人省略確認。還是要核對身分、要求和授權。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-family-016"
    },
    "v2-c2-family-016": {
      "id": "v2-c2-family-016",
      "type": "line",
      "chapter": "chapter2",
      "text": "風險不只在提供資料，也可能是被要求修改內容、付款或停用保護措施。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_B01": true
      },
      "next": "v2-c2-family-012"
    },
    "v2-c2-family-017": {
      "id": "v2-c2-family-017",
      "type": "line",
      "chapter": "chapter2",
      "text": "映禾拿著表單回辦公區。怡君坐回椅子上，重新看了一遍缺件清單。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "character": "yijun",
      "next": "v2-c2-family-018"
    },
    "v2-c2-family-018": {
      "id": "v2-c2-family-018",
      "type": "line",
      "chapter": "chapter2",
      "text": "他一直替我們想，反而讓我更想早點把事情做好。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-family-019"
    },
    "v2-c2-family-019": {
      "id": "v2-c2-family-019",
      "type": "line",
      "chapter": "chapter2",
      "text": "我先把今天確認的整理起來。剩下的，我們再看怎麼分？",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c2-family-020"
    },
    "v2-c2-family-020": {
      "id": "v2-c2-family-020",
      "type": "line",
      "chapter": "chapter2",
      "text": "好，你先做這部分，其他的我來。我比較熟，會快一點。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-family-021"
    },
    "v2-c2-family-021": {
      "id": "v2-c2-family-021",
      "type": "line",
      "chapter": "chapter2",
      "text": "她說得很自然。我看著她已經寫滿的行事曆，有點擔心她又把事情全接過去了。",
      "background": "meeting",
      "location": "晴川保經 · 客戶會談室",
      "speaker": "林以澄",
      "role": "內心獨白",
      "character": "yijun",
      "next": "v2-c2-arcade"
    },
    "v2-c2-arcade": {
      "id": "v2-c2-arcade",
      "type": "scene",
      "chapter": "chapter2",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "next": "v2-c2-arcade-001"
    },
    "v2-c2-arcade-001": {
      "id": "v2-c2-arcade-001",
      "type": "line",
      "chapter": "chapter2",
      "text": "稍晚，我和怡君到附近的文具行取公司訂的資料夾。走到半路，雨又下了起來。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "next": "v2-c2-arcade-002"
    },
    "v2-c2-arcade-002": {
      "id": "v2-c2-arcade-002",
      "type": "line",
      "chapter": "chapter2",
      "text": "知遠正好從附近的合作單位出來，看見我們，便走到騎樓下打招呼。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "next": "v2-c2-arcade-003"
    },
    "v2-c2-arcade-003": {
      "id": "v2-c2-arcade-003",
      "type": "line",
      "chapter": "chapter2",
      "text": "往裡面站一點，這邊會淋到。你們也要回晴川？",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-004"
    },
    "v2-c2-arcade-004": {
      "id": "v2-c2-arcade-004",
      "type": "line",
      "chapter": "chapter2",
      "text": "對，拿完資料夾就回去。你今天還有會議？",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-arcade-005"
    },
    "v2-c2-arcade-005": {
      "id": "v2-c2-arcade-005",
      "type": "line",
      "chapter": "chapter2",
      "text": "沒有了。不過手機快沒電，還得回去補幾封信。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-006"
    },
    "v2-c2-arcade-006": {
      "id": "v2-c2-arcade-006",
      "type": "line",
      "chapter": "chapter2",
      "text": "怡君進店裡確認訂單，我和知遠留在騎樓下，聊起下次到公司的時間。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-007"
    },
    "v2-c2-arcade-007": {
      "id": "v2-c2-arcade-007",
      "type": "line",
      "chapter": "chapter2",
      "text": "我拿出手機看行事曆，畫面跳出附近熱點的通知。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-008"
    },
    "v2-c2-arcade-008": {
      "id": "v2-c2-arcade-008",
      "type": "line",
      "chapter": "chapter2",
      "text": "外面的網路先別急著連。我也打算回去再寄信。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "interactions": [
        {
          "label": "外面的網路",
          "next": "v2-c2-arcade-009",
          "completedFlag": "learned_F02"
        }
      ],
      "next": "v2-c2-arcade-014"
    },
    "v2-c2-arcade-009": {
      "id": "v2-c2-arcade-009",
      "type": "line",
      "chapter": "chapter2",
      "text": "同樣是免費熱點，有什麼需要留意？",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-010"
    },
    "v2-c2-arcade-010": {
      "id": "v2-c2-arcade-010",
      "type": "line",
      "chapter": "chapter2",
      "text": "先確認來源，名稱很像也可能不是同一個。依公司規範使用裝置與核准連線。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-011"
    },
    "v2-c2-arcade-011": {
      "id": "v2-c2-arcade-011",
      "type": "line",
      "chapter": "chapter2",
      "text": "登入頁若要公司密碼、安裝程式或憑證，先停下確認，不要為了連線就照做。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-012"
    },
    "v2-c2-arcade-012": {
      "id": "v2-c2-arcade-012",
      "type": "line",
      "chapter": "chapter2",
      "text": "必要時改用行動網路或延後敏感操作。VPN 也不能代替網站查證與裝置安全。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-013"
    },
    "v2-c2-arcade-013": {
      "id": "v2-c2-arcade-013",
      "type": "line",
      "chapter": "chapter2",
      "text": "連上公用網路不代表所有 HTTPS 內容一定被讀取，仍要看實際保護與環境。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "set": {
        "learned_F02": true
      },
      "next": "v2-c2-arcade-008"
    },
    "v2-c2-arcade-014": {
      "id": "v2-c2-arcade-014",
      "type": "line",
      "chapter": "chapter2",
      "text": "如果網址是加密的，我就只需要看網路來源？",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "interactions": [
        {
          "label": "網址是加密的",
          "next": "v2-c2-arcade-015",
          "completedFlag": "learned_F01"
        }
      ],
      "next": "v2-c2-arcade-017"
    },
    "v2-c2-arcade-015": {
      "id": "v2-c2-arcade-015",
      "type": "line",
      "chapter": "chapter2",
      "text": "還要確認網站身分。HTTPS 保護傳輸，不保證接收資料的網站可信。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-016"
    },
    "v2-c2-arcade-016": {
      "id": "v2-c2-arcade-016",
      "type": "line",
      "chapter": "chapter2",
      "text": "詐騙網站也能有加密。碰到憑證警告，不要自行略過。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "set": {
        "learned_F01": true
      },
      "next": "v2-c2-arcade-014"
    },
    "v2-c2-arcade-017": {
      "id": "v2-c2-arcade-017",
      "type": "line",
      "chapter": "chapter2",
      "text": "旁邊有人，案件內容等回公司再談，我們先對時間就好。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "interactions": [
        {
          "label": "旁邊有人",
          "next": "v2-c2-arcade-018",
          "completedFlag": "learned_F03"
        }
      ],
      "next": "v2-c2-arcade-021"
    },
    "v2-c2-arcade-018": {
      "id": "v2-c2-arcade-018",
      "type": "line",
      "chapter": "chapter2",
      "text": "不報姓名，只說病情也要小心？",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-019"
    },
    "v2-c2-arcade-019": {
      "id": "v2-c2-arcade-019",
      "type": "line",
      "chapter": "chapter2",
      "text": "內容組合起來仍可能辨識對象。公開場所避免談完整個資，紙本與螢幕也收好。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-020"
    },
    "v2-c2-arcade-020": {
      "id": "v2-c2-arcade-020",
      "type": "line",
      "chapter": "chapter2",
      "text": "離席鎖定裝置，選適當地方再處理。加密不能處理旁邊看見或聽見的內容。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "set": {
        "learned_F03": true
      },
      "next": "v2-c2-arcade-017"
    },
    "v2-c2-arcade-021": {
      "id": "v2-c2-arcade-021",
      "type": "line",
      "chapter": "chapter2",
      "text": "他把手機收起，抬頭看著雨棚邊緣。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-022"
    },
    "v2-c2-arcade-022": {
      "id": "v2-c2-arcade-022",
      "type": "line",
      "chapter": "chapter2",
      "text": "這次沒有拍照？",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-023"
    },
    "v2-c2-arcade-023": {
      "id": "v2-c2-arcade-023",
      "type": "line",
      "chapter": "chapter2",
      "text": "手機快沒電了。今天先用眼睛看吧。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-024"
    },
    "v2-c2-arcade-024": {
      "id": "v2-c2-arcade-024",
      "type": "line",
      "chapter": "chapter2",
      "text": "他抬頭看著雨棚外的天空，我也跟著看了一會兒。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "character": "zhiyuan",
      "next": "v2-c2-arcade-025"
    },
    "v2-c2-arcade-025": {
      "id": "v2-c2-arcade-025",
      "type": "line",
      "chapter": "chapter2",
      "text": "怡君還沒出來，我們誰也沒有急著拿手機找別的事情做。",
      "background": "arcade",
      "location": "街邊騎樓 · 午後",
      "character": "zhiyuan",
      "next": "v2-c2-documents"
    },
    "v2-c2-documents": {
      "id": "v2-c2-documents",
      "type": "scene",
      "chapter": "chapter2",
      "background": "office",
      "location": "晴川保經 · 下午",
      "next": "v2-c2-documents-001"
    },
    "v2-c2-documents-001": {
      "id": "v2-c2-documents-001",
      "type": "line",
      "chapter": "chapter2",
      "text": "回到公司，我將收件清單拿到書衡桌邊。他挪開旁邊的椅子，讓我坐下。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "next": "v2-c2-documents-002"
    },
    "v2-c2-documents-002": {
      "id": "v2-c2-documents-002",
      "type": "line",
      "chapter": "chapter2",
      "text": "先看你今天記的這幾項。我們一項一項對，不用急。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-documents-003"
    },
    "v2-c2-documents-003": {
      "id": "v2-c2-documents-003",
      "type": "line",
      "chapter": "chapter2",
      "text": "我怕問太多，反而像沒有聽懂。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c2-documents-004"
    },
    "v2-c2-documents-004": {
      "id": "v2-c2-documents-004",
      "type": "line",
      "chapter": "chapter2",
      "text": "不問，我才不知道你卡在哪裡。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-documents-005"
    },
    "v2-c2-documents-005": {
      "id": "v2-c2-documents-005",
      "type": "line",
      "chapter": "chapter2",
      "text": "他讓我先說明今天確認到哪裡，再一起核對文件和清單。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "character": "shuheng",
      "next": "v2-c2-documents-006"
    },
    "v2-c2-documents-006": {
      "id": "v2-c2-documents-006",
      "type": "line",
      "chapter": "chapter2",
      "text": "映禾聽見我們在確認後續聯絡，走過來開啟公司的分享工具。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "character": "shuheng",
      "next": "v2-c2-documents-007"
    },
    "v2-c2-documents-007": {
      "id": "v2-c2-documents-007",
      "type": "line",
      "chapter": "chapter2",
      "text": "如果要提供檔案，從這裡設定指定收件人、權限和期限。送出前再確認一次。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "指定收件人",
          "next": "v2-c2-documents-008",
          "completedFlag": "learned_E02"
        }
      ],
      "next": "v2-c2-documents-013"
    },
    "v2-c2-documents-008": {
      "id": "v2-c2-documents-008",
      "type": "line",
      "chapter": "chapter2",
      "text": "只把連結交給某個人，和指定收件人有差嗎？",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-documents-009"
    },
    "v2-c2-documents-009": {
      "id": "v2-c2-documents-009",
      "type": "line",
      "chapter": "chapter2",
      "text": "有。任何持有連結者都能開啟，連結被轉傳時就可能擴大對象。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-documents-010"
    },
    "v2-c2-documents-010": {
      "id": "v2-c2-documents-010",
      "type": "line",
      "chapter": "chapter2",
      "text": "先確認必要檔案與收件人，再選最低必要的檢視或編輯權限，以及有效期間。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-documents-011"
    },
    "v2-c2-documents-011": {
      "id": "v2-c2-documents-011",
      "type": "line",
      "chapter": "chapter2",
      "text": "連結難猜不是權限控制。禁止下載也不能保證無法拍照或另行留存。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-documents-012"
    },
    "v2-c2-documents-012": {
      "id": "v2-c2-documents-012",
      "type": "line",
      "chapter": "chapter2",
      "text": "用的是核准工具，也不代表每一種分享設定都適當。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_E02": true
      },
      "next": "v2-c2-documents-007"
    },
    "v2-c2-documents-013": {
      "id": "v2-c2-documents-013",
      "type": "line",
      "chapter": "chapter2",
      "text": "品安之後如果換一個帳號來找我呢？",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "yinghe",
      "interactions": [
        {
          "label": "換一個帳號",
          "next": "v2-c2-documents-014",
          "completedFlag": "learned_D03"
        }
      ],
      "next": "v2-c2-documents-016"
    },
    "v2-c2-documents-014": {
      "id": "v2-c2-documents-014",
      "type": "line",
      "chapter": "chapter2",
      "text": "先用既有管道核對身分，再看陳先生授權的範圍，不因為名字與頭貼相同就交付。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-documents-015"
    },
    "v2-c2-documents-015": {
      "id": "v2-c2-documents-015",
      "type": "line",
      "chapter": "chapter2",
      "text": "就算真的是女兒，也仍要分清她能協助什麼。必要時回到資料當事人確認。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_D03": true
      },
      "next": "v2-c2-documents-013"
    },
    "v2-c2-documents-016": {
      "id": "v2-c2-documents-016",
      "type": "line",
      "chapter": "chapter2",
      "text": "一封合作服務的例行通知出現在信箱。這次內容只是提醒正式平台的維護時間。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "character": "yinghe",
      "next": "v2-c2-documents-017"
    },
    "v2-c2-documents-017": {
      "id": "v2-c2-documents-017",
      "type": "line",
      "chapter": "chapter2",
      "text": "這封通知先看它要求你做什麼，不急著點信裡的入口。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "這封通知",
          "next": "v2-c2-documents-018",
          "completedFlag": "learned_B02"
        }
      ],
      "next": "v2-c2-documents-022"
    },
    "v2-c2-documents-018": {
      "id": "v2-c2-documents-018",
      "type": "line",
      "chapter": "chapter2",
      "text": "沒有錯字、標誌也相同，仍不能直接照做？",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-documents-019"
    },
    "v2-c2-documents-019": {
      "id": "v2-c2-documents-019",
      "type": "line",
      "chapter": "chapter2",
      "text": "外觀與文句都能複製。看寄件來源、連結目的地與要求事項，再從既有入口確認。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-documents-020"
    },
    "v2-c2-documents-020": {
      "id": "v2-c2-documents-020",
      "type": "line",
      "chapter": "chapter2",
      "text": "簡訊、通訊軟體與電子簽署通知也可能釣魚。不要只靠格式像不像判斷。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-documents-021"
    },
    "v2-c2-documents-021": {
      "id": "v2-c2-documents-021",
      "type": "line",
      "chapter": "chapter2",
      "text": "手機要有能查看完整網址的方式；急迫或停權威脅，更需要先確認。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_B02": true
      },
      "next": "v2-c2-documents-017"
    },
    "v2-c2-documents-022": {
      "id": "v2-c2-documents-022",
      "type": "line",
      "chapter": "chapter2",
      "text": "完整合作摘要，你這週會開始整理嗎？",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-documents-023"
    },
    "v2-c2-documents-023": {
      "id": "v2-c2-documents-023",
      "type": "line",
      "chapter": "chapter2",
      "text": "明達說第三週交辦，現在先熟悉案件欄位。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c2-documents-024"
    },
    "v2-c2-documents-024": {
      "id": "v2-c2-documents-024",
      "type": "line",
      "chapter": "chapter2",
      "text": "到時把主表和內部附件分好。不同對象拿到的版本，可能不一樣。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-documents-025"
    },
    "v2-c2-documents-025": {
      "id": "v2-c2-documents-025",
      "type": "line",
      "chapter": "chapter2",
      "text": "他沒有要求我現在提供任何東西，只把完成時間記在自己的本子上。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "character": "shuheng",
      "next": "v2-c2-documents-026"
    },
    "v2-c2-documents-026": {
      "id": "v2-c2-documents-026",
      "type": "line",
      "chapter": "chapter2",
      "text": "我想起他第一天的提醒，覺得這個人確實很少漏掉交接細節。",
      "background": "office",
      "location": "晴川保經 · 下午",
      "character": "shuheng",
      "next": "v2-c2-summary"
    },
    "v2-c2-summary": {
      "id": "v2-c2-summary",
      "type": "scene",
      "chapter": "chapter2",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "next": "v2-c2-summary-001"
    },
    "v2-c2-summary-001": {
      "id": "v2-c2-summary-001",
      "type": "line",
      "chapter": "chapter2",
      "text": "週四傍晚，我把陳先生的會面紀錄整理成摘要，請書衡幫忙看有沒有遺漏。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "next": "v2-c2-summary-002"
    },
    "v2-c2-summary-002": {
      "id": "v2-c2-summary-002",
      "type": "line",
      "chapter": "chapter2",
      "text": "知遠今天來確認例行維護的安排，正和映禾核對行程，怡君也留在附近整理資料。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "next": "v2-c2-summary-003"
    },
    "v2-c2-summary-003": {
      "id": "v2-c2-summary-003",
      "type": "line",
      "chapter": "chapter2",
      "text": "如果用外部工具幫忙整理摘要，會不會比較快？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "next": "v2-c2-summary-004"
    },
    "v2-c2-summary-004": {
      "id": "v2-c2-summary-004",
      "type": "line",
      "chapter": "chapter2",
      "text": "先確認能提供什麼。完整診斷或客戶對話，不要直接丟進外部工具。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "外部工具",
          "next": "v2-c2-summary-005",
          "completedFlag": "learned_I01"
        }
      ],
      "next": "v2-c2-summary-009"
    },
    "v2-c2-summary-005": {
      "id": "v2-c2-summary-005",
      "type": "line",
      "chapter": "chapter2",
      "text": "就算只是請它幫忙改寫，也算提供資料？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-summary-006"
    },
    "v2-c2-summary-006": {
      "id": "v2-c2-summary-006",
      "type": "line",
      "chapter": "chapter2",
      "text": "算。先確認公司政策、工具核准與可提供範圍，需要時改用虛構資料。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-007"
    },
    "v2-c2-summary-007": {
      "id": "v2-c2-summary-007",
      "type": "line",
      "chapter": "chapter2",
      "text": "免費、方便或承諾不供訓練，都不能單獨替代授權及處理條件的確認。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-008"
    },
    "v2-c2-summary-008": {
      "id": "v2-c2-summary-008",
      "type": "line",
      "chapter": "chapter2",
      "text": "只遮住姓名也不一定無法辨識，其他內容可能組合出同一個人。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_I01": true
      },
      "next": "v2-c2-summary-004"
    },
    "v2-c2-summary-009": {
      "id": "v2-c2-summary-009",
      "type": "line",
      "chapter": "chapter2",
      "text": "摘要的事實還是要自己核對。文字順，不代表日期和金額就一定正確。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "interactions": [
        {
          "label": "事實還是要自己核對",
          "next": "v2-c2-summary-010",
          "completedFlag": "learned_I02"
        }
      ],
      "next": "v2-c2-summary-013"
    },
    "v2-c2-summary-010": {
      "id": "v2-c2-summary-010",
      "type": "line",
      "chapter": "chapter2",
      "text": "連整理好的結果也要重新看？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c2-summary-011"
    },
    "v2-c2-summary-011": {
      "id": "v2-c2-summary-011",
      "type": "line",
      "chapter": "chapter2",
      "text": "對照正式文件，確認病名、日期、金額及條件。工具可能遺漏，也可能寫出不存在的內容。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-summary-012"
    },
    "v2-c2-summary-012": {
      "id": "v2-c2-summary-012",
      "type": "line",
      "chapter": "chapter2",
      "text": "它能幫忙整理，不能取代正式判定或必要覆核。交出去的人仍要確認。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "set": {
        "learned_I02": true
      },
      "next": "v2-c2-summary-009"
    },
    "v2-c2-summary-013": {
      "id": "v2-c2-summary-013",
      "type": "line",
      "chapter": "chapter2",
      "text": "收件清單只留下必要範圍；分享設定送出前再核對一次。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "interactions": [
        {
          "label": "必要範圍",
          "next": "v2-c2-summary-014",
          "completedFlag": "learned_D04"
        },
        {
          "label": "分享設定",
          "next": "v2-c2-summary-017",
          "completedFlag": "learned_E02"
        }
      ],
      "next": "v2-c2-summary-020"
    },
    "v2-c2-summary-014": {
      "id": "v2-c2-summary-014",
      "type": "line",
      "chapter": "chapter2",
      "text": "這次收過的內容，以後別的工作可以直接用嗎？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-summary-015"
    },
    "v2-c2-summary-015": {
      "id": "v2-c2-summary-015",
      "type": "line",
      "chapter": "chapter2",
      "text": "要看原來目的及適法依據。不是放在公司裡，就可以換任何用途。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-016"
    },
    "v2-c2-summary-016": {
      "id": "v2-c2-summary-016",
      "type": "line",
      "chapter": "chapter2",
      "text": "先確認必要性，不為了以後可能需要就無限擴大蒐集及提供。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_D04": true
      },
      "next": "v2-c2-summary-013"
    },
    "v2-c2-summary-017": {
      "id": "v2-c2-summary-017",
      "type": "line",
      "chapter": "chapter2",
      "text": "工作快結束，設定還要特別調整嗎？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-summary-018"
    },
    "v2-c2-summary-018": {
      "id": "v2-c2-summary-018",
      "type": "line",
      "chapter": "chapter2",
      "text": "送出前確認對象、檔案、權限與期限。不要把方便的公開連結當成預設。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-019"
    },
    "v2-c2-summary-019": {
      "id": "v2-c2-summary-019",
      "type": "line",
      "chapter": "chapter2",
      "text": "工作結束後也要依流程檢查存取，不讓原本臨時的分享一直留著。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "set": {
        "learned_E02": true
      },
      "next": "v2-c2-summary-013"
    },
    "v2-c2-summary-020": {
      "id": "v2-c2-summary-020",
      "type": "line",
      "chapter": "chapter2",
      "text": "怡君看完陳先生的進度，說下週五會再跟他確認缺件，問我能不能一起整理。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yinghe",
      "next": "v2-c2-summary-021"
    },
    "v2-c2-summary-021": {
      "id": "v2-c2-summary-021",
      "type": "line",
      "chapter": "chapter2",
      "text": "要不要先確認那天有哪些人可以協助？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-summary-022"
    },
    "v2-c2-summary-022": {
      "id": "v2-c2-summary-022",
      "type": "line",
      "chapter": "chapter2",
      "text": "我先排。陳先生已經替我們想很多了，這次至少不要讓他一直問。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-summary-023"
    },
    "v2-c2-summary-023": {
      "id": "v2-c2-summary-023",
      "type": "line",
      "chapter": "chapter2",
      "text": "她說著，已經開始往行事曆上添事情。我將自己有空的時段寫在旁邊。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yijun",
      "next": "v2-c2-summary-024"
    },
    "v2-c2-summary-024": {
      "id": "v2-c2-summary-024",
      "type": "line",
      "chapter": "chapter2",
      "text": "工作告一段落，書衡將一段客戶談話從摘要中劃掉，說原始紀錄仍會保留。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yijun",
      "next": "v2-c2-summary-025"
    },
    "v2-c2-summary-025": {
      "id": "v2-c2-summary-025",
      "type": "line",
      "chapter": "chapter2",
      "text": "映禾在旁邊等電腦完成更新，隨手滑過手機裡的錄音清單。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yijun",
      "next": "v2-c2-summary-026"
    },
    "v2-c2-summary-026": {
      "id": "v2-c2-summary-026",
      "type": "line",
      "chapter": "chapter2",
      "text": "週末錄了一小段鋼琴，還是有個地方一直彈不順。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-027"
    },
    "v2-c2-summary-027": {
      "id": "v2-c2-summary-027",
      "type": "line",
      "chapter": "chapter2",
      "text": "大家難得都沒急著走。我想趁這個空檔，多聊一會兒。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yinghe",
      "next": "v2-c2-close-a"
    },
    "v2-c2-close-a": {
      "id": "v2-c2-close-a",
      "type": "choice",
      "chapter": "chapter2",
      "text": "現在想陪誰？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "choices": [
        {
          "label": "聽怡君說自己的事。",
          "next": "v2-c2-summary-028",
          "add": {
            "affection_yijun": 1
          },
          "set": {
            "lastClose": "yijun"
          }
        },
        {
          "label": "聽映禾談未完成的錄音。",
          "next": "v2-c2-summary-034",
          "add": {
            "affection_yinghe": 1
          },
          "set": {
            "lastClose": "yinghe"
          }
        },
        {
          "label": "與書衡談不同的想法。",
          "next": "v2-c2-summary-040",
          "add": {
            "affection_shuheng": 1
          },
          "set": {
            "lastClose": "shuheng"
          }
        },
        {
          "label": "約知遠下次一起散步。",
          "next": "v2-c2-summary-046",
          "add": {
            "affection_zhiyuan": 1
          },
          "set": {
            "lastClose": "zhiyuan"
          }
        }
      ]
    },
    "v2-c2-summary-028": {
      "id": "v2-c2-summary-028",
      "type": "line",
      "chapter": "chapter2",
      "text": "我？沒什麼特別的，還是那些事。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-summary-029"
    },
    "v2-c2-summary-029": {
      "id": "v2-c2-summary-029",
      "type": "line",
      "chapter": "chapter2",
      "text": "妳很常問別人，那今天換我聽。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c2-summary-030"
    },
    "v2-c2-summary-030": {
      "id": "v2-c2-summary-030",
      "type": "line",
      "chapter": "chapter2",
      "text": "她提起家裡最近有事，休假也得跑一趟。說到一半，又笑著說沒什麼。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yijun",
      "next": "v2-c2-summary-031"
    },
    "v2-c2-summary-031": {
      "id": "v2-c2-summary-031",
      "type": "line",
      "chapter": "chapter2",
      "text": "是不是很無聊？你上班已經聽我講很多事了。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-summary-032"
    },
    "v2-c2-summary-032": {
      "id": "v2-c2-summary-032",
      "type": "line",
      "chapter": "chapter2",
      "text": "不會啊，我想聽。妳不用每次都說自己沒事。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c2-summary-033"
    },
    "v2-c2-summary-033": {
      "id": "v2-c2-summary-033",
      "type": "line",
      "chapter": "chapter2",
      "text": "她低下頭笑了，沒有再把話題推回我身上。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yijun",
      "next": "v2-c2-summary-052"
    },
    "v2-c2-summary-034": {
      "id": "v2-c2-summary-034",
      "type": "line",
      "chapter": "chapter2",
      "text": "只有一點點，還不能算一首。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-035"
    },
    "v2-c2-summary-035": {
      "id": "v2-c2-summary-035",
      "type": "line",
      "chapter": "chapter2",
      "text": "有什麼關係？妳願意的話，再跟我分享就好。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-summary-036"
    },
    "v2-c2-summary-036": {
      "id": "v2-c2-summary-036",
      "type": "line",
      "chapter": "chapter2",
      "text": "她沒有播放，只形容自己總在同一個地方停下來。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yinghe",
      "next": "v2-c2-summary-037"
    },
    "v2-c2-summary-037": {
      "id": "v2-c2-summary-037",
      "type": "line",
      "chapter": "chapter2",
      "text": "停久了，會不想讓別人知道還卡在那裡。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-038"
    },
    "v2-c2-summary-038": {
      "id": "v2-c2-summary-038",
      "type": "line",
      "chapter": "chapter2",
      "text": "那先放著也沒關係。等妳哪天想彈，再慢慢來。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-summary-039"
    },
    "v2-c2-summary-039": {
      "id": "v2-c2-summary-039",
      "type": "line",
      "chapter": "chapter2",
      "text": "她看了我一會兒，點頭的動作比平常慢。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yinghe",
      "next": "v2-c2-summary-052"
    },
    "v2-c2-summary-040": {
      "id": "v2-c2-summary-040",
      "type": "line",
      "chapter": "chapter2",
      "text": "剛才那份摘要，我其實不完全同意你的刪法。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "next": "v2-c2-summary-041"
    },
    "v2-c2-summary-041": {
      "id": "v2-c2-summary-041",
      "type": "line",
      "chapter": "chapter2",
      "text": "你想留下的是客戶在意的部分？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-summary-042"
    },
    "v2-c2-summary-042": {
      "id": "v2-c2-summary-042",
      "type": "line",
      "chapter": "chapter2",
      "text": "對。不是每句都能直接放進欄位，但也不想讓它消失。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c2-summary-043"
    },
    "v2-c2-summary-043": {
      "id": "v2-c2-summary-043",
      "type": "line",
      "chapter": "chapter2",
      "text": "他把本子闔上，這次沒有立刻拿筆改。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "shuheng",
      "next": "v2-c2-summary-044"
    },
    "v2-c2-summary-044": {
      "id": "v2-c2-summary-044",
      "type": "line",
      "chapter": "chapter2",
      "text": "你說說看。先別管摘要怎麼寫，我想聽你覺得重要的是什麼。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-summary-045"
    },
    "v2-c2-summary-045": {
      "id": "v2-c2-summary-045",
      "type": "line",
      "chapter": "chapter2",
      "text": "他將筆放下，等我說完。我想了想，從會談裡最在意的那一段開始講。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "shuheng",
      "next": "v2-c2-summary-052"
    },
    "v2-c2-summary-046": {
      "id": "v2-c2-summary-046",
      "type": "line",
      "chapter": "chapter2",
      "text": "你想去哪裡？我可以先把附近的路線找好。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-summary-047"
    },
    "v2-c2-summary-047": {
      "id": "v2-c2-summary-047",
      "type": "line",
      "chapter": "chapter2",
      "text": "不用特別排路線，我只是想找你一起走走。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c2-summary-048"
    },
    "v2-c2-summary-048": {
      "id": "v2-c2-summary-048",
      "type": "line",
      "chapter": "chapter2",
      "text": "他原本已經解鎖手機，聽完又把畫面關掉。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "zhiyuan",
      "next": "v2-c2-summary-049"
    },
    "v2-c2-summary-049": {
      "id": "v2-c2-summary-049",
      "type": "line",
      "chapter": "chapter2",
      "text": "那我只確認自己真的有空，再回你時間。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-summary-050"
    },
    "v2-c2-summary-050": {
      "id": "v2-c2-summary-050",
      "type": "line",
      "chapter": "chapter2",
      "text": "好，確定有空再跟我說，不急。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c2-summary-051"
    },
    "v2-c2-summary-051": {
      "id": "v2-c2-summary-051",
      "type": "line",
      "chapter": "chapter2",
      "text": "他笑起來，這次沒有立刻答應明天。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "zhiyuan",
      "next": "v2-c2-summary-052"
    },
    "v2-c2-summary-052": {
      "id": "v2-c2-summary-052",
      "type": "line",
      "chapter": "chapter2",
      "text": "到了下班時間，大家開始收拾東西。我拿起包包，想在離開前再說幾句話。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "next": "v2-c2-close-b"
    },
    "v2-c2-close-b": {
      "id": "v2-c2-close-b",
      "type": "choice",
      "chapter": "chapter2",
      "text": "今晚想向誰表達心意？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "choices": [
        {
          "label": "向怡君表達陪伴與界線。",
          "next": "v2-c2-summary-053",
          "add": {
            "affection_yijun": 1
          },
          "set": {
            "lastClose": "yijun"
          }
        },
        {
          "label": "讓映禾照自己的步調說。",
          "next": "v2-c2-summary-059",
          "add": {
            "affection_yinghe": 1
          },
          "set": {
            "lastClose": "yinghe"
          }
        },
        {
          "label": "邀書衡一起逛舊書店。",
          "next": "v2-c2-summary-065",
          "add": {
            "affection_shuheng": 1
          },
          "set": {
            "lastClose": "shuheng"
          }
        },
        {
          "label": "告訴知遠不必隨時回覆。",
          "next": "v2-c2-summary-071",
          "add": {
            "affection_zhiyuan": 1
          },
          "set": {
            "lastClose": "zhiyuan"
          }
        }
      ]
    },
    "v2-c2-summary-053": {
      "id": "v2-c2-summary-053",
      "type": "line",
      "chapter": "chapter2",
      "text": "我有讓你覺得不好拒絕嗎？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-summary-054"
    },
    "v2-c2-summary-054": {
      "id": "v2-c2-summary-054",
      "type": "line",
      "chapter": "chapter2",
      "text": "有一點。我怕先答應了，做不完反而耽誤妳。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c2-summary-055"
    },
    "v2-c2-summary-055": {
      "id": "v2-c2-summary-055",
      "type": "line",
      "chapter": "chapter2",
      "text": "她沉默了一下，視線停在我清楚寫出的空檔上。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yijun",
      "next": "v2-c2-summary-056"
    },
    "v2-c2-summary-056": {
      "id": "v2-c2-summary-056",
      "type": "line",
      "chapter": "chapter2",
      "text": "我本來只是想讓你不要擔心。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "陳怡君",
      "character": "yijun",
      "next": "v2-c2-summary-057"
    },
    "v2-c2-summary-057": {
      "id": "v2-c2-summary-057",
      "type": "line",
      "chapter": "chapter2",
      "text": "我知道。但如果排不下，我們可以一起找明達討論，妳不用全部自己補上。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yijun",
      "next": "v2-c2-summary-058"
    },
    "v2-c2-summary-058": {
      "id": "v2-c2-summary-058",
      "type": "line",
      "chapter": "chapter2",
      "text": "她想了一會兒，將另一件工作圈起來，說明天會再找明達確認。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yijun",
      "next": "v2-c2-summary-077"
    },
    "v2-c2-summary-059": {
      "id": "v2-c2-summary-059",
      "type": "line",
      "chapter": "chapter2",
      "text": "錄音也好，今天的煩惱也好，妳想說的時候我再聽。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "next": "v2-c2-summary-060"
    },
    "v2-c2-summary-060": {
      "id": "v2-c2-summary-060",
      "type": "line",
      "chapter": "chapter2",
      "text": "你不會一直問進度？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-061"
    },
    "v2-c2-summary-061": {
      "id": "v2-c2-summary-061",
      "type": "line",
      "chapter": "chapter2",
      "text": "那就變成另一份待辦了。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "yinghe",
      "next": "v2-c2-summary-062"
    },
    "v2-c2-summary-062": {
      "id": "v2-c2-summary-062",
      "type": "line",
      "chapter": "chapter2",
      "text": "她剛替薄荷澆完水。我拿起桌邊的紙巾，擦掉盆底流出來的一點水。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yinghe",
      "next": "v2-c2-summary-063"
    },
    "v2-c2-summary-063": {
      "id": "v2-c2-summary-063",
      "type": "line",
      "chapter": "chapter2",
      "text": "下次你也可以不用先想好怎麼說。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v2-c2-summary-064"
    },
    "v2-c2-summary-064": {
      "id": "v2-c2-summary-064",
      "type": "line",
      "chapter": "chapter2",
      "text": "原來她也有注意到，我問事情前常常要猶豫很久。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "yinghe",
      "next": "v2-c2-summary-077"
    },
    "v2-c2-summary-065": {
      "id": "v2-c2-summary-065",
      "type": "line",
      "chapter": "chapter2",
      "text": "哪天方便一起去逛逛舊書店？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "next": "v2-c2-summary-066"
    },
    "v2-c2-summary-066": {
      "id": "v2-c2-summary-066",
      "type": "line",
      "chapter": "chapter2",
      "text": "好啊，你有想去的店嗎？還是我帶你去常逛的那家？",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-summary-067"
    },
    "v2-c2-summary-067": {
      "id": "v2-c2-summary-067",
      "type": "line",
      "chapter": "chapter2",
      "text": "是真的想去，也想找你一起。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "shuheng",
      "next": "v2-c2-summary-068"
    },
    "v2-c2-summary-068": {
      "id": "v2-c2-summary-068",
      "type": "line",
      "chapter": "chapter2",
      "text": "他停了一下，才翻開行事曆。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "shuheng",
      "next": "v2-c2-summary-069"
    },
    "v2-c2-summary-069": {
      "id": "v2-c2-summary-069",
      "type": "line",
      "chapter": "chapter2",
      "text": "好，我看一下哪天有空，再跟你說。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "葉書衡",
      "character": "shuheng",
      "next": "v2-c2-summary-070"
    },
    "v2-c2-summary-070": {
      "id": "v2-c2-summary-070",
      "type": "line",
      "chapter": "chapter2",
      "text": "他笑了，目光在我身上多停了一會兒。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "shuheng",
      "next": "v2-c2-summary-077"
    },
    "v2-c2-summary-071": {
      "id": "v2-c2-summary-071",
      "type": "line",
      "chapter": "chapter2",
      "text": "聽起來像你已經發現我的壞習慣。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-summary-072"
    },
    "v2-c2-summary-072": {
      "id": "v2-c2-summary-072",
      "type": "line",
      "chapter": "chapter2",
      "text": "發現你常把正在忙也說成可以。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c2-summary-073"
    },
    "v2-c2-summary-073": {
      "id": "v2-c2-summary-073",
      "type": "line",
      "chapter": "chapter2",
      "text": "他看了一眼手錶，又將手機放回口袋。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "zhiyuan",
      "next": "v2-c2-summary-074"
    },
    "v2-c2-summary-074": {
      "id": "v2-c2-summary-074",
      "type": "line",
      "chapter": "chapter2",
      "text": "那我今天想先走一段安靜的路。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "沈知遠",
      "character": "zhiyuan",
      "next": "v2-c2-summary-075"
    },
    "v2-c2-summary-075": {
      "id": "v2-c2-summary-075",
      "type": "line",
      "chapter": "chapter2",
      "text": "好。照片等你想分享再給我。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "character": "zhiyuan",
      "next": "v2-c2-summary-076"
    },
    "v2-c2-summary-076": {
      "id": "v2-c2-summary-076",
      "type": "line",
      "chapter": "chapter2",
      "text": "他收起手機，這次沒有補上一個工作上的理由。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "character": "zhiyuan",
      "next": "v2-c2-summary-077"
    },
    "v2-c2-summary-077": {
      "id": "v2-c2-summary-077",
      "type": "line",
      "chapter": "chapter2",
      "text": "我把陳先生的清單與自己的筆記分開放好。明達說，第三週會再交辦合作摘要。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "next": "v2-c2-summary-078"
    },
    "v2-c2-summary-078": {
      "id": "v2-c2-summary-078",
      "type": "line",
      "chapter": "chapter2",
      "text": "書衡經過時確認了預計整理時間；怡君則把週五的客戶聯絡圈起來。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "next": "v2-c2-summary-079"
    },
    "v2-c2-summary-079": {
      "id": "v2-c2-summary-079",
      "type": "line",
      "chapter": "chapter2",
      "text": "映禾說明天有問題可以再找她。知遠核對完接下來的行程，也準備收拾東西。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "next": "v2-c2-summary-080"
    },
    "v2-c2-summary-080": {
      "id": "v2-c2-summary-080",
      "type": "line",
      "chapter": "chapter2",
      "text": "還有些事情要等明天再處理。不過，我已經開始期待再見到他們。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "speaker": "林以澄",
      "role": "內心獨白",
      "next": "v2-c2-summary-081"
    },
    "v2-c2-summary-081": {
      "id": "v2-c2-summary-081",
      "type": "line",
      "chapter": "chapter2",
      "text": "走出辦公室時，雨已經停了。我拿好傘，沿著騎樓慢慢走向車站。",
      "background": "evening",
      "location": "晴川保經 · 週四傍晚",
      "next": "v2-preview-end"
    },
    "v2-preview-end": {
      "id": "v2-preview-end",
      "type": "end",
      "chapter": "chapter2",
      "ending": "preview"
    }
  },
  "topics": {
    "C01": {
      "label": "專用密碼",
      "chapter": "chapter1"
    },
    "C02": {
      "label": "密碼管理工具",
      "chapter": "chapter1"
    },
    "C04": {
      "label": "多因素驗證",
      "chapter": "chapter1"
    },
    "C03": {
      "label": "原本那組",
      "chapter": "chapter1"
    },
    "C05": {
      "label": "復原信箱",
      "chapter": "chapter1"
    },
    "E01": {
      "label": "負責的範圍",
      "chapter": "chapter1"
    },
    "D04": {
      "label": "這次需要的文件",
      "chapter": "chapter1"
    },
    "G01": {
      "label": "正式來源",
      "chapter": "chapter1"
    },
    "B03": {
      "label": "原有聯絡方式",
      "chapter": "chapter1"
    },
    "F01": {
      "label": "HTTPS",
      "chapter": "chapter1"
    },
    "J02": {
      "label": "分享畫面",
      "chapter": "chapter1"
    },
    "H01": {
      "label": "通報",
      "chapter": "chapter1"
    },
    "D02": {
      "label": "用途說明",
      "chapter": "chapter2"
    },
    "D01": {
      "label": "診斷資料",
      "chapter": "chapter2"
    },
    "D03": {
      "label": "代為整理",
      "chapter": "chapter2"
    },
    "B01": {
      "label": "以前認識",
      "chapter": "chapter2"
    },
    "F02": {
      "label": "外面的網路",
      "chapter": "chapter2"
    },
    "F03": {
      "label": "旁邊有人",
      "chapter": "chapter2"
    },
    "E02": {
      "label": "指定收件人",
      "chapter": "chapter2"
    },
    "B02": {
      "label": "這封通知",
      "chapter": "chapter2"
    },
    "I01": {
      "label": "外部工具",
      "chapter": "chapter2"
    },
    "I02": {
      "label": "事實還是要自己核對",
      "chapter": "chapter2"
    }
  },
  "starts": [
    "v2-p-start",
    "v2-c1-start",
    "v2-c2-start"
  ],
  "initialFlags": {
    "affection_yijun": 0,
    "affection_yinghe": 0,
    "affection_shuheng": 0,
    "affection_zhiyuan": 0,
    "securityScore": 0
  },
  "endings": {
    "preview": {
      "name": "第二章・待續",
      "subtitle": "v2｜序章至第二章",
      "description": "目前開放內容已讀畢。第三章及後續危機尚未接入；本次學習與相處紀錄已隨進度保存。此處不是 HE／BD 或第六章考核。"
    }
  },
  "completionRecord": "這是 v2 階段閱讀紀錄，不預判尚未發生的事件，也不作升遷或戀愛結局判定。"
};if(typeof module!=="undefined"&&module.exports)module.exports=data;else root.VN_STORY_SCENES=data;})(typeof globalThis!=="undefined"?globalThis:this);

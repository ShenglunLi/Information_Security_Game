// Generated from docs/story/v3/完整腳本.md by npm run sync:story.
(function(root){const data={
  "version": "v3-04",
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
    "rongchang": "assets/characters/chen_rongchang/rongchang_01_folder_smile_v01.png",
    "selectYijun": "assets/characters/chen_yijun/yijun_03_talk_gentle_v02.png",
    "selectZhiyuan": "assets/characters/shen_zhiyuan/zhiyuan_01_phone_smile_v03.png",
    "selectYinghe": "assets/characters/xu_yinghe/yinghe_03_talk_composed_v02.png",
    "selectShuheng": "assets/characters/ye_shuheng/shuheng_01_folder_smile_v02.png"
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
    "act1": {
      "name": "第一幕",
      "number": "ACT 01",
      "title": "映禾的流程表",
      "location": "晴川保經小會議室 · 上午",
      "background": "meeting",
      "start": "v3-a-act1-start"
    },
    "act2": {
      "name": "第二幕",
      "number": "ACT 02",
      "title": "今天可以處理好嗎？",
      "location": "晴川保經辦公室 · 上午",
      "background": "office",
      "start": "v3-a-act2-start",
      "interlude": {
        "elapsed": "隔天上午",
        "place": "晴川保經辦公室"
      }
    },
    "act3": {
      "name": "第三幕",
      "number": "ACT 03",
      "title": "把責任接起來",
      "location": "晴川保經小會議室 · 上午",
      "background": "meeting",
      "start": "v3-a-act3-start",
      "interlude": {
        "elapsed": "隔天上午",
        "place": "晴川保經小會議室"
      }
    }
  },
  "nodes": {
    "v3-a-act1-start": {
      "id": "v3-a-act1-start",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-start-001"
    },
    "v3-a-act1-start-001": {
      "id": "v3-a-act1-start-001",
      "type": "line",
      "chapter": "act1",
      "text": "我抱著筆記本走進小會議室時，映禾已經接好筆電，正在整理桌上的流程表。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-start-002"
    },
    "v3-a-act1-start-002": {
      "id": "v3-a-act1-start-002",
      "type": "line",
      "chapter": "act1",
      "text": "我到晴川保經還不到一年。今天明達安排我接受客戶個資保護訓練，由映禾帶訓。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act1-start-003"
    },
    "v3-a-act1-start-003": {
      "id": "v3-a-act1-start-003",
      "type": "line",
      "chapter": "act1",
      "text": "映禾負責資訊與行政管理。這幾個月下來，我已經知道，連交接表的檔名她都有固定格式。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act1-start-004"
    },
    "v3-a-act1-start-004": {
      "id": "v3-a-act1-start-004",
      "type": "line",
      "chapter": "act1",
      "text": "我有準時吧？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act1-start-005"
    },
    "v3-a-act1-start-005": {
      "id": "v3-a-act1-start-005",
      "type": "line",
      "chapter": "act1",
      "text": "有，還有兩分鐘。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-start-006"
    },
    "v3-a-act1-start-006": {
      "id": "v3-a-act1-start-006",
      "type": "line",
      "chapter": "act1",
      "text": "我剛剛差點又答應幫客戶多打一通電話，幸好先過來了。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-start-007"
    },
    "v3-a-act1-start-007": {
      "id": "v3-a-act1-start-007",
      "type": "line",
      "chapter": "act1",
      "text": "我把筆記本放到她對面的位子，拉開椅子坐下。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-start-008"
    },
    "v3-a-act1-start-008": {
      "id": "v3-a-act1-start-008",
      "type": "line",
      "chapter": "act1",
      "text": "今天會考試嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-start-009"
    },
    "v3-a-act1-start-009": {
      "id": "v3-a-act1-start-009",
      "type": "line",
      "chapter": "act1",
      "text": "今天先熟悉流程，妳不用那麼緊張。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-start-010"
    },
    "v3-a-act1-start-010": {
      "id": "v3-a-act1-start-010",
      "type": "line",
      "chapter": "act1",
      "text": "那我可以把筆收起來嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-start-011"
    },
    "v3-a-act1-start-011": {
      "id": "v3-a-act1-start-011",
      "type": "line",
      "chapter": "act1",
      "text": "妳才剛拿出來。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-start-012"
    },
    "v3-a-act1-start-012": {
      "id": "v3-a-act1-start-012",
      "type": "line",
      "chapter": "act1",
      "text": "我笑著翻開筆記本。映禾把流程表推到我面前。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-start-013"
    },
    "v3-a-act1-start-013": {
      "id": "v3-a-act1-start-013",
      "type": "line",
      "chapter": "act1",
      "text": "今天用的客戶和文件都是虛構範例，不會碰到真實客戶資料。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-start-014"
    },
    "v3-a-act1-start-014": {
      "id": "v3-a-act1-start-014",
      "type": "line",
      "chapter": "act1",
      "text": "那範例客戶應該不會上課上到一半打來催我。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-start-015"
    },
    "v3-a-act1-start-015": {
      "id": "v3-a-act1-start-015",
      "type": "line",
      "chapter": "act1",
      "text": "妳的手機可以先調成靜音。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-start-016"
    },
    "v3-a-act1-start-016": {
      "id": "v3-a-act1-start-016",
      "type": "line",
      "chapter": "act1",
      "text": "我看了她一眼，還是把手機調成靜音，放進包包。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-start-017"
    },
    "v3-a-act1-start-017": {
      "id": "v3-a-act1-start-017",
      "type": "line",
      "chapter": "act1",
      "text": "在我講解的過程中，有不懂的地方就盡量提問，不用客氣。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-start-018"
    },
    "v3-a-act1-start-018": {
      "id": "v3-a-act1-start-018",
      "type": "line",
      "chapter": "act1",
      "text": "問太多會不會耽誤妳的工作？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-start-019"
    },
    "v3-a-act1-start-019": {
      "id": "v3-a-act1-start-019",
      "type": "line",
      "chapter": "act1",
      "text": "這段時間就是留給妳的。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-start-020"
    },
    "v3-a-act1-start-020": {
      "id": "v3-a-act1-start-020",
      "type": "line",
      "chapter": "act1",
      "text": "她說得很平常。我原本想先點頭、回去再慢慢看的念頭，稍微停了一下。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "character": "yinghe",
      "next": "v3-a-act1-topic1"
    },
    "v3-a-act1-topic1": {
      "id": "v3-a-act1-topic1",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic1-001"
    },
    "v3-a-act1-topic1-001": {
      "id": "v3-a-act1-topic1-001",
      "type": "line",
      "chapter": "act1",
      "text": "先從收件開始。這是範例客戶傳來的申請資料。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-002"
    },
    "v3-a-act1-topic1-002": {
      "id": "v3-a-act1-topic1-002",
      "type": "line",
      "chapter": "act1",
      "text": "她把筆電轉向我。畫面上列著申請書、證件影本和診斷證明。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-003"
    },
    "v3-a-act1-topic1-003": {
      "id": "v3-a-act1-topic1-003",
      "type": "line",
      "chapter": "act1",
      "text": "這種我熟。客戶通常會問，能不能一次全部傳給我。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-004"
    },
    "v3-a-act1-topic1-004": {
      "id": "v3-a-act1-topic1-004",
      "type": "line",
      "chapter": "act1",
      "text": "妳通常怎麼回答？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-005"
    },
    "v3-a-act1-topic1-005": {
      "id": "v3-a-act1-topic1-005",
      "type": "line",
      "chapter": "act1",
      "text": "我先幫您整理。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-006"
    },
    "v3-a-act1-topic1-006": {
      "id": "v3-a-act1-topic1-006",
      "type": "line",
      "chapter": "act1",
      "text": "映禾看著我，沒有立刻往下說。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-007"
    },
    "v3-a-act1-topic1-007": {
      "id": "v3-a-act1-topic1-007",
      "type": "line",
      "chapter": "act1",
      "text": "……這句也要討論？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-008"
    },
    "v3-a-act1-topic1-008": {
      "id": "v3-a-act1-topic1-008",
      "type": "line",
      "chapter": "act1",
      "text": "要，從妳接到文件開始。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-009"
    },
    "v3-a-act1-topic1-009": {
      "id": "v3-a-act1-topic1-009",
      "type": "line",
      "chapter": "act1",
      "text": "客戶文件裡可能包含個人資料與就醫紀錄，處理時要注意哪些事，清楚嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "個人資料與就醫紀錄",
          "next": "v3-a-act1-topic1-010",
          "completedFlag": "learned_D01"
        }
      ],
      "next": "v3-a-act1-topic1-018"
    },
    "v3-a-act1-topic1-010": {
      "id": "v3-a-act1-topic1-010",
      "type": "line",
      "chapter": "act1",
      "text": "個人資料與就醫紀錄有什麼要特別注意的？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic1-011"
    },
    "v3-a-act1-topic1-011": {
      "id": "v3-a-act1-topic1-011",
      "type": "line",
      "chapter": "act1",
      "text": "姓名、聯絡方式、身分證號和帳戶資料，都可能讓人辨識客戶身分。就醫紀錄本身也是個人資料。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic1-012"
    },
    "v3-a-act1-topic1-012": {
      "id": "v3-a-act1-topic1-012",
      "type": "line",
      "chapter": "act1",
      "text": "個資法規範資料的蒐集、處理與利用。拿到客戶文件，不代表我們可以任意保存、轉傳或改作其他用途。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic1-013"
    },
    "v3-a-act1-topic1-013": {
      "id": "v3-a-act1-topic1-013",
      "type": "line",
      "chapter": "act1",
      "text": "病歷、醫療、基因、性生活、健康檢查及犯罪前科，是個資法第六條列舉的資料，通常稱為特種個資。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic1-014"
    },
    "v3-a-act1-topic1-014": {
      "id": "v3-a-act1-topic1-014",
      "type": "line",
      "chapter": "act1",
      "text": "這些資料的蒐集、處理與利用有較嚴格的限制，須符合該條規定的情形，不能只憑一般資料條款就認定可以使用。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic1-015"
    },
    "v3-a-act1-topic1-015": {
      "id": "v3-a-act1-topic1-015",
      "type": "line",
      "chapter": "act1",
      "text": "所以收到診斷證明，也不能直接轉給需要協助的同事？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic1-016"
    },
    "v3-a-act1-topic1-016": {
      "id": "v3-a-act1-topic1-016",
      "type": "line",
      "chapter": "act1",
      "text": "先確認對方是否有權接觸，以及這次工作需要哪些內容。身分證號和帳戶資料也要保護，不是只有病歷需要小心。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic1-017"
    },
    "v3-a-act1-topic1-017": {
      "id": "v3-a-act1-topic1-017",
      "type": "line",
      "chapter": "act1",
      "text": "文件放在公司核准的案件空間，紙本也要妥善保管。不要為了方便，另外存進私人手機或傳到私人群組。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_D01": true
      },
      "next": "v3-a-act1-topic1-009"
    },
    "v3-a-act1-topic1-018": {
      "id": "v3-a-act1-topic1-018",
      "type": "line",
      "chapter": "act1",
      "text": "我在流程表旁寫下「收件」，又看了看筆電上的範例文件。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-019"
    },
    "v3-a-act1-topic1-019": {
      "id": "v3-a-act1-topic1-019",
      "type": "line",
      "chapter": "act1",
      "text": "我以前最怕少收一份，讓客戶再跑一趟。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-020"
    },
    "v3-a-act1-topic1-020": {
      "id": "v3-a-act1-topic1-020",
      "type": "line",
      "chapter": "act1",
      "text": "我知道。今天也會談怎麼減少來回。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic1-021"
    },
    "v3-a-act1-topic1-021": {
      "id": "v3-a-act1-topic1-021",
      "type": "line",
      "chapter": "act1",
      "text": "這個我有興趣。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic2"
    },
    "v3-a-act1-topic2": {
      "id": "v3-a-act1-topic2",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic2-001"
    },
    "v3-a-act1-topic2-001": {
      "id": "v3-a-act1-topic2-001",
      "type": "line",
      "chapter": "act1",
      "text": "下一個情況，客戶請女兒協助送件。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-002"
    },
    "v3-a-act1-topic2-002": {
      "id": "v3-a-act1-topic2-002",
      "type": "line",
      "chapter": "act1",
      "text": "她通常比客戶更清楚文件放在哪裡，也常常要趁工作空檔聯絡。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-003"
    },
    "v3-a-act1-topic2-003": {
      "id": "v3-a-act1-topic2-003",
      "type": "line",
      "chapter": "act1",
      "text": "所以我們也要把需要確認的事情說清楚。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-004"
    },
    "v3-a-act1-topic2-004": {
      "id": "v3-a-act1-topic2-004",
      "type": "line",
      "chapter": "act1",
      "text": "對，不然她一說「剩下就麻煩妳了」，我就很難再請她多跑一趟。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-005"
    },
    "v3-a-act1-topic2-005": {
      "id": "v3-a-act1-topic2-005",
      "type": "line",
      "chapter": "act1",
      "text": "家屬代辦時，也要確認授權範圍，這樣夠清楚嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "授權範圍",
          "next": "v3-a-act1-topic2-006",
          "completedFlag": "learned_D03"
        }
      ],
      "next": "v3-a-act1-topic2-013"
    },
    "v3-a-act1-topic2-006": {
      "id": "v3-a-act1-topic2-006",
      "type": "line",
      "chapter": "act1",
      "text": "如果是客戶的女兒，而且一直都是她在幫忙，還需要確認嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic2-007"
    },
    "v3-a-act1-topic2-007": {
      "id": "v3-a-act1-topic2-007",
      "type": "line",
      "chapter": "act1",
      "text": "需要。親屬關係和長期協助的經驗，可以幫我們了解情況，但不能代替確認這次的代理依據與範圍。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic2-008"
    },
    "v3-a-act1-topic2-008": {
      "id": "v3-a-act1-topic2-008",
      "type": "line",
      "chapter": "act1",
      "text": "代送申請文件、代辦案件、接收資料，是不同的事情。客戶同意女兒送件，不一定同意把完整診斷資料寄給她。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic2-009"
    },
    "v3-a-act1-topic2-009": {
      "id": "v3-a-act1-topic2-009",
      "type": "line",
      "chapter": "act1",
      "text": "那我要怎麼確認，才不會讓客戶和家屬一直來回補資料？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic2-010"
    },
    "v3-a-act1-topic2-010": {
      "id": "v3-a-act1-topic2-010",
      "type": "line",
      "chapter": "act1",
      "text": "先查案件裡既有的授權紀錄，確認對方身分、可以辦理的事項，以及能接收哪些資料。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic2-011"
    },
    "v3-a-act1-topic2-011": {
      "id": "v3-a-act1-topic2-011",
      "type": "line",
      "chapter": "act1",
      "text": "不足的部分，再依案件性質和公司程序確認。不要要求對方反覆提供我們已經核對過、而且仍有效的資料。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic2-012"
    },
    "v3-a-act1-topic2-012": {
      "id": "v3-a-act1-topic2-012",
      "type": "line",
      "chapter": "act1",
      "text": "確認前先不提供超出依據的內容，也要說明接下來怎麼辦、由誰接手，讓案件能繼續處理。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_D03": true
      },
      "next": "v3-a-act1-topic2-005"
    },
    "v3-a-act1-topic2-013": {
      "id": "v3-a-act1-topic2-013",
      "type": "line",
      "chapter": "act1",
      "text": "妳有沒有覺得，我每次說「我來處理」，事情就會慢慢變多？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-014"
    },
    "v3-a-act1-topic2-014": {
      "id": "v3-a-act1-topic2-014",
      "type": "line",
      "chapter": "act1",
      "text": "有。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-015"
    },
    "v3-a-act1-topic2-015": {
      "id": "v3-a-act1-topic2-015",
      "type": "line",
      "chapter": "act1",
      "text": "妳回答得好快。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-016"
    },
    "v3-a-act1-topic2-016": {
      "id": "v3-a-act1-topic2-016",
      "type": "line",
      "chapter": "act1",
      "text": "因為妳上週說了三次。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-017"
    },
    "v3-a-act1-topic2-017": {
      "id": "v3-a-act1-topic2-017",
      "type": "line",
      "chapter": "act1",
      "text": "妳連這個都有紀錄？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-018"
    },
    "v3-a-act1-topic2-018": {
      "id": "v3-a-act1-topic2-018",
      "type": "line",
      "chapter": "act1",
      "text": "其中兩次，妳後來來找我。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic2-019"
    },
    "v3-a-act1-topic2-019": {
      "id": "v3-a-act1-topic2-019",
      "type": "line",
      "chapter": "act1",
      "text": "我把差點要說出口的第四次「我來處理」收了回去。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic3"
    },
    "v3-a-act1-topic3": {
      "id": "v3-a-act1-topic3",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic3-001"
    },
    "v3-a-act1-topic3-001": {
      "id": "v3-a-act1-topic3-001",
      "type": "line",
      "chapter": "act1",
      "text": "映禾切換到一則範例訊息，上面寫著「今天先交，程序明天補」。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic3-002"
    },
    "v3-a-act1-topic3-002": {
      "id": "v3-a-act1-topic3-002",
      "type": "line",
      "chapter": "act1",
      "text": "這句看起來好熟悉。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act1-topic3-003"
    },
    "v3-a-act1-topic3-003": {
      "id": "v3-a-act1-topic3-003",
      "type": "line",
      "chapter": "act1",
      "text": "妳遇過？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic3-004"
    },
    "v3-a-act1-topic3-004": {
      "id": "v3-a-act1-topic3-004",
      "type": "line",
      "chapter": "act1",
      "text": "遇過。通常今天先交了，明天就會冒出更多事情要補。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic3-005"
    },
    "v3-a-act1-topic3-005": {
      "id": "v3-a-act1-topic3-005",
      "type": "line",
      "chapter": "act1",
      "text": "那我們就從這種要求談起。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic3-006"
    },
    "v3-a-act1-topic3-006": {
      "id": "v3-a-act1-topic3-006",
      "type": "line",
      "chapter": "act1",
      "text": "遇到臨時要求，要用原有聯絡管道查證，這個做法清楚嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "原有聯絡管道查證",
          "next": "v3-a-act1-topic3-007",
          "completedFlag": "learned_B03"
        }
      ],
      "next": "v3-a-act1-topic3-014"
    },
    "v3-a-act1-topic3-007": {
      "id": "v3-a-act1-topic3-007",
      "type": "line",
      "chapter": "act1",
      "text": "如果對方的聲音像主管，也知道案件細節，還不能相信嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic3-008"
    },
    "v3-a-act1-topic3-008": {
      "id": "v3-a-act1-topic3-008",
      "type": "line",
      "chapter": "act1",
      "text": "聲音和畫面可能被 AI 工具偽造。對方知道的案件資訊，也可能來自先前外洩或其他管道。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic3-009"
    },
    "v3-a-act1-topic3-009": {
      "id": "v3-a-act1-topic3-009",
      "type": "line",
      "chapter": "act1",
      "text": "即使是真正的帳號，也可能遭人冒用。聲音熟悉、照片正確或知道細節，都不能單獨證明要求可信。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic3-010"
    },
    "v3-a-act1-topic3-010": {
      "id": "v3-a-act1-topic3-010",
      "type": "line",
      "chapter": "act1",
      "text": "我在同一個聊天室再問一次，請對方確認是本人，這樣可以嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic3-011"
    },
    "v3-a-act1-topic3-011": {
      "id": "v3-a-act1-topic3-011",
      "type": "line",
      "chapter": "act1",
      "text": "那仍是由同一個來源回答。改用公司原有通訊錄、已確認的窗口，或既有官方管道聯絡。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic3-012"
    },
    "v3-a-act1-topic3-012": {
      "id": "v3-a-act1-topic3-012",
      "type": "line",
      "chapter": "act1",
      "text": "不要只撥可疑訊息新提供的電話。確認對方身分後，也要核對要求的事情是否在授權與工作範圍內。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic3-013"
    },
    "v3-a-act1-topic3-013": {
      "id": "v3-a-act1-topic3-013",
      "type": "line",
      "chapter": "act1",
      "text": "還沒確認前，先暫停新增的交付或操作，說明需要查證，再安排後續，不用靠自己辨識影像真假。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_B03": true
      },
      "next": "v3-a-act1-topic3-006"
    },
    "v3-a-act1-topic3-014": {
      "id": "v3-a-act1-topic3-014",
      "type": "line",
      "chapter": "act1",
      "text": "如果我收到妳的訊息，叫我立刻把整個資料夾開放給妳呢？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic3-015"
    },
    "v3-a-act1-topic3-015": {
      "id": "v3-a-act1-topic3-015",
      "type": "line",
      "chapter": "act1",
      "text": "妳可以打公司分機找我。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic3-016"
    },
    "v3-a-act1-topic3-016": {
      "id": "v3-a-act1-topic3-016",
      "type": "line",
      "chapter": "act1",
      "text": "我以為妳會說，妳不會用那種語氣。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic3-017"
    },
    "v3-a-act1-topic3-017": {
      "id": "v3-a-act1-topic3-017",
      "type": "line",
      "chapter": "act1",
      "text": "我也可能有很急的時候，還是要確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic3-018"
    },
    "v3-a-act1-topic3-018": {
      "id": "v3-a-act1-topic3-018",
      "type": "line",
      "chapter": "act1",
      "text": "好，那我打分機。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic4"
    },
    "v3-a-act1-topic4": {
      "id": "v3-a-act1-topic4",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic4-001"
    },
    "v3-a-act1-topic4-001": {
      "id": "v3-a-act1-topic4-001",
      "type": "line",
      "chapter": "act1",
      "text": "下一頁是一張登入驗證通知的示意圖，旁邊註明「教學範例」。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic4-002"
    },
    "v3-a-act1-topic4-002": {
      "id": "v3-a-act1-topic4-002",
      "type": "line",
      "chapter": "act1",
      "text": "這種通知我收過，常常是在忙別的事情時跳出來。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act1-topic4-003"
    },
    "v3-a-act1-topic4-003": {
      "id": "v3-a-act1-topic4-003",
      "type": "line",
      "chapter": "act1",
      "text": "所以今天也要談它。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic4-004"
    },
    "v3-a-act1-topic4-004": {
      "id": "v3-a-act1-topic4-004",
      "type": "line",
      "chapter": "act1",
      "text": "妳的流程表是不是照我的一天排的？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic4-005"
    },
    "v3-a-act1-topic4-005": {
      "id": "v3-a-act1-topic4-005",
      "type": "line",
      "chapter": "act1",
      "text": "我還沒排到午餐。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic4-006"
    },
    "v3-a-act1-topic4-006": {
      "id": "v3-a-act1-topic4-006",
      "type": "line",
      "chapter": "act1",
      "text": "一次性驗證碼與登入核准通知都要確認用途，不能替別人完成驗證，這部分需要再說明嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "一次性驗證碼與登入核准通知",
          "next": "v3-a-act1-topic4-007",
          "completedFlag": "learned_C04"
        }
      ],
      "next": "v3-a-act1-topic5"
    },
    "v3-a-act1-topic4-007": {
      "id": "v3-a-act1-topic4-007",
      "type": "line",
      "chapter": "act1",
      "text": "一次性驗證碼？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic4-008"
    },
    "v3-a-act1-topic4-008": {
      "id": "v3-a-act1-topic4-008",
      "type": "line",
      "chapter": "act1",
      "text": "有些登入或敏感操作，會透過簡訊、電子郵件或驗證器提供短時間有效的驗證碼，用來確認這次操作。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic4-009"
    },
    "v3-a-act1-topic4-009": {
      "id": "v3-a-act1-topic4-009",
      "type": "line",
      "chapter": "act1",
      "text": "即使用過就失效，交給別人仍可能讓他完成登入、重設密碼或其他操作，不能當成一般訊息轉傳。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic4-010"
    },
    "v3-a-act1-topic4-010": {
      "id": "v3-a-act1-topic4-010",
      "type": "line",
      "chapter": "act1",
      "text": "只在你自行發起、並確認可信任的正式流程中輸入。不要因為有人自稱客服或資訊人員，就把驗證碼告訴他。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic4-011"
    },
    "v3-a-act1-topic4-011": {
      "id": "v3-a-act1-topic4-011",
      "type": "line",
      "chapter": "act1",
      "text": "如果沒有數字，只跳出要我按核准的通知呢？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic4-012"
    },
    "v3-a-act1-topic4-012": {
      "id": "v3-a-act1-topic4-012",
      "type": "line",
      "chapter": "act1",
      "text": "一樣要確認是不是你發起的登入，以及通知內容是否符合。沒有發起，就不要核准，也不要為了讓通知停止而按同意。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic4-013"
    },
    "v3-a-act1-topic4-013": {
      "id": "v3-a-act1-topic4-013",
      "type": "line",
      "chapter": "act1",
      "text": "從公司既有資訊服務管道回報，說明通知時間和相關聯繫，讓權責人員確認帳號風險。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic4-014"
    },
    "v3-a-act1-topic4-014": {
      "id": "v3-a-act1-topic4-014",
      "type": "line",
      "chapter": "act1",
      "text": "如果你已經輸入密碼、提供驗證碼或按下核准，也要立刻說明。後續拒絕一次通知，不代表先前的風險已經消失。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_C04": true
      },
      "next": "v3-a-act1-topic4-006"
    },
    "v3-a-act1-topic5": {
      "id": "v3-a-act1-topic5",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic5-001"
    },
    "v3-a-act1-topic5-001": {
      "id": "v3-a-act1-topic5-001",
      "type": "line",
      "chapter": "act1",
      "text": "映禾看了一眼時間，把筆電往後推了一點。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic5-002"
    },
    "v3-a-act1-topic5-002": {
      "id": "v3-a-act1-topic5-002",
      "type": "line",
      "chapter": "act1",
      "text": "要休息一下嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-003"
    },
    "v3-a-act1-topic5-003": {
      "id": "v3-a-act1-topic5-003",
      "type": "line",
      "chapter": "act1",
      "text": "可以問一個跟流程無關的問題嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-004"
    },
    "v3-a-act1-topic5-004": {
      "id": "v3-a-act1-topic5-004",
      "type": "line",
      "chapter": "act1",
      "text": "可以。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-005"
    },
    "v3-a-act1-topic5-005": {
      "id": "v3-a-act1-topic5-005",
      "type": "line",
      "chapter": "act1",
      "text": "妳真的把午餐排進行事曆了？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-006"
    },
    "v3-a-act1-topic5-006": {
      "id": "v3-a-act1-topic5-006",
      "type": "line",
      "chapter": "act1",
      "text": "有。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-007"
    },
    "v3-a-act1-topic5-007": {
      "id": "v3-a-act1-topic5-007",
      "type": "line",
      "chapter": "act1",
      "text": "我應該也排一下。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-008"
    },
    "v3-a-act1-topic5-008": {
      "id": "v3-a-act1-topic5-008",
      "type": "line",
      "chapter": "act1",
      "text": "記得不要把那個時段改成客戶回電。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-009"
    },
    "v3-a-act1-topic5-009": {
      "id": "v3-a-act1-topic5-009",
      "type": "line",
      "chapter": "act1",
      "text": "稍微休息後，她打開另一張範例申請單。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-010"
    },
    "v3-a-act1-topic5-010": {
      "id": "v3-a-act1-topic5-010",
      "type": "line",
      "chapter": "act1",
      "text": "這次是合作單位，想取得資料，安排原案件以外的服務。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-011"
    },
    "v3-a-act1-topic5-011": {
      "id": "v3-a-act1-topic5-011",
      "type": "line",
      "chapter": "act1",
      "text": "如果真的能幫上客戶，我大概會想先聽聽看。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-012"
    },
    "v3-a-act1-topic5-012": {
      "id": "v3-a-act1-topic5-012",
      "type": "line",
      "chapter": "act1",
      "text": "可以，先了解需求。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-013"
    },
    "v3-a-act1-topic5-013": {
      "id": "v3-a-act1-topic5-013",
      "type": "line",
      "chapter": "act1",
      "text": "合作單位索取資料時，要確認必要範圍與蒐集時的使用目的，目前為止有問題嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "必要範圍與蒐集時的使用目的",
          "next": "v3-a-act1-topic5-014",
          "completedFlag": "learned_D04"
        }
      ],
      "next": "v3-a-act1-topic5-022"
    },
    "v3-a-act1-topic5-014": {
      "id": "v3-a-act1-topic5-014",
      "type": "line",
      "chapter": "act1",
      "text": "客戶已經簽過資料條款，合作單位想拿去安排其他服務，不能直接提供嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic5-015"
    },
    "v3-a-act1-topic5-015": {
      "id": "v3-a-act1-topic5-015",
      "type": "line",
      "chapter": "act1",
      "text": "不能只看有沒有簽過條款。要確認原本的目的、可利用的對象與方式，以及這次提供資料的依據。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic5-016"
    },
    "v3-a-act1-topic5-016": {
      "id": "v3-a-act1-topic5-016",
      "type": "line",
      "chapter": "act1",
      "text": "個資法要求資料的蒐集、處理與利用，不得逾越特定目的的必要範圍，並與蒐集目的有正當合理的關聯。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic5-017"
    },
    "v3-a-act1-topic5-017": {
      "id": "v3-a-act1-topic5-017",
      "type": "line",
      "chapter": "act1",
      "text": "如果都是服務同一位客戶，把整個案件資料夾提供出去，應該比較省事？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic5-018"
    },
    "v3-a-act1-topic5-018": {
      "id": "v3-a-act1-topic5-018",
      "type": "line",
      "chapter": "act1",
      "text": "即使用途符合，也只提供這次工作必要的部分。對方只需要確認案件進度，就不應順便收到完整診斷資料。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic5-019"
    },
    "v3-a-act1-topic5-019": {
      "id": "v3-a-act1-topic5-019",
      "type": "line",
      "chapter": "act1",
      "text": "改作其他用途時，要另行確認適用的法律依據及必要程序。若以客戶同意作為依據，也要清楚說明新用途與範圍。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic5-020"
    },
    "v3-a-act1-topic5-020": {
      "id": "v3-a-act1-topic5-020",
      "type": "line",
      "chapter": "act1",
      "text": "不是所有目的外利用都絕對禁止，但不能由承辦人自行認定都可以。涉及醫療等資料，還要確認特別限制。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic5-021"
    },
    "v3-a-act1-topic5-021": {
      "id": "v3-a-act1-topic5-021",
      "type": "line",
      "chapter": "act1",
      "text": "有疑問先不提供新增用途的資料，交由權責人員確認；原案件仍依已核准的流程繼續處理。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_D04": true
      },
      "next": "v3-a-act1-topic5-013"
    },
    "v3-a-act1-topic5-022": {
      "id": "v3-a-act1-topic5-022",
      "type": "line",
      "chapter": "act1",
      "text": "我常常想，順便多做一點，客戶就能少煩惱一點。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-023"
    },
    "v3-a-act1-topic5-023": {
      "id": "v3-a-act1-topic5-023",
      "type": "line",
      "chapter": "act1",
      "text": "妳很在意他們。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-024"
    },
    "v3-a-act1-topic5-024": {
      "id": "v3-a-act1-topic5-024",
      "type": "line",
      "chapter": "act1",
      "text": "他們願意把事情交給我，我總想接住。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-025"
    },
    "v3-a-act1-topic5-025": {
      "id": "v3-a-act1-topic5-025",
      "type": "line",
      "chapter": "act1",
      "text": "映禾把範例申請單停在畫面上，沒有急著切換。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-026"
    },
    "v3-a-act1-topic5-026": {
      "id": "v3-a-act1-topic5-026",
      "type": "line",
      "chapter": "act1",
      "text": "碰到難處，可以一起討論。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-027"
    },
    "v3-a-act1-topic5-027": {
      "id": "v3-a-act1-topic5-027",
      "type": "line",
      "chapter": "act1",
      "text": "那妳不能只回我一張表格。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-028"
    },
    "v3-a-act1-topic5-028": {
      "id": "v3-a-act1-topic5-028",
      "type": "line",
      "chapter": "act1",
      "text": "我可以附上說明。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic5-029"
    },
    "v3-a-act1-topic5-029": {
      "id": "v3-a-act1-topic5-029",
      "type": "line",
      "chapter": "act1",
      "text": "……我就知道。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic6"
    },
    "v3-a-act1-topic6": {
      "id": "v3-a-act1-topic6",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic6-001"
    },
    "v3-a-act1-topic6-001": {
      "id": "v3-a-act1-topic6-001",
      "type": "line",
      "chapter": "act1",
      "text": "映禾打開事先準備的雲端共用示意畫面。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic6-002"
    },
    "v3-a-act1-topic6-002": {
      "id": "v3-a-act1-topic6-002",
      "type": "line",
      "chapter": "act1",
      "text": "這裡我有一個困擾。有時候連結傳出去，對方又說打不開。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act1-topic6-003"
    },
    "v3-a-act1-topic6-003": {
      "id": "v3-a-act1-topic6-003",
      "type": "line",
      "chapter": "act1",
      "text": "妳接下來通常會做什麼？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-004"
    },
    "v3-a-act1-topic6-004": {
      "id": "v3-a-act1-topic6-004",
      "type": "line",
      "chapter": "act1",
      "text": "先說不好意思。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-005"
    },
    "v3-a-act1-topic6-005": {
      "id": "v3-a-act1-topic6-005",
      "type": "line",
      "chapter": "act1",
      "text": "然後呢？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-006"
    },
    "v3-a-act1-topic6-006": {
      "id": "v3-a-act1-topic6-006",
      "type": "line",
      "chapter": "act1",
      "text": "然後開始找是哪個設定。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-007"
    },
    "v3-a-act1-topic6-007": {
      "id": "v3-a-act1-topic6-007",
      "type": "line",
      "chapter": "act1",
      "text": "今天可以慢慢看，不用先道歉。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-008"
    },
    "v3-a-act1-topic6-008": {
      "id": "v3-a-act1-topic6-008",
      "type": "line",
      "chapter": "act1",
      "text": "公司雲端資料要按工作需要設定共用權限，這部分還有哪裡不清楚？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "設定共用權限",
          "next": "v3-a-act1-topic6-009",
          "completedFlag": "learned_E02"
        }
      ],
      "next": "v3-a-act1-topic6-017"
    },
    "v3-a-act1-topic6-009": {
      "id": "v3-a-act1-topic6-009",
      "type": "line",
      "chapter": "act1",
      "text": "以 Google 雲端硬碟來說，把連結傳給同事，跟指定他可以開啟，有什麼不同？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic6-010"
    },
    "v3-a-act1-topic6-010": {
      "id": "v3-a-act1-topic6-010",
      "type": "line",
      "chapter": "act1",
      "text": "先看誰能開啟。一般存取權設為『限制』時，只有已取得權限的人能開啟，收到連結也不一定有權限。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic6-011"
    },
    "v3-a-act1-topic6-011": {
      "id": "v3-a-act1-topic6-011",
      "type": "line",
      "chapter": "act1",
      "text": "設成『知道連結的任何人』，拿到連結的人就可能開啟，不一定需要登入。連結被轉傳，接觸範圍也可能擴大。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic6-012"
    },
    "v3-a-act1-topic6-012": {
      "id": "v3-a-act1-topic6-012",
      "type": "line",
      "chapter": "act1",
      "text": "那檢視、加註和編輯，應該怎麼選？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic6-013"
    },
    "v3-a-act1-topic6-013": {
      "id": "v3-a-act1-topic6-013",
      "type": "line",
      "chapter": "act1",
      "text": "檢視者主要用來閱讀；加註者可以留下註解或建議；編輯者可以修改內容。只需要閱讀，就不要多給編輯權限。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic6-014"
    },
    "v3-a-act1-topic6-014": {
      "id": "v3-a-act1-topic6-014",
      "type": "line",
      "chapter": "act1",
      "text": "也要看共用的是單一檔案還是整個資料夾。資料夾的權限可能沿用到裡面的檔案，不能只確認眼前這一份。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic6-015"
    },
    "v3-a-act1-topic6-015": {
      "id": "v3-a-act1-topic6-015",
      "type": "line",
      "chapter": "act1",
      "text": "公司帳戶和共用雲端硬碟可能另有管理限制。遇到不清楚的設定，先找管理人員確認，不自行改用私人帳戶繞過。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic6-016"
    },
    "v3-a-act1-topic6-016": {
      "id": "v3-a-act1-topic6-016",
      "type": "line",
      "chapter": "act1",
      "text": "檢視權限不代表不能另存或拍照；即使限制下載，也不能保證資料不被留存。仍要確認對象與內容。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_E02": true
      },
      "next": "v3-a-act1-topic6-008"
    },
    "v3-a-act1-topic6-017": {
      "id": "v3-a-act1-topic6-017",
      "type": "line",
      "chapter": "act1",
      "text": "我看著示意畫面上的幾個選項，把筆移到流程表的空白處。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-018"
    },
    "v3-a-act1-topic6-018": {
      "id": "v3-a-act1-topic6-018",
      "type": "line",
      "chapter": "act1",
      "text": "我以前覺得，對方說打不開，就是我還沒把事情做好。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-019"
    },
    "v3-a-act1-topic6-019": {
      "id": "v3-a-act1-topic6-019",
      "type": "line",
      "chapter": "act1",
      "text": "有時候只是還有事情需要確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-020"
    },
    "v3-a-act1-topic6-020": {
      "id": "v3-a-act1-topic6-020",
      "type": "line",
      "chapter": "act1",
      "text": "這句我想貼在座位旁邊。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-021"
    },
    "v3-a-act1-topic6-021": {
      "id": "v3-a-act1-topic6-021",
      "type": "line",
      "chapter": "act1",
      "text": "妳可以先寫下來。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic6-022"
    },
    "v3-a-act1-topic6-022": {
      "id": "v3-a-act1-topic6-022",
      "type": "line",
      "chapter": "act1",
      "text": "我真的寫了。映禾看見後，停在這一頁等我寫完。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic7"
    },
    "v3-a-act1-topic7": {
      "id": "v3-a-act1-topic7",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic7-001"
    },
    "v3-a-act1-topic7-001": {
      "id": "v3-a-act1-topic7-001",
      "type": "line",
      "chapter": "act1",
      "text": "接下來是回報窗口。這一頁也放在公司的案件系統裡。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-002"
    },
    "v3-a-act1-topic7-002": {
      "id": "v3-a-act1-topic7-002",
      "type": "line",
      "chapter": "act1",
      "text": "我找得到。我只是有時候會想，要不要先把事情弄清楚。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-003"
    },
    "v3-a-act1-topic7-003": {
      "id": "v3-a-act1-topic7-003",
      "type": "line",
      "chapter": "act1",
      "text": "妳擔心什麼？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-004"
    },
    "v3-a-act1-topic7-004": {
      "id": "v3-a-act1-topic7-004",
      "type": "line",
      "chapter": "act1",
      "text": "怕大家都停下來幫我，最後卻只是我看錯。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-005"
    },
    "v3-a-act1-topic7-005": {
      "id": "v3-a-act1-topic7-005",
      "type": "line",
      "chapter": "act1",
      "text": "遇到疑似個資外洩，可以先依公司流程通報，不必自行查清，目前為止有問題嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "通報",
          "next": "v3-a-act1-topic7-006",
          "completedFlag": "learned_H01"
        }
      ],
      "next": "v3-a-act1-topic7-014"
    },
    "v3-a-act1-topic7-006": {
      "id": "v3-a-act1-topic7-006",
      "type": "line",
      "chapter": "act1",
      "text": "如果通報了，到最後發現只是誤會，會不會浪費大家的時間？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic7-007"
    },
    "v3-a-act1-topic7-007": {
      "id": "v3-a-act1-topic7-007",
      "type": "line",
      "chapter": "act1",
      "text": "你可以先把疑慮交給公司指定的窗口。及早收到訊息，我們才能安排查證、限制影響及必要協助。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic7-008"
    },
    "v3-a-act1-topic7-008": {
      "id": "v3-a-act1-topic7-008",
      "type": "line",
      "chapter": "act1",
      "text": "說明時間、收到的要求、做過的操作、涉及哪些資料，以及目前看到的情況。不知道的部分，直接標明尚未確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic7-009"
    },
    "v3-a-act1-topic7-009": {
      "id": "v3-a-act1-topic7-009",
      "type": "line",
      "chapter": "act1",
      "text": "所以我不用先證明資料真的外洩，也不用自己先聯絡所有客戶？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic7-010"
    },
    "v3-a-act1-topic7-010": {
      "id": "v3-a-act1-topic7-010",
      "type": "line",
      "chapter": "act1",
      "text": "對。你先依公司流程向內部回報。通知客戶或向主管機關通報，則由有權責的人員依適用規範辦理。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic7-011"
    },
    "v3-a-act1-topic7-011": {
      "id": "v3-a-act1-topic7-011",
      "type": "line",
      "chapter": "act1",
      "text": "個資法規範當事人通知；資通安全管理法也有特定適用對象的通報要求，不能把所有公司的義務都當成一樣。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic7-012"
    },
    "v3-a-act1-topic7-012": {
      "id": "v3-a-act1-topic7-012",
      "type": "line",
      "chapter": "act1",
      "text": "實際還要看公司所屬產業的規範。你不必先判斷全部法律義務，才提出疑慮，也不要自行對外保證沒有影響。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic7-013"
    },
    "v3-a-act1-topic7-013": {
      "id": "v3-a-act1-topic7-013",
      "type": "line",
      "chapter": "act1",
      "text": "若已誤傳，先停止後續傳送，依指示限制存取並保留原始紀錄。主動回報和補救，是需要肯定的行動。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_H01": true
      },
      "next": "v3-a-act1-topic7-005"
    },
    "v3-a-act1-topic7-014": {
      "id": "v3-a-act1-topic7-014",
      "type": "line",
      "chapter": "act1",
      "text": "那我問得很零碎，也可以來找妳？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-015"
    },
    "v3-a-act1-topic7-015": {
      "id": "v3-a-act1-topic7-015",
      "type": "line",
      "chapter": "act1",
      "text": "可以。先說妳看到什麼。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-016"
    },
    "v3-a-act1-topic7-016": {
      "id": "v3-a-act1-topic7-016",
      "type": "line",
      "chapter": "act1",
      "text": "妳不會覺得，這些事情我早就應該知道了？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-017"
    },
    "v3-a-act1-topic7-017": {
      "id": "v3-a-act1-topic7-017",
      "type": "line",
      "chapter": "act1",
      "text": "我比較想知道，妳現在需要什麼協助。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-018"
    },
    "v3-a-act1-topic7-018": {
      "id": "v3-a-act1-topic7-018",
      "type": "line",
      "chapter": "act1",
      "text": "我原本在轉筆，聽到這裡，慢慢把筆放回桌上。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic7-019"
    },
    "v3-a-act1-topic7-019": {
      "id": "v3-a-act1-topic7-019",
      "type": "line",
      "chapter": "act1",
      "text": "好。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8"
    },
    "v3-a-act1-topic8": {
      "id": "v3-a-act1-topic8",
      "type": "scene",
      "chapter": "act1",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic8-001"
    },
    "v3-a-act1-topic8-001": {
      "id": "v3-a-act1-topic8-001",
      "type": "line",
      "chapter": "act1",
      "text": "映禾切到最後一張示意圖。訊息寫著「案件即將逾期，請立即登入確認」。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act1-topic8-002"
    },
    "v3-a-act1-topic8-002": {
      "id": "v3-a-act1-topic8-002",
      "type": "line",
      "chapter": "act1",
      "text": "這句會讓我很想先打開。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act1-topic8-003"
    },
    "v3-a-act1-topic8-003": {
      "id": "v3-a-act1-topic8-003",
      "type": "line",
      "chapter": "act1",
      "text": "因為怕客戶來不及？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-004"
    },
    "v3-a-act1-topic8-004": {
      "id": "v3-a-act1-topic8-004",
      "type": "line",
      "chapter": "act1",
      "text": "嗯。客戶如果問我處理好了沒，我不想回答還沒看。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-005"
    },
    "v3-a-act1-topic8-005": {
      "id": "v3-a-act1-topic8-005",
      "type": "line",
      "chapter": "act1",
      "text": "電子郵件或 LINE 裡的不明連結，先查證再決定是否開啟，這個做法清楚嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "interactions": [
        {
          "label": "不明連結",
          "next": "v3-a-act1-topic8-006",
          "completedFlag": "learned_B02"
        }
      ],
      "next": "v3-a-act1-topic8-015"
    },
    "v3-a-act1-topic8-006": {
      "id": "v3-a-act1-topic8-006",
      "type": "line",
      "chapter": "act1",
      "text": "連點開確認內容也不行？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic8-007"
    },
    "v3-a-act1-topic8-007": {
      "id": "v3-a-act1-topic8-007",
      "type": "line",
      "chapter": "act1",
      "text": "不要靠打開來試真假。釣魚網站會模仿熟悉服務，誘使你輸入帳密、個資，或下載檔案、安裝程式。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic8-008"
    },
    "v3-a-act1-topic8-008": {
      "id": "v3-a-act1-topic8-008",
      "type": "line",
      "chapter": "act1",
      "text": "單純開啟網頁，不等於完整個資一定外洩；但網站可能取得連線資訊，也可能透過惡意內容或漏洞造成風險。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic8-009"
    },
    "v3-a-act1-topic8-009": {
      "id": "v3-a-act1-topic8-009",
      "type": "line",
      "chapter": "act1",
      "text": "那只要不輸入資料，就一定沒事嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic8-010"
    },
    "v3-a-act1-topic8-010": {
      "id": "v3-a-act1-topic8-010",
      "type": "line",
      "chapter": "act1",
      "text": "不能這樣保證。開啟連結、輸入資料、下載、安裝與授權，是不同操作，後續處理也要看你實際做了哪些事。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic8-011"
    },
    "v3-a-act1-topic8-011": {
      "id": "v3-a-act1-topic8-011",
      "type": "line",
      "chapter": "act1",
      "text": "先看寄件地址、要求內容和連結實際指向的網址。手機可依工具提供的方式查看網址，不要直接開啟來確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic8-012"
    },
    "v3-a-act1-topic8-012": {
      "id": "v3-a-act1-topic8-012",
      "type": "line",
      "chapter": "act1",
      "text": "顯示名稱、公司標誌、熟人帳號或流暢文字，都不能單獨證明可信。網址有 HTTPS，也只代表傳輸受到保護。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic8-013"
    },
    "v3-a-act1-topic8-013": {
      "id": "v3-a-act1-topic8-013",
      "type": "line",
      "chapter": "act1",
      "text": "需要處理案件時，改從既有書籤或已確認的官方入口進入，再用原有窗口查證，不沿用可疑訊息提供的聯絡資料。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "next": "v3-a-act1-topic8-014"
    },
    "v3-a-act1-topic8-014": {
      "id": "v3-a-act1-topic8-014",
      "type": "line",
      "chapter": "act1",
      "text": "如果已經點開，就停止後續操作，依公司流程回報。輸入過什麼、是否下載或安裝，都要說明，保留原始訊息。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yingheExplain",
      "set": {
        "learned_B02": true
      },
      "next": "v3-a-act1-topic8-005"
    },
    "v3-a-act1-topic8-015": {
      "id": "v3-a-act1-topic8-015",
      "type": "line",
      "chapter": "act1",
      "text": "映禾把筆電轉回自己面前，關閉教學範例。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-016"
    },
    "v3-a-act1-topic8-016": {
      "id": "v3-a-act1-topic8-016",
      "type": "line",
      "chapter": "act1",
      "text": "結束了？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-017"
    },
    "v3-a-act1-topic8-017": {
      "id": "v3-a-act1-topic8-017",
      "type": "line",
      "chapter": "act1",
      "text": "今天的說明到這裡。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-018"
    },
    "v3-a-act1-topic8-018": {
      "id": "v3-a-act1-topic8-018",
      "type": "line",
      "chapter": "act1",
      "text": "我原本以為會聽到很多「不要」。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-019"
    },
    "v3-a-act1-topic8-019": {
      "id": "v3-a-act1-topic8-019",
      "type": "line",
      "chapter": "act1",
      "text": "現在呢？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-020"
    },
    "v3-a-act1-topic8-020": {
      "id": "v3-a-act1-topic8-020",
      "type": "line",
      "chapter": "act1",
      "text": "還是有不少。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-021"
    },
    "v3-a-act1-topic8-021": {
      "id": "v3-a-act1-topic8-021",
      "type": "line",
      "chapter": "act1",
      "text": "映禾看著我。我忍不住笑了一下。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-022"
    },
    "v3-a-act1-topic8-022": {
      "id": "v3-a-act1-topic8-022",
      "type": "line",
      "chapter": "act1",
      "text": "不過有地方可以問，感覺差很多。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-023"
    },
    "v3-a-act1-topic8-023": {
      "id": "v3-a-act1-topic8-023",
      "type": "line",
      "chapter": "act1",
      "text": "流程表可以帶走。遇到問題，妳也知道在哪裡找我。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-024"
    },
    "v3-a-act1-topic8-024": {
      "id": "v3-a-act1-topic8-024",
      "type": "line",
      "chapter": "act1",
      "text": "我把流程表夾進筆記本，沒有折起來塞進口袋。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-025"
    },
    "v3-a-act1-topic8-025": {
      "id": "v3-a-act1-topic8-025",
      "type": "line",
      "chapter": "act1",
      "text": "妳中午吃什麼？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-026"
    },
    "v3-a-act1-topic8-026": {
      "id": "v3-a-act1-topic8-026",
      "type": "line",
      "chapter": "act1",
      "text": "還沒決定。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-027"
    },
    "v3-a-act1-topic8-027": {
      "id": "v3-a-act1-topic8-027",
      "type": "line",
      "chapter": "act1",
      "text": "那我——",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-028"
    },
    "v3-a-act1-topic8-028": {
      "id": "v3-a-act1-topic8-028",
      "type": "line",
      "chapter": "act1",
      "text": "映禾抬起頭。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-029"
    },
    "v3-a-act1-topic8-029": {
      "id": "v3-a-act1-topic8-029",
      "type": "line",
      "chapter": "act1",
      "text": "我先問妳想吃什麼。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-030"
    },
    "v3-a-act1-topic8-030": {
      "id": "v3-a-act1-topic8-030",
      "type": "line",
      "chapter": "act1",
      "text": "飯。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-031"
    },
    "v3-a-act1-topic8-031": {
      "id": "v3-a-act1-topic8-031",
      "type": "line",
      "chapter": "act1",
      "text": "這個範圍有點大。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-032"
    },
    "v3-a-act1-topic8-032": {
      "id": "v3-a-act1-topic8-032",
      "type": "line",
      "chapter": "act1",
      "text": "那我們可以再確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act1-topic8-033"
    },
    "v3-a-act1-topic8-033": {
      "id": "v3-a-act1-topic8-033",
      "type": "line",
      "chapter": "act1",
      "text": "我收好筆，和她一起離開會議室。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "yinghe",
      "next": "v3-a-act2-start"
    },
    "v3-a-act2-start": {
      "id": "v3-a-act2-start",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-start-001"
    },
    "v3-a-act2-start-001": {
      "id": "v3-a-act2-start-001",
      "type": "line",
      "chapter": "act2",
      "text": "隔天上午，我剛在自己的座位坐下，工作電話就響了。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-start-002"
    },
    "v3-a-act2-start-002": {
      "id": "v3-a-act2-start-002",
      "type": "line",
      "chapter": "act2",
      "text": "昨天的流程表還夾在筆記本裡，露出一小截紙角。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-start-003"
    },
    "v3-a-act2-start-003": {
      "id": "v3-a-act2-start-003",
      "type": "line",
      "chapter": "act2",
      "text": "怡君，品安幫我整理了幾份文件，今天能不能一起交好？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳榮昌",
      "role": "電話",
      "next": "v3-a-act2-start-004"
    },
    "v3-a-act2-start-004": {
      "id": "v3-a-act2-start-004",
      "type": "line",
      "chapter": "act2",
      "text": "陳榮昌先生是我承接的客戶，已經退休，仍習慣親自確認事情辦到哪裡。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-start-005"
    },
    "v3-a-act2-start-005": {
      "id": "v3-a-act2-start-005",
      "type": "line",
      "chapter": "act2",
      "text": "他以前經營的企業在中國大陸有工廠。這次處理的是他本人的理賠，不涉及企業文件。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-start-006"
    },
    "v3-a-act2-start-006": {
      "id": "v3-a-act2-start-006",
      "type": "line",
      "chapter": "act2",
      "text": "我先看看還缺什麼，再跟您說今天能處理到哪裡。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-start-007"
    },
    "v3-a-act2-start-007": {
      "id": "v3-a-act2-start-007",
      "type": "line",
      "chapter": "act2",
      "text": "她明天要出差，能少麻煩她一次就少一次。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳榮昌",
      "role": "電話",
      "next": "v3-a-act2-start-008"
    },
    "v3-a-act2-start-008": {
      "id": "v3-a-act2-start-008",
      "type": "line",
      "chapter": "act2",
      "text": "我明白。我收到後會聯絡您。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-start-009"
    },
    "v3-a-act2-start-009": {
      "id": "v3-a-act2-start-009",
      "type": "line",
      "chapter": "act2",
      "text": "掛上電話，公司原有的收件信箱也收到品安寄來的文件。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-start-010"
    },
    "v3-a-act2-start-010": {
      "id": "v3-a-act2-start-010",
      "type": "line",
      "chapter": "act2",
      "text": "申請書、證件影本、帳戶資料和診斷證明，檔名一份比一份長。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-start-011"
    },
    "v3-a-act2-start-011": {
      "id": "v3-a-act2-start-011",
      "type": "line",
      "chapter": "act2",
      "text": "她把能找到的都寄來了。我得先決定，這些文件要怎麼放。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "a2-d01"
    },
    "a2-d01": {
      "id": "a2-d01",
      "type": "choice",
      "decisionId": "a2-d01",
      "chapter": "act2",
      "text": "收到這批文件，妳打算怎麼整理？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "choices": [
        {
          "id": "protected",
          "label": "辨識資料內容，留在公司核准的案件空間。",
          "next": "v3-a-act2-start-012",
          "decisionId": "a2-d01",
          "when": {
            "learned_D01": true
          },
          "set": {
            "storedApproved": true,
            "action_a2-d01": "protected"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "ask",
          "label": "先保留原信件，請映禾協助確認保存方式。",
          "next": "v3-a-act2-start-014",
          "decisionId": "a2-d01",
          "when": {},
          "set": {
            "intakePending": true,
            "action_a2-d01": "ask"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "private",
          "label": "下載到私人手機，方便走動時繼續處理。",
          "next": "v3-a-act2-start-016",
          "decisionId": "a2-d01",
          "when": {},
          "set": {
            "privateCopyMade": true,
            "privateCopyOutstanding": true,
            "action_a2-d01": "private"
          },
          "setWhen": [],
          "add": {}
        }
      ]
    },
    "v3-a-act2-start-012": {
      "id": "v3-a-act2-start-012",
      "type": "line",
      "chapter": "act2",
      "text": "我先把文件分清楚，原件留在案件空間，不另外轉到自己的裝置。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-start-013"
    },
    "v3-a-act2-start-013": {
      "id": "v3-a-act2-start-013",
      "type": "line",
      "chapter": "act2",
      "text": "我確認了文件類別，也把這次收到的項目記進案件紀錄。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-family"
    },
    "v3-a-act2-start-014": {
      "id": "v3-a-act2-start-014",
      "type": "line",
      "chapter": "act2",
      "text": "我沒有轉寄或另存，先把這件事記進待確認事項。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-start-015"
    },
    "v3-a-act2-start-015": {
      "id": "v3-a-act2-start-015",
      "type": "line",
      "chapter": "act2",
      "text": "客戶等著我，我也得知道自己正在處理什麼。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-family"
    },
    "v3-a-act2-start-016": {
      "id": "v3-a-act2-start-016",
      "type": "line",
      "chapter": "act2",
      "text": "我把整包附件存到私人手機，想著等等離開座位也能幫忙看。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-start-017"
    },
    "v3-a-act2-start-017": {
      "id": "v3-a-act2-start-017",
      "type": "line",
      "chapter": "act2",
      "text": "這樣客戶再打來，我就不用請他等我回電腦前。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-family"
    },
    "v3-a-act2-family": {
      "id": "v3-a-act2-family",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-family-001"
    },
    "v3-a-act2-family-001": {
      "id": "v3-a-act2-family-001",
      "type": "line",
      "chapter": "act2",
      "text": "我正整理案件，品安的電話接了進來。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-family-002"
    },
    "v3-a-act2-family-002": {
      "id": "v3-a-act2-family-002",
      "type": "line",
      "chapter": "act2",
      "text": "怡君，不好意思，我爸又催妳了吧？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳品安",
      "role": "電話",
      "next": "v3-a-act2-family-003"
    },
    "v3-a-act2-family-003": {
      "id": "v3-a-act2-family-003",
      "type": "line",
      "chapter": "act2",
      "text": "他是怕耽誤妳明天的行程。文件我收到了。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-family-004"
    },
    "v3-a-act2-family-004": {
      "id": "v3-a-act2-family-004",
      "type": "line",
      "chapter": "act2",
      "text": "那妳順便把爸爸這次的診斷資料寄給我，我晚上再幫他確認。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳品安",
      "role": "電話",
      "next": "v3-a-act2-family-005"
    },
    "v3-a-act2-family-005": {
      "id": "v3-a-act2-family-005",
      "type": "line",
      "chapter": "act2",
      "text": "她報了一個私人信箱，和原本送件的信箱不同。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-family-006"
    },
    "v3-a-act2-family-006": {
      "id": "v3-a-act2-family-006",
      "type": "line",
      "chapter": "act2",
      "text": "案件裡記著品安可以協助送件，還沒有看到完整診斷資料的接收授權。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-family-007"
    },
    "v3-a-act2-family-007": {
      "id": "v3-a-act2-family-007",
      "type": "line",
      "chapter": "act2",
      "text": "一直都是我在幫忙，我知道是哪次住院，不用再麻煩他吧？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳品安",
      "role": "電話",
      "next": "a2-d03"
    },
    "a2-d03": {
      "id": "a2-d03",
      "type": "choice",
      "decisionId": "a2-d03",
      "chapter": "act2",
      "text": "品安想接收完整資料，妳會怎麼回應？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "choices": [
        {
          "id": "verify",
          "label": "核對代理及接收範圍，不足部分再依流程確認。",
          "next": "v3-a-act2-family-008",
          "decisionId": "a2-d03",
          "when": {
            "learned_D03": true
          },
          "set": {
            "authorizationChecked": true,
            "action_a2-d03": "verify"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "refer",
          "label": "暫不寄送，請她另外找主管，先結束通話。",
          "next": "v3-a-act2-family-011",
          "decisionId": "a2-d03",
          "when": {},
          "set": {
            "familyAuthorizationPending": true,
            "action_a2-d03": "refer"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "send",
          "label": "她是女兒又熟悉病情，直接寄到新信箱。",
          "next": "v3-a-act2-family-014",
          "decisionId": "a2-d03",
          "when": {},
          "set": {
            "familyDisclosureMade": true,
            "familyFollowupOutstanding": true,
            "action_a2-d03": "send"
          },
          "setWhen": [],
          "add": {}
        }
      ]
    },
    "v3-a-act2-family-008": {
      "id": "v3-a-act2-family-008",
      "type": "line",
      "chapter": "act2",
      "text": "我先查原本的授權。如果這次的接收範圍還沒確認，我再跟您說需要補哪一部分。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-family-009"
    },
    "v3-a-act2-family-009": {
      "id": "v3-a-act2-family-009",
      "type": "line",
      "chapter": "act2",
      "text": "好，妳把需要確認的事情列清楚，我一次處理。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳品安",
      "role": "電話",
      "next": "v3-a-act2-family-010"
    },
    "v3-a-act2-family-010": {
      "id": "v3-a-act2-family-010",
      "type": "line",
      "chapter": "act2",
      "text": "我核對既有紀錄，將尚待確認的範圍交由正式程序接續，沒有先寄出完整資料。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link"
    },
    "v3-a-act2-family-011": {
      "id": "v3-a-act2-family-011",
      "type": "line",
      "chapter": "act2",
      "text": "這個我先不寄，您可能要再問一下主管。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-family-012"
    },
    "v3-a-act2-family-012": {
      "id": "v3-a-act2-family-012",
      "type": "line",
      "chapter": "act2",
      "text": "那我要找哪一位？我待會兒還有會議。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳品安",
      "role": "電話",
      "next": "v3-a-act2-family-013"
    },
    "v3-a-act2-family-013": {
      "id": "v3-a-act2-family-013",
      "type": "line",
      "chapter": "act2",
      "text": "我只留下待回電的註記，這個要求還沒有安排好接續方式。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link"
    },
    "v3-a-act2-family-014": {
      "id": "v3-a-act2-family-014",
      "type": "line",
      "chapter": "act2",
      "text": "好，我寄過去，您晚上就不用再跟爸爸找文件了。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-family-015"
    },
    "v3-a-act2-family-015": {
      "id": "v3-a-act2-family-015",
      "type": "line",
      "chapter": "act2",
      "text": "我把完整診斷資料附上，寄到她剛才提供的信箱。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-family-016"
    },
    "v3-a-act2-family-016": {
      "id": "v3-a-act2-family-016",
      "type": "line",
      "chapter": "act2",
      "text": "謝謝，這樣省事多了。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳品安",
      "role": "電話",
      "next": "v3-a-act2-link"
    },
    "v3-a-act2-link": {
      "id": "v3-a-act2-link",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-001"
    },
    "v3-a-act2-link-001": {
      "id": "v3-a-act2-link-001",
      "type": "line",
      "chapter": "act2",
      "text": "工作信箱跳出一封補件提醒，標題寫著「今日停止受理，請立即確認」。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-002"
    },
    "v3-a-act2-link-002": {
      "id": "v3-a-act2-link-002",
      "type": "line",
      "chapter": "act2",
      "text": "寄件顯示名稱是合作平台，內文還列了陳先生的姓氏與案件尾碼。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-003"
    },
    "v3-a-act2-link-003": {
      "id": "v3-a-act2-link-003",
      "type": "line",
      "chapter": "act2",
      "text": "我才跟客戶說會確認進度，通知就來了。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-link-004"
    },
    "v3-a-act2-link-004": {
      "id": "v3-a-act2-link-004",
      "type": "line",
      "chapter": "act2",
      "text": "信裡的按鈕寫著「前往補件」，指向 claims-qingchuan.example。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-005"
    },
    "v3-a-act2-link-005": {
      "id": "v3-a-act2-link-005",
      "type": "line",
      "chapter": "act2",
      "text": "公司原本的案件入口則是 portal.qingchuan.example。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "a2-b02"
    },
    "a2-b02": {
      "id": "a2-b02",
      "type": "choice",
      "decisionId": "a2-b02",
      "chapter": "act2",
      "text": "這封補件通知，妳打算怎麼處理？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "choices": [
        {
          "id": "official",
          "label": "不沿用信中連結，從既有入口查詢案件。",
          "next": "v3-a-act2-link-006",
          "decisionId": "a2-b02",
          "when": {
            "learned_B02": true
          },
          "set": {
            "phishingChecked": true,
            "action_a2-b02": "official"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "pause",
          "label": "先不開啟，將通知留待確認。",
          "next": "v3-a-act2-link-009",
          "decisionId": "a2-b02",
          "when": {},
          "set": {
            "phishingPaused": true,
            "action_a2-b02": "pause"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "open",
          "label": "只點開看看，不輸入資料。",
          "next": "v3-a-act2-link-011",
          "decisionId": "a2-b02",
          "when": {},
          "set": {
            "linkOpened": true,
            "action_a2-b02": "open"
          },
          "setWhen": [],
          "add": {}
        },
        {
          "id": "login",
          "label": "看起來是合作平台，輸入工作帳密查看。",
          "next": "v3-a-act2-link-014",
          "decisionId": "a2-b02",
          "when": {},
          "set": {
            "linkOpened": true,
            "credentialsEntered": true,
            "accountOutstanding": true,
            "action_a2-b02": "login"
          },
          "setWhen": [],
          "add": {}
        }
      ]
    },
    "v3-a-act2-link-006": {
      "id": "v3-a-act2-link-006",
      "type": "line",
      "chapter": "act2",
      "text": "我打開原有書籤，登入正式案件平台。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-007"
    },
    "v3-a-act2-link-007": {
      "id": "v3-a-act2-link-007",
      "type": "line",
      "chapter": "act2",
      "text": "案件頁面沒有這項臨時通知，補件期限也和信裡寫的不一樣。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-008"
    },
    "v3-a-act2-link-008": {
      "id": "v3-a-act2-link-008",
      "type": "line",
      "chapter": "act2",
      "text": "我把原信留著，沒有再碰那個按鈕。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-report"
    },
    "v3-a-act2-link-009": {
      "id": "v3-a-act2-link-009",
      "type": "line",
      "chapter": "act2",
      "text": "我先保留通知，沒有按下連結。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-010"
    },
    "v3-a-act2-link-010": {
      "id": "v3-a-act2-link-010",
      "type": "line",
      "chapter": "act2",
      "text": "這件事還沒確認，我不能就當作沒看見。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-report"
    },
    "v3-a-act2-link-011": {
      "id": "v3-a-act2-link-011",
      "type": "line",
      "chapter": "act2",
      "text": "我點開連結。頁面看起來像合作平台，接著要求登入。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-012"
    },
    "v3-a-act2-link-012": {
      "id": "v3-a-act2-link-012",
      "type": "line",
      "chapter": "act2",
      "text": "不是已經登入過了嗎？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-link-013"
    },
    "v3-a-act2-link-013": {
      "id": "v3-a-act2-link-013",
      "type": "line",
      "chapter": "act2",
      "text": "我沒有填寫資料，也沒有下載或安裝，先停在這裡。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-report"
    },
    "v3-a-act2-link-014": {
      "id": "v3-a-act2-link-014",
      "type": "line",
      "chapter": "act2",
      "text": "我輸入工作帳密，頁面卻只顯示「正在確認」，沒有案件內容。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-link-015"
    },
    "v3-a-act2-link-015": {
      "id": "v3-a-act2-link-015",
      "type": "line",
      "chapter": "act2",
      "text": "再按一次會比較快嗎？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-link-016"
    },
    "v3-a-act2-link-016": {
      "id": "v3-a-act2-link-016",
      "type": "line",
      "chapter": "act2",
      "text": "我把手移開，沒有繼續嘗試。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-report"
    },
    "v3-a-act2-report": {
      "id": "v3-a-act2-report",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-report-001"
    },
    "v3-a-act2-report-001": {
      "id": "v3-a-act2-report-001",
      "type": "line",
      "chapter": "act2",
      "text": "另一則陌生訊息接著傳來，催我盡快完成，還說不用再找其他窗口。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-report-002"
    },
    "v3-a-act2-report-002": {
      "id": "v3-a-act2-report-002",
      "type": "line",
      "chapter": "act2",
      "text": "昨天映禾說，事情不清楚也可以先找她。我現在就有事情不清楚。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "a2-h01"
    },
    "a2-h01": {
      "id": "a2-h01",
      "type": "choice",
      "decisionId": "a2-h01",
      "chapter": "act2",
      "text": "遇到這些疑慮，妳要如何回報？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "choices": [
        {
          "id": "complete",
          "label": "立即如實通報經過、操作及未知事項，依指示接續。",
          "next": "v3-a-act2-report-003",
          "decisionId": "a2-h01",
          "when": {
            "learned_H01": true
          },
          "set": {
            "reportSubmitted": true,
            "reportComplete": true,
            "reportTimely": true,
            "privateCopyOutstanding": false,
            "familyFollowupOutstanding": false,
            "accountOutstanding": false,
            "intakePending": false,
            "action_a2-h01": "complete"
          },
          "setWhen": [
            {
              "when": {
                "privateCopyMade": true
              },
              "set": {
                "privateCopyRemoved": true
              }
            },
            {
              "when": {
                "familyDisclosureMade": true
              },
              "set": {
                "familyReceiptFollowedUp": true
              }
            },
            {
              "when": {
                "credentialsEntered": true
              },
              "set": {
                "accountContained": true
              }
            }
          ],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "brief",
          "label": "先說收到奇怪通知，暫時沒有交代其他操作。",
          "next": "v3-a-act2-report-007",
          "decisionId": "a2-h01",
          "when": {},
          "set": {
            "reportSubmitted": true,
            "action_a2-h01": "brief"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "wait",
          "label": "等確認真的出事，再找映禾。",
          "next": "v3-a-act2-report-010",
          "decisionId": "a2-h01",
          "when": {},
          "set": {
            "reportDeferred": true,
            "action_a2-h01": "wait"
          },
          "setWhen": [],
          "add": {}
        }
      ]
    },
    "v3-a-act2-report-003": {
      "id": "v3-a-act2-report-003",
      "type": "line",
      "chapter": "act2",
      "text": "我透過公司指定管道聯絡映禾，把收件以來的經過、已做操作及未確認事項一起說明。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-report-004"
    },
    "v3-a-act2-report-004": {
      "id": "v3-a-act2-report-004",
      "type": "line",
      "chapter": "act2",
      "text": "收到。原信和訊息先留著，妳不要再跟著對方操作。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "許映禾",
      "role": "電話",
      "next": "v3-a-act2-report-005"
    },
    "v3-a-act2-report-005": {
      "id": "v3-a-act2-report-005",
      "type": "line",
      "chapter": "act2",
      "text": "有幾件事我還不知道影響多大，我會照實列出來。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-report-006"
    },
    "v3-a-act2-report-006": {
      "id": "v3-a-act2-report-006",
      "type": "line",
      "chapter": "act2",
      "text": "這樣就可以。我們先處理已知的風險，其他部分再查。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "許映禾",
      "role": "電話",
      "next": "v3-a-act2-report-012"
    },
    "v3-a-act2-report-007": {
      "id": "v3-a-act2-report-007",
      "type": "line",
      "chapter": "act2",
      "text": "映禾，我收到一封奇怪的通知，妳有空時可以幫我看嗎？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-report-008"
    },
    "v3-a-act2-report-008": {
      "id": "v3-a-act2-report-008",
      "type": "line",
      "chapter": "act2",
      "text": "可以。請把原信和妳做過的操作一起整理給我，我還需要確認經過。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "許映禾",
      "role": "電話",
      "next": "v3-a-act2-report-009"
    },
    "v3-a-act2-report-009": {
      "id": "v3-a-act2-report-009",
      "type": "line",
      "chapter": "act2",
      "text": "我只先留下這則訊息，完整經過還沒有送出。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-report-012"
    },
    "v3-a-act2-report-010": {
      "id": "v3-a-act2-report-010",
      "type": "line",
      "chapter": "act2",
      "text": "我先把事情弄清楚，免得讓她白忙一場。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-report-011"
    },
    "v3-a-act2-report-011": {
      "id": "v3-a-act2-report-011",
      "type": "line",
      "chapter": "act2",
      "text": "我把待確認事項留在自己的筆記裡，沒有提出通報。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-report-012"
    },
    "v3-a-act2-report-012": {
      "id": "v3-a-act2-report-012",
      "type": "line",
      "chapter": "act2",
      "text": "收件文件也一起整理。我們先確認資料類別，再放進核准的案件空間。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "action_a2-d01": "ask"
      },
      "speaker": "許映禾",
      "role": "電話",
      "next": "v3-a-act2-report-013"
    },
    "v3-a-act2-report-013": {
      "id": "v3-a-act2-report-013",
      "type": "line",
      "chapter": "act2",
      "text": "我依照說明完成歸檔，把實際處理方式補進紀錄。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "action_a2-d01": "ask"
      },
      "next": "v3-a-act2-report-014"
    },
    "v3-a-act2-report-014": {
      "id": "v3-a-act2-report-014",
      "type": "line",
      "chapter": "act2",
      "text": "依映禾指示，我先核對公司正式原件，再處理私人手機副本，並留下處置紀錄。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "privateCopyMade": true
      },
      "next": "v3-a-act2-report-015"
    },
    "v3-a-act2-report-015": {
      "id": "v3-a-act2-report-015",
      "type": "line",
      "chapter": "act2",
      "text": "手機裡清掉了，不代表先前那次另存沒有發生過。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "privateCopyMade": true
      },
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-report-016"
    },
    "v3-a-act2-report-016": {
      "id": "v3-a-act2-report-016",
      "type": "line",
      "chapter": "act2",
      "text": "我依程序聯絡品安，說明剛才提供資料的範圍尚未確認，請她先停止使用及轉傳。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "familyDisclosureMade": true
      },
      "next": "v3-a-act2-report-017"
    },
    "v3-a-act2-report-017": {
      "id": "v3-a-act2-report-017",
      "type": "line",
      "chapter": "act2",
      "text": "我剛收到，還沒拿去處理。我先移除附件，接下來照妳們說的程序。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "familyDisclosureMade": true
      },
      "speaker": "陳品安",
      "role": "電話",
      "next": "v3-a-act2-report-018"
    },
    "v3-a-act2-report-018": {
      "id": "v3-a-act2-report-018",
      "type": "line",
      "chapter": "act2",
      "text": "我記下她的回覆。這次交付仍留下紀錄，後續由權責窗口追蹤。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "familyDisclosureMade": true
      },
      "next": "v3-a-act2-report-019"
    },
    "v3-a-act2-report-019": {
      "id": "v3-a-act2-report-019",
      "type": "line",
      "chapter": "act2",
      "text": "妳先不要再使用剛才的頁面，我們從正式管道處理帳號和既有登入。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "credentialsEntered": true
      },
      "speaker": "許映禾",
      "role": "電話",
      "next": "v3-a-act2-report-020"
    },
    "v3-a-act2-report-020": {
      "id": "v3-a-act2-report-020",
      "type": "line",
      "chapter": "act2",
      "text": "我依指示完成必要確認，映禾接續限制可疑存取。是否曾被讀取資料，仍在查核。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "when": {
        "reportComplete": true,
        "credentialsEntered": true
      },
      "next": "v3-a-act2-voice"
    },
    "v3-a-act2-voice": {
      "id": "v3-a-act2-voice",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-voice-001"
    },
    "v3-a-act2-voice-001": {
      "id": "v3-a-act2-voice-001",
      "type": "line",
      "chapter": "act2",
      "text": "我整理到一半，陌生訊息又附上一段語音。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-voice-002"
    },
    "v3-a-act2-voice-002": {
      "id": "v3-a-act2-voice-002",
      "type": "line",
      "chapter": "act2",
      "text": "聲音很像明達，要我把陳先生案件的聯絡資料寄到一個新信箱。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-voice-003"
    },
    "v3-a-act2-voice-003": {
      "id": "v3-a-act2-voice-003",
      "type": "line",
      "chapter": "act2",
      "text": "語音還提到，品安明天要出差，今天要先把事情辦好。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-voice-004"
    },
    "v3-a-act2-voice-004": {
      "id": "v3-a-act2-voice-004",
      "type": "line",
      "chapter": "act2",
      "text": "這幾句都說到客戶在意的事。我看了一眼主管座位，他正在另一間會議室。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "a2-b03"
    },
    "a2-b03": {
      "id": "a2-b03",
      "type": "choice",
      "decisionId": "a2-b03",
      "chapter": "act2",
      "text": "面對這段像主管的語音，妳會怎麼做？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "choices": [
        {
          "id": "callback",
          "label": "用公司原有聯絡方式確認本人與要求內容。",
          "next": "v3-a-act2-voice-005",
          "decisionId": "a2-b03",
          "when": {
            "learned_B03": true
          },
          "set": {
            "identityVerified": true,
            "action_a2-b03": "callback"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "hold",
          "label": "先不寄資料，等主管有空再問。",
          "next": "v3-a-act2-voice-008",
          "decisionId": "a2-b03",
          "when": {},
          "set": {
            "identityPending": true,
            "action_a2-b03": "hold"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "follow",
          "label": "照語音指示，把案件聯絡資料寄到新信箱。",
          "next": "v3-a-act2-voice-010",
          "decisionId": "a2-b03",
          "when": {},
          "set": {
            "impersonationDisclosureMade": true,
            "impersonationOutstanding": true,
            "action_a2-b03": "follow"
          },
          "setWhen": [],
          "add": {}
        }
      ]
    },
    "v3-a-act2-voice-005": {
      "id": "v3-a-act2-voice-005",
      "type": "line",
      "chapter": "act2",
      "text": "我使用公司原有聯絡方式找明達，說明語音內容和新收件信箱。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-voice-006"
    },
    "v3-a-act2-voice-006": {
      "id": "v3-a-act2-voice-006",
      "type": "line",
      "chapter": "act2",
      "text": "那不是我交辦的。先不要寄，語音和收件要求留給資訊窗口查核。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "周明達",
      "role": "電話",
      "next": "v3-a-act2-voice-007"
    },
    "v3-a-act2-voice-007": {
      "id": "v3-a-act2-voice-007",
      "type": "line",
      "chapter": "act2",
      "text": "好，我會把這項聯繫補進紀錄。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-verification"
    },
    "v3-a-act2-voice-008": {
      "id": "v3-a-act2-voice-008",
      "type": "line",
      "chapter": "act2",
      "text": "我先沒有寄出資料，把這段語音留著，打算等主管有空再問。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-voice-009"
    },
    "v3-a-act2-voice-009": {
      "id": "v3-a-act2-voice-009",
      "type": "line",
      "chapter": "act2",
      "text": "如果這真的是他交辦的，我也得把疑問說清楚。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-verification"
    },
    "v3-a-act2-voice-010": {
      "id": "v3-a-act2-voice-010",
      "type": "line",
      "chapter": "act2",
      "text": "明達應該也在替客戶趕時間，我先把聯絡資料寄過去。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-voice-011"
    },
    "v3-a-act2-voice-011": {
      "id": "v3-a-act2-voice-011",
      "type": "line",
      "chapter": "act2",
      "text": "寄件備份多了一封信，收件人是語音指定的新信箱。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-verification"
    },
    "v3-a-act2-verification": {
      "id": "v3-a-act2-verification",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-verification-001"
    },
    "v3-a-act2-verification-001": {
      "id": "v3-a-act2-verification-001",
      "type": "line",
      "chapter": "act2",
      "text": "辦公室外線響起。對方自稱是合作平台的資訊支援，說正在處理我的帳號。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-verification-002"
    },
    "v3-a-act2-verification-002": {
      "id": "v3-a-act2-verification-002",
      "type": "line",
      "chapter": "act2",
      "text": "我先替妳啟動復原，妳確認一下手機通知，我們就能繼續。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "來電者",
      "role": "電話",
      "next": "v3-a-act2-verification-003"
    },
    "v3-a-act2-verification-003": {
      "id": "v3-a-act2-verification-003",
      "type": "line",
      "chapter": "act2",
      "text": "手機出現一筆帳號復原核准通知，但這項要求並不是我自己提出的。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-verification-004"
    },
    "v3-a-act2-verification-004": {
      "id": "v3-a-act2-verification-004",
      "type": "line",
      "chapter": "act2",
      "text": "如果不方便按通知，讀驗證器上的代碼給我也可以。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "來電者",
      "role": "電話",
      "next": "v3-a-act2-verification-005"
    },
    "v3-a-act2-verification-005": {
      "id": "v3-a-act2-verification-005",
      "type": "line",
      "chapter": "act2",
      "text": "事情一件接一件。陳先生還等著我的回覆，但這次核准會讓誰完成什麼操作？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "a2-c04"
    },
    "a2-c04": {
      "id": "a2-c04",
      "type": "choice",
      "decisionId": "a2-c04",
      "chapter": "act2",
      "text": "對方要求完成驗證，妳會如何處理？",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "choices": [
        {
          "id": "refuse",
          "label": "拒絕提供或核准，從既有資訊窗口確認並追加回報。",
          "next": "v3-a-act2-verification-006",
          "decisionId": "a2-c04",
          "when": {
            "learned_C04": true
          },
          "set": {
            "verificationRefused": true,
            "verificationHandled": true,
            "verificationOutstanding": false,
            "accountOutstanding": false,
            "action_a2-c04": "refuse"
          },
          "setWhen": [
            {
              "when": {
                "credentialsEntered": true
              },
              "set": {
                "accountContained": true
              }
            }
          ],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "dismiss",
          "label": "拒絕這次通知，但先不確認或回報。",
          "next": "v3-a-act2-verification-010",
          "decisionId": "a2-c04",
          "when": {},
          "set": {
            "verificationRefused": true,
            "verificationPending": true,
            "action_a2-c04": "dismiss"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "code",
          "label": "不按核准，改把驗證器代碼讀給對方。",
          "next": "v3-a-act2-verification-012",
          "decisionId": "a2-c04",
          "when": {},
          "set": {
            "verificationDisclosed": true,
            "verificationOutstanding": true,
            "accountOutstanding": true,
            "action_a2-c04": "code"
          },
          "setWhen": [],
          "add": {}
        },
        {
          "id": "approve",
          "label": "依對方要求核准帳號復原通知。",
          "next": "v3-a-act2-verification-015",
          "decisionId": "a2-c04",
          "when": {},
          "set": {
            "verificationApproved": true,
            "verificationOutstanding": true,
            "accountOutstanding": true,
            "action_a2-c04": "approve"
          },
          "setWhen": [],
          "add": {}
        }
      ]
    },
    "v3-a-act2-verification-006": {
      "id": "v3-a-act2-verification-006",
      "type": "line",
      "chapter": "act2",
      "text": "這不是我發起的，我不會提供代碼或核准。我會從原有窗口確認。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-verification-007"
    },
    "v3-a-act2-verification-007": {
      "id": "v3-a-act2-verification-007",
      "type": "line",
      "chapter": "act2",
      "text": "我結束通話，透過公司指定資訊管道說明這次復原要求及帳號相關操作。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-verification-008"
    },
    "v3-a-act2-verification-008": {
      "id": "v3-a-act2-verification-008",
      "type": "line",
      "chapter": "act2",
      "text": "收到，我們確認帳號狀態並限制可疑存取。這次來電也會一起查核。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "許映禾",
      "role": "電話",
      "next": "v3-a-act2-verification-009"
    },
    "v3-a-act2-verification-009": {
      "id": "v3-a-act2-verification-009",
      "type": "line",
      "chapter": "act2",
      "text": "我依指示完成帳號確認，沒有再接受來電者的操作要求。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-purpose"
    },
    "v3-a-act2-verification-010": {
      "id": "v3-a-act2-verification-010",
      "type": "line",
      "chapter": "act2",
      "text": "我拒絕通知，沒有提供代碼，接著把手機放回桌上。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-verification-011"
    },
    "v3-a-act2-verification-011": {
      "id": "v3-a-act2-verification-011",
      "type": "line",
      "chapter": "act2",
      "text": "至少這一次沒有按下同意，但這件事還沒弄清楚。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-purpose"
    },
    "v3-a-act2-verification-012": {
      "id": "v3-a-act2-verification-012",
      "type": "line",
      "chapter": "act2",
      "text": "我不方便一直看通知，代碼念給你。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act2-verification-013"
    },
    "v3-a-act2-verification-013": {
      "id": "v3-a-act2-verification-013",
      "type": "line",
      "chapter": "act2",
      "text": "我讀出驗證器上的代碼。對方說會接著處理，隨即掛斷。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-verification-014"
    },
    "v3-a-act2-verification-014": {
      "id": "v3-a-act2-verification-014",
      "type": "line",
      "chapter": "act2",
      "text": "電話結束得很快，案件畫面卻還沒有任何變化。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-purpose"
    },
    "v3-a-act2-verification-015": {
      "id": "v3-a-act2-verification-015",
      "type": "line",
      "chapter": "act2",
      "text": "我按下核准，想先讓這項維護完成。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-verification-016"
    },
    "v3-a-act2-verification-016": {
      "id": "v3-a-act2-verification-016",
      "type": "line",
      "chapter": "act2",
      "text": "好，後面我處理，妳不用再管這個通知。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "speaker": "來電者",
      "role": "電話",
      "next": "v3-a-act2-verification-017"
    },
    "v3-a-act2-verification-017": {
      "id": "v3-a-act2-verification-017",
      "type": "line",
      "chapter": "act2",
      "text": "通知消失了。我還不知道這次復原會帶來什麼影響。",
      "background": "office",
      "location": "晴川保經辦公室 · 上午",
      "next": "v3-a-act2-purpose"
    },
    "v3-a-act2-purpose": {
      "id": "v3-a-act2-purpose",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-purpose-001"
    },
    "v3-a-act2-purpose-001": {
      "id": "v3-a-act2-purpose-001",
      "type": "line",
      "chapter": "act2",
      "text": "稍後，原本合作的健康服務窗口透過既有管道提出另一項需求。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-purpose-002"
    },
    "v3-a-act2-purpose-002": {
      "id": "v3-a-act2-purpose-002",
      "type": "line",
      "chapter": "act2",
      "text": "對方希望取得陳先生的聯絡資料和診斷文件，評估是否推薦其他服務。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-purpose-003"
    },
    "v3-a-act2-purpose-003": {
      "id": "v3-a-act2-purpose-003",
      "type": "line",
      "chapter": "act2",
      "text": "這次聯繫的窗口查得到，但原案件的資料是為了理賠，不是為了這項推薦。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-purpose-004"
    },
    "v3-a-act2-purpose-004": {
      "id": "v3-a-act2-purpose-004",
      "type": "line",
      "chapter": "act2",
      "text": "如果能讓他少跑幾趟，好像也不錯。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "next": "v3-a-act2-purpose-005"
    },
    "v3-a-act2-purpose-005": {
      "id": "v3-a-act2-purpose-005",
      "type": "line",
      "chapter": "act2",
      "text": "我打開原本的利用目的與收件說明，手停在待回覆的訊息旁。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "a2-d04"
    },
    "a2-d04": {
      "id": "a2-d04",
      "type": "choice",
      "decisionId": "a2-d04",
      "chapter": "act2",
      "text": "合作單位想把資料用於其他服務，妳會如何回覆？",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "choices": [
        {
          "id": "limit",
          "label": "先確認新用途依據與必要範圍，原案照核准流程進行。",
          "next": "v3-a-act2-purpose-006",
          "decisionId": "a2-d04",
          "when": {
            "learned_D04": true
          },
          "set": {
            "purposeChecked": true,
            "action_a2-d04": "limit"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "stop",
          "label": "全部先不要辦，請客戶之後再聯絡。",
          "next": "v3-a-act2-purpose-008",
          "decisionId": "a2-d04",
          "when": {},
          "set": {
            "serviceFollowupPending": true,
            "action_a2-d04": "stop"
          },
          "setWhen": [],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "provide",
          "label": "既然是合作單位，就提供聯絡資料與診斷文件。",
          "next": "v3-a-act2-purpose-010",
          "decisionId": "a2-d04",
          "when": {},
          "set": {
            "purposeDisclosureMade": true,
            "purposeOutstanding": true,
            "action_a2-d04": "provide"
          },
          "setWhen": [],
          "add": {}
        }
      ]
    },
    "v3-a-act2-purpose-006": {
      "id": "v3-a-act2-purpose-006",
      "type": "line",
      "chapter": "act2",
      "text": "我先不提供新增用途的資料，會請權責窗口確認依據和必要範圍。原本的理賠照既有流程處理。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "next": "v3-a-act2-purpose-007"
    },
    "v3-a-act2-purpose-007": {
      "id": "v3-a-act2-purpose-007",
      "type": "line",
      "chapter": "act2",
      "text": "我把新需求另列待確認項目，沒有把診斷文件附上。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-sharing"
    },
    "v3-a-act2-purpose-008": {
      "id": "v3-a-act2-purpose-008",
      "type": "line",
      "chapter": "act2",
      "text": "我先暫停所有安排，留下之後再聯絡的註記。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-purpose-009"
    },
    "v3-a-act2-purpose-009": {
      "id": "v3-a-act2-purpose-009",
      "type": "line",
      "chapter": "act2",
      "text": "資料沒有再交出去，但客戶等的那件事也停在這裡。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-sharing"
    },
    "v3-a-act2-purpose-010": {
      "id": "v3-a-act2-purpose-010",
      "type": "line",
      "chapter": "act2",
      "text": "我把資料提供過去，請你們看看有沒有適合陳先生的安排。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "next": "v3-a-act2-purpose-011"
    },
    "v3-a-act2-purpose-011": {
      "id": "v3-a-act2-purpose-011",
      "type": "line",
      "chapter": "act2",
      "text": "我附上聯絡資料與診斷文件，沒有另外確認這次推薦用途的依據。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-sharing"
    },
    "v3-a-act2-sharing": {
      "id": "v3-a-act2-sharing",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-sharing-001"
    },
    "v3-a-act2-sharing-001": {
      "id": "v3-a-act2-sharing-001",
      "type": "line",
      "chapter": "act2",
      "text": "正式補件單上列著本案必要附件，以及核准的收件窗口和信箱。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-sharing-002"
    },
    "v3-a-act2-sharing-002": {
      "id": "v3-a-act2-sharing-002",
      "type": "line",
      "chapter": "act2",
      "text": "我把臨時訊息移到一旁，重新看著這份原有的交付依據。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-sharing-003"
    },
    "v3-a-act2-sharing-003": {
      "id": "v3-a-act2-sharing-003",
      "type": "line",
      "chapter": "act2",
      "text": "帳號相關問題還沒確認，我先準備交付設定草稿，不再登入或送出。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "when": {
        "accountOutstanding": true
      },
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-sharing-004"
    },
    "v3-a-act2-sharing-004": {
      "id": "v3-a-act2-sharing-004",
      "type": "line",
      "chapter": "act2",
      "text": "我準備好核准附件，打開正式平台的交付設定。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "when": {
        "accountOutstanding": false
      },
      "next": "a2-e02"
    },
    "a2-e02": {
      "id": "a2-e02",
      "type": "choice",
      "decisionId": "a2-e02",
      "chapter": "act2",
      "text": "這次必要文件的共用設定，妳打算怎麼安排？",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "choices": [
        {
          "id": "scoped",
          "label": "指定必要檔案與收件人，依最低權限交付或送核。",
          "next": "v3-a-act2-sharing-005",
          "decisionId": "a2-e02",
          "when": {
            "learned_E02": true
          },
          "set": {
            "shareScoped": true,
            "action_a2-e02": "scoped"
          },
          "setWhen": [
            {
              "when": {
                "accountOutstanding": false
              },
              "set": {
                "deliveryMade": true
              }
            },
            {
              "when": {
                "accountOutstanding": true
              },
              "set": {
                "deliveryPending": true
              }
            }
          ],
          "add": {
            "securityScore": 1
          }
        },
        {
          "id": "folder",
          "label": "指定收件人，但開放整個案件資料夾供編輯。",
          "next": "v3-a-act2-sharing-007",
          "decisionId": "a2-e02",
          "when": {},
          "set": {
            "excessShareConfigured": true,
            "action_a2-e02": "folder"
          },
          "setWhen": [
            {
              "when": {
                "accountOutstanding": false
              },
              "set": {
                "excessShareMade": true,
                "shareOutstanding": true,
                "deliveryMade": true
              }
            },
            {
              "when": {
                "accountOutstanding": true
              },
              "set": {
                "deliveryPending": true
              }
            }
          ],
          "add": {}
        },
        {
          "id": "link",
          "label": "設成知道連結的任何人可檢視，方便收件。",
          "next": "v3-a-act2-sharing-009",
          "decisionId": "a2-e02",
          "when": {},
          "set": {
            "publicShareConfigured": true,
            "action_a2-e02": "link"
          },
          "setWhen": [
            {
              "when": {
                "accountOutstanding": false
              },
              "set": {
                "publicShareMade": true,
                "shareOutstanding": true,
                "deliveryMade": true
              }
            },
            {
              "when": {
                "accountOutstanding": true
              },
              "set": {
                "deliveryPending": true
              }
            }
          ],
          "add": {}
        }
      ]
    },
    "v3-a-act2-sharing-005": {
      "id": "v3-a-act2-sharing-005",
      "type": "line",
      "chapter": "act2",
      "text": "我只選本次需要的文件，指定核准收件人，設定必要的檢視權限與適用期限。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-sharing-006"
    },
    "v3-a-act2-sharing-006": {
      "id": "v3-a-act2-sharing-006",
      "type": "line",
      "chapter": "act2",
      "text": "需要確認的地方我列好了，不用為了省一次往返就把整個資料夾開出去。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "next": "v3-a-act2-sharing-011"
    },
    "v3-a-act2-sharing-007": {
      "id": "v3-a-act2-sharing-007",
      "type": "line",
      "chapter": "act2",
      "text": "如果還缺什麼，對方就能自己找，不必再等我一次。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-sharing-008"
    },
    "v3-a-act2-sharing-008": {
      "id": "v3-a-act2-sharing-008",
      "type": "line",
      "chapter": "act2",
      "text": "我把整個案件資料夾列為共用範圍，並選了編輯權限。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-sharing-011"
    },
    "v3-a-act2-sharing-009": {
      "id": "v3-a-act2-sharing-009",
      "type": "line",
      "chapter": "act2",
      "text": "這樣對方應該不會再說打不開了。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-sharing-010"
    },
    "v3-a-act2-sharing-010": {
      "id": "v3-a-act2-sharing-010",
      "type": "line",
      "chapter": "act2",
      "text": "我把一般存取權設為「知道連結的任何人」，沒有指定開啟對象。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-sharing-011"
    },
    "v3-a-act2-sharing-011": {
      "id": "v3-a-act2-sharing-011",
      "type": "line",
      "chapter": "act2",
      "text": "我再核對一次內容與對象，從核准管道完成本次交付，留下收件與設定紀錄。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "when": {
        "deliveryMade": true,
        "shareScoped": true
      },
      "next": "v3-a-act2-sharing-012"
    },
    "v3-a-act2-sharing-012": {
      "id": "v3-a-act2-sharing-012",
      "type": "line",
      "chapter": "act2",
      "text": "共用邀請送出去了，對方能接觸的檔案與操作範圍也比本次需要的多。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "when": {
        "deliveryMade": true,
        "excessShareMade": true
      },
      "next": "v3-a-act2-sharing-013"
    },
    "v3-a-act2-sharing-013": {
      "id": "v3-a-act2-sharing-013",
      "type": "line",
      "chapter": "act2",
      "text": "連結已送出。取得連結的人就可能開啟，是否有其他接觸仍待查核。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "when": {
        "deliveryMade": true,
        "publicShareMade": true
      },
      "next": "v3-a-act2-sharing-014"
    },
    "v3-a-act2-sharing-014": {
      "id": "v3-a-act2-sharing-014",
      "type": "line",
      "chapter": "act2",
      "text": "這份設定留在待確認草稿，尚未發布。帳號問題與交付安排要一起交接。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "when": {
        "deliveryPending": true
      },
      "next": "v3-a-act2-close"
    },
    "v3-a-act2-close": {
      "id": "v3-a-act2-close",
      "type": "scene",
      "chapter": "act2",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-close-001"
    },
    "v3-a-act2-close-001": {
      "id": "v3-a-act2-close-001",
      "type": "line",
      "chapter": "act2",
      "text": "我回到案件紀錄，整理今天收到的要求、做過的操作與還沒完成的事項。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-close-002"
    },
    "v3-a-act2-close-002": {
      "id": "v3-a-act2-close-002",
      "type": "line",
      "chapter": "act2",
      "text": "我拿起工作電話，依原有聯絡紀錄打給陳先生，說明案件目前的進度。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-close-003"
    },
    "v3-a-act2-close-003": {
      "id": "v3-a-act2-close-003",
      "type": "line",
      "chapter": "act2",
      "text": "陳先生，今天已依目前的交付安排送件，後續仍有需要確認與追蹤的事項，我會照實向您說明。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "when": {
        "deliveryMade": true
      },
      "speaker": "陳怡君",
      "next": "v3-a-act2-close-004"
    },
    "v3-a-act2-close-004": {
      "id": "v3-a-act2-close-004",
      "type": "line",
      "chapter": "act2",
      "text": "陳先生，今天還有確認事項，文件沒有搶先送出。我會跟您說明目前進度與接續安排。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "when": {
        "deliveryPending": true
      },
      "speaker": "陳怡君",
      "next": "v3-a-act2-close-005"
    },
    "v3-a-act2-close-005": {
      "id": "v3-a-act2-close-005",
      "type": "line",
      "chapter": "act2",
      "text": "向客戶說明後，我收到明達的內部通知，請我明天帶著案件經過參加檢討。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-close-006"
    },
    "v3-a-act2-close-006": {
      "id": "v3-a-act2-close-006",
      "type": "line",
      "chapter": "act2",
      "text": "我把最早那封信也留在紀錄裡，沒有只留下最後的交付畫面。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act2-close-007"
    },
    "v3-a-act2-close-007": {
      "id": "v3-a-act2-close-007",
      "type": "line",
      "chapter": "act2",
      "text": "映禾走到我的座位旁。我把正在整理的紀錄轉向她。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "next": "v3-a-act2-close-008"
    },
    "v3-a-act2-close-008": {
      "id": "v3-a-act2-close-008",
      "type": "line",
      "chapter": "act2",
      "text": "還沒確定的部分，妳可以先標出來，我們接著查。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act2-close-009"
    },
    "v3-a-act2-close-009": {
      "id": "v3-a-act2-close-009",
      "type": "line",
      "chapter": "act2",
      "text": "有些地方，我還需要協助。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "character": "yinghe",
      "next": "v3-a-act2-close-010"
    },
    "v3-a-act2-close-010": {
      "id": "v3-a-act2-close-010",
      "type": "line",
      "chapter": "act2",
      "text": "好，先把妳知道的留下來。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "許映禾",
      "character": "yinghe",
      "next": "v3-a-act2-close-011"
    },
    "v3-a-act2-close-011": {
      "id": "v3-a-act2-close-011",
      "type": "line",
      "chapter": "act2",
      "text": "明天要說的不只是事情做完了沒有，還有我是怎麼做的。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "character": "yinghe",
      "next": "v3-a-act2-close-012"
    },
    "v3-a-act2-close-012": {
      "id": "v3-a-act2-close-012",
      "type": "line",
      "chapter": "act2",
      "text": "我在最後一欄留下待辦與交接事項，收好筆記本。",
      "background": "office",
      "location": "晴川保經辦公室 · 午後",
      "character": "yinghe",
      "next": "v3-a-act3-start"
    },
    "v3-a-act3-start": {
      "id": "v3-a-act3-start",
      "type": "scene",
      "chapter": "act3",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act3-start-001"
    },
    "v3-a-act3-start-001": {
      "id": "v3-a-act3-start-001",
      "type": "line",
      "chapter": "act3",
      "text": "隔天上午，我帶著筆記本走進小會議室。明達已經打開昨天的案件紀錄，示意我坐下。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act3-start-002"
    },
    "v3-a-act3-start-002": {
      "id": "v3-a-act3-start-002",
      "type": "line",
      "chapter": "act3",
      "text": "昨天在電話裡聽到的那段聲音，和現在坐在面前的人，不能只靠聽起來像不像來判斷。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "next": "v3-a-act3-start-003"
    },
    "v3-a-act3-start-003": {
      "id": "v3-a-act3-start-003",
      "type": "line",
      "chapter": "act3",
      "text": "這是昨天的處理經過。我把已經做過的、還沒確認的，都分開記了。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "next": "v3-a-act3-start-004"
    },
    "v3-a-act3-start-004": {
      "id": "v3-a-act3-start-004",
      "type": "line",
      "chapter": "act3",
      "text": "好。我們依妳實際做過的事情來看，也看後來的處理有沒有接上。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-start-005"
    },
    "v3-a-act3-start-005": {
      "id": "v3-a-act3-start-005",
      "type": "line",
      "chapter": "act3",
      "text": "今天這項考核會決定職務調整。文件送出，不代表每一個環節都處理妥當。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-start-006"
    },
    "v3-a-act3-start-006": {
      "id": "v3-a-act3-start-006",
      "type": "line",
      "chapter": "act3",
      "text": "我把筆記本攤開，從昨天早上第一通電話說起。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "mingda",
      "next": "v3-a-act3-start-007"
    },
    "v3-a-act3-start-007": {
      "id": "v3-a-act3-start-007",
      "type": "line",
      "chapter": "act3",
      "text": "先談收到的資料，再看每一次要求是怎麼確認的。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review"
    },
    "v3-a-act3-review": {
      "id": "v3-a-act3-review",
      "type": "scene",
      "chapter": "act3",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act3-review-001"
    },
    "v3-a-act3-review-001": {
      "id": "v3-a-act3-review-001",
      "type": "line",
      "chapter": "act3",
      "text": "妳辨識了證件、帳戶與診斷資料，並留在核准的案件空間。這一步讓接觸範圍有依據。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d01": "protected"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-002"
    },
    "v3-a-act3-review-002": {
      "id": "v3-a-act3-review-002",
      "type": "line",
      "chapter": "act3",
      "text": "妳先保留原信、沒有增加私人副本，願意求助是好的。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d01": "ask"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-003"
    },
    "v3-a-act3-review-003": {
      "id": "v3-a-act3-review-003",
      "type": "line",
      "chapter": "act3",
      "text": "不過保存方式還沒確認完成。交接時要說清楚需要協助什麼、由誰接續。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d01": "ask",
        "intakePending": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-004"
    },
    "v3-a-act3-review-004": {
      "id": "v3-a-act3-review-004",
      "type": "line",
      "chapter": "act3",
      "text": "後來妳跟映禾完成了歸檔。這有補上接續，但最初對資料類別與保存方式還不夠熟悉。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d01": "ask",
        "intakePending": false
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-005"
    },
    "v3-a-act3-review-005": {
      "id": "v3-a-act3-review-005",
      "type": "line",
      "chapter": "act3",
      "text": "把整包附件存進私人手機，增加了公司難以管理的副本。方便回電，不能代替保護要求。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d01": "private"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-006"
    },
    "v3-a-act3-review-006": {
      "id": "v3-a-act3-review-006",
      "type": "line",
      "chapter": "act3",
      "text": "後來妳照程序處理了副本，也留下紀錄。這項補救要肯定，最初另存的問題仍要檢討。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d01": "private",
        "privateCopyRemoved": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-007"
    },
    "v3-a-act3-review-007": {
      "id": "v3-a-act3-review-007",
      "type": "line",
      "chapter": "act3",
      "text": "這份副本還需要依流程處理。先確認正式原件、保留必要紀錄，再由資訊窗口指導接續。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d01": "private",
        "privateCopyOutstanding": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-008"
    },
    "v3-a-act3-review-008": {
      "id": "v3-a-act3-review-008",
      "type": "line",
      "chapter": "act3",
      "text": "妳有區分協助送件與接收完整診斷資料，缺少的接收範圍也交正式程序確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d03": "verify"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-009"
    },
    "v3-a-act3-review-009": {
      "id": "v3-a-act3-review-009",
      "type": "line",
      "chapter": "act3",
      "text": "妳沒有直接寄出資料，守住了這次交付。但請家屬另找主管，卻沒有窗口與接續方式，事情就停住了。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d03": "refer"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-010"
    },
    "v3-a-act3-review-010": {
      "id": "v3-a-act3-review-010",
      "type": "line",
      "chapter": "act3",
      "text": "品安熟悉父親的病情，也曾協助送件，仍不能直接推定她可以用另一個信箱接收完整資料。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d03": "send"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-011"
    },
    "v3-a-act3-review-011": {
      "id": "v3-a-act3-review-011",
      "type": "line",
      "chapter": "act3",
      "text": "妳後來聯絡她停止使用與轉傳，留下回覆紀錄。這有助於後續追蹤，不能據此認定沒有任何影響。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d03": "send",
        "familyReceiptFollowedUp": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-012"
    },
    "v3-a-act3-review-012": {
      "id": "v3-a-act3-review-012",
      "type": "line",
      "chapter": "act3",
      "text": "這次收件範圍與接收情形還沒有追蹤。要交權責窗口處理，不能只等家屬下次來電。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d03": "send",
        "familyFollowupOutstanding": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-013"
    },
    "v3-a-act3-review-013": {
      "id": "v3-a-act3-review-013",
      "type": "line",
      "chapter": "act3",
      "text": "補件通知催得急，妳仍從原有入口核對，發現期限不一致，沒有跟著那個連結登入。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b02": "official"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-014"
    },
    "v3-a-act3-review-014": {
      "id": "v3-a-act3-review-014",
      "type": "line",
      "chapter": "act3",
      "text": "妳沒有急著開連結，這避免了立即接觸。不過來源與案件狀態還需要確認，不能一直擱著。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b02": "pause"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-015"
    },
    "v3-a-act3-review-015": {
      "id": "v3-a-act3-review-015",
      "type": "line",
      "chapter": "act3",
      "text": "妳開啟了可疑頁面，沒有輸入資料、下載或安裝。這些差別要照實記錄，接觸風險也要交資訊窗口確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b02": "open"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-016"
    },
    "v3-a-act3-review-016": {
      "id": "v3-a-act3-review-016",
      "type": "line",
      "chapter": "act3",
      "text": "妳在可疑頁面輸入工作帳密，這是需要處理的帳號事件，不能只關掉網頁。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b02": "login"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-017"
    },
    "v3-a-act3-review-017": {
      "id": "v3-a-act3-review-017",
      "type": "line",
      "chapter": "act3",
      "text": "後來已從正式管道限制可疑存取。先前是否曾有資料被讀取，仍須依查核結果說明。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b02": "login",
        "accountContained": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-018"
    },
    "v3-a-act3-review-018": {
      "id": "v3-a-act3-review-018",
      "type": "line",
      "chapter": "act3",
      "text": "帳號目前還待確認，後續作業先交指定窗口接續。復原與存取紀錄也要一起查。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b02": "login",
        "accountOutstanding": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-019"
    },
    "v3-a-act3-review-019": {
      "id": "v3-a-act3-review-019",
      "type": "line",
      "chapter": "act3",
      "text": "妳在首次疑慮時就回報，說明做過的操作和未知事項，讓映禾能處理當時已知的問題。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-h01": "complete"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-020"
    },
    "v3-a-act3-review-020": {
      "id": "v3-a-act3-review-020",
      "type": "line",
      "chapter": "act3",
      "text": "後來新出現的要求，仍要各自確認與追加。這份早期通報不能涵蓋尚未發生的事情。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-h01": "complete"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-021"
    },
    "v3-a-act3-review-021": {
      "id": "v3-a-act3-review-021",
      "type": "line",
      "chapter": "act3",
      "text": "妳有提出疑慮，這一步值得保留。不過只說通知奇怪，缺少已做操作，接手的人無法判斷範圍。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-h01": "brief"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-022"
    },
    "v3-a-act3-review-022": {
      "id": "v3-a-act3-review-022",
      "type": "line",
      "chapter": "act3",
      "text": "妳等到能確定出事才打算回報，延後了其他人介入。先說明疑慮與已知事實，就能開始接續。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-h01": "wait"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-023"
    },
    "v3-a-act3-review-023": {
      "id": "v3-a-act3-review-023",
      "type": "line",
      "chapter": "act3",
      "text": "那段像我的語音，妳用原有聯絡方式來確認。我確實沒有交辦，也沒有指定那個新信箱。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b03": "callback"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-024"
    },
    "v3-a-act3-review-024": {
      "id": "v3-a-act3-review-024",
      "type": "line",
      "chapter": "act3",
      "text": "妳沒有急著寄出資料，但只等我有空，沒有完成查證。要留下明確的確認與交接安排。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b03": "hold"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-025"
    },
    "v3-a-act3-review-025": {
      "id": "v3-a-act3-review-025",
      "type": "line",
      "chapter": "act3",
      "text": "我沒有交辦那項要求。妳已把案件聯絡資料寄到新信箱，這次接收對象與後續影響還要查明。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b03": "follow"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-026"
    },
    "v3-a-act3-review-026": {
      "id": "v3-a-act3-review-026",
      "type": "line",
      "chapter": "act3",
      "text": "聲音熟悉、知道案件細節，都不能代替獨立確認。我們也不能單靠這段語音認定來源。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-b03": "follow"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-027"
    },
    "v3-a-act3-review-027": {
      "id": "v3-a-act3-review-027",
      "type": "line",
      "chapter": "act3",
      "text": "妳拒絕非本人發起的驗證，也透過正式窗口確認帳號。這比只讓通知消失更完整。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-c04": "refuse"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-028"
    },
    "v3-a-act3-review-028": {
      "id": "v3-a-act3-review-028",
      "type": "line",
      "chapter": "act3",
      "text": "妳拒絕通知、沒有提供代碼，這攔下了當下的要求。不明驗證的來源與帳號狀態仍要正式確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-c04": "dismiss"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-029"
    },
    "v3-a-act3-review-029": {
      "id": "v3-a-act3-review-029",
      "type": "line",
      "chapter": "act3",
      "text": "把驗證器代碼讀給來電者，也是在交付驗證資訊。帳號復原或存取是否完成，現在仍須查核。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-c04": "code"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-030"
    },
    "v3-a-act3-review-030": {
      "id": "v3-a-act3-review-030",
      "type": "line",
      "chapter": "act3",
      "text": "妳核准了自己沒有發起的帳號復原。沒有念出代碼，也可能讓別人取得操作機會。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-c04": "approve"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-031"
    },
    "v3-a-act3-review-031": {
      "id": "v3-a-act3-review-031",
      "type": "line",
      "chapter": "act3",
      "text": "這次核准已經發生，帳號及後續操作要交正式窗口查核，不能假定通知消失就沒事了。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-c04": "approve"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-032"
    },
    "v3-a-act3-review-032": {
      "id": "v3-a-act3-review-032",
      "type": "line",
      "chapter": "act3",
      "text": "妳把新增推薦用途另外處理，沒有阻斷原案，也沒有因為是合作單位就提供診斷文件。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d04": "limit"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-033"
    },
    "v3-a-act3-review-033": {
      "id": "v3-a-act3-review-033",
      "type": "line",
      "chapter": "act3",
      "text": "妳沒有新增揭露，但當時把原案也一起暫停了。接下來要能區分新用途與原服務，安排清楚的接續方式。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d04": "stop"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-034"
    },
    "v3-a-act3-review-034": {
      "id": "v3-a-act3-review-034",
      "type": "line",
      "chapter": "act3",
      "text": "這次推薦用途還沒確認依據與必要範圍，資料已經提供。合作關係不能直接代替這項確認。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d04": "provide"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-035"
    },
    "v3-a-act3-review-035": {
      "id": "v3-a-act3-review-035",
      "type": "line",
      "chapter": "act3",
      "text": "需要追蹤對方的接收與使用情形，由權責窗口處理後續，不能只補一句下次注意。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-d04": "provide"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-036"
    },
    "v3-a-act3-review-036": {
      "id": "v3-a-act3-review-036",
      "type": "line",
      "chapter": "act3",
      "text": "最後的設定限定必要文件、指定收件人與檢視權限，沒有為了方便就開放整個資料夾。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-e02": "scoped"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-037"
    },
    "v3-a-act3-review-037": {
      "id": "v3-a-act3-review-037",
      "type": "line",
      "chapter": "act3",
      "text": "指定收件人以後，還要限制檔案與操作範圍。整個案件資料夾可編輯，超過這次補件需要。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-e02": "folder"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-038"
    },
    "v3-a-act3-review-038": {
      "id": "v3-a-act3-review-038",
      "type": "line",
      "chapter": "act3",
      "text": "持有連結就能開啟，沒有把對象限在核准收件人。連結難猜，不能代替對象限制。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "action_a2-e02": "link"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-039"
    },
    "v3-a-act3-review-039": {
      "id": "v3-a-act3-review-039",
      "type": "line",
      "chapter": "act3",
      "text": "這次邀請已經送出。要限制過多的共用權限、確認實際接觸與修改紀錄，保留處理經過。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "excessShareMade": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-040"
    },
    "v3-a-act3-review-040": {
      "id": "v3-a-act3-review-040",
      "type": "line",
      "chapter": "act3",
      "text": "這個連結已送出，必須接續限制存取與查核接觸情形。目前不能直接斷定所有資料都被讀取。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "publicShareMade": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-041"
    },
    "v3-a-act3-review-041": {
      "id": "v3-a-act3-review-041",
      "type": "line",
      "chapter": "act3",
      "text": "帳號問題還沒確認，所以妳最後留下的是未發布草稿。我們會區分設定問題與實際交付，不能混為一談。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "deliveryPending": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-042"
    },
    "v3-a-act3-review-042": {
      "id": "v3-a-act3-review-042",
      "type": "line",
      "chapter": "act3",
      "text": "帳號確認後，這份草稿的共用範圍也要先修正，才能安排發布。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "deliveryPending": true,
        "shareScoped": false
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-review-043"
    },
    "v3-a-act3-review-043": {
      "id": "v3-a-act3-review-043",
      "type": "line",
      "chapter": "act3",
      "text": "這次交付有收件及設定紀錄。其他先前操作是否還有問題，仍要分開追蹤。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "deliveryMade": true,
        "shareScoped": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment"
    },
    "v3-a-act3-assessment": {
      "id": "v3-a-act3-assessment",
      "type": "scene",
      "chapter": "act3",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act3-assessment-001"
    },
    "v3-a-act3-assessment-001": {
      "id": "v3-a-act3-assessment-001",
      "type": "line",
      "chapter": "act3",
      "text": "明達把案件紀錄往回翻了一頁，核對我的說明。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act3-assessment-002"
    },
    "v3-a-act3-assessment-002": {
      "id": "v3-a-act3-assessment-002",
      "type": "line",
      "chapter": "act3",
      "text": "這次每個必要環節，妳都有完成適當處置，也保留了可接續的紀錄。目前已知的風險已經受控。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-003"
    },
    "v3-a-act3-assessment-003": {
      "id": "v3-a-act3-assessment-003",
      "type": "line",
      "chapter": "act3",
      "text": "我核定妳晉升資深業務專員，下個月生效。做得很好，這份肯定是給妳在壓力下仍願意逐項確認的表現。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "set": {
        "assessment": "promoted",
        "reportRequired": false
      },
      "next": "v3-a-act3-assessment-004"
    },
    "v3-a-act3-assessment-004": {
      "id": "v3-a-act3-assessment-004",
      "type": "line",
      "chapter": "act3",
      "text": "所以，除了接自己的案件，我也要多接一些責任了？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": true
      },
      "speaker": "陳怡君",
      "character": "mingda",
      "next": "v3-a-act3-assessment-005"
    },
    "v3-a-act3-assessment-005": {
      "id": "v3-a-act3-assessment-005",
      "type": "line",
      "chapter": "act3",
      "text": "對。妳會協助新同事熟悉收件與交付流程。資訊管理與法規判斷，仍交給有權責的人。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-006"
    },
    "v3-a-act3-assessment-006": {
      "id": "v3-a-act3-assessment-006",
      "type": "line",
      "chapter": "act3",
      "text": "客戶會繼續催，妳也會遇到不確定的情況。保留今天這種確認與求助的習慣。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-007"
    },
    "v3-a-act3-assessment-007": {
      "id": "v3-a-act3-assessment-007",
      "type": "line",
      "chapter": "act3",
      "text": "我會先把自己能確認的做好，需要協助的就說清楚。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": true
      },
      "speaker": "陳怡君",
      "character": "mingda",
      "next": "v3-a-act3-assessment-008"
    },
    "v3-a-act3-assessment-008": {
      "id": "v3-a-act3-assessment-008",
      "type": "line",
      "chapter": "act3",
      "text": "依這次的處理結果，我決定讓妳維持現職。還有幾個判斷與接續的缺口，需要先補起來。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-009"
    },
    "v3-a-act3-assessment-009": {
      "id": "v3-a-act3-assessment-009",
      "type": "line",
      "chapter": "act3",
      "text": "請在明天下班前繳交檢討報告。把事件經過、當時的決定與原因、已做補救，以及未完成事項寫清楚。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false
      },
      "speaker": "周明達",
      "character": "mingda",
      "set": {
        "assessment": "retained",
        "reportRequired": true
      },
      "next": "v3-a-act3-assessment-010"
    },
    "v3-a-act3-assessment-010": {
      "id": "v3-a-act3-assessment-010",
      "type": "line",
      "chapter": "act3",
      "text": "每項待辦要有負責窗口與預定完成時間，涉及客戶資料的影響也要如實列出。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-011"
    },
    "v3-a-act3-assessment-011": {
      "id": "v3-a-act3-assessment-011",
      "type": "line",
      "chapter": "act3",
      "text": "另外寫出改善措施與確認方法。下次怎麼做、由誰確認，要能追蹤。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-012"
    },
    "v3-a-act3-assessment-012": {
      "id": "v3-a-act3-assessment-012",
      "type": "line",
      "chapter": "act3",
      "text": "目前仍有未受控的風險。今天先聯絡指定窗口接續必要處置，不能為了寫完報告，讓風險繼續放著。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false,
        "riskControlled": false
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-013"
    },
    "v3-a-act3-assessment-013": {
      "id": "v3-a-act3-assessment-013",
      "type": "line",
      "chapter": "act3",
      "text": "目前沒有未受控項目，仍要核對處置紀錄，補上當時沒有完成的判斷與安排。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false,
        "riskControlled": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-014"
    },
    "v3-a-act3-assessment-014": {
      "id": "v3-a-act3-assessment-014",
      "type": "line",
      "chapter": "act3",
      "text": "妳後來完成的補救有幫助，我會記下。這能降低影響，但原先的做法還是要檢討。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false,
        "hasRemediation": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-015"
    },
    "v3-a-act3-assessment-015": {
      "id": "v3-a-act3-assessment-015",
      "type": "line",
      "chapter": "act3",
      "text": "訓練裡還有妳沒讀完的補充內容，我會安排補訓。不確定時可以求助，接續的方式也要說清楚。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false,
        "hasLearningGap": true
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-assessment-016"
    },
    "v3-a-act3-assessment-016": {
      "id": "v3-a-act3-assessment-016",
      "type": "line",
      "chapter": "act3",
      "text": "我會分清楚哪些已經處理、哪些還要接續，不會只寫一句以後注意。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false
      },
      "speaker": "陳怡君",
      "character": "mingda",
      "next": "v3-a-act3-assessment-017"
    },
    "v3-a-act3-assessment-017": {
      "id": "v3-a-act3-assessment-017",
      "type": "line",
      "chapter": "act3",
      "text": "報告要讓下一個接手的人知道怎麼做。今天討論過，不代表那些事情已經自動完成。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "canPromote": false
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-close"
    },
    "v3-a-act3-close": {
      "id": "v3-a-act3-close",
      "type": "scene",
      "chapter": "act3",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "next": "v3-a-act3-close-001"
    },
    "v3-a-act3-close-001": {
      "id": "v3-a-act3-close-001",
      "type": "line",
      "chapter": "act3",
      "text": "我在筆記本另開一頁，把仍需處理的事項分開列出，準備回座位後逐項聯繫負責窗口。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "hasPending": true
      },
      "next": "v3-a-act3-close-002"
    },
    "v3-a-act3-close-002": {
      "id": "v3-a-act3-close-002",
      "type": "line",
      "chapter": "act3",
      "text": "我把已完成事項與查核紀錄整理在一起，留下後續接手可以依循的順序。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "hasPending": false
      },
      "next": "v3-a-act3-close-003"
    },
    "v3-a-act3-close-003": {
      "id": "v3-a-act3-close-003",
      "type": "line",
      "chapter": "act3",
      "text": "公司這邊也會檢視接收指引、權限預設與交接窗口，需要調整的由我安排。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-close-004"
    },
    "v3-a-act3-close-004": {
      "id": "v3-a-act3-close-004",
      "type": "line",
      "chapter": "act3",
      "text": "還有什麼需要確認的嗎？",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-close-005"
    },
    "v3-a-act3-close-005": {
      "id": "v3-a-act3-close-005",
      "type": "line",
      "chapter": "act3",
      "text": "帶新同事的時候，如果我也不確定，我還是會來問。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "assessment": "promoted"
      },
      "speaker": "陳怡君",
      "character": "mingda",
      "next": "v3-a-act3-close-006"
    },
    "v3-a-act3-close-006": {
      "id": "v3-a-act3-close-006",
      "type": "line",
      "chapter": "act3",
      "text": "當然。職稱改了，不代表妳得一個人知道所有答案。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "assessment": "promoted"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-close-007"
    },
    "v3-a-act3-close-007": {
      "id": "v3-a-act3-close-007",
      "type": "line",
      "chapter": "act3",
      "text": "我在下個月的頁面做了記號。新的職稱旁邊，也記下我要接起來的工作。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "assessment": "promoted"
      },
      "speaker": "陳怡君",
      "role": "內心獨白",
      "character": "mingda",
      "next": "v3-a-act3-close-008"
    },
    "v3-a-act3-close-008": {
      "id": "v3-a-act3-close-008",
      "type": "line",
      "chapter": "act3",
      "text": "報告交出後，我想再跟您確認一次，改善是不是有做到。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "assessment": "retained"
      },
      "speaker": "陳怡君",
      "character": "mingda",
      "next": "v3-a-act3-close-009"
    },
    "v3-a-act3-close-009": {
      "id": "v3-a-act3-close-009",
      "type": "line",
      "chapter": "act3",
      "text": "可以。我們會追蹤實際處理，也會看妳之後怎麼接住類似的要求。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "assessment": "retained"
      },
      "speaker": "周明達",
      "character": "mingda",
      "next": "v3-a-act3-close-010"
    },
    "v3-a-act3-close-010": {
      "id": "v3-a-act3-close-010",
      "type": "line",
      "chapter": "act3",
      "text": "明天下班前交報告。我先把期限寫下來，旁邊留了負責窗口與進度的欄位。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "when": {
        "assessment": "retained"
      },
      "speaker": "陳怡君",
      "role": "內心獨白",
      "character": "mingda",
      "next": "v3-a-act3-close-011"
    },
    "v3-a-act3-close-011": {
      "id": "v3-a-act3-close-011",
      "type": "line",
      "chapter": "act3",
      "text": "我收好筆記本，向明達點頭，走出會議室。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "character": "mingda",
      "next": "v3-a-act3-close-012"
    },
    "v3-a-act3-close-012": {
      "id": "v3-a-act3-close-012",
      "type": "line",
      "chapter": "act3",
      "text": "回到座位後，我知道自己下一件要處理的是什麼。",
      "background": "meeting",
      "location": "晴川保經小會議室 · 上午",
      "speaker": "陳怡君",
      "role": "內心獨白",
      "character": "mingda",
      "next": "v3-a-end"
    },
    "v3-a-end": {
      "id": "v3-a-end",
      "type": "end",
      "chapter": "act3",
      "ending": "retained",
      "endingFlag": "assessment"
    }
  },
  "topics": {
    "D01": {
      "label": "個人資料與就醫紀錄",
      "chapter": "act1"
    },
    "D03": {
      "label": "授權範圍",
      "chapter": "act1"
    },
    "B03": {
      "label": "原有聯絡管道查證",
      "chapter": "act1"
    },
    "C04": {
      "label": "一次性驗證碼與登入核准通知",
      "chapter": "act1"
    },
    "D04": {
      "label": "必要範圍與蒐集時的使用目的",
      "chapter": "act1"
    },
    "E02": {
      "label": "權限最小化",
      "chapter": "act1"
    },
    "H01": {
      "label": "通報",
      "chapter": "act1"
    },
    "B02": {
      "label": "不明連結",
      "chapter": "act1"
    }
  },
  "starts": [
    "v3-a-act1-start"
  ],
  "initialFlags": {
    "roleId": "A",
    "securityScore": 0
  },
  "endings": {
    "promoted": {
      "name": "怡君・升職與新的責任",
      "subtitle": "A 路線完成｜晉升資深業務專員",
      "description": "明達肯定妳在急件中完成必要查證、通報與適當交付，核定下個月晉升資深業務專員。接下來，妳也將協助新同事熟悉客戶資料保護流程。"
    },
    "retained": {
      "name": "怡君・把缺口補起來",
      "subtitle": "A 路線完成｜維持現職・繳交檢討報告",
      "description": "明達依本次實際行動及未完成事項，決定維持現職，要求明天下班前繳交檢討報告。必要處置與客戶接續仍需辦理，報告不取代通報或補救。"
    }
  },
  "completionRecord": "本次考核依逐項行動、必要事項及風險處理結果判定。補救保留歷史影響，主管評價與回顧不補發學習或積分；未完成事項仍須接續。",
  "saveKey": "before-the-rain-ends.v3.progress",
  "titleBackground": "station",
  "compatibleVersions": [
    "v3-01",
    "v3-02",
    "v3-03"
  ],
  "previousPreview": {
    "chapter": "act1",
    "endId": "v3-preview-end"
  },
  "previousPreviews": {
    "v3-03": {
      "chapters": [
        "act1",
        "act2"
      ],
      "endId": "v3-preview-end"
    }
  },
  "decisions": {
    "a2-d01": {
      "id": "a2-d01",
      "knowledge": "D01",
      "text": "收到這批文件，妳打算怎麼整理？",
      "options": [
        {
          "id": "protected",
          "label": "辨識資料內容，留在公司核准的案件空間。",
          "requires": [
            "D01"
          ],
          "safe": true,
          "best": true,
          "impact": "辨識個資與醫療內容，沒有增加未核准副本。",
          "alternative": "依資料內容及公司流程保護，紙本與電子檔都要核對接觸範圍。"
        },
        {
          "id": "ask",
          "label": "先保留原信件，請映禾協助確認保存方式。",
          "requires": [],
          "safe": true,
          "best": false,
          "impact": "沒有增加私人副本，但尚未自行完成資料辨識與適當歸檔。",
          "alternative": "先理解資料類別及保護要求，再依核准流程整理；不確定時可求助。"
        },
        {
          "id": "private",
          "label": "下載到私人手機，方便走動時繼續處理。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "在私人裝置新增客戶資料副本，需要回報並依流程處理。",
          "alternative": "使用公司核准的案件空間，不因方便而增加未受管理的副本。"
        }
      ]
    },
    "a2-d03": {
      "id": "a2-d03",
      "knowledge": "D03",
      "text": "品安想接收完整資料，妳會怎麼回應？",
      "options": [
        {
          "id": "verify",
          "label": "核對代理及接收範圍，不足部分再依流程確認。",
          "requires": [
            "D03"
          ],
          "safe": true,
          "best": true,
          "impact": "區分協助送件與接收資料，保留客戶本人決定及適當確認程序。",
          "alternative": "查既有紀錄，確認身分、事項、內容與接收方式，不重複索取已有效核對的資料。"
        },
        {
          "id": "refer",
          "label": "暫不寄送，請她另外找主管，先結束通話。",
          "requires": [],
          "safe": true,
          "best": false,
          "impact": "沒有直接揭露資料，但缺少明確程序及交接，家屬仍不知道如何接續。",
          "alternative": "避免超出授權交付，同時說明可行程序、負責窗口與後續安排。"
        },
        {
          "id": "send",
          "label": "她是女兒又熟悉病情，直接寄到新信箱。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "在接收範圍尚未確認前提供完整診斷資料，需追蹤與責任處理。",
          "alternative": "親屬關係與熟悉病情不能代替本次接收授權。"
        }
      ]
    },
    "a2-b02": {
      "id": "a2-b02",
      "knowledge": "B02",
      "text": "這封補件通知，妳打算怎麼處理？",
      "options": [
        {
          "id": "official",
          "label": "不沿用信中連結，從既有入口查詢案件。",
          "requires": [
            "B02"
          ],
          "safe": true,
          "best": true,
          "impact": "未透過可疑連結登入，改由已確認入口核對真實案件狀態。",
          "alternative": "檢查來源與要求，從既有官方入口處理；HTTPS 或熟悉外觀都不能單獨證明可信。"
        },
        {
          "id": "pause",
          "label": "先不開啟，將通知留待確認。",
          "requires": [],
          "safe": true,
          "best": false,
          "impact": "避免立即接觸連結，但尚未完成來源與案件狀態查證。",
          "alternative": "保留原訊息，再透過既有平台或可信任窗口確認，不只把問題往後放。"
        },
        {
          "id": "open",
          "label": "只點開看看，不輸入資料。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "已開啟可疑網站，但沒有記錄輸入帳密、下載或安裝；影響仍須區分查核。",
          "alternative": "不要靠開啟來試真假；若已開啟，回報實際操作，不誇大也不隱瞞。"
        },
        {
          "id": "login",
          "label": "看起來是合作平台，輸入工作帳密查看。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "工作帳密已輸入可疑頁面，帳號存取與可能影響需要立即處理。",
          "alternative": "從可信任入口處理帳號並向指定窗口回報，不能只關閉頁面就認定安全。"
        }
      ]
    },
    "a2-h01": {
      "id": "a2-h01",
      "knowledge": "H01",
      "text": "遇到這些疑慮，妳要如何回報？",
      "options": [
        {
          "id": "complete",
          "label": "立即如實通報經過、操作及未知事項，依指示接續。",
          "requires": [
            "H01"
          ],
          "safe": true,
          "best": true,
          "impact": "在首次疑慮階段提供可接續的事實，並依指示處理當時已知的副本、交付或帳號問題。",
          "alternative": "及早透過指定窗口說明已做操作、涉及資料與未知事項；後續新資訊還需追加。"
        },
        {
          "id": "brief",
          "label": "先說收到奇怪通知，暫時沒有交代其他操作。",
          "requires": [],
          "safe": true,
          "best": false,
          "impact": "已提出疑慮，但資訊不足，先前操作與資料影響尚無法完整接續。",
          "alternative": "補上時間、內容、做過的操作、涉及資料及未知事項，不只說系統怪怪的。"
        },
        {
          "id": "wait",
          "label": "等確認真的出事，再找映禾。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "把查明結果當成通報前提，延後了適當人員介入的機會。",
          "alternative": "有疑慮即可依公司流程回報，不必自行證明已發生外洩。"
        }
      ]
    },
    "a2-b03": {
      "id": "a2-b03",
      "knowledge": "B03",
      "text": "面對這段像主管的語音，妳會怎麼做？",
      "options": [
        {
          "id": "callback",
          "label": "用公司原有聯絡方式確認本人與要求內容。",
          "requires": [
            "B03"
          ],
          "safe": true,
          "best": true,
          "impact": "以獨立可信任管道確認要求，未依陌生訊息交付案件資料。",
          "alternative": "查證對象與要求都要確認，不在同一可疑來源反覆詢問。"
        },
        {
          "id": "hold",
          "label": "先不寄資料，等主管有空再問。",
          "requires": [],
          "safe": true,
          "best": false,
          "impact": "未立即提供資料，但尚未完成獨立查證與明確交接。",
          "alternative": "使用既有聯絡方式確認要求，並安排可接續的處理，而非只等待。"
        },
        {
          "id": "follow",
          "label": "照語音指示，把案件聯絡資料寄到新信箱。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "未獨立確認臨時要求，就將案件聯絡資料交到新信箱，需要查明接收對象與影響。",
          "alternative": "熟悉聲音與案件細節不能取代查證，先確認再交付。"
        }
      ]
    },
    "a2-c04": {
      "id": "a2-c04",
      "knowledge": "C04",
      "text": "對方要求完成驗證，妳會如何處理？",
      "options": [
        {
          "id": "refuse",
          "label": "拒絕提供或核准，從既有資訊窗口確認並追加回報。",
          "requires": [
            "C04"
          ],
          "safe": true,
          "best": true,
          "impact": "沒有替來電者完成驗證，並將這次復原要求交由正式窗口處理帳號風險。",
          "alternative": "只完成自行發起且已確認的正式驗證；新聯繫與已做操作仍須回報。"
        },
        {
          "id": "dismiss",
          "label": "拒絕這次通知，但先不確認或回報。",
          "requires": [],
          "safe": true,
          "best": false,
          "impact": "攔下這次核准，來源與其他帳號風險仍待確認。",
          "alternative": "拒絕之後，從正式窗口回報並確認帳號，不把通知消失當成完成處理。"
        },
        {
          "id": "code",
          "label": "不按核准，改把驗證器代碼讀給對方。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "驗證資訊已交付來電者，復原或存取是否完成仍須查核。",
          "alternative": "不提供驗證碼，也不以其他驗證方式替陌生要求完成操作。"
        },
        {
          "id": "approve",
          "label": "依對方要求核准帳號復原通知。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "核准了非本人發起的復原要求，帳號權限及後續操作需要查核。",
          "alternative": "核准通知本身也是授權，不因沒有說出數字就沒有風險。"
        }
      ]
    },
    "a2-d04": {
      "id": "a2-d04",
      "knowledge": "D04",
      "text": "合作單位想把資料用於其他服務，妳會如何回覆？",
      "options": [
        {
          "id": "limit",
          "label": "先確認新用途依據與必要範圍，原案照核准流程進行。",
          "requires": [
            "D04"
          ],
          "safe": true,
          "best": true,
          "impact": "分開處理原申請與新增用途，未因合作關係就提供整包資料。",
          "alternative": "用途與必要範圍都要確認；新增用途交權責流程處理，不無故阻斷原服務。"
        },
        {
          "id": "stop",
          "label": "全部先不要辦，請客戶之後再聯絡。",
          "requires": [],
          "safe": true,
          "best": false,
          "impact": "沒有新增揭露，但把原案件也一起擱置，缺少可行接續安排。",
          "alternative": "將新增用途與原案件分開，說明負責窗口和後續，不只一律停止服務。"
        },
        {
          "id": "provide",
          "label": "既然是合作單位，就提供聯絡資料與診斷文件。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "在新增用途及必要範圍尚未確認前提供資料，需要由權責窗口追蹤。",
          "alternative": "一般資料條款與合作身分不代表所有後續用途都已取得適當依據。"
        }
      ]
    },
    "a2-e02": {
      "id": "a2-e02",
      "knowledge": "E02",
      "text": "這次必要文件的共用設定，妳打算怎麼安排？",
      "options": [
        {
          "id": "scoped",
          "label": "指定必要檔案與收件人，依最低權限交付或送核。",
          "requires": [
            "E02"
          ],
          "safe": true,
          "best": true,
          "impact": "限定必要檔案、指定對象與操作範圍；帳號尚待確認時先保留草稿，不搶先送出。",
          "alternative": "確認檔案、對象及檢視／編輯需要，依流程安排適用期限與交付時機。"
        },
        {
          "id": "folder",
          "label": "指定收件人，但開放整個案件資料夾供編輯。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "收件人雖指定，檔案與編輯範圍仍超出本次必要需求。",
          "alternative": "確認資料夾權限沿用，只交付必要文件與最低必要操作權限。"
        },
        {
          "id": "link",
          "label": "設成知道連結的任何人可檢視，方便收件。",
          "requires": [],
          "safe": false,
          "best": false,
          "impact": "設定為持有連結即可開啟，增加非預期接觸可能；是否已發布依帳號與交付狀態區分。",
          "alternative": "連結難猜與短期限不能取代收件人限制，應指定有權接觸的人。"
        }
      ]
    }
  },
  "roles": [
    {
      "id": "A",
      "name": "陳怡君",
      "job": "第一線保險經紀業務",
      "description": "到職第一年，需要接受客戶個資保護相關的訓練，並實際面對客戶的需求與急件。",
      "portrait": "selectYijun",
      "start": "v3-a-act1-start",
      "available": true
    },
    {
      "id": "zhiyuan",
      "name": "沈知遠",
      "job": "合作平台服務與營運協調專員",
      "description": "往返公司與合作平台，協調服務需求，確認聯繫窗口與工作交接。",
      "portrait": "selectZhiyuan",
      "available": false
    },
    {
      "id": "yinghe",
      "name": "許映禾",
      "job": "資訊與行政管理專員",
      "description": "管理公司資訊與行政流程，協助同事釐清問題，維護資料與系統的安全。",
      "portrait": "selectYinghe",
      "available": false
    },
    {
      "id": "shuheng",
      "name": "葉書衡",
      "job": "作業與覆核專員",
      "description": "熟悉文件與交接流程，重視資料來源、版本一致性，以及每項作業的依據。",
      "portrait": "selectShuheng",
      "available": false
    }
  ]
};if(typeof module!=="undefined"&&module.exports)module.exports=data;else root.VN_STORY_SCENES=data;})(typeof globalThis!=="undefined"?globalThis:this);

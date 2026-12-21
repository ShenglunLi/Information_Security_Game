# 序幕與第一幕｜RWD 背景

[開啟裁切預覽](preview.html)｜[圖片清單](manifest.json)｜[生成提示詞](prompts/generation-prompts.md)

## 目前選用

| 場景 | 母圖 | 原始尺寸 | 建議位置 |
|---|---|---|---|
| 序幕｜清晨雨天車站 | [PNG](bg_prologue_station_rain_morning_v04.png) | 1254 × 1254 | center center |
| 第一幕｜上午辦公室 | [PNG](bg_act01_office_morning_v01.png) | 1254 × 1254 | center center |

兩張均為正方形、不透明背景，使用內建 image_gen 製作，日系漫畫背景搭配輕微水彩質感。每個場景共用一張母圖，由網頁依容器即時裁切，不拉伸圖片。

車站以使用者最後提供的月台照片為構圖依據：人在月台上沿軌道看向遠方，保留正確方向的架線、支柱及月台配置，轉為清晨雨天。此版取代先前隔窗看對面月台的草稿；原稿未覆寫。參考照片保存在 references/station_layout_reference.png。

## 裁切設定

`object-fit: cover; object-position: 50% 50%;`

正方形母圖以中央裁切時，顯示範圍如下（相對於完整母圖）：

| 顯示比例 | 水平保留範圍 | 垂直保留範圍 |
|---|---|---|
| 電腦 16:9 | 0–100% | 21.88–78.12% |
| 平板 4:3 | 0–100% | 12.5–87.5% |
| 手機 9:16 | 21.88–78.12% | 0–100% |
| 長螢幕手機 9:19.5 | 26.92–73.08% | 0–100% |

主要場景集中在中央，兩側與上下為可裁切延伸區。預覽頁可切換場景、人物與對話框；主圖另有中央構圖參考區，該線框不包含在圖片內。任意更極端比例仍須另行檢視裁切，不宣稱保留所有周邊細節。

## 套用範例

引入 [responsive-backgrounds.css](responsive-backgrounds.css)，容器尺寸由遊戲版面決定：

```html
<div class="vn-scene" style="height: 100svh;">
  <img class="vn-background"
       src="assets/backgrounds/bg_prologue_station_rain_morning_v04.png"
       alt="清晨雨天的車站月台" />
  <!-- 人物與對話框另外疊加，勿合併進背景圖。 -->
</div>
```

同一組樣式可用於辦公室圖片，也可改用 CSS background-size: cover; background-position: center。

## 尺寸說明

本批原始輸出為 1254 × 1254 PNG；這是實際尺寸，並非 2K 或 4K。以 1920 像素寬或高像素密度螢幕滿版呈現時會放大。此批未做插值放大，也未另存重複的電腦版、手機版裁切圖。


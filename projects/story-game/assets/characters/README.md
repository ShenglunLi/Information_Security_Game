# 立繪素材

角色目錄目前共 **27 張**：怡君 12 張、映禾 11 張、明達 1 張、書衡 1 張、知遠 1 張、榮昌 1 張。18 張非最新立繪圖片已移至備份，未刪除。參考圖另存於 prompts/references/，不計入立繪張數。

| 角色 | 最新圖片 | 索引 | 提示詞 |
|---|---|---|---|
| 陳怡君 | 12 張 | [清單](chen_yijun/README.md)／[總覽](chen_yijun/gallery.html) | [prompts](chen_yijun/prompts/README.md) |
| 許映禾 | 11 張 | [清單](xu_yinghe/README.md)／[總覽](xu_yinghe/gallery.html)／[manifest](xu_yinghe/manifest.json) | [prompts](xu_yinghe/prompts/README.md) |
| 周明達 | 1 張，固定動作與表情 | [清單](zhou_mingda/README.md)／[manifest](zhou_mingda/manifest.json) | [prompts](zhou_mingda/prompts/README.md) |
| 葉書衡 | 1 張，第一版，帶灰色紋理背景 | [清單](ye_shuheng/README.md)／[manifest](ye_shuheng/manifest.json) | [prompts](ye_shuheng/prompts/README.md) |
| 沈知遠 | 1 張，第一版，帶灰色紋理背景；手環位於角色左手腕 | [清單](shen_zhiyuan/README.md)／[manifest](shen_zhiyuan/manifest.json) | [prompts](shen_zhiyuan/prompts/README.md) |
| 陳榮昌 | 1 張，第一版，透明背景 | [清單](chen_rongchang/README.md)／[manifest](chen_rongchang/manifest.json) | [prompts](chen_rongchang/prompts/README.md)，原始提示詞待提供 |

## 固定目錄規則

- assets/characters/角色目錄/：只放該姿勢、表情目前最新的圖片，以及 README、manifest、預覽頁等索引。
- assets/characters/角色目錄/prompts/：集中保存該角色所有生成提示詞與歷史修正紀錄。
- assets/backgrounds/prompts/：背景生成提示詞。
- backup/characters/日期/角色目錄/：被取代的立繪圖片，保留原檔名。
- 搬移記錄保存於備份 inventory.json；提示詞搬移紀錄在 docs/progress/。

v2 序章至第二章使用怡君日常交談、映禾手持說明紙及日常交談、明達固定持杯，以及書衡、知遠 v02、榮昌的新立繪。實際載入路徑以 src/story-scenes.js 為準。其他姿勢保留供後續章節使用。


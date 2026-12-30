# 資安遊戲工作區

兩個子專案分開維護，原故事版暫時擱置，新版以快速情境挑戰為主。

| 子專案 | 路徑 | 狀態 |
|---|---|---|
| 資訊安全知多少 | [projects/security-quiz](projects/security-quiz/README.md) | v0.2：十題挑戰、選取後送出、完成後統一回饋與分享 |
| 雨停之前，請先確認 | [projects/story-game](projects/story-game/README.md) | 原 v3 完整保留，暫停內容修改 |

## 啟動

需要 Node.js 20 以上，不必安裝外部套件。

```powershell
npm start
```

開啟 [工作區入口](http://127.0.0.1:4173/)，再選擇要進入的版本：

- [資訊安全知多少](http://127.0.0.1:4173/projects/security-quiz/)
- [雨停之前，請先確認](http://127.0.0.1:4173/projects/story-game/)

也可分別啟動：

```powershell
npm run start:quiz
```

快速挑戰版獨立入口：[http://127.0.0.1:4174/](http://127.0.0.1:4174/)。

```powershell
npm run start:story
```

原故事版維持 4173。工作區入口與原故事版獨立服務使用相同預設連接埠，擇一啟動；同時開啟兩版可使用工作區入口，或故事版 4173 加快速版 4174。既有服務若尚未關閉，請在原終端機按 Ctrl+C 後再啟動，或另設 `$env:PORT`，不需要結束其他程序。

## 目錄

```text
projects/
  story-game/       原版程式、腳本、文件、封存、備份與美術素材
  security-quiz/    新版程式、題庫、樣式、文件與測試
docs/              工作區拆分紀錄與原版檔案校驗清單
tests/             工作區路由與原版保存檢查
scripts/           從各子專案目錄執行驗證的工作區腳本
server.mjs         工作區與快速版共用的靜態伺服器
index.html         兩版入口
```

原圖仍由 `projects/story-game/assets/` 保存，新版以相對路徑共用，不複製或改寫圖片。兩個子專案各有自己的 `package.json`、README 與規範；新版獨立服務使用根目錄伺服器，因此目前部署單位仍為這個工作區。部署細節見[新版說明](projects/security-quiz/README.md)。

## 進度與檢查

故事版的進度鍵與收藏鍵沒有變動；使用同一瀏覽器及原本的網站來源（協定、主機名稱、連接埠）即可沿用，不受網頁路徑搬移影響。不同來源不會共用瀏覽器儲存。

快速版另用 `security-knowledge-quiz.v1.progress`，不讀寫故事版紀錄。暱稱不保存，沒有帳號、追蹤或作答上傳。

```powershell
npm test
npm run test:quiz
npm run test:story
npm run sync:story
```

最後一項僅供未來恢復故事版編輯時使用，本次不重寫其產生檔。桌機、手機與實際操作由勝倫驗收，自動檢查不代替視覺與分享操作測試。

[拆分紀錄與接續入口](docs/2026-12-29-workspace.md)

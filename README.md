# 心情小島 Mood Island

🌏 線上試玩：https://leeyouyi.github.io/mood-island/

每天記下心裡的天氣，小島就會長出花草、蘑菇和貝殼。

## 目前進度

- ✅ 資料層與小島推算邏輯
- ✅ 首頁「我的小島」：SVG 小島、今日卡片、底部選單、路由
- ✅ 記錄頁：選天氣、留一句話、預告小島會長出什麼，存檔後回首頁
- ✅ 回顧月曆：切換月份、天氣統計、點日期看當天留言
- ✅ 呼吸角落：吸 4 秒、吐 6 秒，一分鐘練習，支援減少動態效果
- ✅ PWA：可安裝到手機主畫面、離線使用，有新版本時溫和地詢問要不要更新

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `src/features/mood/types.ts` | `MoodEntry` 型別、四種心情的顯示設定 `MOOD_META` |
| `src/features/island/rules.ts` | 心情 → 長出的東西、各自出現的區域 |
| `src/features/island/buildIsland.ts` | 純函式：從紀錄推算小島 |
| `src/lib/seededRandom.ts` | 用日期當 seed 的亂數，小島每次打開都長一樣 |
| `src/lib/date.ts` | 本地日期 key、月份範圍 |
| `src/db/index.ts` | Dexie（IndexedDB）schema |
| `src/db/moodRepo.ts` | Repository：元件只透過它存取資料 |
| `src/features/mood/hooks.ts` | `useAllEntries`、`useTodayEntry`（Dexie `useLiveQuery`，資料一變就自動更新） |
| `src/features/island/IslandScene.tsx` | 純展示的 SVG 小島，只吃 `items` |
| `src/pages/IslandPage.tsx` | 首頁：組合 hooks 和展示元件 |
| `src/pages/record/RecordForm.tsx` | 純表單：天氣單選（radiogroup，支援方向鍵）、留言、字數提示 |
| `src/pages/RecordPage.tsx` | 記錄頁：接 `useTodayEntry` 和 `moodRepo`，記過就帶入「改一下」 |
| `src/features/mood/MoodIcon.tsx` | 四種天氣的 SVG 圖示 |
| `src/features/calendar/calendar.ts` | 純函式：月曆格子、切換月份、天氣統計 |
| `src/pages/ReviewPage.tsx` | 回顧頁：`MoodCalendar`、`MoodSummary`、`DayDetailCard` |
| `src/features/breathing/breathing.ts` | 純函式：經過時間 → 吸氣/吐氣、剩幾秒、圓圈大小 |
| `src/features/breathing/useBreathing.ts` | rAF 計時 hook（可注入時鐘，好測試）、`usePrefersReducedMotion` |
| `src/pages/BreathePage.tsx` | 呼吸角落頁 |
| `src/features/pwa/` | `PwaPrompt` 註冊 service worker，`UpdateToast` 顯示更新／可離線提示 |
| `public/*.png` | App 圖示（一般、maskable、Apple） |
| `src/db/seedDemo.ts` | 開發用示範資料（只在 `npm run dev` 出現按鈕） |

## 指令

```bash
npm install
npm run dev       # http://localhost:5173，首頁有「載入示範資料」按鈕
npm run build     # 輸出到 dist/，可直接放 GitHub Pages
npm test          # 執行單元測試（Vitest + fake-indexeddb）
npm run typecheck
```

## 部署

推到 `main` 會自動跑測試、建置，再部署到 GitHub Pages（`.github/workflows/deploy.yml`）。
資料只存在瀏覽器的 IndexedDB，不會上傳到任何地方。

## 設計決策

1. **只存原始紀錄，小島用推算的**：調整長法時，舊資料直接套用新規則。
2. **一天一筆，日期當 id**：重記直接覆蓋，保留 `createdAt`。
3. **日期一律用本地時間**：避免 `toISOString()` 在台灣早上 8 點前算成前一天。
4. **Repository 模式**：`createMoodRepo(db, now)` 注入資料庫和時鐘，好測試，之後換成後端 API 也不用改元件。
5. **展示元件和資料分開**：`IslandScene` 不碰資料庫，`IslandPage` 負責接 hooks，測試時直接餵假資料。
6. **HashRouter**：GitHub Pages 沒有後端可以把每個路徑導回 index.html。
7. **記錄頁的無障礙**：天氣選項用 WAI-ARIA radiogroup，Tab 進入、方向鍵切換；預告文字用 `aria-live` 讀出。
8. **回顧月曆的鍵盤操作**：只有選中的日期能 Tab 進入，左右移一天、上下移一週，不會移到未來。
9. **呼吸計時不會漂移**：每一幀都用「現在 − 開始時間」重算，切到背景再回來會直接跳到正確階段；減少動態效果時圓圈不縮放，只換文字。
10. **PWA 用 prompt 模式**：有新版本時先問「要更新嗎？」，不會在使用者寫到一半時自動重新整理；Google Fonts 也會快取，離線時字體一樣。
11. **溫柔的錯誤訊息**：存檔失敗只說「再試一次就好」，不責怪使用者。
12. **無障礙**：SVG 有 `role="img"` 和動態描述（例如「向日葵 8、草地 9」），雲朵動畫遵守 `prefers-reduced-motion`。

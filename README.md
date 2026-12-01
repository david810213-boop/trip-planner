# 旅行共用 App（Trip Planner）

給朋友一起出國用的手機網頁 App：一個人建立旅程、分享連結，全團的行程、記帳分帳、口袋清單、留言板即時同步。內建**釜山**資料包（推薦清單、韓國退稅、刷卡攻略、入境須知、緊急電話），其他城市也能用。

👉 使用教學：[guide/](guide/)

## 功能

| 分頁 | 功能 |
|---|---|
| 行程 | 依天數自動產生每日分頁、依時間排序、當日天氣（16 天內預報，更早顯示去年同日）、地圖（韓國用 Naver Map）、預約連結 |
| 航班退稅 | 去回程航班、入境須知、在地小提醒、退稅方式與機場位置、級距表、出境檢查清單 |
| 記帳 | 每筆可選當地貨幣或台幣、勾選分攤成員、自動算出「誰該給誰多少台幣」（最少轉帳次數）、一鍵抓最新匯率 |
| 口袋清單 | 內建推薦＋自己新增、♥ 收藏、「排進行程」直接加到某一天、全團購物清單、刷卡攻略 |
| 成員・留言 | 便利貼留言板（可置頂、新留言紅點）、成員護照資料與 QR 截圖（離線可看）、緊急電話 |

其他：離線快取（沒網路也能看、連線後自動上傳）、字體大小三段切換。

## 架設（第一次，約 10 分鐘）

### 1. 建立 Firebase 專案
1. 到 [Firebase Console](https://console.firebase.google.com/) →「新增專案」，名稱隨意（例：`trip-planner`），Google Analytics 可關閉。
2. 左側 **Build → Authentication** → 開始使用 →「登入方式」啟用 **匿名（Anonymous）**。
3. 左側 **Build → Firestore Database** → 建立資料庫 → 位置選 `asia-east1`（台灣）→ 以**正式版模式**建立。
4. Firestore →「規則」分頁，把本專案的 [`firestore.rules`](firestore.rules) 全部貼上 →「發布」。
5. 專案設定（齒輪）→「一般」→ 最下方「你的應用程式」按 `</>` 新增網頁應用程式 → 複製 `firebaseConfig`。

### 2. 貼上設定
打開 `index.html`，搜尋 `PASTE_YOUR_API_KEY`，把整段 `firebaseConfig` 換成剛剛複製的內容。

### 3. 開啟 GitHub Pages
Repo → Settings → Pages → Source 選 **Deploy from a branch**，Branch 選 `main` / `(root)` → Save。約 1 分鐘後網址會出現在同一頁。

> Firebase 前端設定本來就是公開的，資料由 `firestore.rules` 保護：只有拿到房號、加入旅程的人能讀寫。

## 新增目的地

所有城市資料都在 [`destinations.js`](destinations.js)。複製 `busan` 整段、改成新城市即可；沒有的區塊（`tax`、`cards`、`entry`…）直接刪掉，畫面會自動隱藏。

```js
tokyo: {
  name: '東京', country: '日本', flag: '🇯🇵',
  lat: 35.68, lon: 139.76, tz: 'Asia/Tokyo',
  currency: { code: 'JPY', symbol: '¥', name: '日圓', rate: 0.21 },
  map: 'google',          // 'naver' 會改開 Naver Map
  checkedAt: '2026/12/02',
  recs: [ { id: 'tk_f01', cat: 'food', name: '…', local: '…', area: '…', desc: '…' } ]
}
```

`recs` 的 `id` 不要和其他城市重複（收藏是用 id 記錄的）；`cat` 可用 `food`、`cafe`、`spot`、`shop`。

## 資料結構（Firestore）

```
rooms/{房號}
  trip: { title, dest, city, lat, lon, tz, startDate, days, currency, flights }
  exchangeRate
  access/{uid}      加入過的人（規則用來判斷是不是成員）
  members/ spots/ expenses/ foods/ favorites/ shopping/ notes/ qr/
```

## 注意

- 推薦清單、退稅、刷卡、入境資料都有標查證日期，出發前請再確認最新公告。
- 刷卡優惠多半要登錄、有名額和上限，以各銀行公告為準。
- 技術：單一 HTML（Tailwind CDN、Font Awesome）、Firebase Auth 匿名登入＋Firestore 即時同步、Open-Meteo 天氣、open.er-api.com 匯率。

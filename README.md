# 國文學習網

| 路徑 | 內容 |
|---|---|
| `junior/` | 國中版 基礎版（二上第 7 到 10 課） |
| `junior/adv/` | 國中版 進階版（一般、挑戰）。手寫辨識的 hw 檔共用上一層的，兩版要一起更新 |
| `elementary/` | 國小版。`index.html` 是選課頁，每課一個資料夾（`4a12` 四上第 12 課、`5a12` 五上第 12 課），裡面有 `basic.html` 基礎版和 `adv.html` 進階版 |
| `search.js` | 關鍵字搜尋框，各版共用。國中版的搜尋內容寫在各自的 `app.js`；國小版在 `elementary/find.js`，第一次搜尋時才讀各課的 `lesson.js`、`read.js` 和進階版的 `bank.js`，新增課程只要加進 `elementary/index.html` 的 LESSONS 就搜尋得到 |
| `firestore-chinese.rules` | 要加進 Firestore 的一段規則。Firebase 專案和其他網站共用，只能加這一段，不要整份覆蓋 |

分頁小圖示：國中版「文」在 `junior/icon/`，國小版「語」在 `elementary/icon/`。國小版新增課程頁面時，`<head>` 要一起放那三行圖示連結。

用 Google 帳號登入，練習紀錄存在 Firestore `chineseRecords/{uid}`，只有本人能讀寫。

iPhone、iPad 登入會在同一頁前往 Google 再回來（其他裝置用彈出視窗），所以 `https://kuohappiness.github.io/chinese-learning/` 要登記在 Google Cloud「OAuth 2.0 用戶端」的「已授權的重新導向 URI」。
國中、國小共用這一個網址，由最上層的 `index.html` 轉回原本的頁面。

手寫辨識使用的資料集採 CC BY-NC-SA 4.0，僅供非商業使用，來源標示在網頁的「給家長」。標準筆畫資料的授權見 `junior/ARPHICPL.txt`。課文內容的著作權屬於原出版社及作者，僅供學生個人學習使用。

國小版的筆順資料出自教育部《國字標準字體筆順學習網》，CC BY-NC-ND 3.0 TW，僅供非商業使用；筆順動畫使用 Hanzi Writer（MIT）。

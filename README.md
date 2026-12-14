# 今天吃什麼？師大附近 30 家美食（第二版）

## 如何使用
下載 ZIP、解壓縮，雙擊 `index.html` 即可用 Chrome/Edge 開啟。**不用安裝 Live Server**。同一資料夾需有 `index.html`、`style.css`、`script.js`。

## 已完成
- 30 家師大校本部、師大夜市、台電大樓站周邊的真實店家名稱及其地址（公開資料參照）；依料理類型、預算與距離篩選
- 隨機抽選、重抽、收藏／移除收藏
- 顯示地址，並提供 Google 地圖搜尋連結；手機版顯示

## 必須知道
- **價格**：每人估計入門花費，並非查證後的店家正式價格；如有想吃的店家，請確認菜單。
- **距離**：以師大校本部為參考的**粗略示意值**，非 GPS、步行路線或地圖測距。進入正式版之前應串接地圖 API 得到實際距離。
- **營業狀態**：沒有即時查詢，各店可能搬遷、改名或歇業，請以地圖及店家資訊為準。
- 這是課程前端原型，並非 SQL/雲端資料庫。資料是 `script.js` 裡的 `restaurants` 陣列；收藏存在使用者瀏覽器本機 localStorage。

## 公開參考資料（資料蒐集：2026-12-14）
- https://tw.trip.com/blog/shida-night-market
- https://ihappy.tw/plan/normal-university-night-market
- https://gofunit.com/師大美食師大夜市必吃/
- https://kenalice.tw/blog/post/mrt-kuting
- 另外交叉參考公開地點搜尋結果；提供地圖連結供使用者自行再次確認。

## 如何自己修改一家店
在 `script.js` 最上面的 `restaurants` 陣列中，每筆資料包含 `id`、`name`、`category`、`price`、`distance`、`emoji`、`address`。`price` 是每人預估花費，`distance` 是公里數；修改後儲存再刷新網頁即可。

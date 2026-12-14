[README.md](https://github.com/user-attachments/files/36309427/README.md)
# 今天吃什麼？師大美食 v3.0

這版包含原有 30 家 + 新增 100 家（師大、古亭、台電大樓、公館）共 130 筆資料。

新增餐廳的真實營業狀況、價格、交通距離並未逐一驗證；因此新增資料 `price`、`distance` 為 `null`。當使用者設定預算或距離上限時，未知值店家會被排除，避免冒充符合條件。預設為不限預算、不限距離，以便抽到新增店家。

網站採純前端 JavaScript 陣列，尚非伺服器資料庫。更新 GitHub Pages 時，請將 `index.html`、`style.css`、`script.js` 直接上傳至 `main` 根目錄。

參考資料：
- 臺北市商圈消費券合作店家名單：https://www-ws.gov.taipei/001/Upload/409/relfile/10162/9492232/b748dd21-6e8e-4c34-84ff-c67692aae2ac.pdf
- 公館美食整理：https://dpmm2021.pixnet.net/blog/posts/16053460712
- 師大古亭美食：https://kenalice.tw/blog/post/mrt-kuting
- 師大夜市排名：https://ihappy.tw/plan/normal-university-night-market
- 公館美食：https://kenalice.tw/blog/post/43569784

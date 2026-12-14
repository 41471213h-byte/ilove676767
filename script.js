const restaurants = [
  {
    "id": 1,
    "name": "師園鹽酥雞師大店",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍗",
    "address": "台北市大安區師大路39巷14號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "蒜味鹽酥雞",
    "menuSource": "https://chill.juksy.com/article/120736",
    "note": ""
  },
  {
    "id": 2,
    "name": "錢都日式涮涮鍋師大店",
    "category": "火鍋",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍲",
    "address": "台北市大安區羅斯福路三段95號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "涮涮鍋",
    "menuSource": "https://tw.openrice.com/zh-tw/taipei/r-%E9%8C%A2%E9%83%BD%E6%B6%AE%E6%B6%AE%E9%8D%8B-%E5%B8%AB%E5%A4%A7%E5%BA%97-%E5%A4%A7%E5%AE%89%E5%8D%80-%E5%8F%B0%E7%81%A3%E6%96%99%E7%90%86-%E5%85%B6%E4%BB%96%E7%81%AB%E9%8D%8B-r245532",
    "note": ""
  },
  {
    "id": 3,
    "name": "大狗麵線師大店",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區師大路137號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 4,
    "name": "貳樓 師大店",
    "category": "美式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🥞",
    "address": "台北市大安區師大路24號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "早午餐、漢堡",
    "menuSource": "https://www.secondfloorcafe.com/",
    "note": ""
  },
  {
    "id": 5,
    "name": "焦糖楓 師大直營店",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍢",
    "address": "台北市大安區師大路63號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "烤串",
    "menuSource": "https://ifoodie.tw/explore/%E5%8F%B0%E5%8C%97%E5%B8%82/list/%E5%8F%B0%E5%8C%97%20%E5%B8%AB%E5%A4%A7%20%E5%A4%9C%E5%B8%82%20%E5%AE%B5%E5%A4%9C%20%E5%A4%96%E9%80%81%20%E5%A4%96%E7%87%B4%20%E6%B4%BE%E5%B0%8D%E9%A4%90%E9%BB%9E%20%E8%8C%B6%E9%BB%9E",
    "note": ""
  },
  {
    "id": 6,
    "name": "銀兔湯咖哩 師大本店",
    "category": "日式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍛",
    "address": "台北市大安區浦城街13巷4號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "漢堡排湯咖哩、嫩雞湯咖哩",
    "menuSource": "https://gintogroup.com/about.html",
    "note": "店名／分店資訊仍請到店前確認"
  },
  {
    "id": 7,
    "name": "職人鐵板燒",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🥩",
    "address": "台北市大安區師大路58號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 8,
    "name": "師大雞肉飯專門店",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路59巷4號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 9,
    "name": "13 Burger",
    "category": "美式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區師大路49巷13號1樓",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "漢堡",
    "menuSource": "https://ifoodie.tw/post/6a83d53eeb74c4c0d5869034",
    "note": ""
  },
  {
    "id": 10,
    "name": "古早茶坊",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區龍泉街40號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": null,
    "menuSource": "https://www.easycard.com.tw/_upload/files/school092024.pdf",
    "note": ""
  },
  {
    "id": 11,
    "name": "Curry Lab. Tokyo 師大店",
    "category": "日式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍛",
    "address": "台北市大安區泰順街40巷2號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 12,
    "name": "新天堂義大利廚房",
    "category": "義式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍝",
    "address": "台北市大安區師大路59巷8號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 13,
    "name": "好呷拉麵 師大",
    "category": "日式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區師大路49巷12-1號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "豚骨拉麵",
    "menuSource": "https://www.hochia203.com/article-Information.html",
    "note": ""
  },
  {
    "id": 14,
    "name": "雲鼎阿二麻辣食堂 師大店",
    "category": "火鍋",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🌶️",
    "address": "台北市大安區師大路55號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 15,
    "name": "郁川軒拉麵",
    "category": "日式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區師大路49巷6號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 16,
    "name": "Maryjane Pizza 師大店",
    "category": "義式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍕",
    "address": "台北市大安區浦城街33-9號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "手工披薩",
    "menuSource": "https://www.maryjanepizza.com/location/",
    "note": ""
  },
  {
    "id": 17,
    "name": "EATPIZZA 易披薩",
    "category": "義式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍕",
    "address": "台北市大安區師大路65號1樓",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "披薩",
    "menuSource": "https://www.eatpizza.com.tw/store",
    "note": ""
  },
  {
    "id": 18,
    "name": "洋芋屋",
    "category": "美式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🥔",
    "address": "台北市大安區雲和街93號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 19,
    "name": "軒軒滷味",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🥢",
    "address": "台北市大安區龍泉街46號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 20,
    "name": "牛老大牛肉麵",
    "category": "中式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🥟",
    "address": "台北市大安區龍泉街19-2號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "牛肉麵",
    "menuSource": "https://cpok.tw/21110",
    "note": ""
  },
  {
    "id": 21,
    "name": "台南鱔魚意麵",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路45號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "鱔魚意麵（店家主打品項）",
    "menuSource": "https://ifoodie.tw/restaurant/55a602f2c03a102ec1415ece-%E5%8F%B0%E5%8D%97%E9%B1%94%E9%AD%9A%E6%84%8F%E9%BA%B5",
    "note": "舊資料誤寫「台南鮮魚意麵」，已更正"
  },
  {
    "id": 22,
    "name": "龍泉居",
    "category": "中式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🥟",
    "address": "台北市大安區龍泉街23號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": null,
    "menuSource": "https://cpok.tw/21110",
    "note": ""
  },
  {
    "id": 23,
    "name": "大台北平價滷味",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街54號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 24,
    "name": "師大第一腿",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街31號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 25,
    "name": "許記生煎包",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街19號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "生煎包；注意曾搬店",
    "menuSource": "https://tw.trip.com/blog/shida-night-market",
    "note": "曾搬遷，地址應再確認"
  },
  {
    "id": 26,
    "name": "冰火菠蘿油師大店",
    "category": "甜點",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍰",
    "address": "台北市大安區龍泉街19-1號",
    "verified": "名稱／地址待核對",
    "mustTry": "冰火菠蘿油（依店名，非已驗證必點排名）",
    "menuSource": null,
    "note": "暫以舊資料「好好味冰火菠蘿油」地址作參考，店名需核對"
  },
  {
    "id": 27,
    "name": "雞房重地脆皮鹽水雞",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路39巷19號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 28,
    "name": "燈籠滷味創始店",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路49巷9號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "燈籠滷味",
    "menuSource": "https://tw.trip.com/blog/shida-night-market",
    "note": ""
  },
  {
    "id": 29,
    "name": "駱味沙威瑪",
    "category": "東南亞",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍛",
    "address": "台北市大安區師大路39巷19號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 30,
    "name": "木木口茶果飲",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路45-2號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": "地址與一番茶／迷客夏歷史資料可能衝突，待確認"
  },
  {
    "id": 31,
    "name": "大學口胡椒餅",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路126巷1-1號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 32,
    "name": "Vinovino cafe",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路80巷2號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 33,
    "name": "靠近",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": null,
    "verified": "待確認店家身分",
    "mustTry": null,
    "menuSource": null,
    "note": "尚無法辨識具體店家，需補全稱或地址"
  },
  {
    "id": 34,
    "name": "難吃",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路125號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": null,
    "menuSource": "https://www.fonfood.com/store/2482122",
    "note": ""
  },
  {
    "id": 35,
    "name": "茶士丁尼",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路樂學智樓",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": "先前地址只寫校內建築，缺乏正式門牌"
  },
  {
    "id": 36,
    "name": "迷客夏 臺北師大店",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路45-2號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "鮮奶茶系列",
    "menuSource": "https://sipspot.wisplu.com.tw/nearby/%E5%B8%AB%E5%A4%A7%E5%A4%9C%E5%B8%82/",
    "note": "原輸入「迷克夏」已改為品牌正式寫法"
  },
  {
    "id": 37,
    "name": "一番茶 師大店",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路45-2號",
    "verified": "名稱／地址待核對",
    "mustTry": "穀蕎麥茶（公開菜單品項）",
    "menuSource": null,
    "note": "地點資料與迷客夏地址重疊，請核對目前店址"
  },
  {
    "id": 38,
    "name": "天下佈武",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路50號1樓",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "日月潭紅茶",
    "menuSource": "https://upssmile.com/265104/tianxiabuwu-shida",
    "note": ""
  },
  {
    "id": 39,
    "name": "季緣 師大店",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路141號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": "原資料誤寫沏源，已核對品牌為季緣"
  },
  {
    "id": 40,
    "name": "牧方 師大店",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路143號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "牧方麥茶（之前整理參考價 NT$55）",
    "menuSource": "https://www.moocubed.com/post/%E7%89%A7%E6%96%B9-%E8%99%9F%E5%BA%97%E8%A9%A6%E7%87%9F%E9%81%8B~~",
    "note": ""
  },
  {
    "id": 41,
    "name": "義肥義大利麵",
    "category": "義式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍝",
    "address": "台北市大安區龍泉街49巷10號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 42,
    "name": "一起吃雞蛋糕",
    "category": "甜點",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍰",
    "address": "台北市大安區龍泉街19-2號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 43,
    "name": "薩莉亞 師範大學店",
    "category": "義式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍝",
    "address": "台北市大安區和平東路一段129-1號",
    "verified": "名稱／地址待核對",
    "mustTry": null,
    "menuSource": null,
    "note": ""
  },
  {
    "id": 44,
    "name": "漢堡王 新師大店",
    "category": "美式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區師大路86巷1號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "華堡（品牌經典品項，非該分店熱銷榜）",
    "menuSource": "https://tanji.104.com.tw/job/2f6d9358-265e-4911-8d3d-7459e8b4ec09",
    "note": ""
  },
  {
    "id": 45,
    "name": "龍泉深海鮮魚湯",
    "category": "台式",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路117巷7號",
    "verified": "找到部分公開資料（未確認仍營業）",
    "mustTry": "魚湯、蚵仔粥",
    "menuSource": "https://bunnyann.tw/teachers-eat/",
    "note": ""
  },
  {
    "id": 46,
    "name": "沐町",
    "category": "飲品",
    "price": null,
    "priceType": "未確認價格（不適用預算篩選）",
    "distance": null,
    "emoji": "🧋",
    "address": null,
    "verified": "待確認店家身分",
    "mustTry": null,
    "menuSource": null,
    "note": "名稱可能有異體／同名店，尚無法定位，待確認"
  }
];

const form = document.querySelector('#filter-form');
const resultElement = document.querySelector('#result');
const matchCount = document.querySelector('#match-count');
const rerollButton = document.querySelector('#reroll');
const favoriteButton = document.querySelector('#favorite');
const favoritesList = document.querySelector('#favorites-list');
const favCount = document.querySelector('#fav-count');
const STORAGE_KEY = 'what-to-eat-favorites-v2';
let currentRestaurant = null;
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(id => Number.isInteger(id) && restaurants.some(r => r.id === id)) : [];
  } catch { return []; }
}
function saveFavorites() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)); }
  catch { matchCount.textContent = '目前瀏覽器無法儲存收藏資料。'; }
}
function getMatches() {
  const budget = Number(document.querySelector('#budget').value);
  const category = document.querySelector('#category').value;
  const distance = Number(document.querySelector('#distance').value);
  return restaurants.filter(r =>
    r.verified !== '待確認店家身分' &&
    (budget === 0 || (r.price !== null && r.price <= budget)) &&
    (category === 'all' || r.category === category) &&
    (distance === 0 || (r.distance !== null && r.distance <= distance))
  );
}
function updateMatchCount() {
  const count = getMatches().length;
  matchCount.textContent = `目前有 ${count} 家符合條件的餐廳（共收錄 ${restaurants.length} 家）`;
}
function drawRestaurant() {
  const matches = getMatches();
  if (matches.length === 0) {
    currentRestaurant = null;
    resultElement.innerHTML = '<div class="empty-icon">🔎</div><h3>找不到符合條件的餐廳</h3><p>試著提高預算、放寬距離，或更換料理類型。</p>';
    rerollButton.disabled = true;
    favoriteButton.disabled = true;
    return;
  }
  // 有多家時盡量避開連續抽到同一家；不影響單次候選集合公平性。
  const pool = matches.length > 1 ? matches.filter(r => r.id !== currentRestaurant?.id) : matches;
  currentRestaurant = pool[Math.floor(Math.random() * pool.length)];
  const r = currentRestaurant;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.name + ' ' + (r.address || '台北市'))}`;
  resultElement.replaceChildren();
  const icon = document.createElement('div'); icon.className = 'food-emoji'; icon.textContent = r.emoji;
  const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = '今日幸運推薦';
  const title = document.createElement('h3'); title.textContent = r.name;
  const kind = document.createElement('p'); kind.textContent = `${r.category}・${r.verified || "未查核"}`;
  const address = document.createElement('p'); address.className = 'restaurant-address'; address.textContent = r.address || '地址待確認，請以 Google 地圖為準';
  const stats = document.createElement('div'); stats.className = 'stats';
  const price = document.createElement('span'); price.className = 'stat'; price.textContent = r.price === null ? `💰 價格待確認` : `💰 NT$ ${r.price}（${r.priceType}）`;
  const distance = document.createElement('span'); distance.className = 'stat'; distance.textContent = r.distance === null ? `📍 距離待確認` : `📍 約 ${r.distance.toFixed(1)} 公里`;
  stats.append(price, distance);
  const link = document.createElement('a'); link.className = 'map-link'; link.href = mapUrl; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = '在 Google 地圖查詢店家 ↗';
  const tip = document.createElement('p'); tip.className='must-try';
  tip.textContent = r.mustTry ? `🍴 網路推薦／熱門品項：${r.mustTry}` : '🍴 必點品項尚未查證，可點下面搜尋菜單';
  const sourceLink = document.createElement('a'); sourceLink.className='map-link';
  sourceLink.href = r.menuSource || `https://www.google.com/search?q=${encodeURIComponent(r.name + ' 菜單 推薦 價格 2026')}`;
  sourceLink.target='_blank';sourceLink.rel='noopener noreferrer';
  sourceLink.textContent = r.menuSource ? '查看菜單／推薦資料來源 ↗' : '搜尋最新菜單與必點品項 ↗';
  const quality = document.createElement('p'); quality.className='quality-note';
  quality.textContent = '營業時間及門市價格會變動，出發前請再確認。';
  resultElement.append(icon,tag,title,kind,address,stats,tip,link,sourceLink,quality);
  if (r.note) { const note=document.createElement('p'); note.className='quality-note'; note.textContent='資料註記：'+r.note; resultElement.append(note); }
  rerollButton.disabled = matches.length < 2;
  favoriteButton.disabled = false;
  updateFavoriteButton();
}
function updateFavoriteButton() {
  const selected = currentRestaurant && favorites.includes(currentRestaurant.id);
  favoriteButton.textContent = selected ? '♥ 已收藏（點擊取消）' : '♡ 加入收藏';
  favoriteButton.setAttribute('aria-pressed', String(Boolean(selected)));
}
function renderFavorites() {
  const items = favorites.map(id => restaurants.find(r => r.id === id)).filter(Boolean);
  favCount.textContent = String(items.length);
  favoritesList.replaceChildren();
  if (!items.length) {
    const empty = document.createElement('p'); empty.className = 'hint'; empty.textContent = '還沒有收藏的餐廳。'; favoritesList.append(empty); return;
  }
  for (const r of items) {
    const item = document.createElement('div'); item.className = 'favorite-item';
    const emoji = document.createElement('span'); emoji.className = 'emoji'; emoji.textContent = r.emoji;
    const details = document.createElement('div'); details.className = 'details';
    const name = document.createElement('strong'); name.textContent = r.name;
    const info = document.createElement('small'); info.textContent = `${r.category}・${r.price === null ? "價格待確認" : `NT$ ${r.price}（${r.priceType}）`}`;
    details.append(name, info);
    const remove = document.createElement('button'); remove.className = 'remove'; remove.type = 'button'; remove.textContent = '移除';
    remove.setAttribute('aria-label', `移除 ${r.name}`);
    remove.addEventListener('click', () => { favorites = favorites.filter(id => id !== r.id); saveFavorites(); renderFavorites(); updateFavoriteButton(); });
    item.append(emoji, details, remove); favoritesList.append(item);
  }
}
form.addEventListener('submit', event => { event.preventDefault(); drawRestaurant(); });
form.querySelectorAll('select, input').forEach(select => select.addEventListener('change', () => { updateMatchCount(); currentRestaurant = null; rerollButton.disabled = true; favoriteButton.disabled = true; resultElement.innerHTML = '<div class="empty-icon">🍽️</div><h3>條件已更新</h3><p>按下「幫我抽一家」，查看新的推薦結果。</p>'; }));
rerollButton.addEventListener('click', drawRestaurant);
favoriteButton.addEventListener('click', () => {
  if (!currentRestaurant) return;
  const id = currentRestaurant.id;
  favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
  saveFavorites(); renderFavorites(); updateFavoriteButton();
});
updateMatchCount(); renderFavorites();

// 可瀏覽完整指定名單，也可依關鍵字查詢。
const directoryInput = document.querySelector('#shop-search');
const directoryList = document.querySelector('#shop-directory');
const directoryTotal = document.querySelector('#directory-total');
function renderDirectory() {
  const q = directoryInput.value.trim().toLocaleLowerCase('zh-TW');
  const filtered = restaurants.filter(r => (r.name + ' ' + r.category + ' ' + (r.address||'')).toLocaleLowerCase('zh-TW').includes(q));
  directoryTotal.textContent = `${filtered.length} / ${restaurants.length} 家`;
  directoryList.replaceChildren();
  for(const r of filtered){
    const card=document.createElement('article'); card.className='shop-card';
    const head=document.createElement('strong'); head.textContent=`${r.emoji} ${r.name}`;
    const details=document.createElement('small');details.textContent=`${r.category} · ${r.address||'地址待核對'} · ${r.verified}`;
    const actions=document.createElement('div'); actions.className='shop-links';
    const link=document.createElement('a');link.target='_blank';link.rel='noopener noreferrer';link.href=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.name+' 師大 台北')}`;link.textContent='查地圖 ↗';
    const menu=document.createElement('a');menu.target='_blank';menu.rel='noopener noreferrer';menu.href=r.menuSource||`https://www.google.com/search?q=${encodeURIComponent(r.name+' 師大 菜單 價格')}`;menu.textContent='查菜單 ↗';
    actions.append(link,menu);card.append(head,details,actions);directoryList.append(card);
  }
}
directoryInput.addEventListener('input',renderDirectory);
renderDirectory();

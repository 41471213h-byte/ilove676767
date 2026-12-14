const restaurants = [
  {
    "id": 101,
    "name": "師園鹽酥雞 本店",
    "category": "台式",
    "price": 120,
    "distance": 0.45,
    "emoji": "🍗",
    "address": "台北市大安區師大路39巷14號"
  },
  {
    "id": 102,
    "name": "印渡風情印度餐廳 師大店",
    "category": "印度",
    "price": 300,
    "distance": 0.8,
    "emoji": "🍛",
    "address": "台北市大安區浦城街13巷26號"
  },
  {
    "id": 103,
    "name": "錢都日式涮涮鍋 台北師大店",
    "category": "火鍋",
    "price": 300,
    "distance": 1.1,
    "emoji": "🍲",
    "address": "台北市大安區羅斯福路三段95號"
  },
  {
    "id": 104,
    "name": "大狗麵線 師大店",
    "category": "台式",
    "price": 85,
    "distance": 1.1,
    "emoji": "🍜",
    "address": "台北市大安區師大路137號"
  },
  {
    "id": 105,
    "name": "貳樓 師大店",
    "category": "美式",
    "price": 350,
    "distance": 0.3,
    "emoji": "🥞",
    "address": "台北市大安區師大路24號"
  },
  {
    "id": 106,
    "name": "焦糖楓 師大直營店",
    "category": "台式",
    "price": 130,
    "distance": 0.55,
    "emoji": "🍢",
    "address": "台北市大安區師大路63號"
  },
  {
    "id": 107,
    "name": "銀兔湯咖哩 師大本店",
    "category": "日式",
    "price": 300,
    "distance": 0.8,
    "emoji": "🍛",
    "address": "台北市大安區浦城街13巷4號"
  },
  {
    "id": 108,
    "name": "職人鐵板燒",
    "category": "台式",
    "price": 260,
    "distance": 0.65,
    "emoji": "🥩",
    "address": "台北市大安區師大路58號"
  },
  {
    "id": 109,
    "name": "師大雞肉飯專門店",
    "category": "台式",
    "price": 140,
    "distance": 0.7,
    "emoji": "🍚",
    "address": "台北市大安區師大路59巷4號"
  },
  {
    "id": 110,
    "name": "13 Burger",
    "category": "美式",
    "price": 250,
    "distance": 0.55,
    "emoji": "🍔",
    "address": "台北市大安區師大路49巷13號1樓"
  },
  {
    "id": 111,
    "name": "古早茶坊",
    "category": "飲品",
    "price": 75,
    "distance": 0.5,
    "emoji": "🧋",
    "address": "台北市大安區龍泉街40號"
  },
  {
    "id": 112,
    "name": "Curry Lab. Tokyo 師大店",
    "category": "日式",
    "price": 230,
    "distance": 0.9,
    "emoji": "🍛",
    "address": "台北市大安區泰順街40巷2號"
  },
  {
    "id": 113,
    "name": "PAPA RESTAURANT",
    "category": "義式",
    "price": 220,
    "distance": 0.9,
    "emoji": "🍝",
    "address": "台北市大安區師大路80巷1-1號"
  },
  {
    "id": 114,
    "name": "三六食府",
    "category": "中式",
    "price": 500,
    "distance": 1.0,
    "emoji": "🥢",
    "address": "台北市大安區師大路92巷13號"
  },
  {
    "id": 115,
    "name": "新天堂義大利廚房",
    "category": "義式",
    "price": 230,
    "distance": 0.7,
    "emoji": "🍝",
    "address": "台北市大安區師大路59巷8號"
  },
  {
    "id": 116,
    "name": "雲鼎阿二麻辣食堂 師大店",
    "category": "火鍋",
    "price": 200,
    "distance": 0.55,
    "emoji": "🌶️",
    "address": "台北市大安區師大路55號"
  },
  {
    "id": 117,
    "name": "Loco 吉拿棒",
    "category": "甜點",
    "price": 100,
    "distance": 0.55,
    "emoji": "🍩",
    "address": "台北市大安區師大路49巷3-1號"
  },
  {
    "id": 118,
    "name": "好呷拉麵 師大",
    "category": "日式",
    "price": 190,
    "distance": 0.55,
    "emoji": "🍜",
    "address": "台北市大安區師大路49巷12-1號"
  },
  {
    "id": 119,
    "name": "郁川軒拉麵",
    "category": "日式",
    "price": 240,
    "distance": 0.55,
    "emoji": "🍜",
    "address": "台北市大安區師大路49巷6號"
  },
  {
    "id": 120,
    "name": "喬一喬韓食 師大店",
    "category": "韓式",
    "price": 250,
    "distance": 0.7,
    "emoji": "🥘",
    "address": "台北市大安區師大路59巷9號1樓"
  },
  {
    "id": 121,
    "name": "Maryjane Pizza 師大店",
    "category": "義式",
    "price": 280,
    "distance": 0.85,
    "emoji": "🍕",
    "address": "台北市大安區浦城街33-9號"
  },
  {
    "id": 122,
    "name": "EATPIZZA 易披薩 師大店",
    "category": "義式",
    "price": 180,
    "distance": 0.55,
    "emoji": "🍕",
    "address": "台北市大安區師大路65號1樓"
  },
  {
    "id": 123,
    "name": "麗江南洋風味麵食館",
    "category": "東南亞",
    "price": 180,
    "distance": 0.6,
    "emoji": "🍜",
    "address": "台北市大安區雲和街51號"
  },
  {
    "id": 124,
    "name": "洋芋屋",
    "category": "美式",
    "price": 210,
    "distance": 0.75,
    "emoji": "🥔",
    "address": "台北市大安區雲和街93號"
  },
  {
    "id": 125,
    "name": "九四火鍋",
    "category": "火鍋",
    "price": 400,
    "distance": 1.1,
    "emoji": "🍲",
    "address": "台北市大安區浦城街57號"
  },
  {
    "id": 126,
    "name": "軒軒滷味",
    "category": "台式",
    "price": 130,
    "distance": 0.5,
    "emoji": "🥢",
    "address": "台北市大安區龍泉街46號"
  },
  {
    "id": 127,
    "name": "水粵香",
    "category": "中式",
    "price": 300,
    "distance": 0.3,
    "emoji": "🥟",
    "address": "台北市大安區和平東路一段129-1號B1"
  },
  {
    "id": 128,
    "name": "麵屋長樂 台灣本店",
    "category": "日式",
    "price": 280,
    "distance": 1.0,
    "emoji": "🍜",
    "address": "台北市大安區溫州街91號"
  },
  {
    "id": 129,
    "name": "嗤優平價鐵板燒 師大店",
    "category": "台式",
    "price": 190,
    "distance": 0.45,
    "emoji": "🥩",
    "address": "台北市大安區師大路39巷26號"
  },
  {
    "id": 130,
    "name": "一之軒 師大店",
    "category": "甜點",
    "price": 100,
    "distance": 0.55,
    "emoji": "🥐",
    "address": "台北市大安區師大路53號"
  },
  {
    "id": 200,
    "name": "銅樂時尚鍋物",
    "category": "火鍋",
    "price": null,
    "distance": null,
    "emoji": "🍲",
    "address": "台北市大安區師大路39巷1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 201,
    "name": "阿諾可麗餅",
    "category": "甜點",
    "price": null,
    "distance": null,
    "emoji": "🍰",
    "address": "台北市大安區師大路39巷1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 202,
    "name": "牛老大牛肉麵",
    "category": "中式",
    "price": null,
    "distance": null,
    "emoji": "🥟",
    "address": "台北市大安區龍泉街19-2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 203,
    "name": "牛魔王牛排館一店",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區師大路49巷8號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 204,
    "name": "台南鮮魚意麵",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路45號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 205,
    "name": "龍泉居",
    "category": "中式",
    "price": null,
    "distance": null,
    "emoji": "🥟",
    "address": "台北市大安區龍泉街23號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 206,
    "name": "寶島牛肉麵",
    "category": "中式",
    "price": null,
    "distance": null,
    "emoji": "🥟",
    "address": "台北市大安區龍泉街32號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 207,
    "name": "大台北平價滷味",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街54號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 208,
    "name": "阿發咖仔黃當歸鴨",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街32號附近",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 209,
    "name": "燒雞滷味",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路43號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 210,
    "name": "師大第一腿",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街31號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 211,
    "name": "雲南小鎮",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市大安區泰順街40巷38號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 212,
    "name": "銅樂咖啡",
    "category": "飲品",
    "price": null,
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區新生南路三段96號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 213,
    "name": "許記生煎包",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街19號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 214,
    "name": "姜燒燒肉",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區師大路49巷12號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 215,
    "name": "永豐盛包子",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路111號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 216,
    "name": "雞房重地脆皮鹽水雞",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路39巷19號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 217,
    "name": "燈籠滷味創始店",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路49巷9號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 218,
    "name": "駱味沙威瑪",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市大安區師大路39巷19號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 219,
    "name": "麵屋元",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區泰順街16巷41號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 220,
    "name": "木木口茶果飲",
    "category": "飲品",
    "price": null,
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路45-2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 221,
    "name": "大學口胡椒餅",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路126巷1-1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 222,
    "name": "糰會炒飯",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街23號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 223,
    "name": "好雞匯鹽水雞",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路39巷9號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 224,
    "name": "Vinovino cafe",
    "category": "飲品",
    "price": null,
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路80巷2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 225,
    "name": "佐之味甜不辣",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街21號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 226,
    "name": "騎士賽雞排專賣店",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路49巷10號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 227,
    "name": "茶士丁尼 茶飲店",
    "category": "飲品",
    "price": null,
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路樂學智樓",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 228,
    "name": "義肥義大利麵",
    "category": "義式",
    "price": null,
    "distance": null,
    "emoji": "🍝",
    "address": "台北市大安區龍泉街49巷10號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 229,
    "name": "一起吃雞蛋糕",
    "category": "甜點",
    "price": null,
    "distance": null,
    "emoji": "🍰",
    "address": "台北市大安區龍泉街19-2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 230,
    "name": "38冰店",
    "category": "甜點",
    "price": null,
    "distance": null,
    "emoji": "🍰",
    "address": "台北市大安區泰順街38巷38號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 231,
    "name": "MISS 蕾夢柳橙檸檬",
    "category": "飲品",
    "price": null,
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區龍泉街19-2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 232,
    "name": "難吃",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路125號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 233,
    "name": "Good Drink 綠豆冰沙",
    "category": "飲品",
    "price": null,
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路39巷1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 234,
    "name": "好好味冰火菠蘿油",
    "category": "甜點",
    "price": null,
    "distance": null,
    "emoji": "🍰",
    "address": "台北市大安區龍泉街19-1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 235,
    "name": "茶邊師大店",
    "category": "飲品",
    "price": null,
    "distance": null,
    "emoji": "🧋",
    "address": "台北市大安區師大路49巷5號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 236,
    "name": "小李米粉湯",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路39巷17號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 237,
    "name": "嗯!平價鐵板燒師大店",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路39巷26號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 238,
    "name": "余記東山鴨頭",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區龍泉街36號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 239,
    "name": "黎書法式麵包",
    "category": "甜點",
    "price": null,
    "distance": null,
    "emoji": "🍰",
    "address": "台北市大安區師大路39巷1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 240,
    "name": "薩莉亞 師範大學店",
    "category": "義式",
    "price": null,
    "distance": null,
    "emoji": "🍝",
    "address": "台北市大安區和平東路一段129-1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 241,
    "name": "真劍拉麵",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區師大路126巷1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 242,
    "name": "龍泉深海鮮魚湯",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區師大路117巷7號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 243,
    "name": "茱莉金牛排餐酒館",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區浦城街26巷2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 244,
    "name": "樂埔町",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區杭州南路二段67號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 245,
    "name": "初魚鐵板燒 泰順店",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區泰順街42號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 246,
    "name": "夏慕尼鐵板燒 南昌店",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市中正區南昌路二段112號2樓",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 247,
    "name": "TGI FRIDAYS 南昌店",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市中正區羅斯福路二段60號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 248,
    "name": "朝日壽司",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市中正區羅斯福路三段100之1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 249,
    "name": "朝鑫壽司",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市中正區羅斯福路三段84巷2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 250,
    "name": "野草居食屋",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市中正區同安街28巷1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 251,
    "name": "芝生食堂 古亭店",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 252,
    "name": "小鹿亭",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區羅斯福路三段277-1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 253,
    "name": "泰和樓",
    "category": "中式",
    "price": null,
    "distance": null,
    "emoji": "🥟",
    "address": "台北市大安區杭州南路二段61-20號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 254,
    "name": "晉江茶堂",
    "category": "中式",
    "price": null,
    "distance": null,
    "emoji": "🥟",
    "address": "台北市中正區晉江街1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 255,
    "name": "肉多多火鍋 古亭旗艦店",
    "category": "火鍋",
    "price": null,
    "distance": null,
    "emoji": "🍲",
    "address": "台北市大安區羅斯福路二段79號3樓",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 256,
    "name": "溫州街蘿蔔絲餅達人",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市大安區和平東路一段186-1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 257,
    "name": "黃家香腸",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市中正區泉州街32之3號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 258,
    "name": "山內雞肉飯 古亭店",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市中正區和平西路一段132號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 259,
    "name": "小飯館兒",
    "category": "韓式",
    "price": null,
    "distance": null,
    "emoji": "🥘",
    "address": "台北市中正區汀州路三段202號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 260,
    "name": "光一肆號",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區新生南路三段76巷2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 261,
    "name": "池先生 Kopitiam",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市中正區羅斯福路三段284巷10號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 262,
    "name": "福二漢堡製造所",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市中正區汀州路三段229號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 263,
    "name": "厚宅",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區羅斯福路四段1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 264,
    "name": "翠薪越南餐廳",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市中正區羅斯福路四段24巷11號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 265,
    "name": "母女的店",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市中正區羅斯福路三段286巷4弄10號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 266,
    "name": "十二巷拉麵",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市中正區羅斯福路四段12巷1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 267,
    "name": "好想吃冰",
    "category": "甜點",
    "price": null,
    "distance": null,
    "emoji": "🍰",
    "address": "台北市大安區溫州街80號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 268,
    "name": "阿里媽媽南洋料理",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市中正區羅斯福路四段136巷1弄3號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 269,
    "name": "藍家割包",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市中正區羅斯福路三段316巷8弄3號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 270,
    "name": "稻咖哩",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區溫州街79號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 271,
    "name": "東雛菊風味鍋物",
    "category": "火鍋",
    "price": null,
    "distance": null,
    "emoji": "🍲",
    "address": "台北市中正區汀州路三段127號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 272,
    "name": "雲香亭",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市大安區新生南路三段100號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 273,
    "name": "左巴好室．好事",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區溫州街74巷1弄2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 274,
    "name": "溏老鴨平價小火鍋",
    "category": "火鍋",
    "price": null,
    "distance": null,
    "emoji": "🍲",
    "address": "台北市大安區新生南路三段70巷3號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 275,
    "name": "L.A.F BURGER 拉芙漢堡",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市中正區汀州路三段293號2樓",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 276,
    "name": "鱷吐司 A Toast",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市中正區羅斯福路三段316巷8弄7號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 277,
    "name": "Kitchen 66 廚房66",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區溫州街74巷3弄11號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 278,
    "name": "鳳城燒臘粵菜",
    "category": "中式",
    "price": null,
    "distance": null,
    "emoji": "🥟",
    "address": "台北市大安區新生南路三段58-3號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 279,
    "name": "戰醬燒肉",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市中正區羅斯福路三段316巷7-3號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 280,
    "name": "Chic Thai 泰式新定食",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市中正區汀州路三段166號2樓",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 281,
    "name": "心KOKORO食堂",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市中正區汀州路三段104巷11弄15號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 282,
    "name": "沙嗲士多",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市中正區羅斯福路三段316巷9弄4號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 283,
    "name": "歐嬤德式美食",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區辛亥路一段30號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 284,
    "name": "峨嵋川菜",
    "category": "中式",
    "price": null,
    "distance": null,
    "emoji": "🥟",
    "address": "台北市中正區羅斯福路三段316巷8弄10號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 285,
    "name": "墨洋拉麵",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市中正區羅斯福路四段136巷10號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 286,
    "name": "瑪德蓮小酒館",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市中正區汀州路三段192號B1",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 287,
    "name": "靜壽司",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市中正區羅斯福路三段316巷7-1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 288,
    "name": "The Misanthrope Society 厭世會社",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市中正區羅斯福路四段40巷1-2號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 289,
    "name": "泰國小館 SaraThai",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市中正區汀州路三段219號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 290,
    "name": "公館咖哩先生",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區羅斯福路三段283巷21-1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 291,
    "name": "秘徑小食光",
    "category": "義式",
    "price": null,
    "distance": null,
    "emoji": "🍝",
    "address": "台北市大安區羅斯福路三段283巷3號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 292,
    "name": "花漾薇漫餐廳",
    "category": "義式",
    "price": null,
    "distance": null,
    "emoji": "🍝",
    "address": "台北市中正區羅斯福路三段244巷10弄19號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 293,
    "name": "POST霞飛驛歐法點餐",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區新生南路三段60巷8號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 294,
    "name": "阿布都中東料理",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市大安區新生南路三段106號2樓",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 295,
    "name": "香港泉記小吃館",
    "category": "中式",
    "price": null,
    "distance": null,
    "emoji": "🥟",
    "address": "台北市中正區羅斯福路四段24巷12弄3號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 296,
    "name": "牛洞食堂",
    "category": "日式",
    "price": null,
    "distance": null,
    "emoji": "🍜",
    "address": "台北市大安區羅斯福路三段277-1號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 297,
    "name": "秋紅肚房",
    "category": "台式",
    "price": null,
    "distance": null,
    "emoji": "🍚",
    "address": "台北市中正區汀州路三段230巷43號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 298,
    "name": "好處餐酒",
    "category": "美式",
    "price": null,
    "distance": null,
    "emoji": "🍔",
    "address": "台北市大安區羅斯福路三段283巷14弄30號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
  },
  {
    "id": 299,
    "name": "巫雲",
    "category": "東南亞",
    "price": null,
    "distance": null,
    "emoji": "🍛",
    "address": "台北市中正區羅斯福路三段244巷9弄7號",
    "source": "公開店家名單／美食整理，營業狀態待確認"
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
  const kind = document.createElement('p'); kind.textContent = `${r.category}料理`;
  const address = document.createElement('p'); address.className = 'restaurant-address'; address.textContent = r.address || '地址待確認，請以 Google 地圖為準';
  const stats = document.createElement('div'); stats.className = 'stats';
  const price = document.createElement('span'); price.className = 'stat'; price.textContent = r.price === null ? `💰 價格待確認` : `💰 估計每人 NT$ ${r.price} 起`;
  const distance = document.createElement('span'); distance.className = 'stat'; distance.textContent = r.distance === null ? `📍 距離待確認` : `📍 估計約 ${r.distance.toFixed(1)} 公里`;
  stats.append(price, distance);
  const link = document.createElement('a'); link.className = 'map-link'; link.href = mapUrl; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = '在 Google 地圖查詢店家 ↗';
  resultElement.append(icon,tag,title,kind,address,stats,link);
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
    const info = document.createElement('small'); info.textContent = `${r.category}・${r.price === null ? "價格待確認" : `估計 NT$ ${r.price} 起`}`;
    details.append(name, info);
    const remove = document.createElement('button'); remove.className = 'remove'; remove.type = 'button'; remove.textContent = '移除';
    remove.setAttribute('aria-label', `移除 ${r.name}`);
    remove.addEventListener('click', () => { favorites = favorites.filter(id => id !== r.id); saveFavorites(); renderFavorites(); updateFavoriteButton(); });
    item.append(emoji, details, remove); favoritesList.append(item);
  }
}
form.addEventListener('submit', event => { event.preventDefault(); drawRestaurant(); });
form.querySelectorAll('select').forEach(select => select.addEventListener('change', () => { updateMatchCount(); currentRestaurant = null; rerollButton.disabled = true; favoriteButton.disabled = true; resultElement.innerHTML = '<div class="empty-icon">🍽️</div><h3>條件已更新</h3><p>按下「幫我抽一家」，查看新的推薦結果。</p>'; }));
rerollButton.addEventListener('click', drawRestaurant);
favoriteButton.addEventListener('click', () => {
  if (!currentRestaurant) return;
  const id = currentRestaurant.id;
  favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
  saveFavorites(); renderFavorites(); updateFavoriteButton();
});
updateMatchCount(); renderFavorites();

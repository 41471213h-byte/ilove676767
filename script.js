// 30 家師大本部／師大夜市周邊實際店名；價格與距離為展示用途估計值，非即時資訊。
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
    (budget === 0 || r.price <= budget) &&
    (category === 'all' || r.category === category) &&
    (distance === 0 || r.distance <= distance)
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
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.name + ' ' + r.address)}`;
  resultElement.replaceChildren();
  const icon = document.createElement('div'); icon.className = 'food-emoji'; icon.textContent = r.emoji;
  const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = '今日幸運推薦';
  const title = document.createElement('h3'); title.textContent = r.name;
  const kind = document.createElement('p'); kind.textContent = `${r.category}料理`;
  const address = document.createElement('p'); address.className = 'restaurant-address'; address.textContent = r.address;
  const stats = document.createElement('div'); stats.className = 'stats';
  const price = document.createElement('span'); price.className = 'stat'; price.textContent = `💰 估計每人 NT$ ${r.price} 起`;
  const distance = document.createElement('span'); distance.className = 'stat'; distance.textContent = `📍 估計約 ${r.distance.toFixed(1)} 公里`;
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
    const info = document.createElement('small'); info.textContent = `${r.category}・估計 NT$ ${r.price} 起`;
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

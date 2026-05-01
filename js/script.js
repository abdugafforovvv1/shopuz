// ===== DATA =====
const PRODUCTS = [
  { id:1, name:"Samsung Galaxy A55", category:"electronics", price:3890000, oldPrice:4500000, rating:4.8, reviews:234, badge:"sale", image:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop", desc:"Kuchli protsessor, 50MP kamera va 5000mAh batareya bilan jihozlangan zamonaviy smartfon. 128GB ichki xotira.", variants:["128GB Qora","128GB Ko'k","256GB Qora"], features:["50MP kamera","5000mAh batareya","IP67 suv o'tkazmasligi","5G qo'llab-quvvatlash","2 yil kafolat"] },
  { id:2, name:"Apple AirPods Pro", category:"electronics", price:2200000, oldPrice:null, rating:4.9, reviews:412, badge:"hot", image:"https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop", desc:"Aktiv shovqin blokirovkasi va spatial audio texnologiyasi bilan premium simsiz quloqchinlar.", variants:["Oq"], features:["ANC texnologiya","Spatial Audio","IPX4 suv o'tkazmasligi","6 soat batareya","MagSafe quvvatlash"] },
  { id:3, name:"Nike Air Max 270", category:"sports", price:980000, oldPrice:1200000, rating:4.7, reviews:189, badge:"sale", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", desc:"Eng katta Air yostig'i bilan qulay va uslubli sport poyafzali. Har kuni kiyish uchun ideal.", variants:["39","40","41","42","43","44"], features:["Air Max yostig'i","Breathable mesh yuqori qism","Rubber podoshva","Ortopedik qolip"] },
  { id:4, name:"Polo ko'ylak (Premium)", category:"clothing", price:320000, oldPrice:null, rating:4.5, reviews:97, badge:"new", image:"https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop", desc:"100% paxta materialidan tikilgan klassik polo ko'ylak. Ish va dam olish uchun universal kiyim.", variants:["S","M","L","XL","XXL"], features:["100% paxta","Mashina bilan yuviladi","12 ta rang tanlovi","Regular fit"] },
  { id:5, name:"Sony WH-1000XM5", category:"electronics", price:4100000, oldPrice:4800000, rating:4.9, reviews:567, badge:"sale", image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", desc:"Sanoatdagi eng yaxshi shovqin blokirovkali naushniklar. 30 soat batareya muddati.", variants:["Qora","Kumush"], features:["30 soat batareya","Industry-leading ANC","8 mic shovqin blokirovka","Multipoint ulanish"] },
  { id:6, name:"IKEA Yostiq to'plami", category:"home", price:180000, oldPrice:null, rating:4.3, reviews:45, badge:null, image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop", desc:"Yumshoq va sifatli yostiqlar to'plami. 2 ta katta va 2 ta kichik yostiq. Paxta to'ldirma.", variants:["2+2 to'plam","4+4 to'plam"], features:["Gipoallergen to'ldirma","Qalinligi: 50cm","Yuviladigan chehol","Skandinaviya dizayni"] },
  { id:7, name:"Adidas Ultraboost 22", category:"sports", price:1450000, oldPrice:1800000, rating:4.8, reviews:203, badge:"sale", image:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop", desc:"Qaytarilgan plastikdan yasalgan BOOST texnologiyali yugurish poyafzali. Energiya qaytarish 80%.", variants:["40","41","42","43","44","45"], features:["BOOST texnologiya","Primeknit+ qolip","Continental kauchuk","Qayta ishlangan material"] },
  { id:8, name:"La Roche-Posay Kremi", category:"beauty", price:285000, oldPrice:null, rating:4.6, reviews:128, badge:"hot", image:"https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop", desc:"Dermatolog tomonidan tavsiya etilgan nozik teri uchun namlovchi krem. SPF 30 himoya.", variants:["50ml","100ml"], features:["SPF 30 himoya","Dermatolog tavsiyasi","Gipoallergen","Nozik teri uchun","Fragrance free"] },
  { id:9, name:"MacBook Pro M3 Qopqoq", category:"electronics", price:75000, oldPrice:null, rating:4.4, reviews:62, badge:"new", image:"https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop", desc:"Yuqori sifatli silikonda yasalgan MacBook Pro 14\" qopqog'i. To'liq himoya, ingichka dizayn.", variants:["14\" Qora","14\" Ko'k","14\" Yashil","16\" Qora"], features:["Silikona material","Barchasi kirish joylari ochiq","Anti-slip ichki qism","Nozik va engil"] },
  { id:10, name:"Xiaomi Mijia Robot Supurgisi", category:"home", price:2800000, oldPrice:3500000, rating:4.7, reviews:321, badge:"sale", image:"https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop", desc:"Lazerli navigatsiya va avtomatik xarita tuzish bilan aqlli robot supurgisi. App orqali boshqariladi.", variants:["Oq"], features:["Lazerli navigatsiya","4000Pa sorish kuchi","120 daqiqa ishlash","Mi Home app","Avtomatik zaryad"] },
  { id:11, name:"Zara Kuzgi Palto", category:"clothing", price:890000, oldPrice:1200000, rating:4.5, reviews:78, badge:"sale", image:"https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=400&fit=crop", desc:"Kuz-qish mavsumi uchun zamonaviy va issiq palto. Yupqa, lekin issiqlikni yaxshi saqlaydi.", variants:["XS","S","M","L","XL"], features:["Sherst aralash material","Ichki qatlam","Chuqur cho'ntaklar","Klassik kesim"] },
  { id:12, name:"Dyson V15 Supurgisi", category:"home", price:6200000, oldPrice:7500000, rating:4.9, reviews:445, badge:"sale", image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop", desc:"Lazer tomonidan ko'rinadigan chang texnologiyali eng kuchli simsiz supurgi. 60 daqiqa ishlash.", variants:["Yellow","Red"], features:["Lazer tozu ko'rinishi","230 AW sorish kuchi","HEPA filtri","60 daqiqa batareya","LCD ko'rsatgich"] },
  { id:13, name:"CeraVe Teri Parvarishi", category:"beauty", price:185000, oldPrice:null, rating:4.7, reviews:234, badge:"hot", image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop", desc:"3 ta muhim ceramide va hyaluronic acid bilan boyitilgan kunlik namlovchi. Barcha teri turlari uchun.", variants:["50ml","236ml","473ml"], features:["3 muhim ceramide","Hyaluronic acid","MVE texnologiya","Fragrance free","Dermatolog sinovlangan"] },
  { id:14, name:"Futbol to'pi (Adidas)", category:"sports", price:420000, oldPrice:null, rating:4.6, reviews:156, badge:"new", image:"https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=400&fit=crop", desc:"FIFA sifat standarti sertifikatlangan professionallik darajasidagi futbol to'pi. Har havo sharoiti uchun.", variants:["5-o'lcham (standart)","4-o'lcham (yoshlar)"], features:["FIFA sifat sertifikati","TPU panel material","Butyl bladder","Barcha sharoitda","Rasmiy o'lcham"] },
  { id:15, name:"Calvin Klein Atir", category:"beauty", price:980000, oldPrice:1200000, rating:4.8, reviews:567, badge:"sale", image:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=400&fit=crop", desc:"CK One — klassik uniseks atir. Yangi limon va zamonaviy mushk notalar bilan. 100ml Eau de Toilette.", variants:["50ml","100ml","200ml"], features:["Eau de Toilette","Uniseks","8-10 soat chidamlilik","Original sertifikat"] },
  { id:16, name:"Philips Hue Aqlli Chiroq", category:"home", price:680000, oldPrice:null, rating:4.5, reviews:89, badge:"new", image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop", desc:"16 million rang va app orqali boshqariladigan aqlli LED chiroq. Alexa va Google Home bilan mos.", variants:["E27 1-dona","E27 2-dona set","E14 2-dona set"], features:["16M rang","App boshqaruv","Alexa/Google Home","2000K-6500K rang harorati","25,000 soat xizmat"] },
  { id:17, name:"Levi's 501 Original Jins", category:"clothing", price:650000, oldPrice:850000, rating:4.7, reviews:312, badge:"sale", image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop", desc:"1873-yildan buyon ishlab chiqarilayotgan original Levi's 501 straight-fit jins. Haqiqiy denim.", variants:["30x30","32x30","32x32","34x32","36x32"], features:["100% denim","Straight fit","Button fly","Made in USA dizayn","Ishlatilgani bilan chiroyli"] },
  { id:18, name:"iPad Mini 6 Chehol", category:"electronics", price:125000, oldPrice:null, rating:4.3, reviews:41, badge:"new", image:"https://images.unsplash.com/photo-1544244015-0df4cec50d7b?w=400&h=400&fit=crop", desc:"iPad Mini 6 uchun trifold deri chehol. Apple Pencil joyi va avtomatik uyqu rejimi.", variants:["Qora","Qo'ng'ir","Och ko'k"], features:["Trifold dizayn","Pencil ushlagich","Avtomatik uyqu","PU teri","Barcha tugmalar ochiq"] },
  { id:19, name:"Yoga Mat (Premium)", category:"sports", price:280000, oldPrice:null, rating:4.6, reviews:98, badge:"hot", image:"https://images.unsplash.com/photo-1601925228126-f5e66c7a4e2e?w=400&h=400&fit=crop", desc:"6mm qalinlikdagi professional yoga matasi. Anti-slip yuzasi va eko-material. Sumkasi bilan birga.", variants:["Yashil","Lavanda","Qora"], features:["6mm qalinlik","TPE eko-material","Anti-slip yuz","Sumka bilan","183x61cm o'lcham"] },
  { id:20, name:"Bosch Elektr Choynak", category:"home", price:520000, oldPrice:650000, rating:4.8, reviews:187, badge:"sale", image:"https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop", desc:"1.7L hajmli, 3000W quvvatli tezkor elektr choynak. Temp nazorat va keep-warm funksiyasi.", variants:["Oq","Qora"], features:["1.7L hajm","3000W quvvat","Temp nazorat","Keep-warm 30 daqiqa","Suvni filtrlab qaynatish"] }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('shopuz-cart') || '[]');
let currentPage = 'home';
let currentProduct = null;
let currentFilter = 'all';
let currentSort = 'default';
let selectedPayment = 'card';
let promoApplied = false;
let loggedIn = false;

// ===== HELPERS =====
function fmtPrice(p) {
  return p.toLocaleString('uz-UZ') + ' so\'m';
}

function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  currentPage = page;
  window.scrollTo(0,0);
  if(page === 'cart') renderCart();
  if(page === 'checkout') renderCheckout();
  // nav active
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const nb = document.getElementById('nav-' + page);
  if(nb) nb.classList.add('active');
}

function showToast(msg, icon='✓') {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  document.getElementById('toast-icon').textContent = icon;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function storeCart() {
  localStorage.setItem('shopuz-cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const total = cart.reduce((s,i) => s+i.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

// ===== RENDER PRODUCTS =====
function renderProducts(list, containerId='productsGrid') {
  const grid = document.getElementById(containerId);
  if(!grid) return;
  grid.innerHTML = '';
  if(!list.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text3);"><div style="font-size:48px;margin-bottom:12px">🔍</div><div style="font-size:18px;font-weight:600;color:var(--text)">Mahsulot topilmadi</div><div style="margin-top:8px">Boshqa kategoriyani yoki qidiruv so\'zini sinab ko\'ring</div></div>';
    return;
  }
  list.forEach(p => {
    const inCart = cart.find(c => c.id === p.id);
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
      <div class="product-img-wrap" onclick="openDetail(${p.id})">
        ${p.badge ? `<div class="product-badge badge-${p.badge === 'new' ? 'new' : p.badge === 'sale' ? 'sale' : 'hot'}">${p.badge === 'new' ? 'YANGI' : p.badge === 'sale' ? 'CHEGIRMA' : '🔥 HOT'}</div>` : ''}
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop'">
        <button class="product-quick-add" onclick="event.stopPropagation();addToCart(${p.id})">+ Savat</button>
      </div>
      <div class="product-info">
        <div class="product-category">${getCategoryName(p.category)}</div>
        <div class="product-name" onclick="openDetail(${p.id})">${p.name}</div>
        <div class="product-rating">
          <div class="stars">${'★'.repeat(Math.floor(p.rating))}${p.rating%1>=0.5?'½':''}</div>
          <div class="rating-count">${p.rating} (${p.reviews})</div>
        </div>
        <div class="product-price-row">
          <div>
            <span class="product-price">${fmtPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="product-price-old">${fmtPrice(p.oldPrice)}</span>` : ''}
          </div>
          <button class="add-to-cart-btn ${inCart?'added':''}" onclick="addToCart(${p.id})" id="add-btn-${p.id}">
            ${inCart ? '✓ Savatda' : '+ Qo\'sh'}
          </button>
        </div>
      </div>`;
    grid.appendChild(div);
  });
}

function getCategoryName(cat) {
  const m = {electronics:'📱 Elektronika', clothing:'👗 Kiyim', home:'🏠 Uy', sports:'⚽ Sport', beauty:'💄 Go\'zallik'};
  return m[cat] || cat;
}

function getFilteredSorted() {
  let list = [...PRODUCTS];
  if(currentFilter !== 'all') {
    if(currentFilter === 'sale') list = list.filter(p => p.oldPrice || p.badge === 'sale');
    else list = list.filter(p => p.category === currentFilter);
  }
  if(currentSort === 'price-asc') list.sort((a,b) => a.price - b.price);
  else if(currentSort === 'price-desc') list.sort((a,b) => b.price - a.price);
  else if(currentSort === 'rating') list.sort((a,b) => b.rating - a.rating);
  else if(currentSort === 'name') list.sort((a,b) => a.name.localeCompare(b.name));
  return list;
}

function filterProducts(cat, btn) {
  currentFilter = cat;
  if(btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  if(cat !== 'all') showPage('home');
  const list = getFilteredSorted();
  renderProducts(list);
  document.getElementById('resultsCount').textContent = list.length + ' ta mahsulot';
  if(cat === 'all' || cat === 'sale') scrollToProducts();
}

function sortProducts(val) {
  currentSort = val;
  const list = getFilteredSorted();
  renderProducts(list);
}

function handleSearch(val) {
  const q = val.trim().toLowerCase();
  if(!q) { filterProducts(currentFilter); return; }
  const list = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  renderProducts(list);
  document.getElementById('resultsCount').textContent = list.length + ' ta natija';
}

function scrollToProducts() {
  document.getElementById('productsSection').scrollIntoView({behavior:'smooth'});
}

// ===== PRODUCT DETAIL =====
function openDetail(id) {
  currentProduct = PRODUCTS.find(p => p.id === id);
  if(!currentProduct) return;
  const p = currentProduct;
  const discount = p.oldPrice ? Math.round((1 - p.price/p.oldPrice)*100) : 0;
  const cont = document.getElementById('detail-content');
  cont.innerHTML = `
    <div id="page-detail-inner" style="max-width:1200px;margin:0 auto;padding:40px 24px">
      <div class="detail-back" onclick="showPage('home')">← Ortga qaytish</div>
      <div class="detail-grid">
        <div class="detail-imgs">
          <div class="detail-main-img"><img id="mainImg" src="${p.image}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop'"></div>
          <div class="detail-thumbs">
            ${[p.image, p.image, p.image].map((img,i) => `<div class="thumb ${i===0?'active':''}" onclick="switchImg(this,'${img}')"><img src="${img}" alt=""></div>`).join('')}
          </div>
        </div>
        <div class="detail-info">
          <div class="detail-category">${getCategoryName(p.category)}</div>
          <div class="detail-name">${p.name}</div>
          <div class="detail-rating">
            <div class="stars" style="font-size:16px">${'★'.repeat(Math.floor(p.rating))}</div>
            <span style="font-size:14px;font-weight:600">${p.rating}</span>
            <span style="font-size:13px;color:var(--text3)">(${p.reviews} ta sharh)</span>
          </div>
          <div class="detail-price-row">
            <div class="detail-price">${fmtPrice(p.price)}</div>
            ${p.oldPrice ? `<div class="detail-price-old">${fmtPrice(p.oldPrice)}</div><div class="detail-badge">-${discount}%</div>` : ''}
          </div>
          <div class="detail-desc">${p.desc}</div>
          ${p.variants ? `<div class="detail-variants-label">Variant tanlang:</div>
          <div class="detail-variants" id="detailVariants">
            ${p.variants.map((v,i) => `<button class="variant-btn ${i===0?'active':''}" onclick="selectVariant(this)">${v}</button>`).join('')}
          </div>` : ''}
          <div class="detail-qty">
            <div class="qty-label">Miqdor:</div>
            <div class="qty-controls">
              <button class="qty-btn" onclick="changeQty(-1)">−</button>
              <div class="qty-num" id="detailQty">1</div>
              <button class="qty-btn" onclick="changeQty(1)">+</button>
            </div>
          </div>
          <div class="detail-actions">
            <button class="btn-add-cart" onclick="addToCartFromDetail()">🛒 Savatga qo'shish</button>
            <button class="btn-wishlist" title="Sevimlilar">♡</button>
          </div>
          <div class="detail-features">
            <h4>Asosiy xususiyatlar:</h4>
            <div class="feature-list">
              ${p.features.map(f => `<div class="feature-item"><div class="feature-icon">✓</div>${f}</div>`).join('')}
            </div>
          </div>
          <div style="margin-top:24px;padding:16px;background:var(--bg2);border-radius:var(--radius);display:flex;gap:24px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text2)"><span>🚚</span> Bepul yetkazib berish</div>
            <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text2)"><span>🔄</span> 14 kun qaytarish</div>
            <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text2)"><span>🛡️</span> Kafolat bor</div>
          </div>
        </div>
      </div>
    </div>`;
  showPage('detail');
}

let detailQty = 1;
function changeQty(d) {
  detailQty = Math.max(1, detailQty + d);
  document.getElementById('detailQty').textContent = detailQty;
}
function selectVariant(btn) {
  document.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}
function switchImg(thumb, src) {
  document.getElementById('mainImg').src = src;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}
function addToCartFromDetail() {
  if(!currentProduct) return;
  const variant = document.querySelector('.variant-btn.active')?.textContent || '';
  for(let i=0; i<detailQty; i++) addToCart(currentProduct.id, variant, i===0);
}

// ===== CART LOGIC =====
function addToCart(id, variant='', notify=true) {
  const p = PRODUCTS.find(x => x.id===id);
  if(!p) return;
  const existing = cart.find(c => c.id===id && c.variant===variant);
  if(existing) existing.qty++;
  else cart.push({id, name:p.name, price:p.price, image:p.image, category:p.category, variant: variant || (p.variants?p.variants[0]:''), qty:1});
  storeCart();
  if(notify) showToast(`"${p.name}" savatga qo'shildi`, '🛒');
  // update button in grid
  const btn = document.getElementById('add-btn-'+id);
  if(btn) { btn.textContent = '✓ Savatda'; btn.classList.add('added'); }
  if(currentPage === 'cart') renderCart();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  storeCart();
  renderCart();
  showToast('Mahsulot savatdan olib tashlandi', '🗑️');
}

function changeCartQty(idx, d) {
  cart[idx].qty = Math.max(1, cart[idx].qty + d);
  storeCart();
  renderCart();
}

function getCartTotals() {
  const subtotal = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 100000 ? 0 : 25000;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping - discount;
  return { subtotal, shipping, discount, total };
}

function renderCart() {
  const cont = document.getElementById('cart-items-container');
  const { subtotal, shipping, discount, total } = getCartTotals();
  document.getElementById('cart-subtitle').textContent = cart.reduce((s,i)=>s+i.qty,0) + ' ta mahsulot tanlangan';
  document.getElementById('s-subtotal').textContent = fmtPrice(subtotal);
  document.getElementById('s-shipping').textContent = shipping === 0 ? '🎉 Bepul' : fmtPrice(shipping);
  document.getElementById('s-discount').textContent = discount ? '-' + fmtPrice(discount) : '—';
  document.getElementById('s-total').textContent = fmtPrice(total);
  document.getElementById('checkout-btn').disabled = cart.length === 0;

  if(!cart.length) {
    cont.innerHTML = `<div class="cart-empty">
      <div class="cart-empty-icon">🛒</div>
      <h3>Savat bo'sh</h3>
      <p>Hali hech narsa qo'shilmagan. Do'konimizdan xohlagan mahsulotingizni tanlang!</p>
      <button class="btn-primary" style="background:var(--accent);color:white;padding:12px 28px;border-radius:50px;font-size:15px;font-weight:600;cursor:pointer;border:none" onclick="showPage('home')">Xarid qilish →</button>
    </div>`;
    return;
  }
  cont.innerHTML = '<div class="cart-items">' +
    cart.map((item,idx) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&fit=crop'">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-variant">${item.variant || ''}</div>
          <div class="cart-item-price-row">
            <div class="cart-item-price">${fmtPrice(item.price * item.qty)}</div>
            <div class="cart-item-qty">
              <button onclick="changeCartQty(${idx},-1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeCartQty(${idx},1)">+</button>
            </div>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${idx})" title="O'chirish">✕</button>
      </div>`).join('') + '</div>';
}

function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  const msg = document.getElementById('promoMsg');
  if(code === 'SHOPUZ10') {
    promoApplied = true;
    msg.style.color = 'var(--accent)'; msg.textContent = '✓ 10% chegirma qo\'llanildi!';
    renderCart(); showToast('Promo-kod qo\'llanildi! 10% chegirma', '🎉');
  } else if(code === 'YANGI20') {
    promoApplied = true;
    msg.style.color = 'var(--accent)'; msg.textContent = '✓ 20% chegirma!';
    renderCart(); showToast('YANGI20: 20% chegirma!', '🎉');
  } else {
    promoApplied = false;
    msg.style.color = 'var(--danger)'; msg.textContent = '✗ Noto\'g\'ri promo-kod';
  }
}

// ===== CHECKOUT =====
function renderCheckout() {
  const { subtotal, shipping, discount, total } = getCartTotals();
  document.getElementById('cs-sub').textContent = fmtPrice(subtotal);
  document.getElementById('cs-ship').textContent = shipping === 0 ? '🎉 Bepul' : fmtPrice(shipping);
  document.getElementById('cs-disc').textContent = discount ? '-' + fmtPrice(discount) : '—';
  document.getElementById('cs-total').textContent = fmtPrice(total);
  const items = document.getElementById('checkout-items');
  items.innerHTML = cart.map(item => `
    <div class="summary-item">
      <img class="summary-item-img" src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&fit=crop'">
      <div class="summary-item-info">
        <div class="summary-item-name">${item.name}</div>
        <div class="summary-item-qty">${item.variant} × ${item.qty}</div>
      </div>
      <div class="summary-item-price">${fmtPrice(item.price * item.qty)}</div>
    </div>`).join('');
}

function selectPayment(method) {
  selectedPayment = method;
  ['card','click','payme','cash'].forEach(m => {
    document.getElementById('pay-'+m).classList.toggle('selected', m===method);
  });
  document.getElementById('card-fields').style.display = method==='card' ? 'grid' : 'none';
}

function formatCard(input) {
  let v = input.value.replace(/\D/g,'').slice(0,16);
  input.value = v.match(/.{1,4}/g)?.join(' ') || v;
}

function formatExpiry(input) {
  let v = input.value.replace(/\D/g,'').slice(0,4);
  if(v.length>=2) v = v.slice(0,2) + '/' + v.slice(2);
  input.value = v;
}

function validateCheckout() {
  const fields = [
    {id:'f-name', label:'Ism'}, {id:'f-surname', label:'Familiya'},
    {id:'f-phone', label:'Telefon'}, {id:'f-email', label:'Email'},
    {id:'f-region', label:'Viloyat'}, {id:'f-city', label:'Shahar'},
    {id:'f-address', label:'Manzil'}
  ];
  let ok = true;
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    if(!el.value.trim()) {
      el.classList.add('error'); ok = false;
      el.addEventListener('input', () => el.classList.remove('error'), {once:true});
    }
  });
  if(selectedPayment === 'card') {
    const cardEl = document.getElementById('f-card');
    if(cardEl.value.replace(/\s/g,'').length < 16) {
      cardEl.classList.add('error'); ok = false;
    }
  }
  return ok;
}

function placeOrder() {
  if(!validateCheckout()) { showToast('Iltimos, barcha maydonlarni to\'ldiring', '⚠️'); return; }
  const orderId = '#SHZ-' + Math.floor(100000 + Math.random()*900000);
  document.getElementById('orderIdDisplay').textContent = orderId;
  document.getElementById('successModal').classList.add('open');
  cart = [];
  storeCart();
  promoApplied = false;
}

function closeModal() {
  document.getElementById('successModal').classList.remove('open');
  showPage('home');
  // re-render products to reset button states
  renderProducts(getFilteredSorted());
  renderFeatured();
}

// ===== USER (simulated login) =====
function toggleUser() {
  if(loggedIn) {
    loggedIn = false;
    document.getElementById('userName').textContent = 'Kirish';
    document.getElementById('userAvatar').textContent = 'G';
    showToast('Tizimdan chiqildi', '👋');
  } else {
    loggedIn = true;
    document.getElementById('userName').textContent = 'Sardor';
    document.getElementById('userAvatar').textContent = 'S';
    showToast('Xush kelibsiz, Sardor! 👋', '✓');
  }
}

// ===== FEATURED =====
function renderFeatured() {
  const featured = PRODUCTS.filter(p => p.badge === 'hot' || p.rating >= 4.8).slice(0,4);
  renderProducts(featured, 'featuredGrid');
}

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  // Show skeleton for 800ms, then real products
  setTimeout(() => {
    renderProducts(getFilteredSorted());
    renderFeatured();
  }, 800);
});
// ============================================================
//  AL FOOD STORE v2 — App Logic
//  Cart • Order • History • Lightbox • Slider • Best • Testimonials
// ============================================================
'use strict';

/* ---- STATE ---- */
let cart = {};
let orderHistory = JSON.parse(localStorage.getItem('alfood_history_v2') || '[]');
let lbCurrentId  = null;

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  renderBestSection();
  renderTestimonials();
  initNav();
  initHeroSlider();
  initParticles();
  updateHistoryBadge();
});

/* ============================================================
   BEST SECTION SLIDER
============================================================ */
let bestIdx = 0;
function renderBestSection() {
  const track = document.getElementById('bestTrack');
  const dotsEl = document.getElementById('bestDots');
  if (!track) return;

  BEST_ITEMS.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'best-card';
    card.style.setProperty('--slide-bg', item.bg);
    card.innerHTML = `
      <div class="best-card-tag">${item.tag}</div>
      <div class="best-card-emoji">${item.emoji}</div>
      <div class="best-card-name">${item.name}</div>
      <div class="best-card-sub">${item.sub}</div>
      <button class="best-card-btn" onclick="scrollToMenu()">Lihat Menu →</button>
    `;
    track.appendChild(card);

    const dot = document.createElement('button');
    dot.className = 'best-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Best ${i + 1}`);
    dot.addEventListener('click', () => goBestSlide(i));
    dotsEl.appendChild(dot);
  });

  // Touch / drag support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) moveBest(diff > 0 ? 1 : -1);
  }, { passive: true });

  updateBestSlide();
  setInterval(() => moveBest(1), 4000);
}

function goBestSlide(idx) {
  bestIdx = (idx + BEST_ITEMS.length) % BEST_ITEMS.length;
  updateBestSlide();
}
function moveBest(dir) { goBestSlide(bestIdx + dir); }

function updateBestSlide() {
  const track = document.getElementById('bestTrack');
  const dots = document.querySelectorAll('.best-dot');
  if (!track) return;
  const cardW = track.querySelector('.best-card').offsetWidth + 16;
  const offset = bestIdx * cardW;
  track.style.transform = `translateX(calc(-${offset}px + 16px))`;
  dots.forEach((d, i) => d.classList.toggle('active', i === bestIdx));
}

function scrollToMenu() {
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================
   TESTIMONIALS SLIDER
============================================================ */
let testiIdx = 0;
function renderTestimonials() {
  const track = document.getElementById('testiTrack');
  const dotsEl = document.getElementById('testiDots');
  if (!track) return;

  TESTIMONIALS.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'testi-card';
    card.innerHTML = `
      <div class="testi-header">
        <div class="testi-avatar">${t.avatar}</div>
        <div class="testi-info">
          <div class="testi-name">${t.name}</div>
          <div class="testi-item">📦 ${t.item}</div>
        </div>
      </div>
      <div class="testi-stars">${'<span>★</span>'.repeat(t.stars)}</div>
      <div class="testi-text">"${t.text}"</div>
    `;
    track.appendChild(card);

    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTestiSlide(i));
    dotsEl.appendChild(dot);
  });

  // Touch support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) moveTesti(diff > 0 ? 1 : -1);
  }, { passive: true });

  updateTestiSlide();
  setInterval(() => moveTesti(1), 5000);
}

function goTestiSlide(idx) {
  testiIdx = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
  updateTestiSlide();
}
function moveTesti(dir) { goTestiSlide(testiIdx + dir); }

function updateTestiSlide() {
  const track = document.getElementById('testiTrack');
  const dots = document.querySelectorAll('.testi-dot');
  if (!track) return;
  const cardW = track.querySelector('.testi-card').offsetWidth + 16;
  const offset = testiIdx * cardW;
  track.style.transform = `translateX(calc(-${offset}px + 8px))`;
  dots.forEach((d, i) => d.classList.toggle('active', i === testiIdx));
}

/* ============================================================
   RENDER MENU
============================================================ */
function renderMenu(filter = '') {
  const container = document.getElementById('menuContainer');
  container.innerHTML = '';
  const q = filter.toLowerCase().trim();

  CATEGORIES.forEach((cat, ci) => {
    const filtered = q
      ? cat.items.filter(it =>
          it.name.toLowerCase().includes(q) ||
          it.desc.toLowerCase().includes(q)
        )
      : cat.items;

    if (filtered.length === 0 && q) return;

    const block = document.createElement('div');
    block.className = 'category-block';
    block.style.animationDelay = `${ci * 0.04}s`;

    block.innerHTML = `
      <div class="cat-title" onclick="toggleCategory(this)">
        <div class="cat-title-left">
          <span class="cat-emoji">${cat.emoji}</span>
          <span class="cat-name">${cat.name}</span>
          <span class="cat-count">${filtered.length} menu</span>
        </div>
        <span class="cat-chevron ${q ? 'open' : ''}">▼</span>
      </div>
      <div class="items-grid ${q ? '' : 'hidden'}" id="grid_${cat.id}"></div>
    `;

    container.appendChild(block);
    const grid = block.querySelector('.items-grid');
    filtered.forEach((item, idx) => {
      const card = buildCard(item, idx);
      grid.appendChild(card);
    });
  });

  if (q && container.children.length === 0) {
    container.innerHTML = `<div class="no-results">Tidak ada menu untuk "<strong>${esc(filter)}</strong>" 😔</div>`;
  }
}

function buildCard(item, idx) {
  const div = document.createElement('div');
  div.className = 'item-card';
  div.style.animationDelay = `${idx * 0.03}s`;

  const qty = cart[item.id] || 0;
  div.innerHTML = `
    <div class="card-img" onclick="openLightbox(${item.id})" title="Tap untuk lihat detail">
      ${item.emoji}
      <div class="card-img-shine"></div>
    </div>
    <div class="card-body">
      <div class="card-name">${esc(item.name)}</div>
      <div class="card-desc">${esc(item.desc)}</div>
      <div class="card-footer">
        <div class="card-price">฿ ${item.price}</div>
        <div class="qty-ctrl" onclick="event.stopPropagation()">
          <button class="qty-btn minus" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-val" id="qv_${item.id}">${qty}</span>
          <button class="qty-btn plus" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `;
  return div;
}

function toggleCategory(titleEl) {
  const grid = titleEl.nextElementSibling;
  const chev = titleEl.querySelector('.cat-chevron');
  grid.classList.toggle('hidden');
  chev.classList.toggle('open');
}

function filterMenu() {
  const q = document.getElementById('searchInput').value;
  renderMenu(q);
}

/* ============================================================
   LIGHTBOX
============================================================ */
function openLightbox(id) {
  const item = findItem(id);
  if (!item) return;
  lbCurrentId = id;
  document.getElementById('lbEmoji').textContent  = item.emoji;
  document.getElementById('lbName').textContent   = item.name;
  document.getElementById('lbDesc').textContent   = item.desc;
  document.getElementById('lbPrice').textContent  = `฿ ${item.price}`;
  document.getElementById('lbQty').textContent    = cart[id] || 0;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
  lbCurrentId = null;
}

function lbChangeQty(delta) {
  if (lbCurrentId === null) return;
  const cur  = cart[lbCurrentId] || 0;
  const next = Math.max(0, cur + delta);
  next === 0 ? delete cart[lbCurrentId] : (cart[lbCurrentId] = next);
  document.getElementById('lbQty').textContent = next;
  const el = document.getElementById(`qv_${lbCurrentId}`);
  if (el) el.textContent = next;
  updateCartBadge();
  updateCheckoutBar();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLightbox(); closeAllModals(); }
});

/* ============================================================
   CART
============================================================ */
function changeQty(id, delta) {
  const cur  = cart[id] || 0;
  const next = Math.max(0, cur + delta);
  next === 0 ? delete cart[id] : (cart[id] = next);
  const el = document.getElementById(`qv_${id}`);
  if (el) el.textContent = next;
  updateCartBadge();
  updateCheckoutBar();
}

function updateCartBadge() {
  const total = Object.values(cart).reduce((a, b) => a + b, 0);
  document.getElementById('cartBadge').textContent = total;
}

function updateCheckoutBar() {
  const total = getCartTotal();
  document.getElementById('barTotal').textContent = `฿ ${total}`;
  document.getElementById('checkoutBar').classList.toggle('visible', total > 0);
}

function getCartTotal() {
  let t = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const item = findItem(parseInt(id));
    if (item) t += item.price * qty;
  }
  return t;
}

function findItem(id) {
  for (const cat of CATEGORIES) {
    const found = cat.items.find(it => it.id === id);
    if (found) return found;
  }
  return null;
}

/* ============================================================
   CART MODAL
============================================================ */
function renderCartModal() {
  const body    = document.getElementById('cartBody');
  const foot    = document.getElementById('cartFoot');
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    body.innerHTML = '<div class="empty-state">Keranjang kosong. Pilih menu dulu! 🍜</div>';
    foot.style.display = 'none';
    return;
  }

  foot.style.display = 'flex';

  body.innerHTML = entries.map(([id, qty]) => {
    const item = findItem(parseInt(id));
    if (!item) return '';
    return `
      <div class="ci">
        <span style="font-size:1.5rem">${item.emoji}</span>
        <div class="ci-info">
          <div class="ci-name">${esc(item.name)}</div>
          <div class="ci-sub">${qty} × ฿ ${item.price}</div>
        </div>
        <div class="ci-price">฿ ${item.price * qty}</div>
        <button class="ci-rm" onclick="removeItem(${id})" title="Hapus">🗑️</button>
      </div>
    `;
  }).join('');

  document.getElementById('cartTotal').textContent = `฿ ${getCartTotal()}`;
}

function removeItem(id) {
  delete cart[id];
  const el = document.getElementById(`qv_${id}`);
  if (el) el.textContent = 0;
  updateCartBadge();
  updateCheckoutBar();
  renderCartModal();
}

/* ============================================================
   CHECKOUT
============================================================ */
function getOrderData() {
  return {
    name:  document.getElementById('custName').value.trim(),
    table: document.getElementById('custTable').value.trim(),
    note:  document.getElementById('custNote').value.trim(),
  };
}

function buildOrderMessage() {
  const { name, table, note } = getOrderData();
  let msg = `🍽️ *Order AL Food Store Poipet*\n\n`;
  msg += `👤 Nama: ${name || '(tidak diisi)'}\n`;
  msg += `🪑 Meja/Lokasi: ${table || '—'}\n`;
  if (note) msg += `📝 Catatan: ${note}\n`;
  msg += `\n*Pesanan:*\n`;

  let total = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const item = findItem(parseInt(id));
    if (!item) continue;
    const sub = item.price * qty;
    msg += `• ${item.name} x${qty} = ฿${sub}\n`;
    total += sub;
  }
  msg += `\n💰 *Total: ฿${total}*`;
  return msg;
}

function validateOrder() {
  if (Object.keys(cart).length === 0) {
    showToast('🛒 Keranjang masih kosong!');
    return false;
  }
  const name = document.getElementById('custName').value.trim();
  if (!name) {
    showToast('⚠️ Masukkan nama pemesan terlebih dahulu!');
    document.getElementById('custName').focus();
    return false;
  }
  return true;
}

function checkoutWA() {
  if (!validateOrder()) return;
  const msg = buildOrderMessage();
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  saveHistory('WhatsApp');
}

function checkoutTG() {
  if (!validateOrder()) return;
  const msg = buildOrderMessage();
  window.open(`https://t.me/${TG_HANDLE}?text=${encodeURIComponent(msg)}`, '_blank');
  saveHistory('Telegram');
}

/* ============================================================
   HISTORY
============================================================ */
function saveHistory(via) {
  const { name, table, note } = getOrderData();
  const entries = Object.entries(cart);
  const items = entries.map(([id, qty]) => {
    const item = findItem(parseInt(id));
    return item ? { name: item.name, emoji: item.emoji, qty, price: item.price, sub: item.price * qty } : null;
  }).filter(Boolean);

  orderHistory.unshift({
    id: Date.now(),
    customerName: name || 'Tanpa Nama',
    table: table || '—',
    note: note || '',
    via,
    items,
    total: getCartTotal(),
    time: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
  });

  localStorage.setItem('alfood_history_v2', JSON.stringify(orderHistory));
  updateHistoryBadge();

  Object.keys(cart).forEach(id => {
    delete cart[id];
    const el = document.getElementById(`qv_${id}`);
    if (el) el.textContent = 0;
  });

  document.getElementById('custName').value  = '';
  document.getElementById('custTable').value = '';
  document.getElementById('custNote').value  = '';

  updateCartBadge();
  updateCheckoutBar();
  closeAllModals();
  showToast(`✅ Pesanan berhasil! Cek ${via} kamu 🎉`);
}

function updateHistoryBadge() {
  document.getElementById('historyBadge').textContent = orderHistory.length;
}

function renderHistoryModal() {
  const body = document.getElementById('historyBody');
  if (orderHistory.length === 0) {
    body.innerHTML = '<div class="empty-state">Belum ada history pemesanan.</div>';
    return;
  }
  body.innerHTML = orderHistory.map(order => `
    <div class="hist-entry">
      <div class="hist-head">
        <div>
          <div class="hist-name">👤 ${esc(order.customerName)}</div>
          <div class="hist-meta">🕐 ${order.time} &nbsp;|&nbsp; 🪑 ${esc(order.table)} &nbsp;|&nbsp; via ${esc(order.via)}</div>
          ${order.note ? `<div class="hist-note">📝 ${esc(order.note)}</div>` : ''}
        </div>
        <span class="hist-badge">✅ Dipesan</span>
      </div>
      <ul class="hist-items">
        ${order.items.map(it => `<li>${it.emoji} ${esc(it.name)} × ${it.qty} — <strong>฿ ${it.sub}</strong></li>`).join('')}
      </ul>
      <div class="hist-total">Total: ฿ ${order.total}</div>
    </div>
  `).join('');
}

function clearHistory() {
  if (!confirm('Hapus semua history pemesanan?')) return;
  orderHistory = [];
  localStorage.setItem('alfood_history_v2', '[]');
  updateHistoryBadge();
  renderHistoryModal();
  showToast('🗑️ History dihapus.');
}

/* ============================================================
   MODAL HELPERS
============================================================ */
function toggleModal(id) {
  const el = document.getElementById(id);
  const isOpen = el.classList.contains('open');
  closeAllModals();
  if (!isOpen) {
    el.classList.add('open');
    if (id === 'cartModal')    renderCartModal();
    if (id === 'historyModal') renderHistoryModal();
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
}

function handleModalClick(e, id) {
  if (e.target.classList.contains('modal-overlay')) toggleModal(id);
}

document.getElementById('btnCart').addEventListener('click', () => toggleModal('cartModal'));
document.getElementById('btnHistory').addEventListener('click', () => toggleModal('historyModal'));

/* ============================================================
   SIDENAV
============================================================ */
function initNav() {
  const nav     = document.getElementById('sidenav');
  const overlay = document.getElementById('overlay');

  document.getElementById('openNav').addEventListener('click', () => {
    nav.classList.add('open');
    overlay.classList.add('active');
  });

  const close = () => {
    nav.classList.remove('open');
    overlay.classList.remove('active');
  };

  document.getElementById('closeNav').addEventListener('click', close);
  overlay.addEventListener('click', close);
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* ============================================================
   HERO SLIDER
============================================================ */
let heroIdx   = 0;
let heroTimer = null;
const HERO_INTERVAL = 4500;

function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  const dotsEl = document.getElementById('sliderDots');

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
  });

  startAutoSlide();

  const slider = document.querySelector('.hero-slider');
  slider.addEventListener('mouseenter', stopAutoSlide);
  slider.addEventListener('mouseleave', startAutoSlide);

  let touchStartX = 0;
  slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) slideMove(diff > 0 ? 1 : -1);
  }, { passive: true });
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.slider-dot');

  slides[heroIdx].classList.remove('active');
  slides[heroIdx].classList.add('exit');
  const prevIdx = heroIdx;
  setTimeout(() => slides[prevIdx].classList.remove('exit'), 600);

  heroIdx = (idx + slides.length) % slides.length;
  slides[heroIdx].classList.add('active');
  dots.forEach((d, i) => d.classList.toggle('active', i === heroIdx));
}

function slideMove(dir) {
  const slides = document.querySelectorAll('.slide');
  goToSlide((heroIdx + dir + slides.length) % slides.length);
  stopAutoSlide();
  startAutoSlide();
}

function startAutoSlide() {
  stopAutoSlide();
  heroTimer = setInterval(() => {
    const slides = document.querySelectorAll('.slide');
    goToSlide((heroIdx + 1) % slides.length);
  }, HERO_INTERVAL);
}

function stopAutoSlide() { clearInterval(heroTimer); }

/* ============================================================
   TOAST
============================================================ */
let toastT;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 3400);
}

/* ============================================================
   PARTICLES
============================================================ */
function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');
  let W, H, dots = [];

  const resize = () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 40; i++) {
    dots.push({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      a: Math.random() * 0.35 + 0.05
    });
  }

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      d.x += d.dx; d.y += d.dy;
      if (d.x < 0 || d.x > W) d.dx *= -1;
      if (d.y < 0 || d.y > H) d.dy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96,165,250,${d.a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
}

/* ============================================================
   UTILS
============================================================ */
function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

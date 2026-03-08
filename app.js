/* ═══════════════════════════════════════════════════════════════
   SHOPNOVA — SPA JavaScript
   ───────────────────────────────────────────────────────────────
   Sections:
     1.  DATA          — Products & Reviews
     2.  STATE         — App-level variables
     3.  ROUTER        — Page navigation
     4.  HELPERS       — Formatting & rendering utilities
     5.  HOME          — Home page render
     6.  LISTING       — Product listing, filters, sort, view
     7.  DETAIL        — Product detail page
     8.  CART          — Cart drawer, add / remove / qty
     9.  SEARCH        — Live search overlay
    10.  WISHLIST       — Wishlist toggle
    11.  TIMER          — Flash-sale countdown
    12.  INIT           — Bootstrap on DOMContentLoaded
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────
   1. DATA
   ───────────────────────────────────────────── */
const PRODUCTS = [
  { id:1,  name:"iPhone 15 Pro Max",           category:"Electronics", price:1199, origPrice:1299, rating:4.9, reviews:5842,  badge:"Best Seller",     emoji:"📱", desc:"The most powerful iPhone ever. Titanium design, A17 Pro chip, and a 48MP camera system that redefines what a phone can do. ProMotion 120Hz OLED display with always-on functionality." },
  { id:2,  name:"Sony WH-1000XM5",             category:"Electronics", price:279,  origPrice:349,  rating:4.8, reviews:3201,  badge:"Top Rated",        emoji:"🎧", desc:"Industry-leading noise cancellation with Auto NC Optimizer. 30-hour battery life, crystal-clear hands-free calling, and multipoint connection to two devices simultaneously." },
  { id:3,  name:"MacBook Air M3",              category:"Electronics", price:1299, origPrice:1499, rating:4.9, reviews:2890,  badge:"Editor's Choice",  emoji:"💻", desc:"Supercharged by the M3 chip. Up to 18-hour battery, fanless design, and a 13.6‑inch Liquid Retina display. The world's best consumer laptop just got better." },
  { id:4,  name:"Nike Air Max 270",            category:"Fashion",     price:129,  origPrice:160,  rating:4.7, reviews:8100,  badge:"Popular",          emoji:"👟", desc:"Nike's biggest heel Air unit yet for a super-soft ride. Breathable mesh upper keeps feet cool. Iconic silhouette that pairs with everything in your wardrobe." },
  { id:5,  name:"Instant Pot Duo 7-in-1",      category:"Home",        price:79,   origPrice:99,   rating:4.8, reviews:12400, badge:"Amazon Choice",    emoji:"🍲", desc:"Pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker, and warmer all in one. 13 built-in smart programs make weeknight dinners effortless." },
  { id:6,  name:"Kindle Paperwhite",           category:"Books",       price:139,  origPrice:169,  rating:4.7, reviews:6700,  badge:"New",              emoji:"📖", desc:"The thinnest, lightest Kindle ever with a flush-front design and 300 ppi glare-free display. Waterproof and weeks of battery life. 3 months Kindle Unlimited included." },
  { id:7,  name:"Apple Watch Series 9",        category:"Electronics", price:399,  origPrice:449,  rating:4.8, reviews:3450,  badge:"New",              emoji:"⌚", desc:"New S9 chip, double tap gesture, brighter Always-On Retina display, and carbon neutral options. Advanced health sensors track everything from heart rate to sleep." },
  { id:8,  name:"Levi's 501 Original Jeans",   category:"Fashion",     price:59,   origPrice:80,   rating:4.6, reviews:9200,  badge:"Classic",          emoji:"👖", desc:"The original blue jean since 1873. Button fly, straight leg, sits at the waist. 100% cotton denim with classic 5-pocket styling. An American icon." },
  { id:9,  name:"Dyson V15 Detect",            category:"Home",        price:649,  origPrice:749,  rating:4.8, reviews:2100,  badge:"Premium",          emoji:"🧹", desc:"A laser reveals microscopic dust you can't see. The most powerful Dyson cordless vacuum precisely measures and displays what you've picked up in real time." },
  { id:10, name:"Yoga Mat Premium",            category:"Sports",      price:38,   origPrice:55,   rating:4.6, reviews:4300,  badge:"Eco-Friendly",     emoji:"🧘", desc:"Natural tree rubber mat with 6mm cushioning, alignment lines, and non-slip surface. Includes carry strap. Certified eco-friendly, free from harmful chemicals." },
  { id:11, name:"Charlotte Tilbury Pillow Talk",category:"Beauty",     price:34,   origPrice:42,   rating:4.9, reviews:7800,  badge:"Cult Fave",        emoji:"💄", desc:"The iconic Pillow Talk lip liner in a universal pink-nude shade that flatters every skin tone. Creamy, long-lasting formula with a precision tip." },
  { id:12, name:"LEGO Technic Bugatti Chiron", category:"Toys",        price:349,  origPrice:449,  rating:4.9, reviews:1560,  badge:"Collector's Item", emoji:"🧩", desc:"3,599-piece replica of the Bugatti Chiron. Features a working W16 engine with moving pistons, functional gearbox, and authentic steering system." },
  { id:13, name:'Samsung 65" QLED 4K TV',      category:"Electronics", price:899,  origPrice:1299, rating:4.7, reviews:2240,  badge:"Deal",             emoji:"📺", desc:"Stunning 4K QLED picture quality with Quantum HDR. Object Tracking Sound and ultra-thin bezels deliver a truly cinematic experience in your living room." },
  { id:14, name:"Adidas Ultraboost 23",        category:"Sports",      price:179,  origPrice:220,  rating:4.8, reviews:5600,  badge:"Top Pick",         emoji:"🏃", desc:"Incredible energy return with every step. BOOST midsole technology provides responsive cushioning. Engineered Primeknit upper wraps your foot in adaptive comfort." },
  { id:15, name:"Vitamix 5200 Blender",        category:"Home",        price:449,  origPrice:549,  rating:4.9, reviews:8900,  badge:"Professional",     emoji:"🥤", desc:"The most popular Vitamix home blender. Variable speed control for perfect texture every time. Self-cleaning in 60 seconds. Decades of durability guaranteed." },
  { id:16, name:"Atomic Habits — James Clear", category:"Books",       price:14,   origPrice:20,   rating:4.9, reviews:32000, badge:"#1 Bestseller",    emoji:"📗", desc:"The #1 New York Times bestseller on building good habits and breaking bad ones. Over 15 million copies sold. Tiny changes, remarkable results." },
  { id:17, name:"GoPro HERO12 Black",          category:"Electronics", price:399,  origPrice:449,  rating:4.7, reviews:1890,  badge:"Adventure",        emoji:"📷", desc:"Shoot 5.3K60 video and 27MP photos with HyperSmooth 6.0 stabilization. Waterproof to 33ft, longer battery, vertical capture for social media." },
  { id:18, name:"The Ordinary Skincare Set",   category:"Beauty",      price:48,   origPrice:65,   rating:4.7, reviews:6100,  badge:"Bundle",           emoji:"🧴", desc:"Complete daily routine: Hyaluronic Acid 2%+B5, Niacinamide 10%+Zinc, AHA/BHA Peeling Solution, and Natural Moisturizing Factors." },
  { id:19, name:"Weber Spirit II E-310 Grill", category:"Home",        price:549,  origPrice:649,  rating:4.8, reviews:3300,  badge:"Summer Sale",      emoji:"🔥", desc:"3-burner gas grill with GS4 grilling system. Porcelain-enameled cast-iron grates, Infinity ignition, and an easy-clean disposable drip pan." },
  { id:20, name:"Monopoly Classic Board Game", category:"Toys",        price:19,   origPrice:28,   rating:4.7, reviews:14000, badge:"Family Fave",      emoji:"🎲", desc:"The classic property trading game for the whole family. 8 tokens, 28 Title Deed cards, and hours of strategy, negotiation, and fun." },
  { id:21, name:"Patagonia Fleece Jacket",     category:"Fashion",     price:149,  origPrice:189,  rating:4.8, reviews:2800,  badge:"Sustainable",      emoji:"🧥", desc:"100% recycled polyester fleece. Warm, lightweight, durable. Classic zip design with zippered hand pockets and a hem drawcord for a custom fit." },
  { id:22, name:"Bose SoundLink Flex",         category:"Electronics", price:149,  origPrice:179,  rating:4.7, reviews:4200,  badge:"Waterproof",       emoji:"🔊", desc:"Rugged, waterproof Bluetooth speaker with PositionIQ for optimal sound anywhere. 12-hour battery. Floats in water. Made for the outdoors." },
  { id:23, name:"Theragun Pro Massager",       category:"Sports",      price:499,  origPrice:599,  rating:4.8, reviews:1700,  badge:"Pro",              emoji:"💆", desc:"Professional percussive therapy with 16mm amplitude, OLED display, and rotating arm. Quietest motor ever. Relieves soreness, stiffness, and tension." },
  { id:24, name:"Nespresso Vertuo Plus",       category:"Home",        price:179,  origPrice:229,  rating:4.7, reviews:5500,  badge:"Coffee Lover",     emoji:"☕", desc:"One-touch brewing across 5 cup sizes. Centrifusion technology extracts every note of flavor. Auto-eject capsule keeps things clean and effortless." },
];

const REVIEWS = [
  { name:"Sarah M.",  avatar:"👩",  rating:5, date:"Jan 15, 2026", helpful:142, text:"Absolutely love this product! Exceeded all my expectations. The quality is outstanding and delivery was super fast. Would definitely recommend to anyone." },
  { name:"James K.",  avatar:"👨",  rating:4, date:"Dec 28, 2025", helpful:89,  text:"Great product overall — exactly as described. Setup was straightforward and works perfectly. Only minor note: the packaging could be more eco-friendly." },
  { name:"Priya R.",  avatar:"🧑",  rating:5, date:"Feb 2, 2026",  helpful:203, text:"This is my second purchase — that says it all. Flawless performance, beautiful design, worth every penny. 10/10 would buy again without hesitation." },
  { name:"Alex T.",   avatar:"👤",  rating:5, date:"Mar 1, 2026",  helpful:76,  text:"Best purchase I've made this year. Customer support was incredibly helpful too. Shipping was amazingly fast — arrived the very next day!" },
];

/* ─────────────────────────────────────────────
   2. STATE
   ───────────────────────────────────────────── */
const state = {
  cart:          [],           // { ...product, qty }
  wishlist:      new Set(),    // product ids
  currentPage:   'home',
  currentProduct: null,        // product id shown in detail
  detailQty:     1,
  filters: {
    cat:    'All',
    price:  'all',
    rating: 0,
    search: '',
  },
  sort:          'default',
  viewMode:      'grid',       // 'grid' | 'list'
  timerHandle:   null,
};

/* ─────────────────────────────────────────────
   3. ROUTER
   ───────────────────────────────────────────── */

/**
 * Navigate to a named page: 'home' | 'listing' | 'detail'
 * Optionally pass { productId } when navigating to detail,
 * or { cat } to pre-filter the listing page.
 */
function showPage(page, opts = {}) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + page);
  if (!target) return;
  target.classList.add('active');

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
  const navLink = document.getElementById('nav-' + page);
  if (navLink) navLink.classList.add('active');

  state.currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Page-specific logic
  if (page === 'home') {
    renderHomeProducts();
  }

  if (page === 'listing') {
    if (opts.cat) {
      state.filters.cat = opts.cat;
      syncCategoryFilter(opts.cat);
    }
    renderListing();
  }

  if (page === 'detail' && opts.productId) {
    state.currentProduct = opts.productId;
    state.detailQty = 1;
    populateDetail(opts.productId);
  }
}

/* ─────────────────────────────────────────────
   4. HELPERS
   ───────────────────────────────────────────── */

/** Format number as dollar string: 1299 → "$1,299.00" */
function formatPrice(n) {
  return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** Build star string for a numeric rating: 4.8 → "★★★★½" */
function buildStars(rating) {
  const full = Math.floor(rating);
  const half = (rating % 1) >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '');
}

/** Discount percentage between two prices */
function discountPct(price, orig) {
  if (!orig || orig <= price) return 0;
  return Math.round((1 - price / orig) * 100);
}

/** Clamp a value between min and max */
function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

/**
 * Generate the HTML markup for a single product card.
 * Used by home, listing, and related-products grids.
 */
function productCardHTML(p) {
  const discount  = discountPct(p.price, p.origPrice);
  const isWished  = state.wishlist.has(p.id);

  return `
    <div class="product-card" data-id="${p.id}" onclick="showPage('detail',{productId:${p.id}})">
      <div class="product-img">
        <span class="product-emoji">${p.emoji}</span>
        ${p.badge  ? `<span class="product-badge">${p.badge}</span>` : ''}
        ${discount ? `<span class="discount-tag">-${discount}%</span>` : ''}
        <button
          class="quick-wish ${isWished ? 'wished' : ''}"
          onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)"
          title="${isWished ? 'Remove from wishlist' : 'Add to wishlist'}"
          aria-label="Wishlist"
        >${isWished ? '♥' : '♡'}</button>
      </div>
      <div class="product-body">
        <div class="product-cat">${p.category}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-stars">
          <span class="stars">${buildStars(p.rating)}</span>
          <span class="reviews-sm">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price-row">
          <span class="price-cur">${formatPrice(p.price)}</span>
          ${p.origPrice ? `<span class="price-old">${formatPrice(p.origPrice)}</span>` : ''}
        </div>
        <button
          class="btn-add-cart"
          onclick="event.stopPropagation(); addToCart(${p.id})"
          aria-label="Add ${p.name} to cart"
        >Add to Cart</button>
      </div>
    </div>`;
}

/** Inject an array of products into a container element */
function renderProductsInto(containerId, products) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = products.length
    ? products.map(productCardHTML).join('')
    : '<div class="no-results">No products found.</div>';
}

/* ─────────────────────────────────────────────
   5. HOME PAGE
   ───────────────────────────────────────────── */

/** Render the first 8 products in the "Trending" grid on the home page */
function renderHomeProducts() {
  renderProductsInto('home-products', PRODUCTS.slice(0, 8));
}

/* ─────────────────────────────────────────────
   6. LISTING PAGE
   ───────────────────────────────────────────── */

/** Apply the current filter + sort state and return a product array */
function getFilteredProducts() {
  let list = [...PRODUCTS];

  // ── Category filter
  if (state.filters.cat !== 'All') {
    list = list.filter(p => p.category === state.filters.cat);
  }

  // ── Price filter
  const price = state.filters.price;
  if (price !== 'all') {
    if (price === '500+') {
      list = list.filter(p => p.price >= 500);
    } else {
      const [mn, mx] = price.split('-').map(Number);
      list = list.filter(p => p.price >= mn && p.price <= mx);
    }
  }

  // ── Rating filter
  if (state.filters.rating > 0) {
    list = list.filter(p => p.rating >= state.filters.rating);
  }

  // ── Search filter
  if (state.filters.search.trim()) {
    const q = state.filters.search.trim().toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // ── Sort
  switch (state.sort) {
    case 'price-asc':  list.sort((a, b) => a.price  - b.price);  break;
    case 'price-desc': list.sort((a, b) => b.price  - a.price);  break;
    case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
    case 'reviews':    list.sort((a, b) => b.reviews - a.reviews); break;
    case 'newest':     list.sort((a, b) => b.id - a.id);         break;
    // 'default' — keep original order
  }

  return list;
}

/** Re-render the listing grid and update the result count label */
function renderListing() {
  const products = getFilteredProducts();
  const el = document.getElementById('listing-products');
  if (!el) return;

  el.className = 'products-grid' + (state.viewMode === 'list' ? ' list-view' : '');

  document.getElementById('results-count').textContent =
    `Showing ${products.length} product${products.length !== 1 ? 's' : ''}`;

  el.innerHTML = products.length
    ? products.map(productCardHTML).join('')
    : '<div class="no-results">No products match your filters.<br/><small>Try adjusting the sidebar filters.</small></div>';
}

/**
 * Called by filter <li> clicks.
 * @param {HTMLElement} el  - The clicked filter item
 * @param {string}      type - 'cat' | 'price' | 'rating'
 */
function applyFilter(el, type) {
  // Update active class within the same list
  el.closest('.filter-list')
    .querySelectorAll('.filter-item')
    .forEach(i => i.classList.remove('active'));
  el.classList.add('active');

  // Commit to state
  if (type === 'cat')    state.filters.cat    = el.dataset.cat;
  if (type === 'price')  state.filters.price  = el.dataset.price;
  if (type === 'rating') state.filters.rating = parseInt(el.dataset.rating, 10);

  renderListing();
}

/**
 * Sync the sidebar category filter UI to match `cat` string
 * (used when navigating from home category tiles).
 */
function syncCategoryFilter(cat) {
  document.querySelectorAll('#category-filters .filter-item').forEach(el => {
    el.classList.toggle('active', el.dataset.cat === cat);
  });
}

/** Called from the sort <select> onChange */
function sortProducts(value) {
  state.sort = value;
  renderListing();
}

/** Toggle between grid and list view */
function setView(mode, btn) {
  state.viewMode = mode;
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderListing();
}

/**
 * Navigate to listing with a pre-selected category.
 * Called from the Home category tiles.
 */
function filterCategory(cat) {
  showPage('listing', { cat });
}

/* ─────────────────────────────────────────────
   7. PRODUCT DETAIL
   ───────────────────────────────────────────── */

/**
 * Populate every element on the detail page for product `id`.
 * Renders reviews + related products too.
 */
function populateDetail(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;

  // ── Core info
  setText('detail-title',         p.name);
  setText('detail-price',         formatPrice(p.price));
  setText('detail-stars',         buildStars(p.rating));
  setText('detail-reviews',       `(${p.reviews.toLocaleString()} reviews)`);
  setText('detail-desc',          p.desc);
  setText('detail-rating-big',    p.rating.toFixed(1));
  setText('detail-breadcrumb-name', p.name);
  setText('gallery-emoji',        p.emoji);

  // ── Badge
  const badge = document.getElementById('detail-badge');
  if (badge) {
    badge.textContent    = p.badge || '';
    badge.style.display  = p.badge ? '' : 'none';
  }

  // ── Pricing
  setText('detail-orig', p.origPrice ? formatPrice(p.origPrice) : '');
  const save    = discountPct(p.price, p.origPrice);
  const saveEl  = document.getElementById('detail-save');
  if (saveEl) {
    saveEl.textContent   = save ? `Save ${save}%` : '';
    saveEl.style.display = save ? '' : 'none';
  }

  // ── Quantity reset
  state.detailQty = 1;
  setText('qty-val', '1');

  // ── Reviews
  const revEl = document.getElementById('reviews-list');
  if (revEl) {
    revEl.innerHTML = REVIEWS.map(r => `
      <div class="review-card">
        <div class="rev-header">
          <span class="rev-avatar">${r.avatar}</span>
          <span class="rev-name">${r.name}</span>
          <span class="rev-stars">${'★'.repeat(r.rating)}</span>
          <span class="rev-date">${r.date}</span>
        </div>
        <p class="rev-text">${r.text}</p>
        <div class="rev-helpful">
          <button class="helpful-btn" onclick="markHelpful(this, ${r.helpful})">
            👍 Helpful (${r.helpful})
          </button>
        </div>
      </div>`).join('');
  }

  // ── Related products (same category, excluding current)
  const related = PRODUCTS
    .filter(x => x.category === p.category && x.id !== id)
    .slice(0, 4);
  renderProductsInto('related-products', related);
}

/** Utility: set textContent safely */
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

/** +/- buttons on detail page quantity control */
function changeQty(delta) {
  state.detailQty = clamp(state.detailQty + delta, 1, 99);
  setText('qty-val', state.detailQty);
}

/** Add the currently-viewed product (with selected qty) to cart */
function addCurrentToCart() {
  if (state.currentProduct) {
    addToCart(state.currentProduct, state.detailQty);
  }
}

/** Color swatch selection */
function selectSwatch(el) {
  el.closest('.color-swatches')
    .querySelectorAll('.swatch')
    .forEach(s => s.classList.remove('active'));
  el.classList.add('active');
}

/** "Was this helpful?" button on reviews */
function markHelpful(btn, base) {
  if (btn.dataset.voted) return;
  btn.dataset.voted = '1';
  const newCount = base + 1;
  btn.textContent = `👍 Helpful (${newCount})`;
  btn.style.color = 'var(--accent)';
}

/* ─────────────────────────────────────────────
   8. CART
   ───────────────────────────────────────────── */

/** Open / close the cart slide-in drawer */
function toggleCart() {
  const drawer  = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  const isOpen  = drawer.classList.toggle('open');
  overlay.classList.toggle('open', isOpen);
  // Trap focus when open
  if (isOpen) {
    const closeBtn = drawer.querySelector('.close-btn');
    if (closeBtn) closeBtn.focus();
  }
}

/**
 * Add `qty` units of product `id` to the cart.
 * Merges if the product already exists.
 */
function addToCart(id, qty = 1) {
  const product  = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const existing = state.cart.find(c => c.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ ...product, qty });
  }

  refreshCartUI();
  showToast(`✓ "${product.name}" added to cart`);
}

/** Change qty for a cart line; remove if qty reaches 0 */
function updateCartQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(c => c.id !== id);
  }
  refreshCartUI();
}

/** Remove a product from the cart entirely */
function removeFromCart(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  refreshCartUI();
}

/** Re-render cart badge, item list, and total */
function refreshCartUI() {
  // Badge count
  const totalItems = state.cart.reduce((sum, c) => sum + c.qty, 0);
  setText('cart-count', totalItems);

  const itemsEl  = document.getElementById('cart-items');
  const footerEl = document.getElementById('cart-footer');
  if (!itemsEl || !footerEl) return;

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        Your cart is empty.<br/>
        <span onclick="toggleCart(); showPage('listing')">Start shopping →</span>
      </div>`;
    footerEl.style.display = 'none';
    return;
  }

  // Item rows
  itemsEl.innerHTML = state.cart.map(c => `
    <div class="cart-item" data-id="${c.id}">
      <div class="ci-emoji">${c.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${c.name}</div>
        <div class="ci-qty-row">
          <button onclick="updateCartQty(${c.id}, -1)" aria-label="Decrease">−</button>
          <span>${c.qty}</span>
          <button onclick="updateCartQty(${c.id},  1)" aria-label="Increase">+</button>
          <button class="ci-remove" onclick="removeFromCart(${c.id})" aria-label="Remove">✕</button>
        </div>
      </div>
      <div class="ci-price">${formatPrice(c.price * c.qty)}</div>
    </div>`).join('');

  // Grand total
  const grandTotal = state.cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  setText('cart-total', formatPrice(grandTotal));
  footerEl.style.display = 'block';
}

/* ─────────────────────────────────────────────
   9. SEARCH
   ───────────────────────────────────────────── */

/** Live search — filters listing page as user types */
function setupSearch() {
  const input = document.querySelector('.nav-search');
  if (!input) return;

  input.addEventListener('input', e => {
    const q = e.target.value.trim();
    state.filters.search = q;

    if (q.length > 0) {
      // Navigate to listing page if not already there
      if (state.currentPage !== 'listing') {
        showPage('listing');
      } else {
        renderListing();
      }
    } else {
      state.filters.search = '';
      if (state.currentPage === 'listing') renderListing();
    }
  });

  // Clear search on Escape
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      input.value = '';
      state.filters.search = '';
      input.blur();
      if (state.currentPage === 'listing') renderListing();
    }
    // Go to listing on Enter
    if (e.key === 'Enter' && input.value.trim()) {
      showPage('listing');
    }
  });
}

/* ─────────────────────────────────────────────
   10. WISHLIST
   ───────────────────────────────────────────── */

/**
 * Toggle a product in/out of the wishlist.
 * Updates the button icon immediately.
 */
function toggleWishlist(id, btn) {
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    btn.textContent = '♡';
    btn.classList.remove('wished');
    showToast('Removed from wishlist');
  } else {
    state.wishlist.add(id);
    btn.textContent = '♥';
    btn.classList.add('wished');
    showToast('♥ Added to wishlist');
  }

  // Update wishlist count badge (if element exists)
  const badge = document.getElementById('wishlist-count');
  if (badge) badge.textContent = state.wishlist.size;
}

/* ─────────────────────────────────────────────
   TOAST
   ───────────────────────────────────────────── */

let toastTimeout = null;

/** Show a brief toast notification at the bottom of the screen */
function showToast(message) {
  let toast = document.getElementById('cart-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id        = 'cart-toast';
    toast.className = 'cart-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ─────────────────────────────────────────────
   11. FLASH SALE TIMER
   ───────────────────────────────────────────── */

/** Start and tick the countdown clock on the home page */
function startTimer() {
  // Initial values (8h 47m 23s remaining)
  let h = 8, m = 47, s = 23;

  const tick = () => {
    s--;
    if (s < 0)  { s = 59; m--; }
    if (m < 0)  { m = 59; h--; }
    if (h < 0)  { h = 23; m = 59; s = 59; } // loop daily

    setText('th', String(h).padStart(2, '0'));
    setText('tm', String(m).padStart(2, '0'));
    setText('ts', String(s).padStart(2, '0'));
  };

  state.timerHandle = setInterval(tick, 1000);
}

/* ─────────────────────────────────────────────
   KEYBOARD SHORTCUTS
   ───────────────────────────────────────────── */
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', e => {
    // Close cart with Escape
    if (e.key === 'Escape') {
      const drawer = document.getElementById('cart-drawer');
      if (drawer && drawer.classList.contains('open')) toggleCart();
    }
    // Shortcut: Ctrl/Cmd + K → focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const search = document.querySelector('.nav-search');
      if (search) search.focus();
    }
  });
}

/* ─────────────────────────────────────────────
   SCROLL EFFECTS
   ───────────────────────────────────────────── */

/** Add a subtle scroll-triggered fade-in to product cards */
function setupScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  // Re-observe whenever new cards are injected
  const gridObserver = new MutationObserver(() => {
    document.querySelectorAll('.product-card:not([data-observed])').forEach(card => {
      card.dataset.observed = '1';
      card.style.opacity    = '0';
      card.style.transform  = 'translateY(20px)';
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      observer.observe(card);
    });
  });

  ['home-products', 'listing-products', 'related-products'].forEach(id => {
    const el = document.getElementById(id);
    if (el) gridObserver.observe(el, { childList: true });
  });
}

/* ─────────────────────────────────────────────
   12. INIT
   ───────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  // Render initial home page products
  renderHomeProducts();

  // Start the flash-sale countdown timer
  startTimer();

  // Wire up live search
  setupSearch();

  // Keyboard shortcuts (Esc, Ctrl+K)
  setupKeyboardShortcuts();

  // Scroll-triggered fade-in for product cards
  setupScrollAnimations();

  console.log(
    '%cShopNova SPA loaded ✓',
    'color:#FF6B35; font-weight:bold; font-size:14px;'
  );
});

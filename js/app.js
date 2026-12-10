/* ==========================================================================
   SNOOT CLUB — Multi-Page Ecommerce Application Script
   Handles shared chrome (Header, Footer, Cart, Wishlist, Search, Modals),
   localStorage persistence, page-specific views, Birthday Builder, and
   Razorpay-ready Checkout hooks.
   ========================================================================== */

(function () {
  "use strict";

  const CONFIG = window.SNOOT_CONFIG;
  const ASSETS = window.SNOOT_ASSETS;
  const CATEGORIES = window.SNOOT_CATEGORIES;
  const PRODUCTS = window.SNOOT_PRODUCTS;
  const BIRTHDAY_ITEMS = window.SNOOT_BIRTHDAY_ITEMS;
  const BIRTHDAY_DECOR = window.SNOOT_BIRTHDAY_DECOR;
  const INDIAN_STATES = window.SNOOT_INDIAN_STATES;
  const POLICIES = window.SNOOT_POLICIES;

  const STORAGE_KEY = "snoot_club_store_v1";

  /* ------------------------------------------------------------------------
     1. STATE & PERSISTENCE
     ------------------------------------------------------------------------ */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {};
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        cart: state.cart,
        wishlist: state.wishlist,
        discountCode: state.discountCode,
        petProfile: state.petProfile
      }));
    } catch (e) {}
  }

  const persisted = loadState();
  const params = new URLSearchParams(window.location.search);

  const state = {
    page: document.body.dataset.page || "home",
    cart: Array.isArray(persisted.cart) ? persisted.cart : [],
    wishlist: Array.isArray(persisted.wishlist) ? persisted.wishlist : [],
    discountCode: persisted.discountCode || "",
    petProfile: persisted.petProfile || { name: "Laddoo", type: "dog" },
    shopFilterPet: document.body.dataset.shopPet || params.get("pet") || "all",
    shopFilterCat: document.body.dataset.shopCat || params.get("cat") || "all",
    shopSearchQuery: (params.get("q") || "").trim(),
    shopSort: "featured",
    productId: document.body.dataset.productId || params.get("id") || "mesh-harness",
    builder: {
      petName: (persisted.petProfile && persisted.petProfile.name) || "Laddoo",
      petType: "dog",
      occasion: "Birthday",
      selectedItems: ["bday-hat", "bday-bandana"],
      selectedDecor: ["decor-balloons"]
    },
    paymentMethod: "upi",
    lastDemoOrder: null
  };

  // Redirect legacy ?cat= or ?pet= query links on shop.html to their dedicated static HTML pages
  if (state.page === "shop" && (params.get("cat") || params.get("pet"))) {
    const catMap = {
      "Toys & Play": "shop-toys-play.html",
      "Beds & Comfort": "shop-beds-comfort.html",
      "Walk & Travel": "shop-walk-travel.html",
      "Feeding Time": "shop-feeding-time.html",
      "Grooming & Hygiene": "shop-grooming-hygiene.html",
      "Birthday & Gifts": "shop-birthday-gifts.html"
    };
    const c = params.get("cat");
    const p = params.get("pet");
    if (c && catMap[c]) { window.location.replace(catMap[c]); return; }
    if (p === "dog") { window.location.replace("dogs.html"); return; }
    if (p === "cat") { window.location.replace("cats.html"); return; }
  }

  if (params.has("cart") || params.has("bag") || params.has("checkout")) {
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = "noindex, nofollow";
  }

  /* ------------------------------------------------------------------------
     2. HELPERS
     ------------------------------------------------------------------------ */
  function formatINR(amount) {
    return CONFIG.currencySymbol + Number(amount || 0).toLocaleString("en-IN");
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function showToast(message, type = "pink") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const bg = type === "mint" ? "bg-mint text-cocoa" : type === "dark" ? "bg-cocoa text-cream" : "bg-boop text-cocoa";
    const el = document.createElement("div");
    el.className = `${bg} px-4 py-3 rounded-2xl border-2 border-cocoa shadow-snoot-sm font-heading font-semibold text-sm flex items-center gap-2 pointer-events-auto transition-all duration-300 translate-y-4 opacity-0`;
    el.innerHTML = `<span>${escapeHTML(message)}</span>`;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.remove("translate-y-4", "opacity-0"));
    setTimeout(() => {
      el.classList.add("translate-y-4", "opacity-0");
      setTimeout(() => el.remove(), 300);
    }, 2800);
  }

  let confettiLoadPromise = null;
  function loadConfetti() {
    if (typeof window.confetti === "function") return Promise.resolve(window.confetti);
    if (!confettiLoadPromise) {
      confettiLoadPromise = new Promise(resolve => {
        const sc = document.createElement("script");
        sc.src = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";
        sc.defer = true;
        sc.onload = () => resolve(window.confetti);
        sc.onerror = () => resolve(null);
        document.head.appendChild(sc);
      });
    }
    return confettiLoadPromise;
  }

  function fireBoopConfetti() {
    loadConfetti().then(fn => {
      if (typeof fn === "function") {
        fn({
          particleCount: 42,
          spread: 62,
          origin: { y: 0.78 },
          colors: ["#FF8FA3", "#F2B45A", "#BFE8D5", "#4B2E2A"]
        });
      }
    });
  }

  function noseIconSVG(cls = "w-5 h-5") {
    return `
      <svg class="${cls}" viewBox="0 0 32 24" fill="currentColor" aria-hidden="true">
        <path d="M16 23C9 23 2 16 2 9.5C2 4.2 7.5 1 16 1C24.5 1 30 4.2 30 9.5C30 16 23 23 16 23Z"/>
        <ellipse cx="11.2" cy="10.2" rx="2.3" ry="3.1" transform="rotate(-16 11.2 10.2)" fill="#FFF7EC" opacity="0.45"/>
        <ellipse cx="20.8" cy="10.2" rx="2.3" ry="3.1" transform="rotate(16 20.8 10.2)" fill="#FFF7EC" opacity="0.45"/>
      </svg>
    `;
  }

  function scallopSVG(topBg, bottomColor) {
    return `
      <div class="scallop-divider ${topBg}">
        <svg viewBox="0 0 1200 28" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,28 L0,14 Q30,0 60,14 T120,14 T180,14 T240,14 T300,14 T360,14 T420,14 T480,14 T540,14 T600,14 T660,14 T720,14 T780,14 T840,14 T900,14 T960,14 T1020,14 T1080,14 T1140,14 T1200,14 L1200,28 Z" fill="${bottomColor}"/>
        </svg>
      </div>
    `;
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const hasDiscount = state.discountCode.toUpperCase() === CONFIG.demoDiscountCode && subtotal > 0;
    const discount = hasDiscount ? Math.round(subtotal * (CONFIG.demoDiscountPercent / 100)) : 0;
    const total = Math.max(0, subtotal - discount);
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    return { subtotal, discount, total, count, hasDiscount };
  }

  function addToCart({ id, name, price, image, variant = "", qty = 1, meta = "" }) {
    const key = `${id}__${variant}__${meta}`;
    const existing = state.cart.find(item => item.key === key);
    if (existing) existing.qty += qty;
    else state.cart.push({ key, id, name, price, image, variant, qty, meta });

    saveState();
    updateHeaderBadges(true);
    renderCartDrawer();
    fireBoopConfetti();
    showToast(`Added ${name} to your happy bag!`);
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex(item => item.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveState();
    updateHeaderBadges(false);
    renderCartDrawer();
    if (state.page === "checkout") renderCurrentPage();
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter(item => item.key !== key);
    saveState();
    updateHeaderBadges(false);
    renderCartDrawer();
    if (state.page === "checkout") renderCurrentPage();
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const prod = PRODUCTS.find(p => p.id === productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast(`Saved ${prod ? prod.name : "item"} to your wishlist!`, "mint");
    } else {
      state.wishlist.splice(idx, 1);
      showToast("Removed from wishlist", "dark");
    }
    saveState();
    updateHeaderBadges(false);
    renderWishlistDrawer();
    document.querySelectorAll(`[data-wishlist-btn="${productId}"]`).forEach(btn => {
      const active = state.wishlist.includes(productId);
      btn.classList.toggle("bg-boop", active);
      btn.classList.toggle("bg-white/90", !active);
      const svg = btn.querySelector("svg");
      if (svg) svg.setAttribute("fill", active ? "#4B2E2A" : "none");
    });
  }

  function updateHeaderBadges(popCart = false) {
    const { count } = getCartTotals();
    const cartBadge = document.getElementById("cart-badge");
    if (cartBadge) cartBadge.textContent = count;
    if (popCart) {
      const icon = document.getElementById("cart-icon");
      if (icon) {
        icon.classList.remove("animate-cart-pop");
        void icon.offsetWidth;
        icon.classList.add("animate-cart-pop");
      }
    }
    const wishBadge = document.getElementById("wishlist-badge");
    if (wishBadge) {
      if (state.wishlist.length > 0) {
        wishBadge.textContent = state.wishlist.length;
        wishBadge.classList.remove("hidden");
      } else {
        wishBadge.classList.add("hidden");
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. SHARED LAYOUT SHELL (Announcement, Navbar, Footer, Drawers, Modals)
     ------------------------------------------------------------------------ */
  function injectSharedShell() {
    const headerMount = document.getElementById("site-header-mount");
    const footerMount = document.getElementById("site-footer-mount");
    const overlaysMount = document.getElementById("site-overlays-mount");

    if (headerMount && headerMount.dataset.prerendered !== "true") {
      headerMount.innerHTML = `
        <div id="announcement-bar" class="bg-cocoa text-cream text-xs sm:text-sm font-semibold relative z-40">
          <div class="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
            <span class="inline-flex items-center gap-1.5 text-[11px] sm:text-sm">
              ${noseIconSVG("w-3.5 h-3.5 sm:w-4 sm:h-4 text-boop shrink-0")}
              <span>Hey, snoot! Your next happy delivery starts here.</span>
            </span>
            <span class="hidden md:inline-block text-biscuit">•</span>
            <button id="promo-pill-btn" type="button" class="inline-flex items-center gap-1 bg-boop/20 hover:bg-boop/30 text-biscuit border border-biscuit/30 px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs transition cursor-pointer">
              From ₹199 · Code <strong class="font-bold text-cream">${CONFIG.demoDiscountCode}</strong>
            </button>
          </div>
        </div>

        <header class="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b-2 border-cocoa/10">
          <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-14 sm:h-20 gap-2 sm:gap-3">
              <div class="flex items-center lg:hidden">
                <button id="mobile-menu-open" type="button" aria-label="Open menu" class="p-2 -ml-1 rounded-2xl text-cocoa hover:bg-mint/40 transition min-w-[40px] min-h-[40px] flex items-center justify-center">
                  <i data-lucide="menu" class="w-6 h-6"></i>
                </button>
              </div>

              <a href="index.html" class="flex items-center gap-2 shrink-0" aria-label="Snoot Club Home">
                <img src="assets/logo-wordmark.svg" alt="snoot club" class="h-7 sm:h-10 w-auto" />
              </a>

              <nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-1 xl:gap-2">
                <a href="shop.html" class="px-3.5 py-2 rounded-full font-heading font-medium text-[15px] text-cocoa hover:bg-mint/50 transition whitespace-nowrap">Shop All</a>
                <a href="dogs.html" class="px-3.5 py-2 rounded-full font-heading font-medium text-[15px] text-cocoa hover:bg-mint/50 transition whitespace-nowrap">Dogs</a>
                <a href="cats.html" class="px-3.5 py-2 rounded-full font-heading font-medium text-[15px] text-cocoa hover:bg-mint/50 transition whitespace-nowrap">Cats</a>
                <a href="birthday.html" class="px-3.5 py-2 rounded-full font-heading font-medium text-[15px] text-cocoa hover:bg-biscuit/40 transition whitespace-nowrap inline-flex items-center gap-1.5">
                  <span>Birthday &amp; Gifts</span>
                  <span class="bg-boop text-cocoa text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">BUILD</span>
                </a>
                <a href="club-box.html" class="px-3.5 py-2 rounded-full font-heading font-medium text-[15px] text-cocoa hover:bg-mint/50 transition whitespace-nowrap">Monthly Box</a>
                <a href="about.html" class="px-3.5 py-2 rounded-full font-heading font-medium text-[15px] text-cocoa hover:bg-mint/50 transition whitespace-nowrap">Our Story</a>
              </nav>

              <div class="flex items-center gap-1 sm:gap-2">
                <button id="open-search-btn" type="button" aria-label="Search products" class="p-2.5 rounded-full text-cocoa hover:bg-biscuit/30 transition cursor-pointer">
                  <i data-lucide="search" class="w-5 h-5"></i>
                </button>
                <button id="open-account-btn" type="button" aria-label="Snoot Club Account" class="hidden sm:inline-flex p-2.5 rounded-full text-cocoa hover:bg-mint/50 transition cursor-pointer">
                  <i data-lucide="user" class="w-5 h-5"></i>
                </button>
                <button id="open-wishlist-btn" type="button" aria-label="Wishlist" class="relative p-2.5 rounded-full text-cocoa hover:bg-boop/25 transition cursor-pointer">
                  <i data-lucide="heart" class="w-5 h-5"></i>
                  <span id="wishlist-badge" class="hidden absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-biscuit text-cocoa text-[11px] font-extrabold flex items-center justify-center border border-cocoa">0</span>
                </button>
                <button id="open-cart-btn" type="button" aria-label="Shopping Bag" class="relative inline-flex items-center gap-1.5 bg-boop hover:bg-boopDark text-cocoa font-heading font-semibold px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">
                  <i id="cart-icon" data-lucide="shopping-bag" class="w-4 h-4 sm:w-5 sm:h-5"></i>
                  <span class="hidden sm:inline text-sm">Bag</span>
                  <span id="cart-badge" class="min-w-[20px] h-[20px] px-1 rounded-full bg-cream text-cocoa text-xs font-extrabold flex items-center justify-center border border-cocoa">0</span>
                </button>
              </div>
            </div>
          </div>
        </header>
      `;
    }

    if (footerMount && footerMount.dataset.prerendered !== "true") {
      footerMount.innerHTML = `
        ${scallopSVG("bg-cream", "#4B2E2A")}
        <footer class="bg-cocoa text-cream pt-12 pb-8">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-cream/15">
              <div class="lg:col-span-4 space-y-4">
                <a href="index.html" class="inline-flex items-center gap-2 font-heading font-bold text-2xl text-cream">
                  <span>snoot <span class="text-boop">club</span></span>
                </a>
                <p class="text-cream/80 text-sm leading-relaxed max-w-sm">
                  For the whole family, tails included. Playful Indian pet lifestyle essentials, birthday kits, and monthly happy boxes built for Indian homes, weather, and pets of every kind — Indies always welcome.
                </p>
                <div class="flex items-center gap-3 pt-1">
                  <button type="button" data-policy="instagram" class="inline-flex items-center gap-2 bg-cream/10 hover:bg-boop hover:text-cocoa text-cream px-3.5 py-2 rounded-full text-xs font-bold transition cursor-pointer">
                    <i data-lucide="instagram" class="w-4 h-4"></i> Instagram
                  </button>
                  <button type="button" data-policy="whatsapp" class="inline-flex items-center gap-2 bg-cream/10 hover:bg-mint hover:text-cocoa text-cream px-3.5 py-2 rounded-full text-xs font-bold transition cursor-pointer">
                    <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp
                  </button>
                </div>
                <div class="text-xs text-cream/60 pt-2 space-y-1">
                  <p><strong class="text-cream/85">Contact (Placeholder):</strong> hello@snootclub.example · +91 00000 00000</p>
                  <p><strong class="text-cream/85">Studio Address (Placeholder):</strong> Snoot Club HQ, India</p>
                </div>
              </div>

              <div class="lg:col-span-2 space-y-3">
                <h3 class="font-heading font-semibold text-biscuit text-base">Shop</h3>
                <ul class="space-y-2 text-sm text-cream/80">
                  <li><a href="shop.html?cat=Toys+%26+Play" class="hover:text-boop transition">Toys &amp; Play</a></li>
                  <li><a href="shop.html?cat=Beds+%26+Comfort" class="hover:text-boop transition">Beds &amp; Comfort</a></li>
                  <li><a href="shop.html?cat=Walk+%26+Travel" class="hover:text-boop transition">Walk &amp; Travel</a></li>
                  <li><a href="shop.html?cat=Feeding+Time" class="hover:text-boop transition">Feeding Time</a></li>
                  <li><a href="shop.html?cat=Grooming+%26+Hygiene" class="hover:text-boop transition">Grooming &amp; Hygiene</a></li>
                  <li><a href="birthday.html" class="hover:text-boop transition">Birthday &amp; Gifts</a></li>
                </ul>
              </div>

              <div class="lg:col-span-3 space-y-3">
                <h3 class="font-heading font-semibold text-biscuit text-base">Club &amp; Care</h3>
                <ul class="space-y-2 text-sm text-cream/80">
                  <li><a href="about.html" class="hover:text-boop transition">About Us</a></li>
                  <li><a href="club-box.html" class="hover:text-boop transition">Monthly Club Box</a></li>
                  <li><button type="button" data-policy="contact" class="hover:text-boop transition text-left cursor-pointer">Contact Us</button></li>
                  <li><button type="button" data-policy="faqs" class="hover:text-boop transition text-left cursor-pointer">FAQs</button></li>
                  <li><button type="button" data-policy="shipping" class="hover:text-boop transition text-left cursor-pointer">Shipping Policy</button></li>
                  <li><button type="button" data-policy="returns" class="hover:text-boop transition text-left cursor-pointer">Return &amp; Refund Policy</button></li>
                  <li><button type="button" data-policy="privacy" class="hover:text-boop transition text-left cursor-pointer">Privacy Policy</button></li>
                  <li><button type="button" data-policy="terms" class="hover:text-boop transition text-left cursor-pointer">Terms &amp; Conditions</button></li>
                </ul>
              </div>

              <div class="lg:col-span-3 space-y-3">
                <h3 class="font-heading font-semibold text-biscuit text-base">Boop Mail</h3>
                <p class="text-sm text-cream/80">Drops, Indie spotlights, and birthday freebies — straight to your inbox.</p>
                <form id="footer-newsletter-form" class="space-y-2.5">
                  <label for="footer-email" class="sr-only">Email address</label>
                  <input id="footer-email" type="email" required placeholder="yourname@email.com" class="w-full px-4 py-2.5 rounded-2xl bg-cream/10 border border-cream/25 text-cream placeholder-cream/50 text-sm focus:outline-none focus:border-boop" />
                  <button type="submit" class="w-full bg-boop hover:bg-boopDark text-cocoa font-heading font-semibold py-2.5 px-4 rounded-2xl text-sm transition cursor-pointer">
                    Subscribe for Boops
                  </button>
                </form>
              </div>
            </div>

            <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/65">
              <p>© 2026 Snoot Club. A smile in every box. Demo storefront — see README.md to connect Razorpay &amp; forms.</p>
              <p class="inline-flex items-center gap-1.5">Made for Indian pet families · Indies always welcome <span class="inline-block w-2.5 h-2.5 rounded-full bg-boop"></span></p>
            </div>
          </div>
        </footer>
      `;
    }

    if (overlaysMount && !overlaysMount.children.length) {
      overlaysMount.innerHTML = `
        <!-- Mobile Drawer -->
        <div id="mobile-drawer-backdrop" class="fixed inset-0 bg-ink/45 backdrop-blur-sm z-50 hidden"></div>
        <aside id="mobile-drawer" aria-label="Mobile Navigation" class="drawer-panel fixed top-0 left-0 w-[85%] max-w-xs bg-cream z-50 transform -translate-x-full transition-transform duration-300 border-r-2 border-cocoa flex flex-col">
          <div class="p-5 flex items-center justify-between border-b-2 border-cocoa/10 bg-mint/30">
            <span class="font-heading font-bold text-xl text-cocoa">snoot club</span>
            <button id="mobile-menu-close" type="button" aria-label="Close menu" class="p-2 rounded-full bg-cream border border-cocoa/20 text-cocoa"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <nav class="p-4 flex-1 overflow-y-auto space-y-1.5">
            <a href="index.html" class="flex items-center justify-between px-4 py-3 rounded-2xl font-heading font-semibold text-base text-cocoa hover:bg-mint/40">Home <i data-lucide="chevron-right" class="w-4 h-4"></i></a>
            <a href="shop.html" class="flex items-center justify-between px-4 py-3 rounded-2xl font-heading font-semibold text-base text-cocoa hover:bg-mint/40">Shop All <i data-lucide="chevron-right" class="w-4 h-4"></i></a>
            <a href="dogs.html" class="flex items-center justify-between px-4 py-3 rounded-2xl font-heading font-semibold text-base text-cocoa hover:bg-mint/40">Dogs <i data-lucide="chevron-right" class="w-4 h-4"></i></a>
            <a href="cats.html" class="flex items-center justify-between px-4 py-3 rounded-2xl font-heading font-semibold text-base text-cocoa hover:bg-mint/40">Cats <i data-lucide="chevron-right" class="w-4 h-4"></i></a>
            <a href="birthday.html" class="flex items-center justify-between px-4 py-3 rounded-2xl font-heading font-semibold text-base bg-biscuit/30 text-cocoa border border-cocoa/15"><span>Birthday &amp; Gifts Builder</span><span class="text-xs font-bold bg-boop px-2 py-0.5 rounded-full">FUN</span></a>
            <a href="club-box.html" class="flex items-center justify-between px-4 py-3 rounded-2xl font-heading font-semibold text-base text-cocoa hover:bg-mint/40">Monthly Club Box <i data-lucide="chevron-right" class="w-4 h-4"></i></a>
            <a href="about.html" class="flex items-center justify-between px-4 py-3 rounded-2xl font-heading font-semibold text-base text-cocoa hover:bg-mint/40">Our Story <i data-lucide="chevron-right" class="w-4 h-4"></i></a>
            <div class="pt-4 mt-4 border-t border-cocoa/10">
              <button id="mobile-account-btn" type="button" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-sm bg-white border border-cocoa/15 text-cocoa cursor-pointer">
                <i data-lucide="id-card" class="w-5 h-5 text-boopDark"></i> Snoot Club Member Pass
              </button>
            </div>
          </nav>
          <div class="p-4 bg-cocoa text-cream text-xs text-center font-semibold">For the whole family, tails included.</div>
        </aside>

        <!-- Cart Drawer -->
        <div id="cart-backdrop" class="fixed inset-0 bg-ink/45 backdrop-blur-sm z-50 hidden"></div>
        <aside id="cart-drawer" aria-label="Shopping Bag" class="drawer-panel fixed top-0 right-0 w-full max-w-md bg-cream z-50 transform translate-x-full transition-transform duration-300 border-l-2 border-cocoa flex flex-col">
          <div class="p-5 flex items-center justify-between border-b-2 border-cocoa/10 bg-boop/20">
            <div class="flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-2xl bg-boop border-2 border-cocoa flex items-center justify-center"><i data-lucide="shopping-bag" class="w-4 h-4 text-cocoa"></i></span>
              <div>
                <h2 class="font-heading font-bold text-lg text-cocoa leading-tight">Your Happy Bag</h2>
                <p id="cart-drawer-count" class="text-xs text-cocoa/70 font-semibold">0 items</p>
              </div>
            </div>
            <button id="cart-close-btn" type="button" aria-label="Close shopping bag" class="p-2 rounded-full bg-cream border border-cocoa/20 text-cocoa hover:bg-white cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <div id="cart-items-list" class="flex-1 overflow-y-auto p-5 space-y-4"></div>
          <div id="cart-footer" class="p-5 bg-white border-t-2 border-cocoa/10 space-y-4">
            <form id="discount-form" class="flex gap-2">
              <label for="discount-input" class="sr-only">Discount code</label>
              <input id="discount-input" type="text" placeholder="Discount code (try BOOP10)" class="flex-1 px-3.5 py-2 rounded-xl bg-cream border border-cocoa/20 text-sm text-cocoa placeholder-cocoa/50 focus:outline-none focus:border-boop" />
              <button type="submit" class="px-4 py-2 rounded-xl bg-cocoa text-cream font-heading font-semibold text-sm hover:bg-ink transition cursor-pointer">Apply</button>
            </form>
            <p id="discount-feedback" class="hidden text-xs font-bold"></p>
            <div class="space-y-1.5 text-sm">
              <div class="flex justify-between text-cocoa/80"><span>Subtotal</span><span id="cart-subtotal" class="font-bold text-cocoa">₹0</span></div>
              <div id="cart-discount-row" class="hidden flex justify-between text-emerald-700 font-semibold"><span>Discount (<span id="cart-discount-code">BOOP10</span>)</span><span id="cart-discount-amount">-₹0</span></div>
              <div class="flex justify-between text-cocoa/75 text-xs"><span>Shipping</span><span>Calculated at checkout (Placeholder)</span></div>
              <div class="flex justify-between text-base font-heading font-bold text-cocoa pt-2 border-t border-cocoa/10"><span>Estimated Total</span><span id="cart-total">₹0</span></div>
            </div>
            <div class="grid grid-cols-1 gap-2.5">
              <a href="checkout.html" class="w-full text-center py-3.5 px-5 rounded-2xl bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base border-2 border-cocoa shadow-snoot-sm btn-snoot">Proceed to Checkout</a>
              <button id="cart-continue-btn" type="button" class="w-full py-2.5 px-4 rounded-2xl bg-cream hover:bg-mint/40 text-cocoa font-heading font-semibold text-sm border border-cocoa/20 transition cursor-pointer">Continue Shopping</button>
            </div>
          </div>
        </aside>

        <!-- Wishlist Drawer -->
        <div id="wishlist-backdrop" class="fixed inset-0 bg-ink/45 backdrop-blur-sm z-50 hidden"></div>
        <aside id="wishlist-drawer" aria-label="Wishlist" class="drawer-panel fixed top-0 right-0 w-full max-w-md bg-cream z-50 transform translate-x-full transition-transform duration-300 border-l-2 border-cocoa flex flex-col">
          <div class="p-5 flex items-center justify-between border-b-2 border-cocoa/10 bg-biscuit/25">
            <div class="flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-2xl bg-biscuit border-2 border-cocoa flex items-center justify-center"><i data-lucide="heart" class="w-4 h-4 text-cocoa"></i></span>
              <div>
                <h2 class="font-heading font-bold text-lg text-cocoa leading-tight">Saved Boops</h2>
                <p id="wishlist-drawer-count" class="text-xs text-cocoa/70 font-semibold">0 saved items</p>
              </div>
            </div>
            <button id="wishlist-close-btn" type="button" aria-label="Close wishlist" class="p-2 rounded-full bg-cream border border-cocoa/20 text-cocoa hover:bg-white cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <div id="wishlist-items-list" class="flex-1 overflow-y-auto p-5 space-y-4"></div>
        </aside>

        <!-- Search Modal -->
        <div id="search-modal" class="fixed inset-0 z-50 hidden items-start justify-center pt-16 sm:pt-24 px-4 bg-ink/50 backdrop-blur-sm">
          <div class="w-full max-w-xl bg-cream rounded-3xl border-2 border-cocoa shadow-snoot overflow-hidden">
            <div class="p-4 flex items-center gap-3 border-b border-cocoa/10 bg-white">
              <i data-lucide="search" class="w-5 h-5 text-cocoa/60 shrink-0"></i>
              <input id="global-search-input" type="search" placeholder="Search Mesh Harness, Gadda Bed, Katori Bowl, Bandana..." class="flex-1 bg-transparent text-cocoa placeholder-cocoa/45 font-semibold focus:outline-none" />
              <button id="search-close-btn" type="button" aria-label="Close search" class="p-1.5 rounded-full hover:bg-cream text-cocoa cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div id="search-results" class="p-4 max-h-96 overflow-y-auto space-y-2.5"></div>
          </div>
        </div>

        <!-- Generic Info / Policy / Account Modal -->
        <div id="info-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-ink/50 backdrop-blur-sm">
          <div class="w-full max-w-lg bg-cream rounded-3xl border-2 border-cocoa shadow-snoot overflow-hidden max-h-[85vh] flex flex-col">
            <div class="px-6 py-4 bg-mint/45 border-b-2 border-cocoa/10 flex items-center justify-between">
              <h3 id="info-modal-title" class="font-heading font-bold text-xl text-cocoa">Snoot Club</h3>
              <button id="info-modal-close" type="button" aria-label="Close dialog" class="p-1.5 rounded-full bg-cream border border-cocoa/15 text-cocoa hover:bg-white cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div id="info-modal-body" class="p-6 overflow-y-auto text-sm text-cocoa/90 space-y-3 leading-relaxed"></div>
          </div>
        </div>

        <!-- Toast Container -->
        <div id="toast-container" class="toast-safe fixed left-1/2 -translate-x-1/2 z-50 pointer-events-none flex flex-col items-center gap-2 w-[92%] max-w-sm"></div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     4. SHARED CARD COMPONENT
     ------------------------------------------------------------------------ */
  function productCardHTML(product) {
    const wished = state.wishlist.includes(product.id);
    const badgeBg = product.badge === "Bestseller" ? "bg-biscuit" : product.badge === "New" ? "bg-mint" : "bg-boop";
    return `
      <article class="snoot-card bg-white rounded-[26px] border-2 border-cocoa/15 overflow-hidden flex flex-col group">
        <div class="relative aspect-square overflow-hidden bg-cream">
          <a href="product-${encodeURIComponent(product.id)}.html" class="block w-full h-full">
            <img src="${product.image}" alt="${escapeHTML(product.name)} by Snoot Club" loading="lazy" class="card-img w-full h-full object-cover" />
          </a>
          ${product.badge ? `<span class="absolute top-3 left-3 ${badgeBg} text-cocoa font-heading font-semibold text-xs px-3 py-1 rounded-full border border-cocoa shadow-sm">${escapeHTML(product.badge)}</span>` : ""}
          <button type="button" data-wishlist-btn="${product.id}" aria-label="Toggle wishlist for ${escapeHTML(product.name)}" class="absolute top-3 right-3 w-9 h-9 rounded-full ${wished ? "bg-boop" : "bg-white/90"} hover:bg-boop border border-cocoa/20 flex items-center justify-center transition shadow-sm cursor-pointer">
            <i data-lucide="heart" class="w-4 h-4 text-cocoa" ${wished ? 'fill="#4B2E2A"' : ""}></i>
          </button>
        </div>
        <div class="p-4 sm:p-5 flex-1 flex flex-col">
          <div class="flex items-center justify-between gap-2 text-xs font-bold text-cocoa/60 mb-1">
            <span>${escapeHTML(product.category)}</span>
            <span class="uppercase tracking-wide text-[10px] bg-cream px-2 py-0.5 rounded-full border border-cocoa/10">${product.pets.join(" & ")}</span>
          </div>
          <a href="product-${encodeURIComponent(product.id)}.html" class="font-heading font-bold text-lg text-cocoa hover:text-boopDark transition leading-snug">${escapeHTML(product.name)}</a>
          <p class="text-xs text-cocoa/70 mt-1 line-clamp-2 flex-1">${escapeHTML(product.shortDesc)}</p>
          <div class="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-cocoa/60">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-biscuit"></i>
            <span>Verified ratings coming soon</span>
          </div>
          <div class="mt-4 pt-3 border-t border-cocoa/10 flex items-center justify-between gap-2">
            <span class="font-heading font-bold text-xl text-cocoa">${formatINR(product.price)}</span>
            <button type="button" data-quick-add="${product.id}" class="inline-flex items-center gap-1.5 bg-boop hover:bg-boopDark text-cocoa font-heading font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">
              <i data-lucide="plus" class="w-4 h-4"></i> Add
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     5. PAGE RENDERERS
     ------------------------------------------------------------------------ */
  function renderHomePage() {
    return `
      <section class="relative overflow-hidden paw-pattern pt-6 pb-16 sm:pt-10 sm:pb-20">
        <div class="block absolute top-4 right-4 sm:top-10 sm:left-6 sm:right-auto text-boop/40 animate-float-slow pointer-events-none" aria-hidden="true">${noseIconSVG("w-7 h-7 sm:w-10 sm:h-10")}</div>
        <div class="block absolute bottom-6 left-4 lg:bottom-14 lg:left-1/3 text-biscuit/60 animate-float-rev pointer-events-none" aria-hidden="true">${noseIconSVG("w-6 h-6 sm:w-8 sm:h-8")}</div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-center">
            <div class="lg:col-span-6 space-y-5 sm:space-y-6 relative z-10">
              <div class="inline-flex items-center gap-2 bg-mint/70 border-2 border-cocoa px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-sm font-heading font-semibold text-cocoa shadow-sm">
                <span class="w-2.5 h-2.5 rounded-full bg-boop border border-cocoa shrink-0"></span>
                <span>For the whole family, tails included · Starting at ₹199</span>
              </div>
              <h1 class="font-heading font-bold text-[36px] sm:text-5xl lg:text-[60px] text-cocoa leading-[1.08]">
                Every day is a <span class="relative inline-block"><span class="relative z-10">boop day.</span><span class="absolute left-0 bottom-1 sm:bottom-1.5 w-full h-3 sm:h-3.5 bg-boop/55 -rotate-1 rounded-full -z-0"></span></span>
              </h1>
              <p class="text-[15px] sm:text-lg text-cocoa/85 leading-relaxed max-w-xl font-medium">
                Little joys, big tail wags. Discover playful essentials, happy surprises and everyday goodies for your favourite family members.
              </p>
              <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
                <a href="shop.html" class="inline-flex items-center justify-center gap-2 bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base px-7 py-3.5 rounded-full border-2 border-cocoa shadow-snoot btn-snoot">
                  Shop the Good Stuff <i data-lucide="arrow-right" class="w-5 h-5"></i>
                </a>
                <a href="birthday.html" class="inline-flex items-center justify-center gap-2 bg-biscuit/45 hover:bg-biscuit/70 text-cocoa font-heading font-bold text-base px-6 py-3.5 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot">
                  <i data-lucide="party-popper" class="w-5 h-5"></i> Explore Birthday Kits
                </a>
              </div>
              <div class="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-bold text-cocoa/75">
                <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-boop"></span> Indies Always Welcome</span>
                <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-biscuit"></span> Made for Indian Homes</span>
                <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-mint border border-cocoa/30"></span> A Smile in Every Box</span>
              </div>
            </div>

            <div class="lg:col-span-6 relative mt-2 mb-6 lg:my-0">
              <div class="relative rounded-[28px] sm:rounded-[36px] border-2 border-cocoa bg-mint/40 p-2 sm:p-3.5 shadow-snoot">
                <div class="rounded-[22px] sm:rounded-[28px] overflow-hidden aspect-[4/3] bg-cream">
                  <img src="${ASSETS.hero}" alt="Happy Indian Indie dog wearing a pink bandana beside a ginger cat in a sunlit Indian home" class="w-full h-full object-cover" />
                </div>
                <img src="assets/logo-nose-badge.svg" alt="Snoot Club Boop Badge" class="absolute -top-4 right-1 sm:-top-6 sm:-right-5 w-16 h-16 sm:w-24 sm:h-24 animate-float-badge drop-shadow" />
                <div class="absolute -bottom-5 left-2 sm:left-6 bg-cream border-2 border-cocoa rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-snoot-sm flex items-center gap-2.5 sm:gap-3 animate-float-rev">
                  <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-boop border border-cocoa flex items-center justify-center text-cocoa shrink-0"><i data-lucide="paw-print" class="w-4 h-4 sm:w-5 sm:h-5"></i></span>
                  <div class="leading-tight">
                    <p class="font-heading font-bold text-xs sm:text-sm text-cocoa">Dogs, Cats &amp; Indies</p>
                    <p class="text-[11px] font-semibold text-cocoa/70">Playful picks from ₹199</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      ${scallopSVG("bg-cream", "#BFE8D5")}

      <section class="bg-mint/60 py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal">
            <div>
              <span class="inline-block font-heading font-semibold text-xs uppercase tracking-wider bg-cream px-3 py-1 rounded-full border border-cocoa/20 mb-2">Shop by Category</span>
              <h2 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">Goodies for every kind of zoomie</h2>
            </div>
            <a href="shop.html" class="inline-flex items-center gap-1.5 font-heading font-bold text-sm text-cocoa hover:text-boopDark transition">Browse all products <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            ${CATEGORIES.map(cat => `
              <a href="${cat.name === "Birthday & Gifts" ? "birthday.html" : `shop.html?cat=${encodeURIComponent(cat.name)}`}" class="snoot-card reveal bg-cream rounded-[28px] border-2 border-cocoa/15 p-4 flex items-center gap-4 group">
                <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border-2 border-cocoa/10 ${cat.bg}">
                  <img src="${cat.image}" alt="${escapeHTML(cat.name)}" loading="lazy" class="card-img w-full h-full object-cover" />
                </div>
                <div class="flex-1 min-w-0">
                  <h3 class="font-heading font-bold text-lg text-cocoa group-hover:text-boopDark transition">${escapeHTML(cat.name)}</h3>
                  <p class="text-xs sm:text-sm text-cocoa/75 mt-1 leading-snug">${escapeHTML(cat.desc)}</p>
                  <span class="inline-flex items-center gap-1 mt-2.5 text-xs font-heading font-bold text-cocoa">Shop now <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></span>
                </div>
              </a>
            `).join("")}
          </div>
        </div>
      </section>

      ${scallopSVG("bg-mint/60", "#FFF7EC")}

      <section class="bg-cream py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal">
            <div>
              <span class="inline-block font-heading font-semibold text-xs uppercase tracking-wider bg-biscuit/45 px-3 py-1 rounded-full border border-cocoa/20 mb-2">Tail-Wag Favourites</span>
              <h2 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">Meet the Snoot Bestsellers</h2>
            </div>
            <a href="shop.html" class="inline-flex items-center gap-2 bg-white hover:bg-mint/40 text-cocoa font-heading font-bold text-sm px-5 py-2.5 rounded-full border-2 border-cocoa transition">View All (${PRODUCTS.length}) <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${PRODUCTS.map(productCardHTML).join("")}</div>
        </div>
      </section>

      <section class="py-12 sm:py-20 bg-cream">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="reveal bg-biscuit/25 rounded-[36px] border-2 border-cocoa p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div class="lg:col-span-6 order-2 lg:order-1 space-y-5">
              <span class="inline-flex items-center gap-1.5 bg-cream border border-cocoa px-3.5 py-1 rounded-full text-xs font-heading font-bold text-cocoa">${noseIconSVG("w-4 h-4 text-boopDark")} Our Story</span>
              <h2 class="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-cocoa leading-tight">More than pets. They're family.</h2>
              <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed">We believe every little tail wag deserves a little celebration. From everyday essentials to unforgettable gotcha days, Snoot Club makes pet parenting a whole lot happier.</p>
              <div class="pt-2 flex flex-wrap gap-3">
                <a href="about.html" class="inline-flex items-center gap-2 bg-cocoa hover:bg-ink text-cream font-heading font-bold text-sm sm:text-base px-6 py-3 rounded-full transition">Read Our Story <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
              </div>
            </div>
            <div class="lg:col-span-6 order-1 lg:order-2">
              <div class="rounded-[28px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream">
                <img src="${ASSETS.family}" alt="Indian pet family hugging their Indie dog with a cat nearby" loading="lazy" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="py-12 sm:py-20 bg-cream">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="reveal bg-boop/30 rounded-[36px] border-2 border-cocoa p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div class="lg:col-span-6">
              <div class="rounded-[28px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream relative">
                <img src="${ASSETS.birthday}" alt="Indian Indie dog wearing a birthday hat next to balloons and a cake" loading="lazy" class="w-full h-full object-cover" />
                <span class="absolute top-4 left-4 bg-biscuit text-cocoa font-heading font-bold text-xs px-3.5 py-1.5 rounded-full border-2 border-cocoa -rotate-3">Birthday &amp; Gotcha Day Kits</span>
              </div>
            </div>
            <div class="lg:col-span-6 space-y-5">
              <span class="inline-flex items-center gap-1.5 bg-cream border border-cocoa px-3.5 py-1 rounded-full text-xs font-heading font-bold text-cocoa"><i data-lucide="cake" class="w-3.5 h-3.5 text-boopDark"></i> Snoot Birthday Club</span>
              <h2 class="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-cocoa leading-tight">Because birthdays deserve extra boops.</h2>
              <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed">Build a custom party box with your pet's name, party hats, festive bandanas, plush toys, and room decor in under a minute.</p>
              <a href="birthday.html" class="inline-flex items-center gap-2 bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base px-7 py-3.5 rounded-full border-2 border-cocoa shadow-snoot btn-snoot">
                <i data-lucide="party-popper" class="w-5 h-5"></i> Build a Birthday Party
              </a>
            </div>
          </div>
        </div>
      </section>

      ${scallopSVG("bg-cream", "#BFE8D5")}

      <section class="bg-mint/60 py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center reveal">
            <div class="lg:col-span-6 space-y-5">
              <span class="inline-flex items-center gap-1.5 bg-cream border border-cocoa px-3.5 py-1 rounded-full text-xs font-heading font-bold text-cocoa"><i data-lucide="package-open" class="w-3.5 h-3.5 text-boopDark"></i> Monthly Club Box</span>
              <h2 class="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-cocoa leading-tight">A little box. A lot of happy.</h2>
              <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed">Curated monthly surprises, toys and accessories, seasonal goodies, and special member moments built for Indian pets.</p>
              <a href="club-box.html" class="inline-flex items-center gap-2 bg-cocoa hover:bg-ink text-cream font-heading font-bold text-base px-7 py-3.5 rounded-full shadow-snoot-sm transition">
                Explore the Club Box <i data-lucide="arrow-right" class="w-5 h-5"></i>
              </a>
            </div>
            <div class="lg:col-span-6">
              <div class="rounded-[32px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream">
                <img src="${ASSETS.clubbox}" alt="Open pastel pink Snoot Club subscription box with toys and confetti" loading="lazy" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      ${scallopSVG("bg-mint/60", "#FFF7EC")}

      <section class="bg-cream py-14 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-2xl mx-auto mb-12 reveal">
            <span class="inline-block font-heading font-semibold text-xs uppercase tracking-wider bg-boop/30 px-3 py-1 rounded-full border border-cocoa/20 mb-2">Why Snoot Club?</span>
            <h2 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">Built with love for Indian pet parenting</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal">
            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3 snoot-card">
              <div class="w-12 h-12 rounded-2xl bg-biscuit/45 border-2 border-cocoa flex items-center justify-center"><i data-lucide="home" class="w-6 h-6 text-cocoa"></i></div>
              <h3 class="font-heading font-bold text-lg text-cocoa">Designed for Indian Homes</h3>
              <p class="text-sm text-cocoa/75">Made for warm summers, rainy monsoons, and cozy apartment living.</p>
            </div>
            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3 snoot-card">
              <div class="w-12 h-12 rounded-2xl bg-mint border-2 border-cocoa flex items-center justify-center"><i data-lucide="shield-check" class="w-6 h-6 text-cocoa"></i></div>
              <h3 class="font-heading font-bold text-lg text-cocoa">Safe &amp; Practical</h3>
              <p class="text-sm text-cocoa/75">Comfortable, easy-to-wash everyday materials pet parents rely on.</p>
            </div>
            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3 snoot-card">
              <div class="w-12 h-12 rounded-2xl bg-boop/65 border-2 border-cocoa flex items-center justify-center"><i data-lucide="heart-handshake" class="w-6 h-6 text-cocoa"></i></div>
              <h3 class="font-heading font-bold text-lg text-cocoa">Indies Always Welcome</h3>
              <p class="text-sm text-cocoa/75">Every dog, cat, rescue, and proud Indian Indie belongs right here.</p>
            </div>
            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3 snoot-card">
              <div class="w-12 h-12 rounded-2xl bg-biscuit/35 border-2 border-cocoa flex items-center justify-center"><i data-lucide="smile" class="w-6 h-6 text-cocoa"></i></div>
              <h3 class="font-heading font-bold text-lg text-cocoa">Happy Products, Fair Prices</h3>
              <p class="text-sm text-cocoa/75">Joyful design with accessible entry-level goodies starting from ₹199.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-cream py-12 sm:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 reveal">
            <div>
              <span class="inline-block font-heading font-semibold text-xs uppercase tracking-wider bg-mint/70 px-3 py-1 rounded-full border border-cocoa/20 mb-2">@snootclub.in · Community Preview</span>
              <h2 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">Join the snoot squad.</h2>
            </div>
            <button type="button" data-policy="instagram" class="inline-flex items-center gap-2 bg-white hover:bg-boop/25 text-cocoa font-heading font-bold text-sm px-5 py-2.5 rounded-full border-2 border-cocoa transition cursor-pointer">
              <i data-lucide="instagram" class="w-4 h-4"></i> Follow Our Adventures
            </button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 reveal">
            ${[
              { img: ASSETS.hero, cap: "Morning boops" },
              { img: ASSETS.birthday, cap: "Birthday hats on!" },
              { img: ASSETS.gadda, cap: "Gadda nap club" },
              { img: ASSETS.katori, cap: "Dinner time" },
              { img: ASSETS.clubbox, cap: "Unboxing joy" },
              { img: ASSETS.family, cap: "Indies = family" }
            ].map(tile => `
              <button type="button" data-policy="instagram" class="group relative aspect-square rounded-3xl overflow-hidden border-2 border-cocoa/15 bg-white text-left cursor-pointer">
                <img src="${tile.img}" alt="${escapeHTML(tile.cap)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                <div class="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                  <span class="text-xs font-heading font-semibold text-cream">${escapeHTML(tile.cap)}</span>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="bg-cream py-12 sm:py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="reveal bg-biscuit/35 rounded-[36px] border-2 border-cocoa shadow-snoot p-7 sm:p-12 text-center space-y-5">
            <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-boop border-2 border-cocoa mx-auto">${noseIconSVG("w-8 h-6 text-cocoa")}</div>
            <h2 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">Get more boops in your inbox.</h2>
            <p class="text-sm sm:text-base text-cocoa/80 max-w-lg mx-auto">Be first in line for new drops, Club Box openings, and cheerful tips for Indian pet parents.</p>
            <form id="home-newsletter-form" class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
              <label for="home-newsletter-email" class="sr-only">Email address</label>
              <input id="home-newsletter-email" type="email" required placeholder="Enter your email address" class="flex-1 px-5 py-3.5 rounded-full bg-cream border-2 border-cocoa text-sm font-semibold text-cocoa placeholder-cocoa/50 focus:outline-none focus:ring-2 focus:ring-boop" />
              <button type="submit" class="bg-boop hover:bg-boopDark text-cocoa font-heading font-bold px-7 py-3.5 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function renderShopPage() {
    let filtered = PRODUCTS.filter(p => {
      const petOk = state.shopFilterPet === "all" || p.pets.includes(state.shopFilterPet);
      const catOk = state.shopFilterCat === "all" || p.category === state.shopFilterCat;
      return petOk && catOk;
    });
    if (state.shopSort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (state.shopSort === "price-desc") filtered.sort((a, b) => b.price - a.price);

    const titleMap = { all: "Shop All Goodies", dog: "Goodies for Dogs & Indies", cat: "Goodies for Cats" };

    return `
      <section class="bg-mint/45 border-b-2 border-cocoa/10 py-10 sm:py-14">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p class="text-xs font-heading font-bold uppercase tracking-wider text-cocoa/70 mb-1">Snoot Club Store</p>
            <h1 class="font-heading font-bold text-3xl sm:text-5xl text-cocoa">${titleMap[state.shopFilterPet] || "Shop All Goodies"}</h1>
            <p class="text-sm sm:text-base text-cocoa/80 mt-2">Playful, safe everyday essentials designed for Indian homes — starting from ₹199.</p>
          </div>
          <div class="flex items-center gap-2">
            <label for="shop-sort-select" class="text-xs font-bold text-cocoa/75">Sort:</label>
            <select id="shop-sort-select" class="bg-cream border-2 border-cocoa rounded-full px-4 py-2 text-sm font-heading font-semibold text-cocoa">
              <option value="featured" ${state.shopSort === "featured" ? "selected" : ""}>Featured</option>
              <option value="price-asc" ${state.shopSort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
              <option value="price-desc" ${state.shopSort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div class="flex items-center gap-2 flex-wrap">
            ${[{ id: "all", label: "All Pets" }, { id: "dog", label: "Dogs" }, { id: "cat", label: "Cats" }].map(pet => `
              <button type="button" data-shop-pet="${pet.id}" class="px-4 py-2 rounded-full font-heading font-semibold text-sm border-2 border-cocoa transition cursor-pointer ${state.shopFilterPet === pet.id ? "bg-boop text-cocoa shadow-snoot-sm" : "bg-white text-cocoa hover:bg-mint/40"}">${pet.label}</button>
            `).join("")}
          </div>
          <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button type="button" data-shop-cat="all" class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border border-cocoa/25 cursor-pointer ${state.shopFilterCat === "all" ? "bg-cocoa text-cream" : "bg-white text-cocoa"}">All Categories</button>
            ${CATEGORIES.map(c => `
              <button type="button" data-shop-cat="${escapeHTML(c.name)}" class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border border-cocoa/25 cursor-pointer ${state.shopFilterCat === c.name ? "bg-cocoa text-cream" : "bg-white text-cocoa"}">${escapeHTML(c.name)}</button>
            `).join("")}
          </div>
        </div>

        ${filtered.length === 0 ? `
          <div class="bg-white rounded-3xl border-2 border-cocoa/15 p-12 text-center space-y-4">
            <p class="font-heading font-bold text-2xl text-cocoa">No snoots found in this filter yet!</p>
            <button type="button" data-shop-reset class="bg-boop text-cocoa font-heading font-bold px-6 py-2.5 rounded-full border-2 border-cocoa shadow-snoot-sm cursor-pointer">Show All Products</button>
          </div>
        ` : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${filtered.map(productCardHTML).join("")}</div>`}
      </section>
    `;
  }

  function renderProductPage() {
    const product = PRODUCTS.find(p => p.id === state.productId) || PRODUCTS[0];
    document.title = `${product.name} — Snoot Club`;
    const wished = state.wishlist.includes(product.id);
    const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
    const defaultVariant = product.variants ? product.variants.options[0] : "";

    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-semibold text-cocoa/65 mb-5 sm:mb-6">
          <a href="index.html" class="hover:text-cocoa">Home</a><span>/</span>
          <a href="shop.html?cat=${encodeURIComponent(product.category)}" class="hover:text-cocoa">${escapeHTML(product.category)}</a><span>/</span>
          <span class="text-cocoa font-bold">${escapeHTML(product.name)}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div class="lg:col-span-6 space-y-4">
            <div class="rounded-[32px] overflow-hidden border-2 border-cocoa bg-white shadow-snoot aspect-square">
              <img id="pdp-main-img" src="${product.gallery[0]}" alt="${escapeHTML(product.name)}" class="w-full h-full object-cover" />
            </div>
            <div class="grid grid-cols-4 gap-3">
              ${product.gallery.map((img, i) => `
                <button type="button" data-pdp-thumb="${img}" class="pdp-thumb rounded-2xl overflow-hidden border-2 ${i === 0 ? "border-cocoa ring-2 ring-boop" : "border-cocoa/15"} aspect-square bg-white cursor-pointer">
                  <img src="${img}" alt="${escapeHTML(product.name)} view ${i + 1}" class="w-full h-full object-cover" />
                </button>
              `).join("")}
            </div>
          </div>

          <div class="lg:col-span-6 space-y-6">
            <div>
              <div class="flex items-center gap-2 mb-2">
                <span class="bg-mint text-cocoa font-heading font-semibold text-xs px-3 py-1 rounded-full border border-cocoa/20">${escapeHTML(product.category)}</span>
                ${product.badge ? `<span class="bg-biscuit text-cocoa font-heading font-semibold text-xs px-3 py-1 rounded-full border border-cocoa/20">${escapeHTML(product.badge)}</span>` : ""}
              </div>
              <h1 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">${escapeHTML(product.name)}</h1>
              <div class="mt-2 flex items-center gap-4 flex-wrap">
                <p class="font-heading font-bold text-3xl text-cocoa">${formatINR(product.price)}</p>
                <span class="text-xs font-semibold text-cocoa/65 bg-white px-3 py-1 rounded-full border border-cocoa/10">Verified ratings coming soon</span>
              </div>
            </div>

            <p class="text-base text-cocoa/85 leading-relaxed">${escapeHTML(product.description)}</p>

            ${product.variants ? `
              <div class="space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="font-heading font-bold text-sm text-cocoa">${escapeHTML(product.variants.label)}: <span id="pdp-selected-variant-label" class="text-boopDark">${escapeHTML(defaultVariant)}</span></span>
                  ${product.sizeGuide ? `<button type="button" id="pdp-size-guide-btn" class="text-xs font-bold underline text-cocoa/75 hover:text-cocoa cursor-pointer">Size Guide</button>` : ""}
                </div>
                <div class="flex flex-wrap gap-2.5">
                  ${product.variants.options.map((opt, i) => `
                    <button type="button" data-pdp-variant="${escapeHTML(opt)}" class="pdp-variant-btn px-4 py-2.5 rounded-2xl text-sm font-heading font-semibold border-2 transition cursor-pointer ${i === 0 ? "bg-cocoa text-cream border-cocoa" : "bg-white text-cocoa border-cocoa/20 hover:border-cocoa"}">${escapeHTML(opt)}</button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <div class="space-y-3 pt-1">
              <div class="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3">
                <div class="inline-flex items-center bg-white border-2 border-cocoa rounded-full p-1 shrink-0">
                  <button type="button" id="pdp-qty-minus" aria-label="Decrease quantity" class="w-10 h-10 sm:w-9 sm:h-9 rounded-full hover:bg-cream font-bold text-cocoa cursor-pointer">−</button>
                  <span id="pdp-qty-val" class="w-9 sm:w-10 text-center font-heading font-bold text-base text-cocoa">1</span>
                  <button type="button" id="pdp-qty-plus" aria-label="Increase quantity" class="w-10 h-10 sm:w-9 sm:h-9 rounded-full hover:bg-cream font-bold text-cocoa cursor-pointer">+</button>
                </div>
                <button type="button" id="pdp-add-cart-btn" class="flex-1 min-w-[160px] bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base py-3.5 px-5 sm:px-6 rounded-full border-2 border-cocoa shadow-snoot btn-snoot cursor-pointer">Add to Bag</button>
                <button type="button" data-wishlist-btn="${product.id}" aria-label="Save to wishlist" class="p-3.5 rounded-full ${wished ? "bg-boop" : "bg-white"} hover:bg-boop border-2 border-cocoa flex items-center justify-center transition cursor-pointer shrink-0">
                  <i data-lucide="heart" class="w-5 h-5 text-cocoa" ${wished ? 'fill="#4B2E2A"' : ""}></i>
                </button>
              </div>
              <button type="button" id="pdp-buy-now-btn" class="w-full bg-cocoa hover:bg-ink text-cream font-heading font-bold text-base py-3.5 px-6 rounded-full transition cursor-pointer">Buy Now (Demo Checkout)</button>
            </div>

            <div class="bg-white rounded-3xl border-2 border-cocoa/15 p-5 space-y-3">
              <h2 class="font-heading font-bold text-lg text-cocoa">Why pets &amp; parents love it</h2>
              <ul class="space-y-2 text-sm text-cocoa/85">
                ${product.highlights.map(h => `<li class="flex items-start gap-2.5"><span class="w-5 h-5 rounded-full bg-mint border border-cocoa/30 flex items-center justify-center shrink-0 mt-0.5"><i data-lucide="check" class="w-3 h-3 text-cocoa"></i></span><span>${escapeHTML(h)}</span></li>`).join("")}
              </ul>
            </div>

            <div class="space-y-2.5">
              <details class="bg-white rounded-2xl border border-cocoa/15 p-4" open>
                <summary class="font-heading font-bold text-sm text-cocoa cursor-pointer">Care Instructions</summary>
                <p class="text-sm text-cocoa/80 mt-2.5">${escapeHTML(product.care)}</p>
              </details>
              <details class="bg-white rounded-2xl border border-cocoa/15 p-4">
                <summary class="font-heading font-bold text-sm text-cocoa cursor-pointer">Shipping Information (Placeholder)</summary>
                <p class="text-sm text-cocoa/80 mt-2.5">Pan-India shipping timelines and rates will be connected at launch.</p>
              </details>
              ${product.faqs.map(f => `
                <details class="bg-white rounded-2xl border border-cocoa/15 p-4">
                  <summary class="font-heading font-bold text-sm text-cocoa cursor-pointer">${escapeHTML(f.q)}</summary>
                  <p class="text-sm text-cocoa/80 mt-2.5">${escapeHTML(f.a)}</p>
                </details>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="mt-16 pt-12 border-t-2 border-cocoa/10">
          <h2 class="font-heading font-bold text-2xl sm:text-3xl text-cocoa mb-6">Pair it with more happy stuff</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${related.map(productCardHTML).join("")}</div>
        </div>
      </section>
    `;
  }

  function getBuilderSummary() {
    const b = state.builder;
    const items = BIRTHDAY_ITEMS.filter(i => b.selectedItems.includes(i.id));
    const decors = BIRTHDAY_DECOR.filter(d => b.selectedDecor.includes(d.id));
    const all = [...items, ...decors];
    return { all, total: all.reduce((s, x) => s + x.price, 0) };
  }

  function renderBirthdayPage() {
    const b = state.builder;
    const { all, total } = getBuilderSummary();
    const displayName = b.petName.trim() || "Your Snoot";

    return `
      <section class="bg-boop/25 border-b-2 border-cocoa/15 py-10 sm:py-14 paw-pattern">
        <div class="max-w-3xl mx-auto px-4 text-center">
          <span class="inline-flex items-center gap-1.5 bg-biscuit border-2 border-cocoa px-4 py-1 rounded-full text-xs font-heading font-bold text-cocoa mb-3"><i data-lucide="party-popper" class="w-4 h-4"></i> Interactive Birthday &amp; Gotcha Day Builder</span>
          <h1 class="font-heading font-bold text-3xl sm:text-5xl text-cocoa">Because birthdays deserve extra boops.</h1>
          <p class="text-sm sm:text-base text-cocoa/80 mt-3">Customise a playful celebration kit for your dog or cat, preview their personalised party pass live, and add the whole box to your bag.</p>
        </div>
      </section>

      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 space-y-6">
            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-5">
              <div class="flex items-center gap-2.5"><span class="w-8 h-8 rounded-full bg-boop border-2 border-cocoa font-heading font-bold text-sm flex items-center justify-center">1</span><h2 class="font-heading font-bold text-xl text-cocoa">Who are we celebrating?</h2></div>
              <div>
                <label for="builder-pet-name" class="block text-xs font-bold uppercase tracking-wider text-cocoa/70 mb-1.5">Pet's Name</label>
                <input id="builder-pet-name" type="text" maxlength="24" value="${escapeHTML(b.petName)}" placeholder="e.g. Laddoo, Mochi, Sheru..." class="w-full px-4 py-3 rounded-2xl bg-cream border-2 border-cocoa/25 focus:border-boop focus:outline-none font-heading font-semibold text-base text-cocoa" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span class="block text-xs font-bold uppercase tracking-wider text-cocoa/70 mb-1.5">Pet Type</span>
                  <div class="grid grid-cols-2 gap-2.5">
                    <button type="button" data-builder-pet="dog" class="py-3 px-4 rounded-2xl border-2 font-heading font-bold text-sm cursor-pointer ${b.petType === "dog" ? "bg-mint border-cocoa shadow-snoot-sm" : "bg-cream border-cocoa/15"}">Dog / Indie</button>
                    <button type="button" data-builder-pet="cat" class="py-3 px-4 rounded-2xl border-2 font-heading font-bold text-sm cursor-pointer ${b.petType === "cat" ? "bg-mint border-cocoa shadow-snoot-sm" : "bg-cream border-cocoa/15"}">Cat</button>
                  </div>
                </div>
                <div>
                  <span class="block text-xs font-bold uppercase tracking-wider text-cocoa/70 mb-1.5">Occasion</span>
                  <div class="grid grid-cols-2 gap-2.5">
                    <button type="button" data-builder-occasion="Birthday" class="py-3 px-4 rounded-2xl border-2 font-heading font-bold text-sm cursor-pointer ${b.occasion === "Birthday" ? "bg-biscuit/60 border-cocoa shadow-snoot-sm" : "bg-cream border-cocoa/15"}">Birthday</button>
                    <button type="button" data-builder-occasion="Gotcha Day" class="py-3 px-4 rounded-2xl border-2 font-heading font-bold text-sm cursor-pointer ${b.occasion === "Gotcha Day" ? "bg-biscuit/60 border-cocoa shadow-snoot-sm" : "bg-cream border-cocoa/15"}">Gotcha Day</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-4">
              <div class="flex items-center gap-2.5"><span class="w-8 h-8 rounded-full bg-biscuit border-2 border-cocoa font-heading font-bold text-sm flex items-center justify-center">2</span><h2 class="font-heading font-bold text-xl text-cocoa">Pick their party items</h2></div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                ${BIRTHDAY_ITEMS.map(item => {
                  const checked = b.selectedItems.includes(item.id);
                  return `
                    <button type="button" data-builder-item="${item.id}" class="text-left p-4 rounded-2xl border-2 transition cursor-pointer ${checked ? "bg-boop/20 border-cocoa shadow-snoot-sm" : "bg-cream/60 border-cocoa/15"}">
                      <div class="flex items-start justify-between gap-2">
                        <span class="font-heading font-bold text-sm text-cocoa">${escapeHTML(item.name)}</span>
                        <span class="w-5 h-5 rounded-full border-2 border-cocoa flex items-center justify-center shrink-0 ${checked ? "bg-boop" : "bg-white"}">${checked ? '<i data-lucide="check" class="w-3 h-3 text-cocoa"></i>' : ""}</span>
                      </div>
                      <p class="text-xs text-cocoa/70 mt-1">${escapeHTML(item.desc)}</p>
                      <p class="font-heading font-bold text-sm text-cocoa mt-2.5">${formatINR(item.price)}</p>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>

            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-4">
              <div class="flex items-center gap-2.5"><span class="w-8 h-8 rounded-full bg-mint border-2 border-cocoa font-heading font-bold text-sm flex items-center justify-center">3</span><h2 class="font-heading font-bold text-xl text-cocoa">Add optional party decorations</h2></div>
              <div class="space-y-3">
                ${BIRTHDAY_DECOR.map(decor => {
                  const checked = b.selectedDecor.includes(decor.id);
                  return `
                    <button type="button" data-builder-decor="${decor.id}" class="w-full text-left p-4 rounded-2xl border-2 flex items-center justify-between gap-4 transition cursor-pointer ${checked ? "bg-mint/45 border-cocoa shadow-snoot-sm" : "bg-cream/60 border-cocoa/15"}">
                      <div><p class="font-heading font-bold text-sm text-cocoa">${escapeHTML(decor.name)}</p><p class="text-xs text-cocoa/70 mt-0.5">${escapeHTML(decor.desc)}</p></div>
                      <div class="flex items-center gap-3 shrink-0"><span class="font-heading font-bold text-sm text-cocoa">${formatINR(decor.price)}</span><span class="w-5 h-5 rounded-full border-2 border-cocoa flex items-center justify-center ${checked ? "bg-cocoa text-cream" : "bg-white"}">${checked ? '<i data-lucide="check" class="w-3 h-3"></i>' : ""}</span></div>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 lg:sticky lg:top-24">
            <div class="bg-cream rounded-[32px] border-2 border-cocoa shadow-snoot overflow-hidden">
              <div class="relative h-48 overflow-hidden bg-boop/30 border-b-2 border-cocoa">
                <img src="${ASSETS.birthday}" alt="Birthday Kit Preview" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/20 to-transparent flex items-end p-5">
                  <div>
                    <span class="inline-block bg-biscuit text-cocoa font-heading font-bold text-[11px] px-3 py-0.5 rounded-full border border-cocoa mb-1.5">${b.petType === "dog" ? "Dog" : "Cat"} · ${escapeHTML(b.occasion)} Party Kit</span>
                    <h3 id="builder-preview-title" class="font-heading font-bold text-2xl text-cream leading-tight">Happy ${escapeHTML(b.occasion)}, ${escapeHTML(displayName)}!</h3>
                  </div>
                </div>
              </div>
              <div class="p-6 space-y-5">
                <div class="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cocoa/65"><span>Inside ${escapeHTML(displayName)}'s Box</span><span>${all.length} items</span></div>
                <div class="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  ${all.length === 0 ? `<p class="text-sm text-cocoa/65 bg-white p-4 rounded-2xl border border-dashed border-cocoa/25 text-center">Select at least one party item to build your kit!</p>` :
                    all.map(x => `<div class="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-cocoa/10 text-sm"><span class="font-semibold text-cocoa">${escapeHTML(x.name)}</span><span class="font-heading font-bold text-cocoa">${formatINR(x.price)}</span></div>`).join("")}
                </div>
                <div class="pt-4 border-t-2 border-dashed border-cocoa/20 flex items-center justify-between">
                  <div><p class="text-xs font-bold text-cocoa/65">Estimated Kit Total</p><p class="font-heading font-bold text-3xl text-cocoa">${formatINR(total)}</p></div>
                  <span class="text-xs font-bold bg-mint px-3 py-1.5 rounded-full border border-cocoa/20">Includes Club Sticker</span>
                </div>
                <button type="button" id="builder-add-kit-btn" ${all.length === 0 ? "disabled" : ""} class="w-full py-4 px-6 rounded-full bg-boop hover:bg-boopDark disabled:opacity-50 text-cocoa font-heading font-bold text-base border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">Add ${escapeHTML(displayName)}'s Party Kit to Bag</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderClubBoxPage() {
    return `
      <section class="bg-mint/55 border-b-2 border-cocoa/15 py-12 sm:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="inline-flex items-center gap-1.5 bg-cream border-2 border-cocoa px-3.5 py-1 rounded-full text-xs font-heading font-bold text-cocoa"><i data-lucide="package-open" class="w-4 h-4 text-boopDark"></i> Snoot Club Monthly Box</span>
            <h1 class="font-heading font-bold text-4xl sm:text-5xl text-cocoa leading-tight">A little box. A lot of happy.</h1>
            <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed">Every month, a themed parcel of playful toys, seasonal Indian-weather accessories, and cheeky club surprises.</p>
            <div class="p-3.5 rounded-2xl bg-cream/90 border border-cocoa/20 text-xs sm:text-sm text-cocoa/85">
              <strong>Launch Note:</strong> Subscription pricing and delivery schedules will be announced when live recurring billing is connected. Join the waitlist below!
            </div>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-[32px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream">
              <img src="${ASSETS.clubbox}" alt="Snoot Club Monthly Box" class="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${[
            { title: "Playful Toys", desc: "Squeakers, ropes, or catnip teasers matched to your pet.", color: "bg-boop/25", icon: "sparkles" },
            { title: "Wearable Accessories", desc: "Seasonal bandanas, charms, or walk-time add-ons.", color: "bg-biscuit/35", icon: "shirt" },
            { title: "Seasonal Goodies", desc: "Monsoon, summer, or festive picks built for Indian weather.", color: "bg-mint/60", icon: "cloud-sun" },
            { title: "Member Moments", desc: "Collectible Snoot Club stickers, milestone cards & surprises.", color: "bg-boop/20", icon: "id-card" }
          ].map(card => `
            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3 snoot-card">
              <div class="w-12 h-12 rounded-2xl ${card.color} border-2 border-cocoa flex items-center justify-center"><i data-lucide="${card.icon}" class="w-5 h-5 text-cocoa"></i></div>
              <h2 class="font-heading font-bold text-lg text-cocoa">${card.title}</h2>
              <p class="text-sm text-cocoa/75">${card.desc}</p>
            </div>
          `).join("")}
        </div>

        <div id="club-join-form" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-5">
            <div class="bg-cocoa text-cream rounded-[30px] p-6 sm:p-7 border-2 border-cocoa shadow-snoot space-y-5">
              <div class="flex items-center justify-between"><span class="font-heading font-bold text-xl text-boop">snoot club</span><span class="text-[11px] font-bold uppercase tracking-widest bg-biscuit text-cocoa px-2.5 py-1 rounded-full">Official Member</span></div>
              <div><p class="text-xs uppercase tracking-wider text-cream/60">VIP Snoot Holder</p><p class="font-heading font-bold text-2xl text-cream">${escapeHTML(state.petProfile.name || "Your Pet")}</p></div>
              <div class="flex items-center justify-between pt-3 border-t border-cream/15 text-xs text-cream/80"><span>Perks: Early Drops · Birthday Boops</span><span class="text-mint font-bold">CLUB #001</span></div>
            </div>
          </div>
          <div class="lg:col-span-7 bg-biscuit/30 rounded-[32px] border-2 border-cocoa p-6 sm:p-8 space-y-4">
            <h2 class="font-heading font-bold text-2xl sm:text-3xl text-cocoa">Join the Club Box Early Access</h2>
            <p class="text-sm text-cocoa/80">No card required and no recurring billing is active yet.</p>
            <form id="club-waitlist-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <input id="club-pet-name" type="text" required placeholder="Pet's name" class="px-4 py-3 rounded-2xl bg-cream border-2 border-cocoa/25 text-sm font-semibold text-cocoa" />
              <select id="club-pet-type" class="px-4 py-3 rounded-2xl bg-cream border-2 border-cocoa/25 text-sm font-semibold text-cocoa">
                <option value="Dog / Indie">Dog / Indie</option>
                <option value="Cat">Cat</option>
                <option value="Both Dog & Cat">Both Dog &amp; Cat</option>
              </select>
              <input id="club-email" type="email" required placeholder="Your email address" class="sm:col-span-2 px-4 py-3 rounded-2xl bg-cream border-2 border-cocoa/25 text-sm font-semibold text-cocoa" />
              <button type="submit" class="sm:col-span-2 bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base py-3.5 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">Join the Club Waitlist</button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function renderAboutPage() {
    return `
      <section class="bg-biscuit/25 border-b-2 border-cocoa/15 py-12 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="inline-block bg-cream border-2 border-cocoa px-4 py-1 rounded-full text-xs font-heading font-bold text-cocoa">About Snoot Club</span>
            <h1 class="font-heading font-bold text-4xl sm:text-5xl text-cocoa leading-tight">Welcome to the club. The snoot club.</h1>
            <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed font-medium">Snoot Club began with one rule: if it does not make a pet or a parent smile, it does not ship. We design playful, safe products and moments for people who treat their pets like family.</p>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-[32px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream">
              <img src="${ASSETS.family}" alt="Indian pet family hugging their Indie dog with a cat nearby" class="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-14">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3">
            <h2 class="font-heading font-bold text-xl text-cocoa">Our Mission</h2>
            <p class="text-sm text-cocoa/80 leading-relaxed">Make pet parenting feel like a party with playful, safe, and affordable products and moments — starting from ₹199.</p>
          </div>
          <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3">
            <h2 class="font-heading font-bold text-xl text-cocoa">Made for Indian Families</h2>
            <p class="text-sm text-cocoa/80 leading-relaxed">From breezy gadda beds and monsoon towels to festive bandanas, every piece is designed for Indian homes, weather, and daily rhythms.</p>
          </div>
          <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3">
            <h2 class="font-heading font-bold text-xl text-cocoa">Indies &amp; Rescues First</h2>
            <p class="text-sm text-cocoa/80 leading-relaxed">Indian Indie dogs and rescued pets are never an afterthought here — they're our models, our muse, and the heart of the Snoot Squad.</p>
          </div>
        </div>
      </section>
    `;
  }

  function renderCheckoutPage() {
    const { subtotal, discount, total, hasDiscount } = getCartTotals();

    if (state.lastDemoOrder) {
      const ord = state.lastDemoOrder;
      return `
        <section class="max-w-2xl mx-auto px-4 py-14 sm:py-20 text-center">
          <div class="bg-white rounded-[36px] border-2 border-cocoa shadow-snoot p-8 sm:p-12 space-y-5">
            <div class="w-16 h-16 rounded-full bg-mint border-2 border-cocoa flex items-center justify-center mx-auto"><i data-lucide="check" class="w-8 h-8 text-cocoa"></i></div>
            <span class="inline-block bg-biscuit/50 text-cocoa font-heading font-bold text-xs px-3.5 py-1 rounded-full border border-cocoa">Demo Order Confirmation</span>
            <h1 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">Boop! Demo order received.</h1>
            <p class="text-sm sm:text-base text-cocoa/80">Thank you, <strong>${escapeHTML(ord.name)}</strong>! Reference: <strong class="font-heading">${escapeHTML(ord.ref)}</strong> (${formatINR(ord.total)} via ${escapeHTML(ord.method.toUpperCase())}).</p>
            <div class="p-4 rounded-2xl bg-cream border border-cocoa/15 text-xs text-cocoa/75 text-left space-y-1">
              <p><strong>Demo Notice:</strong> No real payment was charged. Connect Razorpay Checkout SDK + backend order API (see README.md) to go live.</p>
              <p><strong>Delivery Preview:</strong> ${escapeHTML(ord.address)}, ${escapeHTML(ord.city)}, ${escapeHTML(ord.state)} — ${escapeHTML(ord.pin)}</p>
            </div>
            <a href="index.html" class="inline-block bg-boop hover:bg-boopDark text-cocoa font-heading font-bold px-7 py-3.5 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot">Back to Snoot Club Home</a>
          </div>
        </section>
      `;
    }

    if (state.cart.length === 0) {
      return `
        <section class="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 class="font-heading font-bold text-3xl text-cocoa">Your happy bag is empty!</h1>
          <p class="text-sm text-cocoa/75">Add a few goodies or build a Birthday Party Kit before heading to checkout.</p>
          <a href="shop.html" class="inline-flex bg-boop text-cocoa font-heading font-bold px-6 py-3 rounded-full border-2 border-cocoa shadow-snoot-sm">Shop the Good Stuff</a>
        </section>
      `;
    }

    return `
      <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div class="mb-6 p-4 rounded-2xl bg-biscuit/35 border-2 border-cocoa flex items-start gap-3">
          <i data-lucide="info" class="w-5 h-5 text-cocoa shrink-0 mt-0.5"></i>
          <p class="text-xs sm:text-sm text-cocoa font-semibold"><strong>Demo Checkout Mode:</strong> No real payment is processed here. Structured for Razorpay integration — see <code>README.md</code>.</p>
        </div>

        <h1 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa mb-8">Checkout</h1>
        <form id="checkout-form" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 space-y-6">
            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-4">
              <h2 class="font-heading font-bold text-xl text-cocoa">1. Delivery Details</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="sm:col-span-2"><label for="chk-name" class="block text-xs font-bold text-cocoa/75 mb-1">Customer Name *</label><input id="chk-name" type="text" required placeholder="Full name" class="w-full px-4 py-2.5 rounded-xl bg-cream border border-cocoa/25 text-sm font-semibold" /></div>
                <div><label for="chk-email" class="block text-xs font-bold text-cocoa/75 mb-1">Email *</label><input id="chk-email" type="email" required placeholder="you@example.com" class="w-full px-4 py-2.5 rounded-xl bg-cream border border-cocoa/25 text-sm font-semibold" /></div>
                <div><label for="chk-phone" class="block text-xs font-bold text-cocoa/75 mb-1">Mobile Number (+91) *</label><input id="chk-phone" type="tel" required pattern="[0-9+\\-\\s]{10,14}" placeholder="98765 43210" class="w-full px-4 py-2.5 rounded-xl bg-cream border border-cocoa/25 text-sm font-semibold" /></div>
                <div class="sm:col-span-2"><label for="chk-address" class="block text-xs font-bold text-cocoa/75 mb-1">Delivery Address *</label><input id="chk-address" type="text" required placeholder="House / Flat no., Building, Street" class="w-full px-4 py-2.5 rounded-xl bg-cream border border-cocoa/25 text-sm font-semibold" /></div>
                <div><label for="chk-city" class="block text-xs font-bold text-cocoa/75 mb-1">City *</label><input id="chk-city" type="text" required placeholder="City" class="w-full px-4 py-2.5 rounded-xl bg-cream border border-cocoa/25 text-sm font-semibold" /></div>
                <div><label for="chk-state" class="block text-xs font-bold text-cocoa/75 mb-1">State *</label><select id="chk-state" required class="w-full px-4 py-2.5 rounded-xl bg-cream border border-cocoa/25 text-sm font-semibold"><option value="">Select state</option>${INDIAN_STATES.map(s => `<option value="${s}">${s}</option>`).join("")}</select></div>
                <div><label for="chk-pin" class="block text-xs font-bold text-cocoa/75 mb-1">PIN Code *</label><input id="chk-pin" type="text" required pattern="[0-9]{6}" maxlength="6" placeholder="6-digit PIN" class="w-full px-4 py-2.5 rounded-xl bg-cream border border-cocoa/25 text-sm font-semibold" /></div>
              </div>
            </div>

            <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h2 class="font-heading font-bold text-xl text-cocoa">2. Payment Method (Demo UI)</h2>
                <span class="text-[11px] font-bold bg-mint/60 px-2.5 py-1 rounded-full border border-cocoa/15">Razorpay-Ready</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                ${[{ id: "upi", label: "UPI", icon: "smartphone" }, { id: "cards", label: "Cards", icon: "credit-card" }, { id: "netbanking", label: "Net Banking", icon: "landmark" }, { id: "cod", label: "Cash on Delivery", icon: "banknote" }].map(pm => `
                  <button type="button" data-pay-method="${pm.id}" class="p-3 rounded-2xl border-2 text-center flex flex-col items-center gap-1.5 cursor-pointer ${state.paymentMethod === pm.id ? "bg-boop/25 border-cocoa shadow-snoot-sm" : "bg-cream/60 border-cocoa/15"}">
                    <i data-lucide="${pm.icon}" class="w-5 h-5 text-cocoa"></i>
                    <span class="font-heading font-bold text-xs text-cocoa">${pm.label}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 lg:sticky lg:top-24">
            <div class="bg-white rounded-[28px] border-2 border-cocoa shadow-snoot p-6 space-y-4">
              <h2 class="font-heading font-bold text-xl text-cocoa">Order Summary</h2>
              <div class="space-y-3 max-h-64 overflow-y-auto pr-1">
                ${state.cart.map(item => `
                  <div class="flex items-center gap-3">
                    <img src="${item.image}" alt="${escapeHTML(item.name)}" class="w-14 h-14 rounded-xl object-cover border border-cocoa/15 shrink-0" />
                    <div class="flex-1 min-w-0"><p class="font-heading font-bold text-sm text-cocoa truncate">${escapeHTML(item.name)}</p><p class="text-xs text-cocoa/65">${item.variant ? escapeHTML(item.variant) + " · " : ""}Qty ${item.qty}</p></div>
                    <span class="font-heading font-bold text-sm text-cocoa">${formatINR(item.price * item.qty)}</span>
                  </div>
                `).join("")}
              </div>
              <div class="pt-4 border-t border-cocoa/15 space-y-2 text-sm">
                <div class="flex justify-between"><span>Subtotal</span><span class="font-bold">${formatINR(subtotal)}</span></div>
                ${hasDiscount ? `<div class="flex justify-between text-emerald-700 font-semibold"><span>Discount (${CONFIG.demoDiscountCode})</span><span>-${formatINR(discount)}</span></div>` : ""}
                <div class="flex justify-between text-xs text-cocoa/70"><span>Shipping</span><span>Placeholder</span></div>
                <div class="flex justify-between font-heading font-bold text-lg pt-2 border-t border-cocoa/15"><span>Demo Order Total</span><span>${formatINR(total)}</span></div>
              </div>
              <button type="submit" class="w-full py-4 px-6 rounded-full bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">Place Demo Order (${formatINR(total)})</button>
            </div>
          </div>
        </form>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     6. DRAWERS & MODALS
     ------------------------------------------------------------------------ */
  function renderCartDrawer() {
    const list = document.getElementById("cart-items-list");
    const footer = document.getElementById("cart-footer");
    const countEl = document.getElementById("cart-drawer-count");
    if (!list || !footer || !countEl) return;

    const { subtotal, discount, total, count, hasDiscount } = getCartTotals();
    countEl.textContent = `${count} item${count === 1 ? "" : "s"}`;

    if (state.cart.length === 0) {
      list.innerHTML = `<div class="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"><div class="w-16 h-16 rounded-3xl bg-mint/60 border-2 border-cocoa flex items-center justify-center">${noseIconSVG("w-9 h-7 text-cocoa")}</div><div><p class="font-heading font-bold text-xl text-cocoa">Your happy bag is empty</p><p class="text-sm text-cocoa/70 mt-1">Explore goodies from ₹199 or build a Birthday Kit!</p></div><a href="shop.html" class="bg-boop text-cocoa font-heading font-bold text-sm px-6 py-2.5 rounded-full border-2 border-cocoa shadow-snoot-sm">Shop the Good Stuff</a></div>`;
      footer.classList.add("hidden");
    } else {
      footer.classList.remove("hidden");
      list.innerHTML = state.cart.map(item => `
        <div class="bg-white rounded-2xl border border-cocoa/15 p-3.5 flex gap-3.5 items-start">
          <img src="${item.image}" alt="${escapeHTML(item.name)}" class="w-20 h-20 rounded-xl object-cover border border-cocoa/10 shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <h3 class="font-heading font-bold text-sm text-cocoa leading-snug">${escapeHTML(item.name)}</h3>
              <button type="button" data-cart-remove="${escapeHTML(item.key)}" aria-label="Remove item" class="text-cocoa/45 hover:text-boopDark p-0.5 cursor-pointer"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
            ${item.variant ? `<p class="text-xs text-cocoa/65 mt-0.5">${escapeHTML(item.variant)}</p>` : ""}
            ${item.meta ? `<p class="text-[11px] text-cocoa/65 mt-0.5 line-clamp-2">${escapeHTML(item.meta)}</p>` : ""}
            <div class="mt-3 flex items-center justify-between">
              <div class="inline-flex items-center bg-cream border border-cocoa/20 rounded-full">
                <button type="button" data-cart-dec="${escapeHTML(item.key)}" class="w-7 h-7 flex items-center justify-center font-bold text-cocoa hover:bg-boop/30 rounded-full cursor-pointer">−</button>
                <span class="w-7 text-center text-xs font-heading font-bold text-cocoa">${item.qty}</span>
                <button type="button" data-cart-inc="${escapeHTML(item.key)}" class="w-7 h-7 flex items-center justify-center font-bold text-cocoa hover:bg-boop/30 rounded-full cursor-pointer">+</button>
              </div>
              <span class="font-heading font-bold text-sm text-cocoa">${formatINR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `).join("");

      document.getElementById("cart-subtotal").textContent = formatINR(subtotal);
      document.getElementById("cart-total").textContent = formatINR(total);
      const discRow = document.getElementById("cart-discount-row");
      if (hasDiscount) {
        discRow.classList.remove("hidden");
        document.getElementById("cart-discount-code").textContent = CONFIG.demoDiscountCode;
        document.getElementById("cart-discount-amount").textContent = `-${formatINR(discount)}`;
      } else {
        discRow.classList.add("hidden");
      }
    }
    if (window.lucide) lucide.createIcons();
  }

  function renderWishlistDrawer() {
    const list = document.getElementById("wishlist-items-list");
    const countEl = document.getElementById("wishlist-drawer-count");
    if (!list || !countEl) return;
    countEl.textContent = `${state.wishlist.length} saved item${state.wishlist.length === 1 ? "" : "s"}`;

    if (state.wishlist.length === 0) {
      list.innerHTML = `<div class="py-12 text-center space-y-3"><p class="font-heading font-bold text-lg text-cocoa">No saved boops yet</p><p class="text-sm text-cocoa/70">Tap the heart on any product to save favourites for later.</p></div>`;
    } else {
      list.innerHTML = state.wishlist.map(id => {
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return "";
        return `
          <div class="bg-white rounded-2xl border border-cocoa/15 p-3.5 flex items-center gap-3.5">
            <img src="${p.image}" alt="${escapeHTML(p.name)}" class="w-16 h-16 rounded-xl object-cover border border-cocoa/10 shrink-0" />
            <div class="flex-1 min-w-0">
              <p class="font-heading font-bold text-sm text-cocoa truncate">${escapeHTML(p.name)}</p>
              <p class="font-heading font-bold text-sm text-boopDark">${formatINR(p.price)}</p>
              <div class="flex items-center gap-2 mt-2">
                <button type="button" data-wish-add="${p.id}" class="text-xs font-heading font-bold bg-boop px-3 py-1 rounded-full border border-cocoa cursor-pointer">Move to Bag</button>
                <button type="button" data-wish-remove="${p.id}" class="text-xs font-semibold text-cocoa/60 hover:text-cocoa cursor-pointer">Remove</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }
    if (window.lucide) lucide.createIcons();
  }

  function syncBodyScrollLock() {
    const anyOpen = ["cart-backdrop", "wishlist-backdrop", "mobile-drawer-backdrop"].some(id => {
      const el = document.getElementById(id);
      return el && !el.classList.contains("hidden");
    }) || ["search-modal", "info-modal"].some(id => {
      const el = document.getElementById(id);
      return el && !el.classList.contains("hidden");
    });
    document.body.classList.toggle("drawer-open", anyOpen);
  }
  function openDrawer(backdropId, drawerId, direction = "right") {
    document.getElementById(backdropId).classList.remove("hidden");
    document.getElementById(drawerId).classList.remove(direction === "right" ? "translate-x-full" : "-translate-x-full");
    syncBodyScrollLock();
  }
  function closeDrawer(backdropId, drawerId, direction = "right") {
    document.getElementById(backdropId).classList.add("hidden");
    document.getElementById(drawerId).classList.add(direction === "right" ? "translate-x-full" : "-translate-x-full");
    syncBodyScrollLock();
  }

  function openInfoModal(title, html) {
    document.getElementById("info-modal-title").textContent = title;
    document.getElementById("info-modal-body").innerHTML = html;
    const m = document.getElementById("info-modal");
    m.classList.remove("hidden");
    m.classList.add("flex");
    syncBodyScrollLock();
    if (window.lucide) lucide.createIcons();
  }

  function closeInfoModal() {
    const m = document.getElementById("info-modal");
    m.classList.add("hidden");
    m.classList.remove("flex");
    syncBodyScrollLock();
  }

  function openAccountModal() {
    openInfoModal("Snoot Club Member Pass (Demo)", `
      <div class="bg-cocoa text-cream rounded-2xl p-5 space-y-3">
        <div class="flex justify-between items-center"><span class="font-heading font-bold text-lg text-boop">snoot club</span><span class="text-[11px] bg-biscuit text-cocoa font-bold px-2.5 py-0.5 rounded-full">GUEST PASS</span></div>
        <p class="text-sm">Personalise your pet's name for Birthday Builder &amp; Club previews:</p>
        <form id="pet-profile-form" class="flex gap-2">
          <input id="profile-pet-name" type="text" value="${escapeHTML(state.petProfile.name)}" placeholder="Pet name" class="flex-1 px-3 py-2 rounded-xl bg-cream text-cocoa font-heading font-semibold text-sm" />
          <button type="submit" class="bg-boop text-cocoa font-heading font-bold px-4 py-2 rounded-xl text-sm cursor-pointer">Save</button>
        </form>
      </div>
    `);
    const form = document.getElementById("pet-profile-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const val = document.getElementById("profile-pet-name").value.trim() || "Laddoo";
        state.petProfile.name = val;
        state.builder.petName = val;
        saveState();
        closeInfoModal();
        showToast(`Welcome to the club, ${val}!`, "mint");
        if (state.page === "birthday" || state.page === "club-box") renderCurrentPage();
      });
    }
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = PRODUCTS.filter(p => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q));
    const box = document.getElementById("search-results");
    if (!box) return;
    if (matches.length === 0) {
      box.innerHTML = `<p class="text-sm text-cocoa/65 text-center py-6">No matches for "${escapeHTML(query)}".</p>`;
      return;
    }
    box.innerHTML = matches.map(p => `
      <a href="product-${encodeURIComponent(p.id)}.html" class="w-full flex items-center gap-3.5 p-2.5 rounded-2xl hover:bg-white border border-transparent hover:border-cocoa/15 transition">
        <img src="${p.image}" alt="${escapeHTML(p.name)}" class="w-12 h-12 rounded-xl object-cover border border-cocoa/10 shrink-0" />
        <div class="flex-1 min-w-0"><p class="font-heading font-bold text-sm text-cocoa">${escapeHTML(p.name)}</p><p class="text-xs text-cocoa/65 truncate">${escapeHTML(p.category)}</p></div>
        <span class="font-heading font-bold text-sm text-cocoa">${formatINR(p.price)}</span>
      </a>
    `).join("");
  }

  async function submitOptionalEndpoint(endpoint, payload, successMessage) {
    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        console.warn("Form endpoint error:", err);
      }
    }
    fireBoopConfetti();
    showToast(successMessage, "mint");
  }

  /* ------------------------------------------------------------------------
     7. PAGE MOUNTING & INTERACTIVE BINDINGS
     ------------------------------------------------------------------------ */
  function setupRevealObserver() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -20px 0px" });
    els.forEach(el => io.observe(el));
    requestAnimationFrame(() => {
      els.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      });
    });
  }

  function syncWishlistButtons() {
    document.querySelectorAll("[data-wishlist-btn]").forEach(btn => {
      const id = btn.dataset.wishlistBtn;
      const active = state.wishlist.includes(id);
      btn.classList.toggle("bg-boop", active);
      btn.classList.toggle("bg-white/90", !active && btn.classList.contains("w-9"));
      const svg = btn.querySelector("svg");
      if (svg) svg.setAttribute("fill", active ? "#4B2E2A" : "none");
    });
  }

  function applyShopClientFilterAndSort() {
    const grid = document.getElementById("shop-product-grid");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll("[data-product-card]"));
    const q = state.shopSearchQuery.toLowerCase();

    if (q) {
      const banner = document.getElementById("shop-search-banner");
      const status = document.getElementById("shop-search-status");
      if (banner && status) {
        banner.classList.remove("hidden");
        status.textContent = `Showing results for "${state.shopSearchQuery}"`;
      }
    }

    cards.forEach(card => {
      const id = card.dataset.productCard;
      const prod = PRODUCTS.find(p => p.id === id);
      const matchesQ = !q || (prod && (
        prod.name.toLowerCase().includes(q) ||
        prod.category.toLowerCase().includes(q) ||
        prod.shortDesc.toLowerCase().includes(q) ||
        prod.description.toLowerCase().includes(q)
      ));
      card.classList.toggle("hidden", !matchesQ);
    });

    const visible = cards.filter(c => !c.classList.contains("hidden"));
    if (state.shopSort === "price-asc") {
      visible.sort((a, b) => Number(a.dataset.productPrice) - Number(b.dataset.productPrice));
    } else if (state.shopSort === "price-desc") {
      visible.sort((a, b) => Number(b.dataset.productPrice) - Number(a.dataset.productPrice));
    }
    visible.forEach(c => grid.appendChild(c));
  }

  function hydrateOrRenderPage(forceRender = false) {
    const root = document.getElementById("page-root");
    if (!root) return;
    const isPrerendered = root.dataset.prerendered === "true";

    if (forceRender || !isPrerendered || state.page === "checkout") {
      if (state.page === "home") root.innerHTML = renderHomePage();
      else if (state.page === "shop") root.innerHTML = renderShopPage();
      else if (state.page === "product") root.innerHTML = renderProductPage();
      else if (state.page === "birthday") root.innerHTML = renderBirthdayPage();
      else if (state.page === "club-box") root.innerHTML = renderClubBoxPage();
      else if (state.page === "about") root.innerHTML = renderAboutPage();
      else if (state.page === "checkout") root.innerHTML = renderCheckoutPage();
    } else if (state.page === "shop") {
      applyShopClientFilterAndSort();
    } else if (state.page === "club-box") {
      const nameEl = document.getElementById("club-member-pet-name");
      if (nameEl && state.petProfile.name) nameEl.textContent = state.petProfile.name;
    }

    if (window.lucide) lucide.createIcons();
    syncWishlistButtons();
    setupRevealObserver();
    bindPageControls();
  }

  function renderCurrentPage() {
    hydrateOrRenderPage(true);
  }

  function bindPageControls() {
    const homeNews = document.getElementById("home-newsletter-form");
    if (homeNews) {
      homeNews.addEventListener("submit", e => {
        e.preventDefault();
        const inp = document.getElementById("home-newsletter-email");
        submitOptionalEndpoint(CONFIG.integrations.newsletterFormEndpoint, { email: inp.value.trim(), source: "homepage" }, "Welcome to Boop Mail! You're on the list.");
        inp.value = "";
      });
    }

    const sortSel = document.getElementById("shop-sort-select");
    if (sortSel) {
      sortSel.addEventListener("change", e => { state.shopSort = e.target.value; if (document.getElementById("shop-product-grid")) applyShopClientFilterAndSort(); else renderCurrentPage(); });
    }

    if (state.page === "product") {
      const product = PRODUCTS.find(p => p.id === state.productId) || PRODUCTS[0];
      let selectedVariant = product.variants ? product.variants.options[0] : "";
      let qty = 1;

      document.querySelectorAll(".pdp-thumb").forEach(btn => {
        btn.addEventListener("click", () => {
          const mainImg = document.getElementById("pdp-main-img");
          if (mainImg) {
            mainImg.src = btn.dataset.pdpThumb;
            const pic = mainImg.closest("picture");
            if (pic) {
              const srcEl = pic.querySelector('source[type="image/webp"]');
              if (srcEl) srcEl.srcset = btn.dataset.pdpThumb.replace(/\.(jpg|jpeg|png)$/i, ".webp");
            }
          }
          document.querySelectorAll(".pdp-thumb").forEach(b => b.classList.remove("border-cocoa", "ring-2", "ring-boop"));
          btn.classList.add("border-cocoa", "ring-2", "ring-boop");
        });
      });

      document.querySelectorAll(".pdp-variant-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          selectedVariant = btn.dataset.pdpVariant;
          const lbl = document.getElementById("pdp-selected-variant-label");
          if (lbl) lbl.textContent = selectedVariant;
          document.querySelectorAll(".pdp-variant-btn").forEach(b => {
            b.classList.remove("bg-cocoa", "text-cream", "border-cocoa");
            b.classList.add("bg-white", "text-cocoa", "border-cocoa/20");
          });
          btn.classList.add("bg-cocoa", "text-cream", "border-cocoa");
          btn.classList.remove("bg-white", "text-cocoa", "border-cocoa/20");
        });
      });

      const minus = document.getElementById("pdp-qty-minus");
      const plus = document.getElementById("pdp-qty-plus");
      const qtyVal = document.getElementById("pdp-qty-val");
      if (minus && plus && qtyVal) {
        minus.addEventListener("click", () => { qty = Math.max(1, qty - 1); qtyVal.textContent = qty; });
        plus.addEventListener("click", () => { qty = Math.min(10, qty + 1); qtyVal.textContent = qty; });
      }

      const addBtn = document.getElementById("pdp-add-cart-btn");
      if (addBtn) {
        addBtn.addEventListener("click", () => {
          addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, variant: selectedVariant, qty });
          renderCartDrawer();
          openDrawer("cart-backdrop", "cart-drawer", "right");
        });
      }

      const buyBtn = document.getElementById("pdp-buy-now-btn");
      if (buyBtn) {
        buyBtn.addEventListener("click", () => {
          addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, variant: selectedVariant, qty });
          window.location.href = "checkout.html";
        });
      }

      const sizeBtn = document.getElementById("pdp-size-guide-btn");
      if (sizeBtn && product.sizeGuide) {
        sizeBtn.addEventListener("click", () => {
          openInfoModal(`${product.name} — Size Guide`, product.sizeGuide.map(r => `<div class="p-3 rounded-xl bg-white border border-cocoa/15 flex justify-between gap-4"><strong>${escapeHTML(r.size)}</strong><span class="text-xs text-cocoa/75 text-right">${escapeHTML(r.note)}</span></div>`).join(""));
        });
      }
    }

    const petNameInput = document.getElementById("builder-pet-name");
    if (petNameInput) {
      petNameInput.addEventListener("input", e => {
        state.builder.petName = e.target.value;
        const display = e.target.value.trim() || "Your Snoot";
        const t = document.getElementById("builder-preview-title");
        if (t) t.textContent = `Happy ${state.builder.occasion}, ${display}!`;
        const btn = document.getElementById("builder-add-kit-btn");
        if (btn) btn.textContent = `Add ${display}'s Party Kit to Bag`;
      });
    }

    const addKitBtn = document.getElementById("builder-add-kit-btn");
    if (addKitBtn) {
      addKitBtn.addEventListener("click", () => {
        const { all, total } = getBuilderSummary();
        if (all.length === 0) return;
        const pet = state.builder.petName.trim() || "My Snoot";
        addToCart({
          id: `birthday-kit-${Date.now()}`,
          name: `${pet}'s ${state.builder.occasion} Party Kit`,
          price: total,
          image: ASSETS.birthday,
          variant: `${state.builder.petType === "dog" ? "Dog" : "Cat"} · ${all.length} items`,
          meta: all.map(x => x.name).join(", "),
          qty: 1
        });
        renderCartDrawer();
        openDrawer("cart-backdrop", "cart-drawer", "right");
      });
    }

    const clubForm = document.getElementById("club-waitlist-form");
    if (clubForm) {
      clubForm.addEventListener("submit", e => {
        e.preventDefault();
        const pet = document.getElementById("club-pet-name").value.trim() || "your pet";
        const petType = document.getElementById("club-pet-type").value;
        const email = document.getElementById("club-email").value.trim();
        state.petProfile.name = pet;
        saveState();
        submitOptionalEndpoint(CONFIG.integrations.clubWaitlistEndpoint, { pet, petType, email }, `Woohoo! ${pet} is on the Monthly Club Box waitlist!`);
        clubForm.reset();
      });
    }

    const chkForm = document.getElementById("checkout-form");
    if (chkForm) {
      chkForm.addEventListener("submit", e => {
        e.preventDefault();
        const { total } = getCartTotals();
        state.lastDemoOrder = {
          ref: "SC-DEMO-" + Math.floor(100000 + Math.random() * 900000),
          name: document.getElementById("chk-name").value.trim(),
          address: document.getElementById("chk-address").value.trim(),
          city: document.getElementById("chk-city").value.trim(),
          state: document.getElementById("chk-state").value,
          pin: document.getElementById("chk-pin").value.trim(),
          method: state.paymentMethod,
          total
        };
        state.cart = [];
        state.discountCode = "";
        saveState();
        updateHeaderBadges(false);
        fireBoopConfetti();
        renderCurrentPage();
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. GLOBAL EVENTS & BOOT
     ------------------------------------------------------------------------ */
  function bindGlobalEvents() {
    document.addEventListener("click", e => {
      const quickAdd = e.target.closest("[data-quick-add]");
      if (quickAdd) {
        const prod = PRODUCTS.find(p => p.id === quickAdd.dataset.quickAdd);
        if (prod) addToCart({ id: prod.id, name: prod.name, price: prod.price, image: prod.image, variant: prod.variants ? prod.variants.options[0] : "", qty: 1 });
        return;
      }
      const wishBtn = e.target.closest("[data-wishlist-btn]");
      if (wishBtn) { toggleWishlist(wishBtn.dataset.wishlistBtn); return; }

      const shopPet = e.target.closest("[data-shop-pet]");
      if (shopPet) { state.shopFilterPet = shopPet.dataset.shopPet; renderCurrentPage(); return; }
      const shopCat = e.target.closest("[data-shop-cat]");
      if (shopCat) { state.shopFilterCat = shopCat.dataset.shopCat; renderCurrentPage(); return; }
      if (e.target.closest("[data-shop-reset]")) { state.shopFilterPet = "all"; state.shopFilterCat = "all"; renderCurrentPage(); return; }

      const bPet = e.target.closest("[data-builder-pet]");
      if (bPet) { state.builder.petType = bPet.dataset.builderPet; renderCurrentPage(); return; }
      const bOcc = e.target.closest("[data-builder-occasion]");
      if (bOcc) { state.builder.occasion = bOcc.dataset.builderOccasion; renderCurrentPage(); return; }
      const bItem = e.target.closest("[data-builder-item]");
      if (bItem) {
        const id = bItem.dataset.builderItem;
        const idx = state.builder.selectedItems.indexOf(id);
        if (idx === -1) state.builder.selectedItems.push(id); else state.builder.selectedItems.splice(idx, 1);
        renderCurrentPage();
        return;
      }
      const bDecor = e.target.closest("[data-builder-decor]");
      if (bDecor) {
        const id = bDecor.dataset.builderDecor;
        const idx = state.builder.selectedDecor.indexOf(id);
        if (idx === -1) state.builder.selectedDecor.push(id); else state.builder.selectedDecor.splice(idx, 1);
        renderCurrentPage();
        return;
      }

      const payBtn = e.target.closest("[data-pay-method]");
      if (payBtn) { state.paymentMethod = payBtn.dataset.payMethod; renderCurrentPage(); return; }

      const incBtn = e.target.closest("[data-cart-inc]");
      if (incBtn) { updateCartQty(incBtn.dataset.cartInc, 1); return; }
      const decBtn = e.target.closest("[data-cart-dec]");
      if (decBtn) { updateCartQty(decBtn.dataset.cartDec, -1); return; }
      const remBtn = e.target.closest("[data-cart-remove]");
      if (remBtn) { removeFromCart(remBtn.dataset.cartRemove); return; }

      const wishAdd = e.target.closest("[data-wish-add]");
      if (wishAdd) {
        const prod = PRODUCTS.find(p => p.id === wishAdd.dataset.wishAdd);
        if (prod) {
          addToCart({ id: prod.id, name: prod.name, price: prod.price, image: prod.image, variant: prod.variants ? prod.variants.options[0] : "", qty: 1 });
          closeDrawer("wishlist-backdrop", "wishlist-drawer", "right");
          openDrawer("cart-backdrop", "cart-drawer", "right");
        }
        return;
      }
      const wishRem = e.target.closest("[data-wish-remove]");
      if (wishRem) { toggleWishlist(wishRem.dataset.wishRemove); return; }

      const polBtn = e.target.closest("[data-policy]");
      if (polBtn) {
        const key = polBtn.dataset.policy;
        if (key === "instagram" && CONFIG.integrations.instagramUrl) {
          window.open(CONFIG.integrations.instagramUrl, "_blank", "noopener");
          return;
        }
        if (key === "whatsapp" && CONFIG.integrations.whatsappNumber) {
          window.open(`https://wa.me/${CONFIG.integrations.whatsappNumber}`, "_blank", "noopener");
          return;
        }
        if (POLICIES[key]) openInfoModal(POLICIES[key].title, POLICIES[key].html);
      }
    });

    document.getElementById("open-cart-btn").addEventListener("click", () => { renderCartDrawer(); openDrawer("cart-backdrop", "cart-drawer", "right"); });
    document.getElementById("cart-close-btn").addEventListener("click", () => closeDrawer("cart-backdrop", "cart-drawer", "right"));
    document.getElementById("cart-backdrop").addEventListener("click", () => closeDrawer("cart-backdrop", "cart-drawer", "right"));
    document.getElementById("cart-continue-btn").addEventListener("click", () => closeDrawer("cart-backdrop", "cart-drawer", "right"));

    document.getElementById("open-wishlist-btn").addEventListener("click", () => { renderWishlistDrawer(); openDrawer("wishlist-backdrop", "wishlist-drawer", "right"); });
    document.getElementById("wishlist-close-btn").addEventListener("click", () => closeDrawer("wishlist-backdrop", "wishlist-drawer", "right"));
    document.getElementById("wishlist-backdrop").addEventListener("click", () => closeDrawer("wishlist-backdrop", "wishlist-drawer", "right"));

    document.getElementById("mobile-menu-open").addEventListener("click", () => openDrawer("mobile-drawer-backdrop", "mobile-drawer", "left"));
    document.getElementById("mobile-menu-close").addEventListener("click", () => closeDrawer("mobile-drawer-backdrop", "mobile-drawer", "left"));
    document.getElementById("mobile-drawer-backdrop").addEventListener("click", () => closeDrawer("mobile-drawer-backdrop", "mobile-drawer", "left"));

    document.getElementById("open-search-btn").addEventListener("click", () => {
      const m = document.getElementById("search-modal");
      m.classList.remove("hidden");
      m.classList.add("flex");
      syncBodyScrollLock();
      const inp = document.getElementById("global-search-input");
      inp.value = "";
      renderSearchResults("");
      setTimeout(() => inp.focus(), 50);
    });
    document.getElementById("search-close-btn").addEventListener("click", () => {
      const m = document.getElementById("search-modal");
      m.classList.add("hidden");
      m.classList.remove("flex");
      syncBodyScrollLock();
    });
    document.getElementById("global-search-input").addEventListener("input", e => renderSearchResults(e.target.value));

    document.getElementById("open-account-btn").addEventListener("click", openAccountModal);
    document.getElementById("mobile-account-btn").addEventListener("click", () => {
      closeDrawer("mobile-drawer-backdrop", "mobile-drawer", "left");
      openAccountModal();
    });
    document.getElementById("info-modal-close").addEventListener("click", closeInfoModal);
    document.getElementById("info-modal").addEventListener("click", e => { if (e.target.id === "info-modal") closeInfoModal(); });

    document.getElementById("promo-pill-btn").addEventListener("click", () => {
      state.discountCode = CONFIG.demoDiscountCode;
      saveState();
      renderCartDrawer();
      showToast(`Demo code ${CONFIG.demoDiscountCode} saved! ${CONFIG.demoDiscountPercent}% off applies in your bag.`, "mint");
    });

    document.getElementById("discount-form").addEventListener("submit", e => {
      e.preventDefault();
      const inp = document.getElementById("discount-input");
      const fb = document.getElementById("discount-feedback");
      const code = inp.value.trim().toUpperCase();
      fb.classList.remove("hidden", "text-emerald-700", "text-boopDark");
      if (code === CONFIG.demoDiscountCode) {
        state.discountCode = CONFIG.demoDiscountCode;
        saveState();
        renderCartDrawer();
        fb.textContent = `Yay! Demo code ${CONFIG.demoDiscountCode} applied (${CONFIG.demoDiscountPercent}% off).`;
        fb.classList.add("text-emerald-700");
      } else {
        fb.textContent = `Try demo code ${CONFIG.demoDiscountCode} for ${CONFIG.demoDiscountPercent}% off!`;
        fb.classList.add("text-boopDark");
      }
    });

    document.getElementById("footer-newsletter-form").addEventListener("submit", e => {
      e.preventDefault();
      const inp = document.getElementById("footer-email");
      submitOptionalEndpoint(CONFIG.integrations.newsletterFormEndpoint, { email: inp.value.trim(), source: "footer" }, "Subscribed to Boop Mail! Welcome to the squad.");
      inp.value = "";
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeDrawer("cart-backdrop", "cart-drawer", "right");
        closeDrawer("wishlist-backdrop", "wishlist-drawer", "right");
        closeDrawer("mobile-drawer-backdrop", "mobile-drawer", "left");
        const sm = document.getElementById("search-modal");
        sm.classList.add("hidden");
        sm.classList.remove("flex");
        closeInfoModal();
      }
    });
  }

  document.documentElement.classList.add("js-ready");
  injectSharedShell();
  updateHeaderBadges(false);
  hydrateOrRenderPage(false);
  bindGlobalEvents();
})();

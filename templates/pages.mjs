/* ==========================================================================
   SNOOT CLUB — Static Pre-Rendered Page Body Builders
   Preserves visual design, brand voice, colours, fonts & interactive hooks.
   ========================================================================== */

import {
  CATEGORY_SEO,
  CATEGORY_SLUGS,
  PRODUCT_SEO,
  LAST_UPDATED,
  LAST_UPDATED_HUMAN,
  escapeHTML,
  formatINR,
  normalizeAssetPath,
  getCategoryUrl,
  pictureHTML,
  noseIconSVG,
  scallopSVG,
  breadcrumbHTML,
  answerBlockHTML,
  faqSectionHTML,
  productCardHTML
} from "./helpers.mjs";
import { HOME_FAQS, BIRTHDAY_FAQS, CLUB_BOX_FAQS } from "../content/faqs.mjs";

export function renderAboutFactBlock() {
  return `
    <section aria-labelledby="about-facts-heading" class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 id="about-facts-heading" class="font-heading font-bold text-2xl sm:text-3xl text-cocoa">About Snoot Club</h2>
        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-cocoa/85">
          <div class="p-4 rounded-2xl bg-cream border border-cocoa/10">
            <dt class="font-heading font-bold text-cocoa">Brand &amp; Tagline</dt>
            <dd class="mt-1">Snoot Club — "For the whole family, tails included."</dd>
          </div>
          <div class="p-4 rounded-2xl bg-cream border border-cocoa/10">
            <dt class="font-heading font-bold text-cocoa">Market &amp; Currency</dt>
            <dd class="mt-1">India (en-IN), priced in Indian Rupees (INR / ₹), starting from ₹199.</dd>
          </div>
          <div class="p-4 rounded-2xl bg-cream border border-cocoa/10">
            <dt class="font-heading font-bold text-cocoa">What We Sell</dt>
            <dd class="mt-1">Everyday pet lifestyle essentials (Mesh Harness, Gadda Bed, Katori Bowl Set, Monsoon Towel, Festive Bandana, Boop Plush Toy), custom Birthday &amp; Gotcha Day Kits, and an upcoming Monthly Club Box (waitlist open).</dd>
          </div>
          <div class="p-4 rounded-2xl bg-cream border border-cocoa/10">
            <dt class="font-heading font-bold text-cocoa">Who We Make It For</dt>
            <dd class="mt-1">Indian dog and cat families — with Indian Indie dogs, rescues, warm Indian summers, rainy monsoons, and apartment living at the heart of every design.</dd>
          </div>
        </dl>
      </div>
    </section>
  `;
}

export function renderHomePage(data) {
  const { ASSETS, CATEGORIES, PRODUCTS } = data;
  return `
    <section class="relative overflow-hidden paw-pattern pt-6 pb-16 sm:pt-10 sm:pb-20">
      <div class="block absolute top-4 right-4 sm:top-10 sm:left-6 sm:right-auto text-boop/40 animate-float-slow pointer-events-none" aria-hidden="true">${noseIconSVG("w-7 h-7 sm:w-10 sm:h-10")}</div>
      <div class="block absolute bottom-6 left-4 lg:bottom-14 lg:left-1/3 text-biscuit/60 animate-float-rev pointer-events-none" aria-hidden="true">${noseIconSVG("w-6 h-6 sm:w-8 sm:h-8")}</div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-center">
          <div class="lg:col-span-6 space-y-5 sm:space-y-6 relative z-10">
            <div class="inline-flex items-center gap-2 bg-mint/70 border-2 border-cocoa px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-sm font-heading font-semibold text-cocoa shadow-sm">
              <span class="w-2.5 h-2.5 rounded-full bg-boop border border-cocoa shrink-0" aria-hidden="true"></span>
              <span>For the whole family, tails included · Starting at ₹199</span>
            </div>
            <h1 class="font-heading font-bold text-[36px] sm:text-5xl lg:text-[60px] text-cocoa leading-[1.08]">
              Every day is a <span class="relative inline-block"><span class="relative z-10">boop day.</span><span class="absolute left-0 bottom-1 sm:bottom-1.5 w-full h-3 sm:h-3.5 bg-boop/55 -rotate-1 rounded-full -z-0" aria-hidden="true"></span></span>
            </h1>
            <p class="text-[15px] sm:text-lg text-cocoa/85 leading-relaxed max-w-xl font-medium">
              Little joys, big tail wags. Discover playful essentials, happy surprises and everyday goodies for your favourite family members in India.
            </p>
            <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
              <a href="shop.html" class="inline-flex items-center justify-center gap-2 bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base px-7 py-3.5 rounded-full border-2 border-cocoa shadow-snoot btn-snoot">
                Shop the Good Stuff <i data-lucide="arrow-right" class="w-5 h-5" aria-hidden="true"></i>
              </a>
              <a href="birthday.html" class="inline-flex items-center justify-center gap-2 bg-biscuit/45 hover:bg-biscuit/70 text-cocoa font-heading font-bold text-base px-6 py-3.5 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot">
                <i data-lucide="party-popper" class="w-5 h-5" aria-hidden="true"></i> Explore Birthday Kits
              </a>
            </div>
            <div class="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-bold text-cocoa/75">
              <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-boop" aria-hidden="true"></span> Indies Always Welcome</span>
              <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-biscuit" aria-hidden="true"></span> Made for Indian Homes</span>
              <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-mint border border-cocoa/30" aria-hidden="true"></span> A Smile in Every Box</span>
            </div>
          </div>

          <div class="lg:col-span-6 relative mt-2 mb-6 lg:my-0">
            <div class="relative rounded-[28px] sm:rounded-[36px] border-2 border-cocoa bg-mint/40 p-2 sm:p-3.5 shadow-snoot">
              <div class="rounded-[22px] sm:rounded-[28px] overflow-hidden aspect-[4/3] bg-cream">
                ${pictureHTML({
                  src: ASSETS.hero,
                  alt: "Happy Indian Indie dog wearing a pink bandana beside a ginger cat in a sunlit Indian home",
                  className: "w-full h-full object-cover",
                  eager: true
                })}
              </div>
              <img src="assets/logo-nose-badge.svg" alt="" width="96" height="96" aria-hidden="true" class="absolute -top-4 right-1 sm:-top-6 sm:-right-5 w-16 h-16 sm:w-24 sm:h-24 animate-float-badge drop-shadow" />
              <div class="absolute -bottom-5 left-2 sm:left-6 bg-cream border-2 border-cocoa rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-snoot-sm flex items-center gap-2.5 sm:gap-3 animate-float-rev">
                <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-boop border border-cocoa flex items-center justify-center text-cocoa shrink-0"><i data-lucide="paw-print" class="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true"></i></span>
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
          <a href="shop.html" class="inline-flex items-center gap-1.5 font-heading font-bold text-sm text-cocoa hover:text-boopDark transition">Browse all products <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i></a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          ${CATEGORIES.map(cat => `
            <a href="${getCategoryUrl(cat.name)}" class="snoot-card reveal bg-cream rounded-[28px] border-2 border-cocoa/15 p-4 flex items-center gap-4 group">
              <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border-2 border-cocoa/10 ${cat.bg}">
                ${pictureHTML({ src: cat.image, alt: `${cat.name} pet essentials by Snoot Club`, className: "card-img w-full h-full object-cover" })}
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="font-heading font-bold text-lg text-cocoa group-hover:text-boopDark transition">${escapeHTML(cat.name)}</h3>
                <p class="text-xs sm:text-sm text-cocoa/75 mt-1 leading-snug">${escapeHTML(cat.desc)}</p>
                <span class="inline-flex items-center gap-1 mt-2.5 text-xs font-heading font-bold text-cocoa">Shop ${escapeHTML(cat.name)} <i data-lucide="arrow-right" class="w-3.5 h-3.5" aria-hidden="true"></i></span>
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
          <a href="shop.html" class="inline-flex items-center gap-2 bg-white hover:bg-mint/40 text-cocoa font-heading font-bold text-sm px-5 py-2.5 rounded-full border-2 border-cocoa transition">View All (${PRODUCTS.length}) <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i></a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${PRODUCTS.map(p => productCardHTML(p)).join("")}</div>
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
              <a href="about.html" class="inline-flex items-center gap-2 bg-cocoa hover:bg-ink text-cream font-heading font-bold text-sm sm:text-base px-6 py-3 rounded-full transition">Read Our Story <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i></a>
            </div>
          </div>
          <div class="lg:col-span-6 order-1 lg:order-2">
            <div class="rounded-[28px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream">
              ${pictureHTML({ src: ASSETS.family, alt: "Indian pet family hugging their Indie dog with a cat nearby", className: "w-full h-full object-cover" })}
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
              ${pictureHTML({ src: ASSETS.birthday, alt: "Indian Indie dog wearing a birthday hat next to balloons and a cake", className: "w-full h-full object-cover" })}
              <span class="absolute top-4 left-4 bg-biscuit text-cocoa font-heading font-bold text-xs px-3.5 py-1.5 rounded-full border-2 border-cocoa -rotate-3">Birthday &amp; Gotcha Day Kits</span>
            </div>
          </div>
          <div class="lg:col-span-6 space-y-5">
            <span class="inline-flex items-center gap-1.5 bg-cream border border-cocoa px-3.5 py-1 rounded-full text-xs font-heading font-bold text-cocoa"><i data-lucide="cake" class="w-3.5 h-3.5 text-boopDark" aria-hidden="true"></i> Snoot Birthday Club</span>
            <h2 class="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-cocoa leading-tight">Because birthdays deserve extra boops.</h2>
            <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed">Build a custom party box with your pet's name, party hats, festive bandanas, plush toys, and room decor in under a minute.</p>
            <a href="birthday.html" class="inline-flex items-center gap-2 bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base px-7 py-3.5 rounded-full border-2 border-cocoa shadow-snoot btn-snoot">
              <i data-lucide="party-popper" class="w-5 h-5" aria-hidden="true"></i> Build a Birthday Party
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
            <span class="inline-flex items-center gap-1.5 bg-cream border border-cocoa px-3.5 py-1 rounded-full text-xs font-heading font-bold text-cocoa"><i data-lucide="package-open" class="w-3.5 h-3.5 text-boopDark" aria-hidden="true"></i> Monthly Club Box</span>
            <h2 class="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-cocoa leading-tight">A little box. A lot of happy.</h2>
            <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed">Curated monthly surprises, toys and accessories, seasonal goodies, and special member moments built for Indian pets.</p>
            <a href="club-box.html" class="inline-flex items-center gap-2 bg-cocoa hover:bg-ink text-cream font-heading font-bold text-base px-7 py-3.5 rounded-full shadow-snoot-sm transition">
              Explore the Club Box <i data-lucide="arrow-right" class="w-5 h-5" aria-hidden="true"></i>
            </a>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-[32px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream">
              ${pictureHTML({ src: ASSETS.clubbox, alt: "Open pastel pink Snoot Club subscription box with toys and confetti", className: "w-full h-full object-cover" })}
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
            <div class="w-12 h-12 rounded-2xl bg-biscuit/45 border-2 border-cocoa flex items-center justify-center"><i data-lucide="home" class="w-6 h-6 text-cocoa" aria-hidden="true"></i></div>
            <h3 class="font-heading font-bold text-lg text-cocoa">Designed for Indian Homes</h3>
            <p class="text-sm text-cocoa/75">Made for warm summers, rainy monsoons, and cozy apartment living.</p>
          </div>
          <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3 snoot-card">
            <div class="w-12 h-12 rounded-2xl bg-mint border-2 border-cocoa flex items-center justify-center"><i data-lucide="shield-check" class="w-6 h-6 text-cocoa" aria-hidden="true"></i></div>
            <h3 class="font-heading font-bold text-lg text-cocoa">Safe &amp; Practical</h3>
            <p class="text-sm text-cocoa/75">Comfortable, easy-to-wash everyday materials pet parents rely on.</p>
          </div>
          <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3 snoot-card">
            <div class="w-12 h-12 rounded-2xl bg-boop/65 border-2 border-cocoa flex items-center justify-center"><i data-lucide="heart-handshake" class="w-6 h-6 text-cocoa" aria-hidden="true"></i></div>
            <h3 class="font-heading font-bold text-lg text-cocoa">Indies Always Welcome</h3>
            <p class="text-sm text-cocoa/75">Every dog, cat, rescue, and proud Indian Indie belongs right here.</p>
          </div>
          <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-3 snoot-card">
            <div class="w-12 h-12 rounded-2xl bg-biscuit/35 border-2 border-cocoa flex items-center justify-center"><i data-lucide="smile" class="w-6 h-6 text-cocoa" aria-hidden="true"></i></div>
            <h3 class="font-heading font-bold text-lg text-cocoa">Happy Products, Fair Prices</h3>
            <p class="text-sm text-cocoa/75">Joyful design with accessible entry-level goodies starting from ₹199.</p>
          </div>
        </div>
      </div>
    </section>

    ${renderAboutFactBlock()}

    <!-- TODO: Replace these 6 community preview tiles with real customer UGC photos before launch -->
    <section class="bg-cream py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 reveal">
          <div>
            <span class="inline-block font-heading font-semibold text-xs uppercase tracking-wider bg-mint/70 px-3 py-1 rounded-full border border-cocoa/20 mb-2">Community Preview</span>
            <h2 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">Join the snoot squad.</h2>
          </div>
          <button type="button" data-policy="instagram" class="inline-flex items-center gap-2 bg-white hover:bg-boop/25 text-cocoa font-heading font-bold text-sm px-5 py-2.5 rounded-full border-2 border-cocoa transition cursor-pointer">
            <i data-lucide="instagram" class="w-4 h-4" aria-hidden="true"></i> Follow Our Adventures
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
              ${pictureHTML({ src: tile.img, alt: `${tile.cap} — Snoot Club community preview`, className: "w-full h-full object-cover group-hover:scale-105 transition duration-300" })}
              <span class="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                <span class="text-xs font-heading font-semibold text-cream">${escapeHTML(tile.cap)}</span>
              </span>
            </button>
          `).join("")}
        </div>
      </div>
    </section>

    ${faqSectionHTML("Frequently Asked Questions about Snoot Club", HOME_FAQS)}

    <section class="bg-cream py-12 sm:py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="reveal bg-biscuit/35 rounded-[36px] border-2 border-cocoa shadow-snoot p-7 sm:p-12 text-center space-y-5">
          <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-boop border-2 border-cocoa mx-auto">${noseIconSVG("w-8 h-6 text-cocoa")}</div>
          <h2 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">Get more boops in your inbox.</h2>
          <p class="text-sm sm:text-base text-cocoa/80 max-w-lg mx-auto">Be first in line for new drops, Club Box openings, and cheerful tips for Indian pet parents.</p>
          <form id="home-newsletter-form" class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
            <label for="home-newsletter-email" class="sr-only">Email address</label>
            <input id="home-newsletter-email" type="email" required autocomplete="email" placeholder="Enter your email address" class="flex-1 px-5 py-3.5 rounded-full bg-cream border-2 border-cocoa text-sm font-semibold text-cocoa placeholder-cocoa/50 focus:outline-none focus:ring-2 focus:ring-boop" />
            <button type="submit" class="bg-boop hover:bg-boopDark text-cocoa font-heading font-bold px-7 py-3.5 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  `;
}

export function renderCollectionPage(data, { h1, intro, breadcrumbs, products, activePet = "all", activeCat = "all", answerQuestion, answerText, faqs }) {
  const { CATEGORIES } = data;
  return `
    <section class="bg-mint/45 border-b-2 border-cocoa/10 py-10 sm:py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHTML(breadcrumbs)}
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p class="text-xs font-heading font-bold uppercase tracking-wider text-cocoa/70 mb-1">Snoot Club Store</p>
            <h1 class="font-heading font-bold text-3xl sm:text-5xl text-cocoa">${escapeHTML(h1)}</h1>
            <p class="text-sm sm:text-base text-cocoa/80 mt-2 max-w-2xl">${escapeHTML(intro)}</p>
          </div>
          <div class="flex items-center gap-2">
            <label for="shop-sort-select" class="text-xs font-bold text-cocoa/75">Sort:</label>
            <select id="shop-sort-select" class="bg-cream border-2 border-cocoa rounded-full px-4 py-2 text-sm font-heading font-semibold text-cocoa">
              <option value="featured" selected>Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      ${answerBlockHTML(answerQuestion, answerText)}

      <div id="shop-search-banner" class="hidden mb-6 p-4 rounded-2xl bg-biscuit/30 border-2 border-cocoa/20 flex items-center justify-between gap-3">
        <p id="shop-search-status" class="text-sm font-heading font-semibold text-cocoa"></p>
        <a href="shop.html" class="text-xs font-bold underline text-cocoa">Clear search</a>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div class="flex items-center gap-2 flex-wrap" aria-label="Filter by pet">
          <a href="shop.html" class="px-4 py-2 rounded-full font-heading font-semibold text-sm border-2 border-cocoa transition ${activePet === "all" && activeCat === "all" ? "bg-boop text-cocoa shadow-snoot-sm" : "bg-white text-cocoa hover:bg-mint/40"}">All Pets</a>
          <a href="dogs.html" class="px-4 py-2 rounded-full font-heading font-semibold text-sm border-2 border-cocoa transition ${activePet === "dog" ? "bg-boop text-cocoa shadow-snoot-sm" : "bg-white text-cocoa hover:bg-mint/40"}">Dogs &amp; Indies</a>
          <a href="cats.html" class="px-4 py-2 rounded-full font-heading font-semibold text-sm border-2 border-cocoa transition ${activePet === "cat" ? "bg-boop text-cocoa shadow-snoot-sm" : "bg-white text-cocoa hover:bg-mint/40"}">Cats</a>
        </div>
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" aria-label="Filter by category">
          <a href="shop.html" class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border border-cocoa/25 ${activeCat === "all" ? "bg-cocoa text-cream" : "bg-white text-cocoa hover:bg-mint/30"}">All Categories</a>
          ${CATEGORIES.map(c => `
            <a href="${getCategoryUrl(c.name)}" class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border border-cocoa/25 ${activeCat === c.name ? "bg-cocoa text-cream" : "bg-white text-cocoa hover:bg-mint/30"}">${escapeHTML(c.name)}</a>
          `).join("")}
        </div>
      </div>

      <div id="shop-product-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        ${products.map((p, idx) => productCardHTML(p, { eager: idx === 0 })).join("")}
      </div>
    </section>

    ${faqSectionHTML(`${h1} — FAQs`, faqs)}
  `;
}

export function renderProductPage(data, product) {
  const { PRODUCTS } = data;
  const seo = PRODUCT_SEO[product.id];
  const catUrl = getCategoryUrl(product.category);
  const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
  const defaultVariant = product.variants ? product.variants.options[0] : "";
  const gallery = product.gallery.map(normalizeAssetPath);

  return `
    <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      ${breadcrumbHTML([
        { name: "Home", url: "index.html" },
        { name: product.category, url: catUrl },
        { name: product.name, url: `product-${product.id}.html` }
      ])}

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-6 space-y-4">
          <figure class="space-y-3">
            <div class="rounded-[32px] overflow-hidden border-2 border-cocoa bg-white shadow-snoot aspect-square">
              ${pictureHTML({
                src: gallery[0],
                alt: `${product.name} — ${product.shortDesc}`,
                className: "w-full h-full object-cover",
                eager: true,
                id: "pdp-main-img"
              })}
            </div>
            <figcaption class="text-xs text-cocoa/70 font-semibold">${escapeHTML(product.name)} by Snoot Club (${formatINR(product.price)})</figcaption>
          </figure>
          <div class="grid grid-cols-4 gap-3">
            ${gallery.map((img, i) => `
              <button type="button" data-pdp-thumb="${img}" aria-label="View ${escapeHTML(product.name)} photo ${i + 1}" class="pdp-thumb rounded-2xl overflow-hidden border-2 ${i === 0 ? "border-cocoa ring-2 ring-boop" : "border-cocoa/15"} aspect-square bg-white cursor-pointer">
                ${pictureHTML({ src: img, alt: `${product.name} view ${i + 1}`, className: "w-full h-full object-cover" })}
              </button>
            `).join("")}
          </div>
        </div>

        <div class="lg:col-span-6 space-y-6">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <a href="${catUrl}" class="bg-mint text-cocoa font-heading font-semibold text-xs px-3 py-1 rounded-full border border-cocoa/20 hover:bg-mint/80">${escapeHTML(product.category)}</a>
              ${product.badge ? `<span class="bg-biscuit text-cocoa font-heading font-semibold text-xs px-3 py-1 rounded-full border border-cocoa/20">${escapeHTML(product.badge)}</span>` : ""}
            </div>
            <h1 class="font-heading font-bold text-3xl sm:text-4xl text-cocoa">${escapeHTML(product.name)}</h1>
            <div class="mt-2 flex items-center gap-4 flex-wrap">
              <p class="font-heading font-bold text-3xl text-cocoa">${formatINR(product.price)}</p>
              <span class="text-xs font-semibold text-cocoa/70 bg-white px-3 py-1 rounded-full border border-cocoa/10">Verified ratings coming soon</span>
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
              <button type="button" data-wishlist-btn="${escapeHTML(product.id)}" aria-label="Save ${escapeHTML(product.name)} to wishlist" class="p-3.5 rounded-full bg-white hover:bg-boop border-2 border-cocoa flex items-center justify-center transition cursor-pointer shrink-0">
                <i data-lucide="heart" class="w-5 h-5 text-cocoa" aria-hidden="true"></i>
              </button>
            </div>
            <button type="button" id="pdp-buy-now-btn" class="w-full bg-cocoa hover:bg-ink text-cream font-heading font-bold text-base py-3.5 px-6 rounded-full transition cursor-pointer">Buy Now (Demo Checkout)</button>
          </div>

          <section class="bg-white rounded-3xl border-2 border-cocoa/15 p-5 space-y-3">
            <h2 class="font-heading font-bold text-lg text-cocoa">Why pets &amp; parents love it</h2>
            <ul class="space-y-2 text-sm text-cocoa/85">
              ${product.highlights.map(h => `<li class="flex items-start gap-2.5"><span class="w-5 h-5 rounded-full bg-mint border border-cocoa/30 flex items-center justify-center shrink-0 mt-0.5"><i data-lucide="check" class="w-3 h-3 text-cocoa" aria-hidden="true"></i></span><span>${escapeHTML(h)}</span></li>`).join("")}
            </ul>
          </section>

          <section class="bg-white rounded-3xl border-2 border-cocoa/15 p-5 space-y-3">
            <h2 class="font-heading font-bold text-lg text-cocoa">Quick Specifications</h2>
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-cocoa/85">
              <div><dt class="font-bold text-cocoa">SKU</dt><dd>${escapeHTML(product.id)}</dd></div>
              <div><dt class="font-bold text-cocoa">Price</dt><dd>${formatINR(product.price)} (INR)</dd></div>
              <div><dt class="font-bold text-cocoa">Suitable For</dt><dd>${escapeHTML(product.pets.map(p => p === "dog" ? "Dogs & Indies" : "Cats").join(", "))}</dd></div>
              <div><dt class="font-bold text-cocoa">${escapeHTML(product.variants ? product.variants.label : "Options")}</dt><dd>${escapeHTML(product.variants ? product.variants.options.join(", ") : "Standard")}</dd></div>
              <div class="sm:col-span-2"><dt class="font-bold text-cocoa">Care Instructions</dt><dd>${escapeHTML(product.care)}</dd></div>
              ${product.sizeGuide ? `<div class="sm:col-span-2"><dt class="font-bold text-cocoa">Exact Measurements</dt><dd>Final size chart measurements are being confirmed before inventory launch.</dd></div>` : ""}
            </dl>
          </section>

          ${answerBlockHTML(seo.answerQuestion, seo.answerText)}

          <section class="space-y-2.5" aria-label="Product questions and policies">
            <details class="bg-white rounded-2xl border border-cocoa/15 p-4" open>
              <summary class="font-heading font-bold text-sm text-cocoa cursor-pointer">Care Instructions</summary>
              <p class="text-sm text-cocoa/80 mt-2.5">${escapeHTML(product.care)}</p>
            </details>
            <details class="bg-white rounded-2xl border border-cocoa/15 p-4">
              <summary class="font-heading font-bold text-sm text-cocoa cursor-pointer">Shipping &amp; Returns</summary>
              <p class="text-sm text-cocoa/80 mt-2.5">See our <a href="shipping-policy.html" class="underline font-bold text-cocoa">Shipping Policy</a> and <a href="returns-policy.html" class="underline font-bold text-cocoa">Return &amp; Refund Policy</a> for Pan-India details.</p>
            </details>
            ${product.faqs.map(f => `
              <details class="bg-white rounded-2xl border border-cocoa/15 p-4">
                <summary class="font-heading font-bold text-sm text-cocoa cursor-pointer">${escapeHTML(f.q)}</summary>
                <p class="text-sm text-cocoa/80 mt-2.5">${escapeHTML(f.a)}</p>
              </details>
            `).join("")}
          </section>

          ${seo.relatedGuide ? `
            <div class="p-4 rounded-2xl bg-mint/45 border border-cocoa/15 text-sm text-cocoa">
              <strong>Helpful Guide:</strong> <a href="${seo.relatedGuide.url}" class="underline font-heading font-bold hover:text-boopDark">${escapeHTML(seo.relatedGuide.title)}</a>
            </div>
          ` : ""}
        </div>
      </div>

      <section class="mt-16 pt-12 border-t-2 border-cocoa/10" aria-labelledby="related-products-heading">
        <h2 id="related-products-heading" class="font-heading font-bold text-2xl sm:text-3xl text-cocoa mb-6">Pair it with more happy stuff</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${related.map(p => productCardHTML(p)).join("")}</div>
      </section>
    </article>
  `;
}

export function renderBirthdayPage(data) {
  const { ASSETS, BIRTHDAY_ITEMS, BIRTHDAY_DECOR } = data;
  const defaultItems = ["bday-hat", "bday-bandana"];
  const defaultDecor = ["decor-balloons"];
  const selectedAll = [
    ...BIRTHDAY_ITEMS.filter(i => defaultItems.includes(i.id)),
    ...BIRTHDAY_DECOR.filter(d => defaultDecor.includes(d.id))
  ];
  const defaultTotal = selectedAll.reduce((s, x) => s + x.price, 0);

  return `
    <section class="bg-boop/25 border-b-2 border-cocoa/15 py-10 sm:py-14 paw-pattern">
      <div class="max-w-3xl mx-auto px-4 text-center">
        <span class="inline-flex items-center gap-1.5 bg-biscuit border-2 border-cocoa px-4 py-1 rounded-full text-xs font-heading font-bold text-cocoa mb-3"><i data-lucide="party-popper" class="w-4 h-4" aria-hidden="true"></i> Interactive Birthday &amp; Gotcha Day Builder</span>
        <h1 class="font-heading font-bold text-3xl sm:text-5xl text-cocoa">Because birthdays deserve extra boops.</h1>
        <p class="text-sm sm:text-base text-cocoa/80 mt-3">Customise a playful dog or cat celebration kit in India, preview their personalised party pass live, and add the whole box to your bag.</p>
      </div>
    </section>

    <section id="birthday-builder-root" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-7 space-y-6">
          <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-5">
            <div class="flex items-center gap-2.5"><span class="w-8 h-8 rounded-full bg-boop border-2 border-cocoa font-heading font-bold text-sm flex items-center justify-center">1</span><h2 class="font-heading font-bold text-xl text-cocoa">Who are we celebrating?</h2></div>
            <div>
              <label for="builder-pet-name" class="block text-xs font-bold uppercase tracking-wider text-cocoa/70 mb-1.5">Pet's Name</label>
              <input id="builder-pet-name" type="text" maxlength="24" value="Laddoo" placeholder="e.g. Laddoo, Mochi, Sheru..." class="w-full px-4 py-3 rounded-2xl bg-cream border-2 border-cocoa/25 focus:border-boop focus:outline-none font-heading font-semibold text-base text-cocoa" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span class="block text-xs font-bold uppercase tracking-wider text-cocoa/70 mb-1.5">Pet Type</span>
                <div class="grid grid-cols-2 gap-2.5">
                  <button type="button" data-builder-pet="dog" class="py-3 px-4 rounded-2xl border-2 font-heading font-bold text-sm cursor-pointer bg-mint border-cocoa shadow-snoot-sm">Dog / Indie</button>
                  <button type="button" data-builder-pet="cat" class="py-3 px-4 rounded-2xl border-2 font-heading font-bold text-sm cursor-pointer bg-cream border-cocoa/15">Cat</button>
                </div>
              </div>
              <div>
                <span class="block text-xs font-bold uppercase tracking-wider text-cocoa/70 mb-1.5">Occasion</span>
                <div class="grid grid-cols-2 gap-2.5">
                  <button type="button" data-builder-occasion="Birthday" class="py-3 px-4 rounded-2xl border-2 font-heading font-bold text-sm cursor-pointer bg-biscuit/60 border-cocoa shadow-snoot-sm">Birthday</button>
                  <button type="button" data-builder-occasion="Gotcha Day" class="py-3 px-4 rounded-2xl border-2 font-heading font-bold text-sm cursor-pointer bg-cream border-cocoa/15">Gotcha Day</button>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 space-y-4">
            <div class="flex items-center gap-2.5"><span class="w-8 h-8 rounded-full bg-biscuit border-2 border-cocoa font-heading font-bold text-sm flex items-center justify-center">2</span><h2 class="font-heading font-bold text-xl text-cocoa">Pick their party items</h2></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              ${BIRTHDAY_ITEMS.map(item => {
                const checked = defaultItems.includes(item.id);
                return `
                  <button type="button" data-builder-item="${escapeHTML(item.id)}" class="text-left p-4 rounded-2xl border-2 transition cursor-pointer ${checked ? "bg-boop/20 border-cocoa shadow-snoot-sm" : "bg-cream/60 border-cocoa/15"}">
                    <div class="flex items-start justify-between gap-2">
                      <span class="font-heading font-bold text-sm text-cocoa">${escapeHTML(item.name)}</span>
                      <span class="w-5 h-5 rounded-full border-2 border-cocoa flex items-center justify-center shrink-0 ${checked ? "bg-boop" : "bg-white"}">${checked ? '<i data-lucide="check" class="w-3 h-3 text-cocoa" aria-hidden="true"></i>' : ""}</span>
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
                const checked = defaultDecor.includes(decor.id);
                return `
                  <button type="button" data-builder-decor="${escapeHTML(decor.id)}" class="w-full text-left p-4 rounded-2xl border-2 flex items-center justify-between gap-4 transition cursor-pointer ${checked ? "bg-mint/45 border-cocoa shadow-snoot-sm" : "bg-cream/60 border-cocoa/15"}">
                    <div><p class="font-heading font-bold text-sm text-cocoa">${escapeHTML(decor.name)}</p><p class="text-xs text-cocoa/70 mt-0.5">${escapeHTML(decor.desc)}</p></div>
                    <div class="flex items-center gap-3 shrink-0"><span class="font-heading font-bold text-sm text-cocoa">${formatINR(decor.price)}</span><span class="w-5 h-5 rounded-full border-2 border-cocoa flex items-center justify-center ${checked ? "bg-cocoa text-cream" : "bg-white"}">${checked ? '<i data-lucide="check" class="w-3 h-3" aria-hidden="true"></i>' : ""}</span></div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 lg:sticky lg:top-24">
          <div class="bg-cream rounded-[32px] border-2 border-cocoa shadow-snoot overflow-hidden">
            <div class="relative h-48 overflow-hidden bg-boop/30 border-b-2 border-cocoa">
              ${pictureHTML({ src: ASSETS.birthday, alt: "Snoot Club Birthday Party Kit preview with an Indian Indie dog", className: "w-full h-full object-cover", eager: true })}
              <div class="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/20 to-transparent flex items-end p-5">
                <div>
                  <span class="inline-block bg-biscuit text-cocoa font-heading font-bold text-[11px] px-3 py-0.5 rounded-full border border-cocoa mb-1.5">Dog · Birthday Party Kit</span>
                  <h3 id="builder-preview-title" class="font-heading font-bold text-2xl text-cream leading-tight">Happy Birthday, Laddoo!</h3>
                </div>
              </div>
            </div>
            <div class="p-6 space-y-5">
              <div class="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cocoa/65"><span>Inside Laddoo's Box</span><span>${selectedAll.length} items</span></div>
              <div class="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                ${selectedAll.map(x => `<div class="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-cocoa/10 text-sm"><span class="font-semibold text-cocoa">${escapeHTML(x.name)}</span><span class="font-heading font-bold text-cocoa">${formatINR(x.price)}</span></div>`).join("")}
              </div>
              <div class="pt-4 border-t-2 border-dashed border-cocoa/20 flex items-center justify-between">
                <div><p class="text-xs font-bold text-cocoa/65">Estimated Kit Total</p><p class="font-heading font-bold text-3xl text-cocoa">${formatINR(defaultTotal)}</p></div>
                <span class="text-xs font-bold bg-mint px-3 py-1.5 rounded-full border border-cocoa/20">Includes Club Sticker</span>
              </div>
              <button type="button" id="builder-add-kit-btn" class="w-full py-4 px-6 rounded-full bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">Add Laddoo's Party Kit to Bag</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
      <div class="p-5 rounded-2xl bg-mint/45 border border-cocoa/15 text-sm text-cocoa">
        <strong>Planning a celebration?</strong> Read our guide on <a href="guide-dog-cat-birthday-gotcha-day-party.html" class="underline font-heading font-bold hover:text-boopDark">how to plan a dog or cat birthday (gotcha day) party</a>.
      </div>
    </section>

    ${faqSectionHTML("Birthday & Gotcha Day Kit FAQs", BIRTHDAY_FAQS)}
  `;
}

export function renderClubBoxPage(data) {
  const { ASSETS } = data;
  return `
    <section class="bg-mint/55 border-b-2 border-cocoa/15 py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-6 space-y-5">
          <span class="inline-flex items-center gap-1.5 bg-cream border-2 border-cocoa px-3.5 py-1 rounded-full text-xs font-heading font-bold text-cocoa"><i data-lucide="package-open" class="w-4 h-4 text-boopDark" aria-hidden="true"></i> Snoot Club Monthly Box</span>
          <h1 class="font-heading font-bold text-4xl sm:text-5xl text-cocoa leading-tight">A little box. A lot of happy.</h1>
          <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed">Every month, a themed parcel of playful toys, seasonal Indian-weather accessories, and cheeky club surprises for dogs, cats, and Indies.</p>
          <div class="p-3.5 rounded-2xl bg-cream/90 border border-cocoa/20 text-xs sm:text-sm text-cocoa/85">
            <strong>Launch Note:</strong> Subscription pricing and delivery schedules will be announced when live recurring billing is connected. Join the waitlist below!
          </div>
        </div>
        <div class="lg:col-span-6">
          <div class="rounded-[32px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream">
            ${pictureHTML({ src: ASSETS.clubbox, alt: "Open pastel pink Snoot Club Monthly Box with pet toys and confetti", className: "w-full h-full object-cover", eager: true })}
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
            <div class="w-12 h-12 rounded-2xl ${card.color} border-2 border-cocoa flex items-center justify-center"><i data-lucide="${card.icon}" class="w-5 h-5 text-cocoa" aria-hidden="true"></i></div>
            <h2 class="font-heading font-bold text-lg text-cocoa">${card.title}</h2>
            <p class="text-sm text-cocoa/75">${card.desc}</p>
          </div>
        `).join("")}
      </div>

      <div id="club-join-form" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-5">
          <div class="bg-cocoa text-cream rounded-[30px] p-6 sm:p-7 border-2 border-cocoa shadow-snoot space-y-5">
            <div class="flex items-center justify-between"><span class="font-heading font-bold text-xl text-boop">snoot club</span><span class="text-[11px] font-bold uppercase tracking-widest bg-biscuit text-cocoa px-2.5 py-1 rounded-full">Official Member</span></div>
            <div><p class="text-xs uppercase tracking-wider text-cream/60">VIP Snoot Holder</p><p id="club-member-pet-name" class="font-heading font-bold text-2xl text-cream">Laddoo</p></div>
            <div class="flex items-center justify-between pt-3 border-t border-cream/15 text-xs text-cream/80"><span>Perks: Early Drops · Birthday Boops</span><span class="text-mint font-bold">CLUB #001</span></div>
          </div>
        </div>
        <div class="lg:col-span-7 bg-biscuit/30 rounded-[32px] border-2 border-cocoa p-6 sm:p-8 space-y-4">
          <h2 class="font-heading font-bold text-2xl sm:text-3xl text-cocoa">Join the Club Box Early Access</h2>
          <p class="text-sm text-cocoa/80">No card required and no recurring billing is active yet.</p>
          <form id="club-waitlist-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <div>
              <label for="club-pet-name" class="block text-xs font-bold text-cocoa/75 mb-1">Pet's Name *</label>
              <input id="club-pet-name" type="text" required placeholder="Pet's name" class="w-full px-4 py-3 rounded-2xl bg-cream border-2 border-cocoa/25 text-sm font-semibold text-cocoa" />
            </div>
            <div>
              <label for="club-pet-type" class="block text-xs font-bold text-cocoa/75 mb-1">Pet Type</label>
              <select id="club-pet-type" class="w-full px-4 py-3 rounded-2xl bg-cream border-2 border-cocoa/25 text-sm font-semibold text-cocoa">
                <option value="Dog / Indie">Dog / Indie</option>
                <option value="Cat">Cat</option>
                <option value="Both Dog & Cat">Both Dog &amp; Cat</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label for="club-email" class="block text-xs font-bold text-cocoa/75 mb-1">Your Email Address *</label>
              <input id="club-email" type="email" required autocomplete="email" placeholder="Your email address" class="w-full px-4 py-3 rounded-2xl bg-cream border-2 border-cocoa/25 text-sm font-semibold text-cocoa" />
            </div>
            <button type="submit" class="sm:col-span-2 bg-boop hover:bg-boopDark text-cocoa font-heading font-bold text-base py-3.5 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">Join the Club Waitlist</button>
          </form>
        </div>
      </div>
    </section>

    ${faqSectionHTML("Monthly Club Box FAQs", CLUB_BOX_FAQS)}
  `;
}

export function renderAboutPage(data) {
  const { ASSETS } = data;
  return `
    <section class="bg-biscuit/25 border-b-2 border-cocoa/15 py-12 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHTML([{ name: "Home", url: "index.html" }, { name: "About Snoot Club", url: "about.html" }])}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="inline-block bg-cream border-2 border-cocoa px-4 py-1 rounded-full text-xs font-heading font-bold text-cocoa">About Snoot Club</span>
            <h1 class="font-heading font-bold text-4xl sm:text-5xl text-cocoa leading-tight">Welcome to the club. The snoot club.</h1>
            <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed font-medium">Snoot Club began with one rule: if it does not make a pet or a parent smile, it does not ship. We design playful, safe products and moments for Indian families who treat their pets like family.</p>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-[32px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-cream">
              ${pictureHTML({ src: ASSETS.family, alt: "Indian pet family hugging their Indie dog with a cat nearby", className: "w-full h-full object-cover", eager: true })}
            </div>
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

    ${renderAboutFactBlock()}
  `;
}

export function renderCheckoutPage() {
  return `
    <section class="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
      <h1 class="font-heading font-bold text-3xl text-cocoa">Your happy bag is empty!</h1>
      <p class="text-sm text-cocoa/75">Add a few goodies or build a Birthday Party Kit before heading to demo checkout.</p>
      <a href="shop.html" class="inline-flex bg-boop text-cocoa font-heading font-bold px-6 py-3 rounded-full border-2 border-cocoa shadow-snoot-sm">Shop the Good Stuff</a>
    </section>
  `;
}

export function renderPolicyPage(policy) {
  return `
    <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
      ${breadcrumbHTML([{ name: "Home", url: "index.html" }, { name: policy.h1.replace(/&amp;/g, "&"), url: policy.url }])}
      <header class="space-y-3">
        <p class="text-xs font-heading font-bold uppercase tracking-wider text-cocoa/65">Snoot Club Policies · Last updated ${LAST_UPDATED_HUMAN}</p>
        <h1 class="font-heading font-bold text-3xl sm:text-5xl text-cocoa">${policy.h1}</h1>
        <p class="text-base text-cocoa/85 leading-relaxed">${escapeHTML(policy.intro)}</p>
      </header>
      <div class="space-y-6">${policy.bodyHTML}</div>
    </article>
  `;
}

export function renderFaqHubPage(allFaqs) {
  return `
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
      ${breadcrumbHTML([{ name: "Home", url: "index.html" }, { name: "FAQs", url: "faq.html" }])}
      <h1 class="font-heading font-bold text-3xl sm:text-5xl text-cocoa">Frequently Asked Questions</h1>
      <p class="text-base text-cocoa/85 mt-3">Straight answers about Snoot Club products, Indie dog sizing, custom birthday kits, the Monthly Club Box waitlist, and India shipping.</p>
    </section>
    ${faqSectionHTML("All Storefront & Product Questions", allFaqs, "h2")}
  `;
}

export function renderGuidesHubPage(guides) {
  return `
    <section class="bg-mint/45 border-b-2 border-cocoa/10 py-10 sm:py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHTML([{ name: "Home", url: "index.html" }, { name: "Guides", url: "guides.html" }])}
        <h1 class="font-heading font-bold text-3xl sm:text-5xl text-cocoa">Indian Pet Parenting Guides</h1>
        <p class="text-sm sm:text-base text-cocoa/80 mt-2 max-w-2xl">Warm, practical guides for dog, cat, and Indie parents across India — from choosing a warm-weather harness to planning a gotcha day party.</p>
      </div>
    </section>
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${guides.map(g => `
          <article class="snoot-card bg-white rounded-[28px] border-2 border-cocoa/15 overflow-hidden flex flex-col">
            <a href="${g.url}" class="block aspect-[4/3] overflow-hidden bg-cream">
              ${pictureHTML({ src: g.heroImage, alt: g.heroAlt, className: "card-img w-full h-full object-cover" })}
            </a>
            <div class="p-5 flex-1 flex flex-col space-y-3">
              <p class="text-xs font-bold text-cocoa/65">Snoot Club Guide · Updated ${LAST_UPDATED_HUMAN}</p>
              <h2 class="font-heading font-bold text-xl text-cocoa leading-snug"><a href="${g.url}" class="hover:text-boopDark">${escapeHTML(g.title)}</a></h2>
              <p class="text-sm text-cocoa/80 flex-1">${escapeHTML(g.summary)}</p>
              <a href="${g.url}" class="inline-flex items-center gap-1.5 font-heading font-bold text-sm text-cocoa hover:text-boopDark">Read guide <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i></a>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

export function renderGuidePage(data, guide) {
  const { PRODUCTS } = data;
  const related = PRODUCTS.filter(p => guide.relatedProducts.includes(p.id));
  return `
    <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      ${breadcrumbHTML([
        { name: "Home", url: "index.html" },
        { name: "Guides", url: "guides.html" },
        { name: guide.title, url: guide.url }
      ])}

      <header class="space-y-4">
        <div class="flex flex-wrap items-center gap-3 text-xs font-bold text-cocoa/70">
          <span class="bg-mint/70 px-3 py-1 rounded-full border border-cocoa/20">Snoot Club Guide</span>
          <span>By Snoot Club Editorial Team</span>
          <span aria-hidden="true">·</span>
          <time datetime="${LAST_UPDATED}">Last updated: ${LAST_UPDATED_HUMAN}</time>
        </div>
        <h1 class="font-heading font-bold text-3xl sm:text-5xl text-cocoa leading-tight">${escapeHTML(guide.title)}</h1>
        <p class="text-base sm:text-lg text-cocoa/85 leading-relaxed font-medium">${escapeHTML(guide.summary)}</p>
      </header>

      <figure class="space-y-2.5">
        <div class="rounded-[28px] overflow-hidden border-2 border-cocoa shadow-snoot aspect-[4/3] bg-white">
          ${pictureHTML({ src: guide.heroImage, alt: guide.heroAlt, className: "w-full h-full object-cover", eager: true })}
        </div>
        <figcaption class="text-xs sm:text-sm text-cocoa/70 font-semibold">${escapeHTML(guide.heroCaption)}</figcaption>
      </figure>

      <div class="space-y-8">
        ${guide.bodyHTML}
      </div>

      <section class="pt-10 border-t-2 border-cocoa/10 space-y-6" aria-labelledby="guide-related-heading">
        <h2 id="guide-related-heading" class="font-heading font-bold text-2xl text-cocoa">Mentioned Snoot Club Essentials</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          ${related.map(p => productCardHTML(p)).join("")}
        </div>
      </section>
    </article>
  `;
}

export function render404Page() {
  return `
    <section class="max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center space-y-5">
      <div class="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-boop border-2 border-cocoa mx-auto">${noseIconSVG("w-9 h-7 text-cocoa")}</div>
      <h1 class="font-heading font-bold text-4xl sm:text-5xl text-cocoa">Oops! This snoot wandered off.</h1>
      <p class="text-base text-cocoa/80">We could not find that page. Try browsing our shop, building a birthday kit, or reading our Indian pet parenting guides.</p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a href="index.html" class="bg-boop hover:bg-boopDark text-cocoa font-heading font-bold px-6 py-3 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot">Back to Home</a>
        <a href="shop.html" class="bg-white hover:bg-mint/40 text-cocoa font-heading font-bold px-6 py-3 rounded-full border-2 border-cocoa">Shop All Goodies</a>
        <a href="guides.html" class="bg-biscuit/45 hover:bg-biscuit/70 text-cocoa font-heading font-bold px-6 py-3 rounded-full border-2 border-cocoa">Read Guides</a>
      </div>
    </section>
  `;
}

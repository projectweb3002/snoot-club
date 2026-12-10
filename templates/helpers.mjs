/* ==========================================================================
   SNOOT CLUB — Shared Build Helpers, SEO Metadata & Reusable Components
   Zero external dependencies (Node 18+ ESM).
   ========================================================================== */

export const SITE_URL = "https://projectweb3002.github.io/snoot-club";
export const LAST_UPDATED = "2026-12-10";
export const LAST_UPDATED_HUMAN = "10 December 2026";

export const IMAGE_DIMS = {
  "assets/images/hero.jpg": { w: 1100, h: 825 },
  "assets/images/birthday-club.jpg": { w: 960, h: 720 },
  "assets/images/brand-family.jpg": { w: 960, h: 720 },
  "assets/images/club-box.jpg": { w: 960, h: 720 },
  "assets/images/boop-plush-toy.jpg": { w: 760, h: 760 },
  "assets/images/festive-bandana.jpg": { w: 760, h: 760 },
  "assets/images/gadda-bed.jpg": { w: 760, h: 760 },
  "assets/images/katori-bowl-set.jpg": { w: 760, h: 760 },
  "assets/images/mesh-harness.jpg": { w: 760, h: 760 },
  "assets/images/monsoon-towel.jpg": { w: 760, h: 760 },
  "assets/logo-wordmark.svg": { w: 180, h: 40 },
  "assets/logo-nose-badge.svg": { w: 96, h: 96 }
};

export const CATEGORY_SLUGS = {
  "Toys & Play": "toys-play",
  "Beds & Comfort": "beds-comfort",
  "Walk & Travel": "walk-travel",
  "Feeding Time": "feeding-time",
  "Grooming & Hygiene": "grooming-hygiene",
  "Birthday & Gifts": "birthday-gifts"
};

export const CATEGORY_SEO = {
  "toys-play": {
    name: "Toys & Play",
    slug: "toys-play",
    url: "shop-toys-play.html",
    ogImage: "assets/og/og-cat-toys-play.jpg",
    title: "Dog & Cat Toys India — Plush & Squeakers | Snoot Club",
    description: "Shop playful dog and cat toys in India from ₹199 at Snoot Club. Squeakers, rope toys, and catnip mice designed for everyday zoomies and cuddles.",
    h1: "Dog & Cat Toys in India",
    answerQuestion: "What everyday toys does Snoot Club offer for dogs and cats in India?",
    answerText: "Snoot Club offers entry-level dog and cat toys starting at ₹199, including the Boop Plush Toy in three playful characters: Pink Dumpling Squeaker, Mint Braid Rope, and Biscuit Catnip Mouse. They are designed for everyday indoor play, small gifts, and birthday box add-ons across Indian homes."
  },
  "beds-comfort": {
    name: "Beds & Comfort",
    slug: "beds-comfort",
    url: "shop-beds-comfort.html",
    ogImage: "assets/og/og-cat-beds-comfort.jpg",
    title: "Dog & Cat Beds India — Indian Gadda Beds | Snoot Club",
    description: "Explore breezy dog and cat beds for Indian homes at Snoot Club. Shop our cotton-inspired Gadda Bed in three sizes for warm weather and cozy naps.",
    h1: "Dog & Cat Beds for Indian Homes",
    answerQuestion: "What makes Snoot Club beds suited for Indian homes?",
    answerText: "Snoot Club's Gadda Bed (₹2,199) is inspired by the classic Indian cotton gadda, combining a soft cushioned base with a plush bolstered rim for head-resting. Available in Cozy, Classic, and Sprawl sizes for dogs and cats, it is designed for warm seasons and tidy Indian living rooms. Exact dimensions are being confirmed."
  },
  "walk-travel": {
    name: "Walk & Travel",
    slug: "walk-travel",
    url: "shop-walk-travel.html",
    ogImage: "assets/og/og-cat-walk-travel.jpg",
    title: "Dog Walk Gear & Indie Harnesses India | Snoot Club",
    description: "Shop lightweight dog walk gear in India at Snoot Club. Breathable Mesh Harness with adjustable straps built for warm mornings and Indian Indie dogs.",
    h1: "Dog Walk & Travel Gear in India",
    answerQuestion: "What walk gear does Snoot Club make for Indian dogs and Indies?",
    answerText: "Snoot Club's Walk & Travel range features the Mesh Harness (₹1,299), a lightweight, breathable everyday harness with adjustable straps and quick-release buckles. It is patterned with deep-chested and lean Indian Indie proportions in mind, in Small, Medium, and Large sizes. Exact centimetre charts are being confirmed."
  },
  "feeding-time": {
    name: "Feeding Time",
    slug: "feeding-time",
    url: "shop-feeding-time.html",
    ogImage: "assets/og/og-cat-feeding-time.jpg",
    title: "Dog & Cat Feeding Bowls India — Katori Sets | Snoot Club",
    description: "Shop cheerful dog and cat feeding bowls in India at Snoot Club. Our ₹699 Katori Bowl Set includes two matte bowls for daily food and fresh water.",
    h1: "Dog & Cat Feeding Bowls in India",
    answerQuestion: "What feeding bowls does Snoot Club offer for dogs and cats?",
    answerText: "Snoot Club offers the Katori Bowl Set (₹699), a two-bowl set inspired by everyday Indian katoris — one for food and one for fresh water. Available in Boop Pink + Biscuit and Mint + Biscuit pairs, its smooth rounded shape suits cats and small-to-medium dogs and wipes clean after wet or dry meals."
  },
  "grooming-hygiene": {
    name: "Grooming & Hygiene",
    slug: "grooming-hygiene",
    url: "shop-grooming-hygiene.html",
    ogImage: "assets/og/og-cat-grooming-hygiene.jpg",
    title: "Monsoon Dog Towels & Grooming Gear India | Snoot Club",
    description: "Keep muddy paws and sofas dry with Snoot Club's Monsoon Towel (₹799). Quick-dry, absorbent pet grooming towels made for Indian monsoons and baths.",
    h1: "Pet Grooming & Monsoon Hygiene in India",
    answerQuestion: "How does Snoot Club help with muddy monsoon paws and bath time?",
    answerText: "Snoot Club's Monsoon Towel (₹799) is a soft, absorbent pet towel built for Indian monsoons and post-bath zoomies. Available in Mint & Biscuit Stripes and Boop Pink & Cream, it gives generous coverage for paw wipes or full-body wrap-ups and includes a built-in hanging loop for airy drying."
  },
  "birthday-gifts": {
    name: "Birthday & Gifts",
    slug: "birthday-gifts",
    url: "shop-birthday-gifts.html",
    ogImage: "assets/og/og-cat-birthday-gifts.jpg",
    title: "Pet Birthday Kits & Festive Gifts India | Snoot Club",
    description: "Shop pet gifts, festive cotton bandanas (₹399), and custom dog or cat birthday kits in India at Snoot Club. Perfect for gotcha days and Diwali.",
    h1: "Pet Birthday Kits & Gifts in India",
    answerQuestion: "What pet birthday and gift options are available at Snoot Club?",
    answerText: "Snoot Club offers the Festive Bandana (₹399) in S, M, and L sizes for dogs and cats, plus an interactive Birthday & Gotcha Day Builder where you can combine party hats (₹199), bandanas (₹399), plush toys (₹199), treat katori bowls (₹349), and party decor starting from ₹149."
  }
};

export const PRODUCT_SEO = {
  "mesh-harness": {
    title: "Mesh Dog Harness for Indian Indie Dogs | Snoot Club",
    description: "Shop the breathable Mesh Harness (₹1,299) at Snoot Club. Lightweight, adjustable dog harness designed for warm Indian mornings and Indie dog builds.",
    ogImage: "assets/og/og-mesh-harness.jpg",
    answerQuestion: "What is a comfortable everyday harness for an Indian Indie dog?",
    answerText: "The Snoot Club Mesh Harness (₹1,299) is a lightweight, breathable everyday walk harness designed for warm Indian mornings. It features soft padding, quick-release buckles, and adjustable straps patterned with deep-chested and lean Indian Indie proportions in mind, in Small, Medium, and Large sizes. Exact centimetre measurements are being confirmed before launch.",
    relatedGuide: {
      title: "How to choose a dog harness for an Indian Indie dog",
      url: "guide-dog-harness-indian-indie-dog.html"
    }
  },
  "gadda-bed": {
    title: "Gadda Bed — Cozy Dog & Cat Bed in India | Snoot Club",
    description: "Shop the Snoot Club Gadda Bed (₹2,199), inspired by classic Indian cotton gaddas. Plush bolstered dog and cat bed in Cozy, Classic, and Sprawl sizes.",
    ogImage: "assets/og/og-gadda-bed.jpg",
    answerQuestion: "Is the Snoot Club Gadda Bed suitable for Indian summers and apartments?",
    answerText: "Yes. The Snoot Club Gadda Bed (₹2,199) is a plush, bolstered lounge bed inspired by the classic Indian cotton gadda, designed for Indian homes and warm seasons. It comes in Cozy (cats & small dogs), Classic (medium dogs), and Sprawl (large dogs). Exact dimensions are being confirmed with the final production batch.",
    relatedGuide: {
      title: "How to pick a dog bed for an Indian home",
      url: "guide-dog-bed-indian-home.html"
    }
  },
  "katori-bowl-set": {
    title: "Katori Bowl Set — Dog & Cat Bowls India | Snoot Club",
    description: "Shop the Katori Bowl Set (₹699) at Snoot Club. Two matte feeding bowls for food and water inspired by Indian katoris, suited for dogs and cats.",
    ogImage: "assets/og/og-katori-bowl-set.jpg",
    answerQuestion: "What is included in the Snoot Club Katori Bowl Set?",
    answerText: "The Katori Bowl Set (₹699) includes two matte pet bowls inspired by everyday Indian katoris — one for food and one for fresh water. It comes in Boop Pink + Biscuit or Mint + Biscuit colour pairs, wipes clean after wet or dry meals, and suits cats and small-to-medium dogs. Exact capacity measurements are being confirmed.",
    relatedGuide: {
      title: "Gift ideas for new pet parents in India",
      url: "guide-gift-ideas-new-pet-parents-india.html"
    }
  },
  "monsoon-towel": {
    title: "Monsoon Dog Towel — Quick-Dry Pet Towel | Snoot Club",
    description: "Dry muddy paws fast with the Snoot Club Monsoon Towel (₹799). Soft, absorbent striped pet towel with a hanging loop for Indian monsoons and baths.",
    ogImage: "assets/og/og-monsoon-towel.jpg",
    answerQuestion: "What makes the Snoot Club Monsoon Towel useful for rainy-day walks?",
    answerText: "The Snoot Club Monsoon Towel (₹799) is a plush, absorbent towel made for muddy monsoon paws and post-bath drying in humid Indian weather. It offers generous coverage for quick paw wipes or full-body wrap-ups, includes a hanging loop for airy drying, and comes in two colourways. Exact towel dimensions are being confirmed.",
    relatedGuide: {
      title: "How to dry and care for your dog in the monsoon",
      url: "guide-dry-care-dog-monsoon-india.html"
    }
  },
  "festive-bandana": {
    title: "Festive Cotton Pet Bandana for Dogs & Cats | Snoot Club",
    description: "Shop the Festive Bandana (₹399) at Snoot Club. Lightweight cotton bandana with tassel trim for Diwali, pet birthdays, and gotcha days in India.",
    ogImage: "assets/og/og-festive-bandana.jpg",
    answerQuestion: "Can both dogs and cats wear the Snoot Club Festive Bandana?",
    answerText: "Yes. The Snoot Club Festive Bandana (₹399) is a lightweight, breathable cotton tie-on bandana with tassel trim in Boop Pink and marigold Biscuit hues. It comes in S (cats & puppies), M (medium dogs), and L (large dogs), and pairs with our Birthday Builder. Exact neck measurements are being confirmed before launch.",
    relatedGuide: {
      title: "How to plan a dog or cat birthday (gotcha day) party",
      url: "guide-dog-cat-birthday-gotcha-day-party.html"
    }
  },
  "boop-plush-toy": {
    title: "Boop Plush Toy — Dog & Cat Toy From ₹199 | Snoot Club",
    description: "Shop the Boop Plush Toy (₹199) at Snoot Club. Choose Pink Dumpling Squeaker, Mint Braid Rope, or Biscuit Catnip Mouse for dogs and cats in India.",
    ogImage: "assets/og/og-boop-plush-toy.jpg",
    answerQuestion: "Which Boop Plush Toy character should I pick for a dog or a cat?",
    answerText: "The Boop Plush Toy (₹199) is Snoot Club's entry-level playtime pick in three characters: Biscuit Catnip Mouse is tailored for cats, while Pink Dumpling Squeaker and Mint Braid Rope are great for playful dogs. Always supervise playtime. Exact toy dimensions are being confirmed before launch.",
    relatedGuide: {
      title: "Gift ideas for new pet parents in India",
      url: "guide-gift-ideas-new-pet-parents-india.html"
    }
  }
};

export function normalizeAssetPath(p) {
  if (!p) return "";
  return p.replace(/^\//, "");
}

export function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function formatINR(amount, symbol = "₹") {
  return symbol + Number(amount || 0).toLocaleString("en-IN");
}

export function getCategoryUrl(categoryName) {
  const slug = CATEGORY_SLUGS[categoryName];
  return slug ? `shop-${slug}.html` : "shop.html";
}

export function getProductUrl(productId) {
  return `product-${encodeURIComponent(productId)}.html`;
}

export function toAbsoluteUrl(relUrl) {
  if (!relUrl || relUrl === "index.html" || relUrl === "/") return `${SITE_URL}/`;
  return `${SITE_URL}/${relUrl.replace(/^\//, "")}`;
}

export function pictureHTML({ src, alt, className = "", eager = false, id = "" }) {
  const norm = normalizeAssetPath(src);
  const dims = IMAGE_DIMS[norm] || { w: 760, h: 760 };
  const isRaster = /\.(jpg|jpeg|png)$/i.test(norm);
  const base = norm.replace(/\.(jpg|jpeg|png)$/i, "");
  const loadingAttr = eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  const idAttr = id ? ` id="${escapeHTML(id)}"` : "";

  if (!isRaster) {
    return `<img${idAttr} src="${norm}" alt="${escapeHTML(alt)}" width="${dims.w}" height="${dims.h}" ${loadingAttr} class="${className}" />`;
  }

  return `<picture>
    <source srcset="${base}.webp" type="image/webp" />
    <img${idAttr} src="${norm}" alt="${escapeHTML(alt)}" width="${dims.w}" height="${dims.h}" ${loadingAttr} class="${className}" />
  </picture>`;
}

export function noseIconSVG(cls = "w-5 h-5") {
  return `<svg class="${cls}" viewBox="0 0 32 24" fill="currentColor" aria-hidden="true"><path d="M16 23C9 23 2 16 2 9.5C2 4.2 7.5 1 16 1C24.5 1 30 4.2 30 9.5C30 16 23 23 16 23Z"/><ellipse cx="11.2" cy="10.2" rx="2.3" ry="3.1" transform="rotate(-16 11.2 10.2)" fill="#FFF7EC" opacity="0.45"/><ellipse cx="20.8" cy="10.2" rx="2.3" ry="3.1" transform="rotate(16 20.8 10.2)" fill="#FFF7EC" opacity="0.45"/></svg>`;
}

export function scallopSVG(topBg, bottomColor) {
  return `<div class="scallop-divider ${topBg}" aria-hidden="true"><svg viewBox="0 0 1200 28" preserveAspectRatio="none" aria-hidden="true"><path d="M0,28 L0,14 Q30,0 60,14 T120,14 T180,14 T240,14 T300,14 T360,14 T420,14 T480,14 T540,14 T600,14 T660,14 T720,14 T780,14 T840,14 T900,14 T960,14 T1020,14 T1080,14 T1140,14 T1200,14 L1200,28 Z" fill="${bottomColor}"/></svg></div>`;
}

export function breadcrumbHTML(items) {
  return `
    <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-semibold text-cocoa/70 mb-5 sm:mb-6">
      ${items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast || !item.url) {
          return `<span class="text-cocoa font-bold" aria-current="page">${escapeHTML(item.name)}</span>`;
        }
        return `<a href="${item.url}" class="hover:text-cocoa underline-offset-2 hover:underline">${escapeHTML(item.name)}</a><span aria-hidden="true">/</span>`;
      }).join("")}
    </nav>
  `;
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.url)
    }))
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a
      }
    }))
  };
}

export function answerBlockHTML(question, answer) {
  return `
    <section aria-label="Quick answer" class="bg-white/90 rounded-[24px] border-2 border-cocoa/15 p-5 sm:p-6 mb-8">
      <h2 class="font-heading font-bold text-base sm:text-lg text-cocoa mb-2">${escapeHTML(question)}</h2>
      <p class="text-sm sm:text-base text-cocoa/85 leading-relaxed">${escapeHTML(answer)}</p>
    </section>
  `;
}

export function faqSectionHTML(title, faqs, headingLevel = "h2") {
  const Tag = headingLevel;
  return `
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16" aria-labelledby="faq-heading">
      <div class="text-center mb-8">
        <span class="inline-block font-heading font-semibold text-xs uppercase tracking-wider bg-mint/70 px-3 py-1 rounded-full border border-cocoa/20 mb-2">Questions &amp; Answers</span>
        <${Tag} id="faq-heading" class="font-heading font-bold text-2xl sm:text-3xl text-cocoa">${escapeHTML(title)}</${Tag}>
      </div>
      <div class="space-y-3">
        ${faqs.map((f, i) => `
          <details class="bg-white rounded-2xl border-2 border-cocoa/15 p-4 sm:p-5"${i === 0 ? " open" : ""}>
            <summary class="font-heading font-bold text-base text-cocoa cursor-pointer">${escapeHTML(f.q)}</summary>
            <p class="text-sm sm:text-base text-cocoa/85 mt-2.5 leading-relaxed">${escapeHTML(f.a)}</p>
          </details>
        `).join("")}
      </div>
    </section>
  `;
}

export function productCardHTML(product, { eager = false } = {}) {
  const badgeBg = product.badge === "Bestseller" ? "bg-biscuit" : product.badge === "New" ? "bg-mint" : "bg-boop";
  const url = getProductUrl(product.id);
  const img = normalizeAssetPath(product.image);
  return `
    <article class="snoot-card bg-white rounded-[26px] border-2 border-cocoa/15 overflow-hidden flex flex-col group" data-product-card="${escapeHTML(product.id)}" data-product-category="${escapeHTML(product.category)}" data-product-pets="${escapeHTML(product.pets.join(","))}" data-product-price="${product.price}">
      <div class="relative aspect-square overflow-hidden bg-cream">
        <a href="${url}" class="block w-full h-full">
          ${pictureHTML({ src: img, alt: `${product.name} — ${product.shortDesc}`, className: "card-img w-full h-full object-cover", eager })}
        </a>
        ${product.badge ? `<span class="absolute top-3 left-3 ${badgeBg} text-cocoa font-heading font-semibold text-xs px-3 py-1 rounded-full border border-cocoa shadow-sm">${escapeHTML(product.badge)}</span>` : ""}
        <button type="button" data-wishlist-btn="${escapeHTML(product.id)}" aria-label="Save ${escapeHTML(product.name)} to wishlist" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-boop border border-cocoa/20 flex items-center justify-center transition shadow-sm cursor-pointer">
          <i data-lucide="heart" class="w-4 h-4 text-cocoa" aria-hidden="true"></i>
        </button>
      </div>
      <div class="p-4 sm:p-5 flex-1 flex flex-col">
        <div class="flex items-center justify-between gap-2 text-xs font-bold text-cocoa/70 mb-1">
          <a href="${getCategoryUrl(product.category)}" class="hover:text-cocoa">${escapeHTML(product.category)}</a>
          <span class="uppercase tracking-wide text-[10px] bg-cream px-2 py-0.5 rounded-full border border-cocoa/10">${escapeHTML(product.pets.join(" & "))}</span>
        </div>
        <h3 class="font-heading font-bold text-lg text-cocoa leading-snug">
          <a href="${url}" class="hover:text-boopDark transition">${escapeHTML(product.name)}</a>
        </h3>
        <p class="text-xs text-cocoa/75 mt-1 line-clamp-2 flex-1">${escapeHTML(product.shortDesc)}</p>
        <div class="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-cocoa/65">
          <i data-lucide="sparkles" class="w-3.5 h-3.5 text-biscuit" aria-hidden="true"></i>
          <span>Verified ratings coming soon</span>
        </div>
        <div class="mt-4 pt-3 border-t border-cocoa/10 flex items-center justify-between gap-2">
          <span class="font-heading font-bold text-xl text-cocoa">${formatINR(product.price)}</span>
          <button type="button" data-quick-add="${escapeHTML(product.id)}" aria-label="Add ${escapeHTML(product.name)} to bag" class="inline-flex items-center gap-1.5 bg-boop hover:bg-boopDark text-cocoa font-heading font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">
            <i data-lucide="plus" class="w-4 h-4" aria-hidden="true"></i> Add
          </button>
        </div>
      </div>
    </article>
  `;
}

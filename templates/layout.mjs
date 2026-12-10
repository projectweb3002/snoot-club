/* ==========================================================================
   SNOOT CLUB — Shared HTML Layout Shell & Legacy Redirect Template
   Pre-renders Header, Footer, Skip Link, Head Meta, Open Graph & JSON-LD.
   ========================================================================== */

import {
  SITE_URL,
  toAbsoluteUrl,
  CATEGORY_SEO,
  escapeHTML,
  noseIconSVG,
  scallopSVG
} from "./helpers.mjs";

export function renderHeader(config) {
  return `
    <div id="site-header-mount" data-prerendered="true">
      <div id="announcement-bar" class="bg-cocoa text-cream text-xs sm:text-sm font-semibold relative z-40">
        <div class="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
          <span class="inline-flex items-center gap-1.5 text-[11px] sm:text-sm">
            ${noseIconSVG("w-3.5 h-3.5 sm:w-4 sm:h-4 text-boop shrink-0")}
            <span>Hey, snoot! Your next happy delivery starts here.</span>
          </span>
          <span class="hidden md:inline-block text-biscuit" aria-hidden="true">•</span>
          <button id="promo-pill-btn" type="button" class="inline-flex items-center gap-1 bg-boop/20 hover:bg-boop/30 text-biscuit border border-biscuit/30 px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs transition cursor-pointer">
            From ₹199 · Code <strong class="font-bold text-cream">${escapeHTML(config.demoDiscountCode)}</strong>
          </button>
        </div>
      </div>

      <header role="banner" class="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b-2 border-cocoa/10">
        <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-14 sm:h-20 gap-2 sm:gap-3">
            <div class="flex items-center lg:hidden">
              <button id="mobile-menu-open" type="button" aria-label="Open menu" aria-controls="mobile-drawer" aria-expanded="false" class="p-2 -ml-1 rounded-2xl text-cocoa hover:bg-mint/40 transition min-w-[40px] min-h-[40px] flex items-center justify-center">
                <i data-lucide="menu" class="w-6 h-6" aria-hidden="true"></i>
              </button>
            </div>

            <a href="index.html" class="flex items-center gap-2 shrink-0" aria-label="Snoot Club Home">
              <img src="assets/logo-wordmark.svg" alt="Snoot Club" width="180" height="40" class="h-7 sm:h-10 w-auto" />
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
              <a href="guides.html" class="px-3.5 py-2 rounded-full font-heading font-medium text-[15px] text-cocoa hover:bg-mint/50 transition whitespace-nowrap">Guides</a>
              <a href="about.html" class="px-3.5 py-2 rounded-full font-heading font-medium text-[15px] text-cocoa hover:bg-mint/50 transition whitespace-nowrap">Our Story</a>
            </nav>

            <div class="flex items-center gap-1 sm:gap-2">
              <button id="open-search-btn" type="button" aria-label="Search products" class="p-2.5 rounded-full text-cocoa hover:bg-biscuit/30 transition cursor-pointer">
                <i data-lucide="search" class="w-5 h-5" aria-hidden="true"></i>
              </button>
              <button id="open-account-btn" type="button" aria-label="Snoot Club Member Pass" class="hidden sm:inline-flex p-2.5 rounded-full text-cocoa hover:bg-mint/50 transition cursor-pointer">
                <i data-lucide="user" class="w-5 h-5" aria-hidden="true"></i>
              </button>
              <button id="open-wishlist-btn" type="button" aria-label="Wishlist" class="relative p-2.5 rounded-full text-cocoa hover:bg-boop/25 transition cursor-pointer">
                <i data-lucide="heart" class="w-5 h-5" aria-hidden="true"></i>
                <span id="wishlist-badge" class="hidden absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-biscuit text-cocoa text-[11px] font-extrabold flex items-center justify-center border border-cocoa">0</span>
              </button>
              <button id="open-cart-btn" type="button" aria-label="Shopping Bag" class="relative inline-flex items-center gap-1.5 bg-boop hover:bg-boopDark text-cocoa font-heading font-semibold px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full border-2 border-cocoa shadow-snoot-sm btn-snoot cursor-pointer">
                <i id="cart-icon" data-lucide="shopping-bag" class="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true"></i>
                <span class="hidden sm:inline text-sm">Bag</span>
                <span id="cart-badge" class="min-w-[20px] h-[20px] px-1 rounded-full bg-cream text-cocoa text-xs font-extrabold flex items-center justify-center border border-cocoa">0</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    </div>
  `;
}

export function renderFooter() {
  const catLinks = Object.values(CATEGORY_SEO)
    .map(c => `<li><a href="${c.url}" class="hover:text-boop transition">${escapeHTML(c.name)}</a></li>`)
    .join("");

  return `
    <div id="site-footer-mount" data-prerendered="true">
      ${scallopSVG("bg-cream", "#4B2E2A")}
      <footer role="contentinfo" class="bg-cocoa text-cream pt-12 pb-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-cream/15">
            <div class="lg:col-span-4 space-y-4">
              <a href="index.html" class="inline-flex items-center gap-2 font-heading font-bold text-2xl text-cream">
                <span>snoot <span class="text-boop">club</span></span>
              </a>
              <p class="text-cream/85 text-sm leading-relaxed max-w-sm">
                For the whole family, tails included. Playful Indian pet lifestyle essentials, birthday kits, and monthly happy boxes built for Indian homes, weather, and pets of every kind — Indies always welcome.
              </p>
              <div class="flex items-center gap-3 pt-1">
                <button type="button" data-policy="instagram" class="inline-flex items-center gap-2 bg-cream/10 hover:bg-boop hover:text-cocoa text-cream px-3.5 py-2 rounded-full text-xs font-bold transition cursor-pointer">
                  <i data-lucide="instagram" class="w-4 h-4" aria-hidden="true"></i> Instagram
                </button>
                <button type="button" data-policy="whatsapp" class="inline-flex items-center gap-2 bg-cream/10 hover:bg-mint hover:text-cocoa text-cream px-3.5 py-2 rounded-full text-xs font-bold transition cursor-pointer">
                  <i data-lucide="message-circle" class="w-4 h-4" aria-hidden="true"></i> WhatsApp
                </button>
              </div>
              <div class="text-xs text-cream/75 pt-2 space-y-1">
                <p><strong class="text-cream">Email:</strong> <a class="underline hover:text-boop" href="mailto:snootclubsupport@gmail.com">snootclubsupport@gmail.com</a></p>
                <p><strong class="text-cream">WhatsApp:</strong> <a class="underline hover:text-boop" href="https://wa.me/919876543210" target="_blank" rel="noopener">+91 9876543210</a></p>
              </div>
            </div>

            <div class="lg:col-span-2 space-y-3">
              <h2 class="font-heading font-semibold text-biscuit text-base">Shop</h2>
              <ul class="space-y-2 text-sm text-cream/85">
                <li><a href="shop.html" class="hover:text-boop transition">Shop All</a></li>
                <li><a href="dogs.html" class="hover:text-boop transition">Dogs &amp; Indies</a></li>
                <li><a href="cats.html" class="hover:text-boop transition">Cats</a></li>
                ${catLinks}
              </ul>
            </div>

            <div class="lg:col-span-3 space-y-3">
              <h2 class="font-heading font-semibold text-biscuit text-base">Club, Guides &amp; Care</h2>
              <ul class="space-y-2 text-sm text-cream/85">
                <li><a href="birthday.html" class="hover:text-boop transition">Birthday Kit Builder</a></li>
                <li><a href="club-box.html" class="hover:text-boop transition">Monthly Club Box</a></li>
                <li><a href="guides.html" class="hover:text-boop transition">Pet Parenting Guides</a></li>
                <li><a href="about.html" class="hover:text-boop transition">About Snoot Club</a></li>
                <li><a href="contact.html" class="hover:text-boop transition">Contact Us</a></li>
                <li><a href="faq.html" class="hover:text-boop transition">FAQs</a></li>
                <li><a href="shipping-policy.html" class="hover:text-boop transition">Shipping Policy</a></li>
                <li><a href="returns-policy.html" class="hover:text-boop transition">Return &amp; Refund Policy</a></li>
                <li><a href="privacy-policy.html" class="hover:text-boop transition">Privacy Policy</a></li>
                <li><a href="terms.html" class="hover:text-boop transition">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div class="lg:col-span-3 space-y-3">
              <h2 class="font-heading font-semibold text-biscuit text-base">Boop Mail</h2>
              <p class="text-sm text-cream/85">Drops, Indie spotlights, and birthday freebies — straight to your inbox.</p>
              <form id="footer-newsletter-form" class="space-y-2.5">
                <label for="footer-email" class="sr-only">Email address</label>
                <input id="footer-email" type="email" required autocomplete="email" placeholder="yourname@email.com" class="w-full px-4 py-2.5 rounded-2xl bg-cream/10 border border-cream/25 text-cream placeholder-cream/60 text-sm focus:outline-none focus:border-boop" />
                <button type="submit" class="w-full bg-boop hover:bg-boopDark text-cocoa font-heading font-semibold py-2.5 px-4 rounded-2xl text-sm transition cursor-pointer">
                  Subscribe for Boops
                </button>
              </form>
            </div>
          </div>

          <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/75">
            <p>© 2026 Snoot Club. A smile in every box. Demo storefront — see README.md to connect Razorpay &amp; forms.</p>
            <p class="inline-flex items-center gap-1.5">Made for Indian pet families · Indies always welcome <span class="inline-block w-2.5 h-2.5 rounded-full bg-boop" aria-hidden="true"></span></p>
          </div>
        </div>
      </footer>
    </div>
  `;
}

export function renderDocument({
  config,
  pageType,
  bodyAttrs = "",
  title,
  description,
  canonicalPath,
  ogType = "website",
  ogImage = "assets/og/og-home.jpg",
  robots = "index, follow",
  preloadImage = "",
  schemas = [],
  mainHTML
}) {
  const canonicalUrl = toAbsoluteUrl(canonicalPath);
  const ogImageUrl = toAbsoluteUrl(ogImage);
  const schemaScripts = schemas
    .map(s => `  <script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n  </script>`)
    .join("\n");

  const preloadTag = preloadImage
    ? `  <link rel="preload" as="image" href="${preloadImage}" fetchpriority="high" />`
    : "";

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#FFF7EC" />
  <title>${escapeHTML(title)}</title>
  <meta name="description" content="${escapeHTML(description)}" />
  <meta name="robots" content="${escapeHTML(robots)}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="en-IN" href="${canonicalUrl}" />


  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-5742C34H');</script>
  <!-- End Google Tag Manager -->

  <!-- Open Graph -->
  <meta property="og:site_name" content="Snoot Club" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:type" content="${escapeHTML(ogType)}" />
  <meta property="og:title" content="${escapeHTML(title)}" />
  <meta property="og:description" content="${escapeHTML(description)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHTML(title)}" />
  <meta name="twitter:description" content="${escapeHTML(description)}" />
  <meta name="twitter:image" content="${ogImageUrl}" />

  <!-- Favicons & Web App Manifest -->
  <link rel="icon" href="favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="assets/icons/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="assets/icons/apple-touch-icon.png" />
  <link rel="manifest" href="site.webmanifest" />

  <!-- Fonts (preconnect + display=swap) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
${preloadTag}

  <!-- Tailwind CSS (works immediately; swap to compiled css/tailwind.min.css after running npx tailwindcss) -->
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            boop: '#FF8FA3',
            boopDark: '#EC6D84',
            biscuit: '#F2B45A',
            cocoa: '#4B2E2A',
            mint: '#BFE8D5',
            cream: '#FFF7EC',
            ink: '#1E1B2E',
          },
          fontFamily: {
            heading: ['Fredoka', 'sans-serif'],
            body: ['Nunito', 'sans-serif'],
          },
          boxShadow: {
            'snoot': '0 6px 0 #4B2E2A',
            'snoot-sm': '0 4px 0 #4B2E2A',
            'snoot-soft': '0 14px 34px -10px rgba(75, 46, 42, 0.14)',
            'card': '0 10px 28px -8px rgba(75, 46, 42, 0.10)',
          }
        }
      }
    };
  </script>
  <!-- <link rel="stylesheet" href="css/tailwind.min.css" /> -->
  <link rel="stylesheet" href="css/styles.css" />

  <!--
    TODO — Search Console & Consent-Friendly Analytics (disabled until IDs are added)
    1. Google Search Console:
       <meta name="google-site-verification" content="[REPLACE: GSC_VERIFICATION_TOKEN]" />
    2. GA4 (load only after user consent under India's DPDP Act):
       <script async src="https://www.googletagmanager.com/gtag/js?id=[REPLACE: G-XXXXXXXXXX]"></script>
    3. Meta Pixel (load only after user consent):
       Meta Pixel ID: [REPLACE: META_PIXEL_ID]
  -->

${schemaScripts}

  <!-- Icons (pinned Lucide v0.460.0) -->
  <script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js" defer></script>
</head>
<body data-page="${escapeHTML(pageType)}"${bodyAttrs ? " " + bodyAttrs : ""} class="bg-cream text-cocoa antialiased selection:bg-boop selection:text-cocoa">

  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5742C34H"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
  <a href="#page-root" class="skip-link">Skip to main content</a>

  ${renderHeader(config)}

  <main id="page-root" data-prerendered="true" tabindex="-1" class="min-h-[70vh]">
    ${mainHTML}
  </main>

  ${renderFooter()}

  <div id="site-overlays-mount"></div>

  <script src="js/data.js" defer></script>
  <script src="js/app.js" defer></script>
</body>
</html>
`;
}

export function renderRedirectPage({ title, defaultTarget, scriptBody }) {
  const canonicalUrl = toAbsoluteUrl(defaultTarget);
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHTML(title)}</title>
  <meta name="robots" content="noindex, follow" />
  <link id="canonical-link" rel="canonical" href="${canonicalUrl}" />
  <meta http-equiv="refresh" content="0; url=${defaultTarget}" />
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-5742C34H');</script>
  <!-- End Google Tag Manager -->

  <script>
    (function () {
      ${scriptBody}
      var link = document.getElementById("canonical-link");
      if (link) link.setAttribute("href", "${SITE_URL}/" + target.replace(/^[/]/, ""));
      window.location.replace(target);
    })();
  </script>
</head>
<body style="font-family: sans-serif; background: #FFF7EC; color: #4B2E2A; padding: 2rem;">

  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5742C34H"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
  <p>Redirecting to <a href="${defaultTarget}">Snoot Club</a>…</p>
</body>
</html>
`;
}

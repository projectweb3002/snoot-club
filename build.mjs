#!/usr/bin/env node
/* ==========================================================================
   SNOOT CLUB — Zero-Dependency Static Site, Schema, Sitemap & GEO Generator
   Reads js/data.js and generates all pre-rendered HTML pages, legacy URL
   redirects, sitemap.xml, robots.txt, llms.txt, and llms-full.txt.
   Usage: node build.mjs
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

import {
  SITE_URL,
  LAST_UPDATED,
  CATEGORY_SEO,
  CATEGORY_SLUGS,
  PRODUCT_SEO,
  normalizeAssetPath,
  formatINR,
  getCategoryUrl,
  getProductUrl,
  toAbsoluteUrl,
  breadcrumbSchema,
  faqSchema
} from "./templates/helpers.mjs";
import { renderDocument, renderRedirectPage } from "./templates/layout.mjs";
import {
  renderHomePage,
  renderCollectionPage,
  renderProductPage,
  renderBirthdayPage,
  renderClubBoxPage,
  renderAboutPage,
  renderCheckoutPage,
  renderPolicyPage,
  renderFaqHubPage,
  renderGuidesHubPage,
  renderGuidePage,
  render404Page
} from "./templates/pages.mjs";
import {
  HOME_FAQS,
  BIRTHDAY_FAQS,
  CLUB_BOX_FAQS,
  SHOP_ALL_FAQS,
  DOGS_FAQS,
  CATS_FAQS,
  CATEGORY_FAQS
} from "./content/faqs.mjs";
import { POLICY_PAGES } from "./content/policies.mjs";
import { GUIDES } from "./content/guides.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadData() {
  const code = fs.readFileSync(path.join(__dirname, "js", "data.js"), "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return {
    CONFIG: sandbox.window.SNOOT_CONFIG,
    ASSETS: sandbox.window.SNOOT_ASSETS,
    CATEGORIES: sandbox.window.SNOOT_CATEGORIES,
    PRODUCTS: sandbox.window.SNOOT_PRODUCTS,
    BIRTHDAY_ITEMS: sandbox.window.SNOOT_BIRTHDAY_ITEMS,
    BIRTHDAY_DECOR: sandbox.window.SNOOT_BIRTHDAY_DECOR,
    INDIAN_STATES: sandbox.window.SNOOT_INDIAN_STATES,
    POLICIES: sandbox.window.SNOOT_POLICIES
  };
}

function writeOut(relPath, content) {
  const fullPath = path.join(__dirname, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
}

function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Snoot Club",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/logo-wordmark.svg`,
    slogan: "For the whole family, tails included.",
    // TODO: Add verified social profile URLs (Instagram, etc.) once live
    sameAs: []
  };
}

function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Snoot Club",
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/shop.html?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}

function productSchema(product) {
  const url = toAbsoluteUrl(getProductUrl(product.id));
  const images = product.gallery.map(img => toAbsoluteUrl(normalizeAssetPath(img)));
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.id,
    description: product.description,
    image: images,
    brand: {
      "@type": "Brand",
      name: "Snoot Club"
    },

    /*
      TODO — Enable only after genuine verified customer reviews exist (never invent ratings):
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "0",
        reviewCount: "0"
      }
    */
  };
  return schema;
}

function collectionSchemas({ name, description, url, breadcrumbs, products }) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name,
      description,
      url: toAbsoluteUrl(url),
      isPartOf: { "@id": `${SITE_URL}/#website` }
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: toAbsoluteUrl(getProductUrl(p.id)),
        name: p.name
      }))
    },
    breadcrumbSchema(breadcrumbs)
  ];
}

function build() {
  const data = loadData();
  const { CONFIG, PRODUCTS, BIRTHDAY_ITEMS, BIRTHDAY_DECOR } = data;
  const sitemapUrls = [];

  function registerPage({ outFile, canonicalPath, priority = "0.8", indexable = true, html }) {
    writeOut(outFile, html);
    if (indexable) {
      sitemapUrls.push({ loc: toAbsoluteUrl(canonicalPath), lastmod: LAST_UPDATED, priority });
    }
  }

  // 1. HOMEPAGE (/)
  registerPage({
    outFile: "index.html",
    canonicalPath: "/",
    priority: "1.0",
    html: renderDocument({
      config: CONFIG,
      pageType: "home",
      title: "Snoot Club India — Pet Accessories, Beds & Birthday Kits",
      description: "Snoot Club is an Indian pet lifestyle brand for the whole family, tails included. Shop dog harnesses, gadda beds, cat toys & birthday kits from ₹199.",
      canonicalPath: "/",
      ogImage: "assets/og/og-home.jpg",
      preloadImage: "assets/images/hero.jpg",
      schemas: [organizationSchema(), websiteSchema(), faqSchema(HOME_FAQS)],
      mainHTML: renderHomePage(data)
    })
  });

  // 2. SHOP ALL (/shop/)
  const shopAllBreadcrumbs = [{ name: "Home", url: "index.html" }, { name: "Shop All", url: "shop.html" }];
  registerPage({
    outFile: "shop.html",
    canonicalPath: "shop.html",
    priority: "0.9",
    html: renderDocument({
      config: CONFIG,
      pageType: "shop",
      bodyAttrs: 'data-shop-pet="all" data-shop-cat="all"',
      title: "Shop Dog & Cat Accessories Online in India | Snoot Club",
      description: "Browse Snoot Club pet essentials in India from ₹199: breathable Indie dog harnesses, gadda beds, katori bowls, monsoon towels, bandanas, and toys.",
      canonicalPath: "/shop/",
      ogImage: "assets/og/og-shop.jpg",
      schemas: [
        ...collectionSchemas({
          name: "Shop All Pet Essentials — Snoot Club India",
          description: "Complete Snoot Club catalogue of dog and cat essentials in India starting from ₹199.",
          url: "shop.html",
          breadcrumbs: shopAllBreadcrumbs,
          products: PRODUCTS
        }),
        faqSchema(SHOP_ALL_FAQS)
      ],
      mainHTML: renderCollectionPage(data, {
        h1: "Shop All Pet Goodies in India",
        intro: "Playful, practical everyday essentials designed for Indian homes, warm summers, and rainy monsoons — starting from ₹199.",
        breadcrumbs: shopAllBreadcrumbs,
        products: PRODUCTS,
        activePet: "all",
        activeCat: "all",
        answerQuestion: "What pet essentials can I buy at Snoot Club India?",
        answerText: "Snoot Club offers six everyday essentials priced from ₹199 to ₹2,199 in INR: Boop Plush Toy (₹199), Festive Bandana (₹399), Katori Bowl Set (₹699), Monsoon Towel (₹799), Mesh Harness (₹1,299), and Gadda Bed (₹2,199), plus custom Birthday & Gotcha Day Kits.",
        faqs: SHOP_ALL_FAQS
      })
    })
  });

  // 3. DOGS (/dogs/) & CATS (/cats/)
  const dogProducts = PRODUCTS.filter(p => p.pets.includes("dog"));
  const dogBreadcrumbs = [{ name: "Home", url: "index.html" }, { name: "Shop", url: "shop.html" }, { name: "Dogs & Indies", url: "dogs.html" }];
  registerPage({
    outFile: "dogs.html",
    canonicalPath: "dogs.html",
    priority: "0.9",
    html: renderDocument({
      config: CONFIG,
      pageType: "shop",
      bodyAttrs: 'data-shop-pet="dog" data-shop-cat="all"',
      title: "Dog & Indian Indie Accessories Online India | Snoot Club",
      description: "Shop breathable Indie dog harnesses, cotton-inspired gadda beds, monsoon towels, katori bowls, and dog toys in India starting at ₹199 at Snoot Club.",
      canonicalPath: "/dogs/",
      ogImage: "assets/og/og-dogs.jpg",
      schemas: [
        ...collectionSchemas({
          name: "Dog & Indian Indie Accessories — Snoot Club",
          description: "Everyday essentials designed for Indian dogs and Indies from ₹199.",
          url: "dogs.html",
          breadcrumbs: dogBreadcrumbs,
          products: dogProducts
        }),
        faqSchema(DOGS_FAQS)
      ],
      mainHTML: renderCollectionPage(data, {
        h1: "Goodies for Dogs & Indian Indies",
        intro: "Breathable walk gear, breezy gadda beds, monsoon towels, and playful toys built for Indian dogs and proud Indies.",
        breadcrumbs: dogBreadcrumbs,
        products: dogProducts,
        activePet: "dog",
        activeCat: "all",
        answerQuestion: "What dog and Indian Indie essentials does Snoot Club make?",
        answerText: "Snoot Club makes six dog-friendly essentials for Indian weather and homes: the breathable Mesh Harness (₹1,299) patterned for Indie proportions, Gadda Bed (₹2,199), Monsoon Towel (₹799), Katori Bowl Set (₹699), Festive Bandana (₹399), and Boop Plush Toy (₹199).",
        faqs: DOGS_FAQS
      })
    })
  });

  const catProducts = PRODUCTS.filter(p => p.pets.includes("cat"));
  const catBreadcrumbs = [{ name: "Home", url: "index.html" }, { name: "Shop", url: "shop.html" }, { name: "Cats", url: "cats.html" }];
  registerPage({
    outFile: "cats.html",
    canonicalPath: "cats.html",
    priority: "0.9",
    html: renderDocument({
      config: CONFIG,
      pageType: "shop",
      bodyAttrs: 'data-shop-pet="cat" data-shop-cat="all"',
      title: "Cat Toys, Beds & Bowls Online in India | Snoot Club",
      description: "Shop cat toys, Cozy gadda beds, katori feeding bowls, festive cotton bandanas, and quick-dry towels in India starting from ₹199 at Snoot Club.",
      canonicalPath: "/cats/",
      ogImage: "assets/og/og-cats.jpg",
      schemas: [
        ...collectionSchemas({
          name: "Cat Toys, Beds & Bowls — Snoot Club India",
          description: "Everyday cat essentials in India starting from ₹199.",
          url: "cats.html",
          breadcrumbs: catBreadcrumbs,
          products: catProducts
        }),
        faqSchema(CATS_FAQS)
      ],
      mainHTML: renderCollectionPage(data, {
        h1: "Goodies for Cats in India",
        intro: "Catnip plush toys, Cozy bolstered gadda beds, smooth katori bowls, and lightweight festive bandanas made for Indian indoor cats.",
        breadcrumbs: catBreadcrumbs,
        products: catProducts,
        activePet: "cat",
        activeCat: "all",
        answerQuestion: "Which Snoot Club products are made for cats in India?",
        answerText: "Snoot Club offers five cat-friendly essentials in India: Boop Plush Toy in the Biscuit Catnip Mouse option (₹199), Festive Bandana in Size S (₹399), Katori Bowl Set (₹699), Monsoon Towel (₹799), and Gadda Bed in Cozy size (₹2,199), plus custom cat birthday kits.",
        faqs: CATS_FAQS
      })
    })
  });

  // 4. CATEGORY PAGES (/shop/<slug>/)
  for (const catSeo of Object.values(CATEGORY_SEO)) {
    const catProductsFiltered = PRODUCTS.filter(p => p.category === catSeo.name);
    const breadcrumbs = [
      { name: "Home", url: "index.html" },
      { name: "Shop", url: "shop.html" },
      { name: catSeo.name, url: catSeo.url }
    ];
    const faqs = CATEGORY_FAQS[catSeo.slug] || [];
    registerPage({
      outFile: `shop-${catSeo.slug}.html`,
      canonicalPath: catSeo.url,
      priority: "0.85",
      html: renderDocument({
        config: CONFIG,
        pageType: "shop",
        bodyAttrs: `data-shop-pet="all" data-shop-cat="${catSeo.name}"`,
        title: catSeo.title,
        description: catSeo.description,
        canonicalPath: catSeo.url,
        ogImage: catSeo.ogImage,
        schemas: [
          ...collectionSchemas({
            name: `${catSeo.name} — Snoot Club India`,
            description: catSeo.description,
            url: catSeo.url,
            breadcrumbs,
            products: catProductsFiltered
          }),
          faqSchema(faqs)
        ],
        mainHTML: renderCollectionPage(data, {
          h1: catSeo.h1,
          intro: catSeo.description,
          breadcrumbs,
          products: catProductsFiltered,
          activePet: "all",
          activeCat: catSeo.name,
          answerQuestion: catSeo.answerQuestion,
          answerText: catSeo.answerText,
          faqs
        })
      })
    });
  }

  // 5. PRODUCT PAGES (/products/<id>/)
  for (const product of PRODUCTS) {
    const seo = PRODUCT_SEO[product.id];
    const url = getProductUrl(product.id);
    const breadcrumbs = [
      { name: "Home", url: "index.html" },
      { name: product.category, url: getCategoryUrl(product.category) },
      { name: product.name, url }
    ];
    registerPage({
      outFile: `product-${product.id}.html`,
      canonicalPath: url,
      priority: "0.85",
      html: renderDocument({
        config: CONFIG,
        pageType: "product",
        bodyAttrs: `data-product-id="${product.id}"`,
        title: seo.title,
        description: seo.description,
        canonicalPath: url,
        ogType: "product",
        ogImage: seo.ogImage,
        preloadImage: normalizeAssetPath(product.gallery[0]),
        schemas: [
          productSchema(product),
          breadcrumbSchema(breadcrumbs),
          faqSchema(product.faqs)
        ],
        mainHTML: renderProductPage(data, product)
      })
    });
  }

  // 6. CORE PAGES (/birthday/, /club-box/, /about/, /checkout/)
  const birthdayBreadcrumbs = [{ name: "Home", url: "index.html" }, { name: "Birthday & Gifts", url: "birthday.html" }];
  registerPage({
    outFile: "birthday.html",
    canonicalPath: "birthday.html",
    priority: "0.9",
    html: renderDocument({
      config: CONFIG,
      pageType: "birthday",
      title: "Dog & Cat Birthday Kit Builder in India | Snoot Club",
      description: "Build a custom dog or cat birthday or gotcha day kit in India. Pick party hats, festive bandanas, plush toys, katori bowls & personalised banners.",
      canonicalPath: "/birthday/",
      ogImage: "assets/og/og-birthday.jpg",
      preloadImage: "assets/images/birthday-club.jpg",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Snoot Club Birthday & Gotcha Day Kit Builder",
          url: `${SITE_URL}/birthday.html`,
          isPartOf: { "@id": `${SITE_URL}/#website` }
        },
        breadcrumbSchema(birthdayBreadcrumbs),
        faqSchema(BIRTHDAY_FAQS)
      ],
      mainHTML: renderBirthdayPage(data)
    })
  });

  const clubBreadcrumbs = [{ name: "Home", url: "index.html" }, { name: "Monthly Club Box", url: "club-box.html" }];
  registerPage({
    outFile: "club-box.html",
    canonicalPath: "club-box.html",
    priority: "0.8",
    html: renderDocument({
      config: CONFIG,
      pageType: "club-box",
      title: "Monthly Pet Subscription Box Waitlist India | Snoot Club",
      description: "Join the Snoot Club Monthly Club Box waitlist in India. Curated toys, seasonal Indian-weather accessories & surprises for dogs, cats, and Indies.",
      canonicalPath: "/club-box/",
      ogImage: "assets/og/og-club-box.jpg",
      preloadImage: "assets/images/club-box.jpg",
      // STRICT: Waitlist only — WebPage, NOT Product or Offer
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Snoot Club Monthly Club Box Early Access Waitlist",
          url: `${SITE_URL}/club-box.html`,
          isPartOf: { "@id": `${SITE_URL}/#website` }
        },
        breadcrumbSchema(clubBreadcrumbs),
        faqSchema(CLUB_BOX_FAQS)
      ],
      mainHTML: renderClubBoxPage(data)
    })
  });

  const aboutBreadcrumbs = [{ name: "Home", url: "index.html" }, { name: "About Snoot Club", url: "about.html" }];
  registerPage({
    outFile: "about.html",
    canonicalPath: "about.html",
    priority: "0.7",
    html: renderDocument({
      config: CONFIG,
      pageType: "about",
      title: "About Snoot Club — Indian Pet Lifestyle Brand Story",
      description: "Meet Snoot Club: an Indian pet lifestyle brand built for dogs, cats, and Indies with breezy gadda beds, monsoon towels & birthday kits from ₹199.",
      canonicalPath: "/about/",
      ogImage: "assets/og/og-about.jpg",
      preloadImage: "assets/images/brand-family.jpg",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Snoot Club",
          url: `${SITE_URL}/about.html`,
          isPartOf: { "@id": `${SITE_URL}/#website` }
        },
        breadcrumbSchema(aboutBreadcrumbs)
      ],
      mainHTML: renderAboutPage(data)
    })
  });

  // Checkout — NOINDEX
  registerPage({
    outFile: "checkout.html",
    canonicalPath: "checkout.html",
    indexable: false,
    html: renderDocument({
      config: CONFIG,
      pageType: "checkout",
      title: "Demo Checkout — Your Snoot Club Happy Bag | Snoot Club",
      description: "Complete your Snoot Club demo checkout in India. Review your happy bag; no real payment is charged until live Razorpay checkout is connected.",
      canonicalPath: "/checkout/",
      ogImage: "assets/og/og-home.jpg",
      robots: "noindex, nofollow",
      schemas: [],
      mainHTML: renderCheckoutPage()
    })
  });

  // 7. TRUST & POLICY PAGES
  for (const policy of POLICY_PAGES) {
    const breadcrumbs = [
      { name: "Home", url: "index.html" },
      { name: policy.h1.replace(/&amp;/g, "&"), url: policy.url }
    ];
    registerPage({
      outFile: `${policy.slug}.html`,
      canonicalPath: policy.url,
      priority: "0.5",
      html: renderDocument({
        config: CONFIG,
        pageType: "policy",
        title: policy.title,
        description: policy.description,
        canonicalPath: policy.url,
        ogImage: policy.ogImage,
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": policy.schemaType,
            name: policy.h1.replace(/&amp;/g, "&"),
            url: toAbsoluteUrl(policy.url),
            isPartOf: { "@id": `${SITE_URL}/#website` }
          },
          breadcrumbSchema(breadcrumbs)
        ],
        mainHTML: renderPolicyPage(policy)
      })
    });
  }

  // FAQ Hub (/faq/)
  const combinedFaqs = [...HOME_FAQS, ...BIRTHDAY_FAQS.slice(0, 3), ...CLUB_BOX_FAQS.slice(0, 2)];
  const faqBreadcrumbs = [{ name: "Home", url: "index.html" }, { name: "FAQs", url: "faq.html" }];
  registerPage({
    outFile: "faq.html",
    canonicalPath: "faq.html",
    priority: "0.6",
    html: renderDocument({
      config: CONFIG,
      pageType: "faq",
      title: "Snoot Club FAQs — Indie Sizing, Kits & India Shipping",
      description: "Answers to common questions about Snoot Club pet products in India, Indie dog sizing, custom birthday kits, Monthly Club Box waitlist & shipping.",
      canonicalPath: "/faq/",
      ogImage: "assets/og/og-faq.jpg",
      schemas: [faqSchema(combinedFaqs), breadcrumbSchema(faqBreadcrumbs)],
      mainHTML: renderFaqHubPage(combinedFaqs)
    })
  });

  // 8. GUIDES HUB & 5 GUIDE PAGES
  const guidesBreadcrumbs = [{ name: "Home", url: "index.html" }, { name: "Guides", url: "guides.html" }];
  registerPage({
    outFile: "guides.html",
    canonicalPath: "guides.html",
    priority: "0.8",
    html: renderDocument({
      config: CONFIG,
      pageType: "guides",
      title: "Indian Pet Parenting Guides for Dogs & Cats | Snoot Club",
      description: "Practical guides for Indian pet parents: choosing an Indie dog harness, picking a dog bed, monsoon care, birthday parties, and pet gift ideas.",
      canonicalPath: "/guides/",
      ogImage: "assets/og/og-guides.jpg",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Snoot Club Indian Pet Parenting Guides",
          url: `${SITE_URL}/guides.html`,
          isPartOf: { "@id": `${SITE_URL}/#website` }
        },
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: GUIDES.map((g, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: toAbsoluteUrl(g.url),
            name: g.title
          }))
        },
        breadcrumbSchema(guidesBreadcrumbs)
      ],
      mainHTML: renderGuidesHubPage(GUIDES)
    })
  });

  for (const guide of GUIDES) {
    const breadcrumbs = [
      { name: "Home", url: "index.html" },
      { name: "Guides", url: "guides.html" },
      { name: guide.title, url: guide.url }
    ];
    registerPage({
      outFile: `guide-${guide.slug}.html`,
      canonicalPath: guide.url,
      priority: "0.75",
      html: renderDocument({
        config: CONFIG,
        pageType: "guide",
        title: guide.metaTitle,
        description: guide.description,
        canonicalPath: guide.url,
        ogType: "article",
        ogImage: guide.ogImage,
        preloadImage: guide.heroImage,
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            image: toAbsoluteUrl(guide.heroImage),
            datePublished: LAST_UPDATED,
            dateModified: LAST_UPDATED,
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            mainEntityOfPage: toAbsoluteUrl(guide.url)
          },
          breadcrumbSchema(breadcrumbs)
        ],
        mainHTML: renderGuidePage(data, guide)
      })
    });
  }

  // 9. 404 PAGE (noindex)
  registerPage({
    outFile: "404.html",
    canonicalPath: "404.html",
    indexable: false,
    html: renderDocument({
      config: CONFIG,
      pageType: "404",
      title: "Page Not Found (404) — Snoot Club India Storefront",
      description: "We could not find that Snoot Club page. Return home, browse dog and cat accessories in India, read our guides, or build a custom birthday kit.",
      canonicalPath: "404.html",
      ogImage: "assets/og/og-home.jpg",
      robots: "noindex, follow",
      schemas: [],
      mainHTML: render404Page()
    })
  });

  // 10. LEGACY ?id= REDIRECT (product.html -> product-<id>.html)
  const validProductIds = JSON.stringify(PRODUCTS.map(p => p.id));
  writeOut(
    "product.html",
    renderRedirectPage({
      title: "Redirecting to Snoot Club Product",
      defaultTarget: "shop.html",
      scriptBody: `
        var valid = ${validProductIds};
        var id = new URLSearchParams(window.location.search).get("id") || "";
        var target = valid.indexOf(id) !== -1 ? "product-" + encodeURIComponent(id) + ".html" : "shop.html";
      `
    })
  );

  // 11. SITEMAP.XML
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`)
  .join("\n")}
</urlset>
`;
  writeOut("sitemap.xml", sitemapXml);

  // 12. ROBOTS.TXT
  const robotsTxt = `# Snoot Club robots.txt — Search & AI Answer Engine Crawlers
User-agent: Googlebot
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

User-agent: Bingbot
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

User-agent: GPTBot
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

User-agent: OAI-SearchBot
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

User-agent: ChatGPT-User
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

User-agent: PerplexityBot
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

User-agent: ClaudeBot
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

User-agent: Google-Extended
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

# Optional: Uncomment to allow or disallow Common Crawl
# User-agent: CCBot
# Allow: /

User-agent: *
Allow: /
Disallow: /checkout.html
Disallow: /cart/
Disallow: /api/
Disallow: /admin/

Sitemap: ${SITE_URL}/sitemap.xml
`;
  writeOut("robots.txt", robotsTxt);

  // 13. LLMS.TXT & LLMS-FULL.TXT
  const llmsTxt = `# Snoot Club

> For the whole family, tails included. Snoot Club is an Indian pet lifestyle brand offering everyday essentials, custom birthday & gotcha day kits, and an upcoming monthly Club Box for dogs, cats, and Indian Indie pets. Prices are in INR starting at ₹199.

## Key Pages
- [Home](${SITE_URL}/): Brand overview, categories, and bestsellers.
- [Shop All](${SITE_URL}/shop.html): Complete catalogue of 6 core pet essentials.
- [Dogs & Indies](${SITE_URL}/dogs.html): Dog essentials including Indie-friendly walk gear.
- [Cats](${SITE_URL}/cats.html): Cat toys, Cozy gadda beds, katori bowls, and bandanas.
- [Birthday & Gotcha Day Builder](${SITE_URL}/birthday.html): Interactive custom party box builder.
- [Monthly Club Box](${SITE_URL}/club-box.html): Early-access waitlist for monthly themed boxes.
- [Pet Parenting Guides](${SITE_URL}/guides.html): 5 practical guides for Indian pet parents.
- [About Snoot Club](${SITE_URL}/about.html): Brand story and mission.

## Products (INR)
${PRODUCTS.map(p => `- [${p.name} — ${formatINR(p.price)}](${toAbsoluteUrl(getProductUrl(p.id))}): ${p.shortDesc}`).join("\n")}

## Guides
${GUIDES.map(g => `- [${g.title}](${toAbsoluteUrl(g.url)}): ${g.summary}`).join("\n")}

## Policies & Support
- [Contact Us](${SITE_URL}/contact.html)
- [FAQs](${SITE_URL}/faq.html)
- [Shipping Policy](${SITE_URL}/shipping-policy.html)
- [Return & Refund Policy](${SITE_URL}/returns-policy.html)
- [Privacy Policy](${SITE_URL}/privacy-policy.html)
- [Terms & Conditions](${SITE_URL}/terms.html)
`;
  writeOut("llms.txt", llmsTxt);

  const llmsFullTxt = `# Snoot Club — Full Factual Reference
Last updated: ${LAST_UPDATED}

## Brand Summary
- Brand Name: ${CONFIG.brandName}
- Tagline: ${CONFIG.tagline}
- Market & Locale: India (en-IN)
- Currency: ${CONFIG.currency} (${CONFIG.currencySymbol})
- Domain: ${SITE_URL}/
- Audience: Indian dog and cat families, with Indian Indie dogs and rescues at the heart of the brand.
- Storefront Status: Demo checkout mode until live Razorpay payment integration and fulfilment are connected.

## Core Products
${PRODUCTS.map(p => `### ${p.name}
- URL: ${SITE_URL}${getProductUrl(p.id)}
- SKU: ${p.id}
- Price: ${formatINR(p.price)} (INR)
- Category: ${p.category} (${toAbsoluteUrl(getCategoryUrl(p.category))})
- Suitable For: ${p.pets.join(", ")}
- Options (${p.variants ? p.variants.label : "Standard"}): ${p.variants ? p.variants.options.join(", ") : "Standard"}
- Summary: ${p.description}
- Highlights: ${p.highlights.join("; ")}
- Care: ${p.care}
- Measurements: ${p.sizeGuide ? "Exact centimetre charts being confirmed before inventory launch." : "Not listed yet."}`).join("\n\n")}

## Birthday & Gotcha Day Kit Builder
- URL: ${SITE_URL}/birthday.html
- Party Items: ${BIRTHDAY_ITEMS.map(i => `${i.name} (${formatINR(i.price)})`).join(", ")}
- Optional Decor: ${BIRTHDAY_DECOR.map(d => `${d.name} (${formatINR(d.price)})`).join(", ")}
- Includes: Snoot Club sticker with custom kits.

## Monthly Club Box (Waitlist Only)
- URL: ${SITE_URL}/club-box.html
- Status: Early-access waitlist only; not a purchasable offer yet. No card required and no recurring billing active.
- Planned Contents: Playful toys, wearable accessories, seasonal Indian-weather goodies, and member stickers/milestone cards.

## Categories
${Object.values(CATEGORY_SEO).map(c => `- ${c.name}: ${toAbsoluteUrl(c.url)}`).join("\n")}

## Policies & Contact
- Contact: ${SITE_URL}/contact.html — Email: snootclubsupport@gmail.com, WhatsApp: +91 9876543210. Business address is not displayed.
- Shipping Policy: ${SITE_URL}/shipping-policy.html — Pan-India serviceable PIN codes; dispatch/transit SLAs pending confirmation.
- Returns Policy: ${SITE_URL}/returns-policy.html — Exchanges/returns on unused items in original packaging; hygiene exclusions apply to used bowls, towels, or chewed toys; return window pending confirmation.
- Privacy Policy: ${SITE_URL}/privacy-policy.html — LocalStorage used for cart/wishlist; DPDP Act legal review required before launch.
- Terms & Conditions: ${SITE_URL}/terms.html
- FAQs: ${SITE_URL}/faq.html
`;
  writeOut("llms-full.txt", llmsFullTxt);

  console.log(`Built ${sitemapUrls.length} indexable pages + checkout + 404 + 6 legacy redirects + sitemap.xml + robots.txt + llms.txt + llms-full.txt`);
}

build();

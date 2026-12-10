/* ==========================================================================
   SNOOT CLUB — Storefront Configuration & Product Catalog
   Edit this file to update products, pricing, categories, and integrations.
   ========================================================================== */

window.SNOOT_CONFIG = {
  brandName: "Snoot Club",
  tagline: "For the whole family, tails included.",
  currency: "INR",
  currencySymbol: "₹",
  demoDiscountCode: "BOOP10",
  demoDiscountPercent: 10,

  // INTEGRATION PLACEHOLDERS (See README.md for step-by-step setup)
  integrations: {
    razorpayKeyId: "",           // e.g. "rzp_live_xxxxxxxxxxxx" (never put key_secret in frontend!)
    backendApiBaseUrl: "",       // e.g. "https://api.projectweb3002.github.io/snoot-club"
    newsletterFormEndpoint: "",  // e.g. "https://formspree.io/f/your-id"
    clubWaitlistEndpoint: "",    // e.g. "https://formspree.io/f/your-waitlist-id"
    instagramUrl: "",            // e.g. "https://instagram.com/YOUR_HANDLE"
    whatsappNumber: "919876543210"           // e.g. "919876543210"
  }
};

window.SNOOT_ASSETS = {
  hero: "assets/images/hero.jpg",
  harness: "assets/images/mesh-harness.jpg",
  gadda: "assets/images/gadda-bed.jpg",
  katori: "assets/images/katori-bowl-set.jpg",
  towel: "assets/images/monsoon-towel.jpg",
  bandana: "assets/images/festive-bandana.jpg",
  birthday: "assets/images/birthday-club.jpg",
  clubbox: "assets/images/club-box.jpg",
  family: "assets/images/brand-family.jpg",
  toys: "assets/images/boop-plush-toy.jpg"
};

window.SNOOT_CATEGORIES = [
  {
    name: "Toys & Play",
    desc: "Squeaks, crinkles, and daily zoomie fuel starting at ₹199.",
    image: window.SNOOT_ASSETS.toys,
    bg: "bg-boop/25",
    pet: "all"
  },
  {
    name: "Beds & Comfort",
    desc: "Breezy Indian-home cushions built for long afternoon snoozes.",
    image: window.SNOOT_ASSETS.gadda,
    bg: "bg-mint/45",
    pet: "all"
  },
  {
    name: "Walk & Travel",
    desc: "Lightweight, easy-fit gear for humid evenings and park rounds.",
    image: window.SNOOT_ASSETS.harness,
    bg: "bg-biscuit/30",
    pet: "dog"
  },
  {
    name: "Feeding Time",
    desc: "Cheerful bowls and mats that turn dinner time into a party.",
    image: window.SNOOT_ASSETS.katori,
    bg: "bg-boop/20",
    pet: "all"
  },
  {
    name: "Grooming & Hygiene",
    desc: "Monsoon-ready towels and fuss-free clean-up helpers.",
    image: window.SNOOT_ASSETS.towel,
    bg: "bg-mint/40",
    pet: "all"
  },
  {
    name: "Birthday & Gifts",
    desc: "Bandanas, party hats, and custom birthday kits for extra boops.",
    image: window.SNOOT_ASSETS.bandana,
    bg: "bg-biscuit/35",
    pet: "all"
  }
];

window.SNOOT_PRODUCTS = [
  {
    id: "mesh-harness",
    name: "Mesh Harness",
    price: 1299,
    category: "Walk & Travel",
    pets: ["dog"],
    badge: "Bestseller",
    image: window.SNOOT_ASSETS.harness,
    gallery: [window.SNOOT_ASSETS.harness, window.SNOOT_ASSETS.hero],
    shortDesc: "Airy, everyday walk harness designed for warm Indian mornings and playful pullers.",
    description: "Built for daily neighbourhood strolls and sudden squirrel sprints. Our Mesh Harness pairs soft breathable padding with easy-clip buckles so getting out the door takes seconds — whether you have a lively Indie pup or a gentle senior.",
    variants: {
      label: "Size",
      options: ["Small", "Medium", "Large"]
    },
    highlights: [
      "Lightweight, breathable mesh design suited for warm weather",
      "Adjustable straps for a comfortable fit across body shapes, including Indies",
      "Quick-release buckles for fuss-free wear before walks"
    ],
    sizeGuide: [
      { size: "Small", note: "Fit measurements placeholder — final size chart will be added before launch." },
      { size: "Medium", note: "Fit measurements placeholder — final size chart will be added before launch." },
      { size: "Large", note: "Fit measurements placeholder — final size chart will be added before launch." }
    ],
    care: "Gentle hand wash in cool water with mild soap. Air dry in shade.",
    faqs: [
      { q: "Does this fit Indian Indie dogs?", a: "Yes! Our harness sizing is thoughtfully patterned with deep-chested and lean Indie proportions in mind. Exact centimeter charts will be published with inventory launch." },
      { q: "When will verified reviews appear?", a: "We only publish genuine customer ratings once orders are delivered — never invented reviews." }
    ]
  },
  {
    id: "gadda-bed",
    name: "Gadda Bed",
    price: 2199,
    category: "Beds & Comfort",
    pets: ["dog", "cat"],
    badge: "Bestseller",
    image: window.SNOOT_ASSETS.gadda,
    gallery: [window.SNOOT_ASSETS.gadda, window.SNOOT_ASSETS.family],
    shortDesc: "Our cozy nod to the classic Indian cotton gadda — plush, breathable, and nap-approved.",
    description: "Inspired by the comfort of an Indian home gadda, this cushioned lounge bed gives dogs and cats a soft, grounded spot for post-zoomie naps. Styled in breezy mint and cream tones that blend right into your living room.",
    variants: {
      label: "Size",
      options: ["Cozy (Cats & Small Dogs)", "Classic (Medium Dogs)", "Sprawl (Large Dogs)"]
    },
    highlights: [
      "Soft, cozy cushion inspired by classic Indian home comfort",
      "Plush bolstered rim for head-resting and curling up",
      "Designed to look cheerful and tidy in Indian living rooms"
    ],
    sizeGuide: [
      { size: "Cozy", note: "Dimensions placeholder — to be confirmed with final production batch." },
      { size: "Classic", note: "Dimensions placeholder — to be confirmed with final production batch." },
      { size: "Sprawl", note: "Dimensions placeholder — to be confirmed with final production batch." }
    ],
    care: "Spot clean regularly or gentle machine wash on cold cycle. Dry flat in shade.",
    faqs: [
      { q: "Can cats use the Gadda Bed too?", a: "Absolutely — cats love the raised bolster edge for curling up in sunny corners." },
      { q: "Is this suitable for summer?", a: "Yes, it is designed with Indian homes and warm seasons in mind." }
    ]
  },
  {
    id: "katori-bowl-set",
    name: "Katori Bowl Set",
    price: 699,
    category: "Feeding Time",
    pets: ["dog", "cat"],
    badge: "New",
    image: window.SNOOT_ASSETS.katori,
    gallery: [window.SNOOT_ASSETS.katori, window.SNOOT_ASSETS.hero],
    shortDesc: "Two cheerful matte bowls inspired by Indian katoris — one for food, one for fresh water.",
    description: "Mealtime deserves a little colour too. Our Katori Bowl Set brings a playful pastel pair in Boop Pink and Biscuit Yellow together on a neat mint mat, keeping feeding corners tidy and cheerful for both dogs and cats.",
    variants: {
      label: "Colour Pair",
      options: ["Boop Pink + Biscuit", "Mint + Biscuit"]
    },
    highlights: [
      "Two-bowl set for food and water in signature Snoot Club shades",
      "Wide, pet-friendly rounded shape inspired by everyday katoris",
      "Easy to wipe clean after wet or dry meals"
    ],
    sizeGuide: null,
    care: "Wash daily with warm water and mild pet-safe dish soap.",
    faqs: [
      { q: "Are both bowls included in the ₹699 set?", a: "Yes, the Katori Bowl Set includes both bowls together." },
      { q: "Is it suitable for cats as well as dogs?", a: "Yes! The smooth rounded opening works well for cats and small-to-medium dogs." }
    ]
  },
  {
    id: "monsoon-towel",
    name: "Monsoon Towel",
    price: 799,
    category: "Grooming & Hygiene",
    pets: ["dog", "cat"],
    badge: "Bestseller",
    image: window.SNOOT_ASSETS.towel,
    gallery: [window.SNOOT_ASSETS.towel, window.SNOOT_ASSETS.family],
    shortDesc: "Plush, quick-dry striped towel made for muddy monsoon paws and post-bath zoomies.",
    description: "Rainy-day walks and bath time just got a whole lot easier. The Monsoon Towel wraps up wet fur fast, keeping sofas dry and pets snuggly in cheerful mint-and-biscuit stripes.",
    variants: {
      label: "Colourway",
      options: ["Mint & Biscuit Stripes", "Boop Pink & Cream"]
    },
    highlights: [
      "Soft, absorbent weave built for Indian monsoons and bath days",
      "Generous coverage for quick paw wipes or full-body wrap-ups",
      "Includes a handy hanging loop to dry quickly between walks"
    ],
    sizeGuide: null,
    care: "Machine wash cold with similar colours. Avoid fabric softeners to keep absorbency high.",
    faqs: [
      { q: "How fast does it dry during humid weather?", a: "It is designed for everyday Indian monsoon use with a built-in hanging loop for airy drying." }
    ]
  },
  {
    id: "festive-bandana",
    name: "Festive Bandana",
    price: 399,
    category: "Birthday & Gifts",
    pets: ["dog", "cat"],
    badge: "New",
    image: window.SNOOT_ASSETS.bandana,
    gallery: [window.SNOOT_ASSETS.bandana, window.SNOOT_ASSETS.birthday],
    shortDesc: "Cheerful cotton bandana with playful tassel trim for festivals, birthdays, and gotcha days.",
    description: "Dress up your favourite family member for Diwali, birthdays, Sunday brunches, or just because it is Tuesday. Lightweight cotton with cheerful Boop Pink and marigold Biscuit hues keeps pets comfy while stealing every family photo.",
    variants: {
      label: "Size",
      options: ["S (Cats & Puppies)", "M (Medium Dogs)", "L (Large Dogs)"]
    },
    highlights: [
      "Soft, breathable cotton that feels light on the neck",
      "Festive Boop Pink & Biscuit print with cute tassel edge",
      "Easy tie-on fit for dogs and cats alike"
    ],
    sizeGuide: [
      { size: "S", note: "Neck measurement placeholder — final chart added at inventory launch." },
      { size: "M", note: "Neck measurement placeholder — final chart added at inventory launch." },
      { size: "L", note: "Neck measurement placeholder — final chart added at inventory launch." }
    ],
    care: "Gentle cold hand wash separately. Warm iron on reverse if needed.",
    faqs: [
      { q: "Can I pair this with a Birthday Party Kit?", a: "Yes! You can even add it directly inside our interactive Birthday Builder." }
    ]
  },
  {
    id: "boop-plush-toy",
    name: "Boop Plush Toy",
    price: 199,
    category: "Toys & Play",
    pets: ["dog", "cat"],
    badge: "From ₹199",
    image: window.SNOOT_ASSETS.toys,
    gallery: [window.SNOOT_ASSETS.toys, window.SNOOT_ASSETS.clubbox],
    shortDesc: "Our cheerful ₹199 entry-level playtime pick for instant tail wags and kitty pounces.",
    description: "Big joy does not need a big price tag. Our Boop Plush Toy is an accessible everyday treat designed to spark instant playtime — whether it is a gentle toss across the hall or a cozy cuddle buddy.",
    variants: {
      label: "Character",
      options: ["Pink Dumpling Squeaker", "Mint Braid Rope", "Biscuit Catnip Mouse"]
    },
    highlights: [
      "Accessible entry-level Snoot Club favourite starting at ₹199",
      "Playful pastel textures chosen for dogs and cats",
      "Great as a small gift or add-on to any birthday box"
    ],
    sizeGuide: null,
    care: "Surface wipe or gentle hand wash. Always supervise playtime.",
    faqs: [
      { q: "Which character is best for cats?", a: "The Biscuit Catnip Mouse is tailored for cats, while the Pink Dumpling and Mint Braid Rope are great for playful pups." }
    ]
  }
];

window.SNOOT_BIRTHDAY_ITEMS = [
  { id: "bday-hat", name: "Polka Boop Party Hat", price: 199, desc: "Soft elastic party hat made for adorable photos." },
  { id: "bday-bandana", name: "Festive Birthday Bandana", price: 399, desc: "Lightweight cotton bandana in pink & marigold tones." },
  { id: "bday-plush", name: "Boop Plush Celebration Toy", price: 199, desc: "Playful squeaker or catnip toy to unwrap on the big day." },
  { id: "bday-bowl", name: "Special Treat Katori Bowl", price: 349, desc: "Serve their birthday meal or pupcake in style." }
];

window.SNOOT_BIRTHDAY_DECOR = [
  { id: "decor-balloons", name: "Pastel Balloon Pack (Pink, Mint & Biscuit)", price: 149, desc: "Cheerful photo-ready room balloons." },
  { id: "decor-banner", name: "Custom Name Party Banner & Paw Confetti", price: 199, desc: "Personalised banner featuring your pet's name." },
  { id: "decor-props", name: "Snoot Squad Photo Prop Kit", price: 249, desc: "Playful handheld props for family birthday pictures." }
];

window.SNOOT_INDIAN_STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu",
  "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

window.SNOOT_POLICIES = {
  contact: {
    title: "Contact Snoot Club",
    html: `
      <p class="font-semibold text-cocoa">Have a question about sizing, Indie fits, or birthday boxes? We'd love to say hi!</p>
      <div class="p-4 rounded-2xl bg-white border border-cocoa/15 space-y-2">
        <p><strong>Email (Placeholder):</strong> hello@snootclub.example</p>
        <p><strong>WhatsApp Support (Placeholder):</strong> +91 00000 00000</p>
        <p><strong>Studio Address (Placeholder):</strong> Snoot Club Pet Lifestyle, India</p>
        <p><strong>Support Hours (Placeholder):</strong> Mon – Sat, 10:00 AM – 6:30 PM IST</p>
      </div>
      <p class="text-xs text-cocoa/70">Update these details in <code>js/data.js</code> before launch.</p>
    `
  },
  faqs: {
    title: "Frequently Asked Questions",
    html: `
      <div class="space-y-3">
        <div class="p-3.5 rounded-2xl bg-white border border-cocoa/10">
          <p class="font-heading font-bold text-cocoa">Are Snoot Club products made for Indian Indie dogs?</p>
          <p class="text-cocoa/80 mt-1">Yes! Indies are at the heart of Snoot Club — alongside every breed and every cat. We design for Indian weather, homes, and families.</p>
        </div>
        <div class="p-3.5 rounded-2xl bg-white border border-cocoa/10">
          <p class="font-heading font-bold text-cocoa">Is checkout live right now?</p>
          <p class="text-cocoa/80 mt-1">This storefront ships in demo checkout mode until you connect Razorpay (instructions in <code>README.md</code>).</p>
        </div>
        <div class="p-3.5 rounded-2xl bg-white border border-cocoa/10">
          <p class="font-heading font-bold text-cocoa">How does the Monthly Club Box work?</p>
          <p class="text-cocoa/80 mt-1">Visit the Monthly Box page to see what goes inside and join the early-access waitlist. Recurring billing only activates once connected to a subscription backend.</p>
        </div>
      </div>
    `
  },
  shipping: {
    title: "Shipping Policy (Placeholder)",
    html: `
      <p>We aim to ship happy boxes across serviceable Indian PIN codes with trusted courier partners.</p>
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Dispatch timeline:</strong> Placeholder — update with final dispatch and transit SLAs.</li>
        <li><strong>Shipping rates:</strong> Calculated at checkout based on order weight and delivery PIN code.</li>
        <li><strong>Order tracking:</strong> Live tracking links shared via email and WhatsApp once fulfilment is connected.</li>
      </ul>
    `
  },
  returns: {
    title: "Return & Refund Policy (Placeholder)",
    html: `
      <p>Our rule is simple: if it doesn't make a pet or parent smile, we want to make it right.</p>
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Unused items:</strong> Easy size exchanges and returns on unused items in original packaging (update final return window before launch).</li>
        <li><strong>Hygiene note:</strong> Used feeding bowls, towels, or chewed toys may have hygiene exclusions.</li>
      </ul>
    `
  },
  privacy: {
    title: "Privacy Policy (Placeholder)",
    html: `
      <p>Snoot Club respects your privacy. Cart items and wishlist picks are stored locally in your browser; replace this notice with your DPDP-compliant privacy policy before launch.</p>
    `
  },
  terms: {
    title: "Terms & Conditions (Placeholder)",
    html: `
      <p>Welcome to Snoot Club. All product prices are listed in Indian Rupees (₹). Demo checkout orders are for testing until live payment integration is enabled.</p>
    `
  },
  instagram: {
    title: "Snoot Club on Instagram",
    html: `
      <p>Official Instagram link placeholder (<strong>[REPLACE: @instagram_handle]</strong>). Set <code>instagramUrl</code> in <code>js/data.js</code> to link directly to your live profile.</p>
    `
  },
  whatsapp: {
    title: "Snoot Club on WhatsApp",
    html: `
      <p>WhatsApp Concierge placeholder (<strong>+91 00000 00000</strong>). Set <code>whatsappNumber</code> in <code>js/data.js</code> to launch WhatsApp chat directly.</p>
    `
  }
};

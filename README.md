# Snoot Club — Complete Pet Lifestyle Ecommerce Website

**Tagline:** *For the whole family, tails included.*  
**Homepage Headline:** *Every day is a boop day.*  
**Brand Promise:** *A smile in every box.*

This package contains the complete, production-ready frontend codebase for **Snoot Club** with separate HTML pages, modular CSS, clean Vanilla JavaScript, optimized photography assets, SVG brand logos, and SEO starter files (`robots.txt` and `sitemap.xml`).

---

## 1. Folder Structure

```text
snoot-club-website/
├── index.html                 # Homepage (Hero, Categories, Bestsellers, Story, Birthday, Club Box, Why Snoot, Social, Newsletter)
├── shop.html                  # Shop All / Dogs / Cats / Category Catalog (supports ?pet=dog&cat=...)
├── product.html               # Product Detail Page (supports ?id=mesh-harness, etc.)
├── birthday.html              # Interactive Birthday & Gotcha Day Party Builder
├── club-box.html              # Monthly Club Box Overview & Waitlist
├── about.html                 # Brand Story & Values
├── checkout.html              # Razorpay-Ready Demo Checkout
├── robots.txt                 # Search engine crawl rules
├── sitemap.xml                # XML sitemap template (replace domain before launch)
├── README.md                  # This handoff & integration guide
├── css/
│   └── styles.css             # Brand design tokens, Fredoka/Nunito typography, animations, scallop dividers
├── js/
│   ├── data.js                # Config, integration endpoints, product catalog, builder items, policies
│   └── app.js                 # Shared header/footer, persistent cart & wishlist, search, page renderers
└── assets/
    ├── logo-wordmark.svg      # Lowercase "snoot club" wordmark with nostril 'oo'
    ├── logo-nose-badge.svg    # Secondary round nose badge sticker
    └── images/                # Optimized editorial & studio photography (.jpg)
        ├── hero.jpg
        ├── mesh-harness.jpg
        ├── gadda-bed.jpg
        ├── katori-bowl-set.jpg
        ├── monsoon-towel.jpg
        ├── festive-bandana.jpg
        ├── birthday-club.jpg
        ├── club-box.jpg
        ├── brand-family.jpg
        └── boop-plush-toy.jpg
```

---

## 2. How to Run Locally & Deploy

### Run Locally
Because the site is pure HTML5, CSS3, and Vanilla JS, no build step is required:
- **VS Code:** Install the *Live Server* extension, right-click `index.html`, and select **Open with Live Server**.
- **Terminal (Python 3):**
  ```bash
  cd snoot-club-website
  python3 -m http.server 8080
  ```
  Then open `http://localhost:8080` in your browser.

### Deploy to Production (Free / Fast Static Hosting)
- **Netlify / Vercel / Cloudflare Pages:** Drag and drop the `snoot-club-website/` folder or connect a GitHub repository.
- **Tailwind CSS Production Note:** The HTML files currently load Tailwind via CDN (`cdn.tailwindcss.com/3.4.17`) for zero-setup editing. Before high-traffic launch, compile a minified Tailwind CSS bundle using the Tailwind CLI (`npx tailwindcss -o css/tailwind.min.css --minify`) and replace the CDN `<script>` tag.

---

## 3. Brand Design System Tokens

Defined in `css/styles.css` and Tailwind config inside each HTML `<head>`:

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Boop Pink** (`boop`) | `#FF8FA3` | Primary brand colour, primary CTAs |
| **Biscuit** (`biscuit`) | `#F2B45A` | Highlights, badges, warm accents |
| **Cocoa** (`cocoa`) | `#4B2E2A` | Typography, borders, footer |
| **Mint** (`mint`) | `#BFE8D5` | Secondary section backgrounds |
| **Cream** (`cream`) | `#FFF7EC` | Primary page background |
| **Ink** (`ink`) | `#1E1B2E` | High-contrast hover & modal backdrops |

- **Headings Font:** `Fredoka` (Google Fonts)
- **Body Font:** `Nunito` (Google Fonts)

---

## 4. Connecting Real Payment Gateway (Razorpay — India)

`checkout.html` currently runs in **Demo Mode** so no real card or UPI charge is ever simulated falsely. To accept live UPI, Cards, Net Banking, and COD in India with **Razorpay**:

### Step 1: Add Razorpay Checkout Script
Add this line inside `<head>` of `checkout.html`:
```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

### Step 2: Create a Secure Backend Endpoint (Node.js / Express / Serverless Function)
**CRITICAL:** Never put your `RAZORPAY_KEY_SECRET` in frontend JavaScript.
1. Create `POST /api/orders/create`:
   - Receives cart items and customer address from `checkout.html`.
   - **Recalculates the order total on the server** from your real product database (never trust client-side prices).
   - Calls Razorpay Orders API (`razorpay.orders.create({ amount: totalInPaise, currency: "INR", receipt })`).
   - Returns `{ order_id, amount, currency }` to the frontend.
2. Create `POST /api/orders/verify`:
   - Receives `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`.
   - Verifies the HMAC-SHA256 signature using your `RAZORPAY_KEY_SECRET`.
   - Marks the order as paid in your database and sends confirmation email/WhatsApp.

### Step 3: Trigger Razorpay Modal from `js/app.js`
Set `razorpayKeyId` and `backendApiBaseUrl` in `js/data.js`, then replace the demo `checkout-form` submit handler in `js/app.js` with:
```javascript
const res = await fetch(`${CONFIG.integrations.backendApiBaseUrl}/api/orders/create`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ items: state.cart, customer, discountCode: state.discountCode })
});
const order = await res.json();

const rzp = new Razorpay({
  key: CONFIG.integrations.razorpayKeyId,
  amount: order.amount,
  currency: "INR",
  name: "Snoot Club",
  description: "For the whole family, tails included.",
  order_id: order.id,
  prefill: { name: customer.name, email: customer.email, contact: customer.phone },
  theme: { color: "#FF8FA3" },
  handler: async function (response) {
    // POST response to /api/orders/verify, then clear cart and show confirmation
  }
});
rzp.open();
```

---

## 5. Connecting Forms (Newsletter & Club Box Waitlist)

Both the **Boop Mail Newsletter** (`index.html` + footer) and the **Monthly Club Box Waitlist** (`club-box.html`) are wired to `submitOptionalEndpoint()` in `js/app.js`.

### Fastest No-Backend Option (Formspree / Web3Forms / Brevo)
1. Create a free form at [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) (or use a Mailchimp / Klaviyo / Brevo webhook).
2. Open `js/data.js` and paste your endpoint URLs into `window.SNOOT_CONFIG.integrations`:
   ```javascript
   newsletterFormEndpoint: "https://formspree.io/f/YOUR_NEWSLETTER_ID",
   clubWaitlistEndpoint: "https://formspree.io/f/YOUR_WAITLIST_ID",
   ```
3. Submissions will automatically `POST` JSON payloads (`email`, `pet`, `petType`, `source`) to your endpoint.

---

## 6. Connecting Monthly Club Box Subscriptions (Recurring Billing)

Do **not** activate recurring billing until you connect a real subscription backend:
- **Razorpay Subscriptions API** (supports Indian UPI AutoPay & Cards e-mandates):
  1. Create Monthly Plan IDs in Razorpay Dashboard (e.g., Dog Box, Cat Box).
  2. Expose `POST /api/subscriptions/create` on your backend to generate a `subscription_id`.
  3. Pass `subscription_id` into Razorpay Checkout on `club-box.html`.
  4. Listen to Razorpay webhooks (`subscription.charged`, `subscription.cancelled`) to trigger monthly box fulfilment.

---

## 7. Connecting Shipping, Inventory & Social Links

- **Shipping (Shiprocket / Delhivery / Pickrr):** Add a PIN-code serviceability check (`GET /api/shipping/check?pin=560001`) on `product.html` and `checkout.html` to show real delivery estimates and dynamic shipping rates instead of the placeholder text.
- **Instagram & WhatsApp:** Open `js/data.js` and set:
  ```javascript
  instagramUrl: "https://instagram.com/snootclub.in",
  whatsappNumber: "919876543210" // Country code + 10-digit number, no '+' sign
  ```
  Footer and community buttons will automatically open your real Instagram and WhatsApp chat!
- **Products, Prices & Real Verified Reviews:** Edit `window.SNOOT_PRODUCTS` in `js/data.js`. Once you collect real verified customer reviews (e.g. via Judge.me, Loox, or your own database), replace the `"Verified ratings coming soon"` badge in `js/app.js`.

---

## 8. Pre-Launch Checklist

- [ ] Replace `https://snootclub.in` placeholder URLs in `sitemap.xml` and `robots.txt` with your live domain.
- [ ] Replace placeholder contact details (`hello@snootclub.example`, `+91 00000 00000`) and policy texts inside `window.SNOOT_POLICIES` in `js/data.js`.
- [ ] Add real centimeter size-chart measurements for `Mesh Harness`, `Gadda Bed`, and `Festive Bandana` in `js/data.js`.
- [ ] Connect Razorpay live keys + backend signature verification on `checkout.html`.
- [ ] Connect Formspree / Brevo / backend endpoints for Newsletter and Club Box Waitlist.
- [ ] Add Google Analytics 4 (GA4) and Meta Pixel tags if running performance campaigns.

---

## Private Admin Studio

A private website management dashboard is included at `/admin/`. It uses passwordless email sign-in (Supabase) and a Cloudflare Worker API that allowlists one admin email before it can read or commit approved repository files to GitHub. The dashboard includes a starter SEO audit and source editor. It is intentionally not active until credentials and the Worker are configured.

**Setup guide:** See [`ADMIN-SETUP.md`](ADMIN-SETUP.md) and [`worker/README.md`](worker/README.md). Never place a GitHub token or other server secret in `admin/admin.js`.

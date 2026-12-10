/* ==========================================================================
   SNOOT CLUB — Trust & Policy Pages Content
   Every unknown value uses an explicit [REPLACE: ...] placeholder.
   ========================================================================== */

import { LAST_UPDATED_HUMAN } from "../templates/helpers.mjs";

export const POLICY_PAGES = [
  {
    slug: "contact",
    url: "contact.html",
    schemaType: "ContactPage",
    title: "Contact Snoot Club India — Sizing, Kits & Order Help",
    description: "Reach Snoot Club for questions about Indie dog sizing, custom birthday kits, or order support in India. View our email and WhatsApp support channels.",
    ogImage: "assets/og/og-contact.jpg",
    h1: "Contact Snoot Club",
    intro: "Have a question about sizing, Indie dog fits, birthday boxes, or your order? We would love to hear from you.",
    bodyHTML: `
      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-5">
        <h2 class="font-heading font-bold text-2xl text-cocoa">Support Channels</h2>
        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
          <div class="p-4 rounded-2xl bg-cream border border-cocoa/15">
            <dt class="font-heading font-bold text-cocoa">Email</dt>
            <dd class="text-cocoa/85 mt-1"><a class="underline" href="mailto:snootclubsupport@gmail.com">snootclubsupport@gmail.com</a></dd>
          </div>
          <div class="p-4 rounded-2xl bg-cream border border-cocoa/15">
            <dt class="font-heading font-bold text-cocoa">WhatsApp &amp; Phone</dt>
            <dd class="text-cocoa/85 mt-1"><a class="underline" href="https://wa.me/919876543210" target="_blank" rel="noopener">+91 9876543210</a></dd>
          </div>
        </dl>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">Social &amp; Quick Links</h2>
        <ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-cocoa/85">
          <li><strong>Instagram:</strong> [REPLACE: https://instagram.com/yourhandle]</li>
          <li><strong>Order &amp; Shipping Questions:</strong> See our <a href="shipping-policy.html" class="underline font-bold text-cocoa hover:text-boopDark">Shipping Policy</a> and <a href="returns-policy.html" class="underline font-bold text-cocoa hover:text-boopDark">Return &amp; Refund Policy</a>.</li>
          <li><strong>Common Questions:</strong> Browse our <a href="faq.html" class="underline font-bold text-cocoa hover:text-boopDark">FAQ page</a>.</li>
        </ul>
      </section>
    `
  },
  {
    slug: "shipping-policy",
    url: "shipping-policy.html",
    schemaType: "WebPage",
    title: "Shipping Policy — Pan-India Pet Delivery | Snoot Club",
    description: "Read Snoot Club's Pan-India shipping policy covering serviceable PIN codes, dispatch timelines, courier partners, and order tracking updates.",
    ogImage: "assets/og/og-policy.jpg",
    h1: "Shipping Policy",
    intro: "We aim to ship happy boxes across serviceable Indian PIN codes with trusted courier partners. Final timelines and rates below must be confirmed before live checkout launches.",
    bodyHTML: `
      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">1. Serviceable Locations</h2>
        <p class="text-sm sm:text-base text-cocoa/85 leading-relaxed">Snoot Club ships within India to serviceable PIN codes. [REPLACE: confirm whether international shipping is unavailable and list any PIN code exclusions].</p>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">2. Dispatch &amp; Delivery Timelines</h2>
        <dl class="space-y-3 text-sm sm:text-base text-cocoa/85">
          <div><dt class="font-heading font-bold text-cocoa">Standard Order Dispatch</dt><dd>[REPLACE: e.g. 1–2 business days from order confirmation]</dd></div>
          <div><dt class="font-heading font-bold text-cocoa">Personalised Birthday Kits</dt><dd>[REPLACE: extra handling time for custom name banners, if applicable]</dd></div>
          <div><dt class="font-heading font-bold text-cocoa">Estimated Transit Time</dt><dd>[REPLACE: metro vs. non-metro business day estimates]</dd></div>
          <div><dt class="font-heading font-bold text-cocoa">Courier Partners</dt><dd>[REPLACE: names of logistics/courier partners]</dd></div>
        </dl>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">3. Shipping Charges &amp; Order Tracking</h2>
        <ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-cocoa/85">
          <li><strong>Shipping Rates:</strong> Calculated at checkout based on order weight and delivery PIN code. [REPLACE: flat rate or free-shipping threshold in INR, if any].</li>
          <li><strong>Cash on Delivery (COD):</strong> [REPLACE: confirm whether COD is offered and any COD handling fee].</li>
          <li><strong>Tracking:</strong> Live tracking links are shared via email and WhatsApp once fulfilment is connected.</li>
        </ul>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-3">
        <h2 class="font-heading font-bold text-2xl text-cocoa">4. Delayed or Damaged Parcels</h2>
        <p class="text-sm sm:text-base text-cocoa/85 leading-relaxed">If your parcel arrives damaged or is delayed beyond the estimated window, contact us at snootclubsupport@gmail.com within [REPLACE: reporting window] with your order reference and photos.</p>
      </section>
    `
  },
  {
    slug: "returns-policy",
    url: "returns-policy.html",
    schemaType: "WebPage",
    title: "Return & Refund Policy — Exchanges | Snoot Club India",
    description: "Learn about Snoot Club's return window, size exchange rules, hygiene exclusions, and refund process for Indian pet accessories and birthday kits.",
    ogImage: "assets/og/og-policy.jpg",
    h1: "Return &amp; Refund Policy",
    intro: "Our rule is simple: if it does not make a pet or parent smile, we want to make it right. Confirm all timelines and conditions below before live launch.",
    bodyHTML: `
      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">1. Return &amp; Size Exchange Eligibility</h2>
        <ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-cocoa/85">
          <li><strong>Return Window:</strong> [REPLACE: number of days from delivery to request a return or size exchange].</li>
          <li><strong>Condition:</strong> Items must be unused, unwashed, and in original packaging with tags intact.</li>
          <li><strong>Hygiene Exclusions:</strong> Used feeding bowls, towels, or chewed toys may have hygiene exclusions.</li>
          <li><strong>Personalised Items:</strong> [REPLACE: policy for personalised Custom Name Party Banners in Birthday Kits].</li>
        </ul>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">2. How to Request a Return or Exchange</h2>
        <ol class="list-decimal pl-5 space-y-2 text-sm sm:text-base text-cocoa/85">
          <li>Email snootclubsupport@gmail.com or message +91 9876543210 with your order number and reason.</li>
          <li>Share photos if the item arrived damaged or defective.</li>
          <li>[REPLACE: reverse pickup availability and who covers return shipping costs].</li>
        </ol>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">3. Refunds &amp; Cancellations</h2>
        <ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-cocoa/85">
          <li><strong>Refund Method &amp; Timeline:</strong> [REPLACE: business days after quality check, refund to original payment method / store credit / bank details for COD].</li>
          <li><strong>Order Cancellations:</strong> [REPLACE: cutoff before dispatch].</li>
        </ul>
      </section>
    `
  },
  {
    slug: "privacy-policy",
    url: "privacy-policy.html",
    schemaType: "WebPage",
    title: "Privacy Policy — Data & DPDP Notice | Snoot Club India",
    description: "Read how Snoot Club handles browser storage, waitlist emails, and order information in India. Review required under India's DPDP Act before launch.",
    ogImage: "assets/og/og-policy.jpg",
    h1: "Privacy Policy",
    intro: "Snoot Club respects your privacy. This policy outlines what information the storefront handles today and what must be finalised with legal review before live launch.",
    bodyHTML: `
      <div class="p-5 rounded-[24px] bg-biscuit/35 border-2 border-cocoa text-sm text-cocoa font-semibold">
        <strong>Pre-Launch Legal Notice:</strong> This Privacy Policy is a structural template and <strong>must be reviewed by qualified legal counsel against India's Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and its rules before accepting live orders, payments, or marketing analytics.
      </div>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">1. Data Fiduciary Details</h2>
        <p class="text-sm sm:text-base text-cocoa/85 leading-relaxed"><strong>Entity Name:</strong> [REPLACE: Legal entity name of Snoot Club]<br /><strong>Registered Address:</strong> [REPLACE: Full business address in India]<br /><strong>Grievance Officer / Privacy Contact:</strong> [REPLACE: Name, email, and phone number]</p>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">2. Information Collected</h2>
        <ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-cocoa/85">
          <li><strong>Local Browser Storage:</strong> Today, cart items, wishlist picks, discount codes, and pet profile names are stored locally in your browser via <code>localStorage</code>.</li>
          <li><strong>Waitlist &amp; Newsletter Forms:</strong> Email addresses and pet details submitted to Boop Mail or the Monthly Club Box waitlist once form endpoints are connected ([REPLACE: form processor name]).</li>
          <li><strong>Order &amp; Payment Data (At Launch):</strong> Name, phone number, delivery address, and payment status processed via [REPLACE: payment gateway, e.g. Razorpay].</li>
        </ul>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">3. Cookies, Analytics &amp; Your Rights</h2>
        <p class="text-sm sm:text-base text-cocoa/85 leading-relaxed">No third-party advertising or analytics trackers fire on this site until configured with user consent. [REPLACE: insert DPDP Act consent withdrawal, correction, erasure, and retention periods after legal review].</p>
      </section>
    `
  },
  {
    slug: "terms",
    url: "terms.html",
    schemaType: "WebPage",
    title: "Terms & Conditions — Storefront Rules | Snoot Club",
    description: "Review Snoot Club's Terms & Conditions covering INR pricing, demo checkout status, intellectual property, and Indian governing law placeholders.",
    ogImage: "assets/og/og-policy.jpg",
    h1: "Terms &amp; Conditions",
    intro: "Welcome to Snoot Club. Please review these storefront terms. Legal terms marked [REPLACE] must be completed by legal counsel before live orders launch.",
    bodyHTML: `
      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">1. Storefront Status &amp; Pricing</h2>
        <ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-cocoa/85">
          <li>All product prices are listed in Indian Rupees (INR / ₹). [REPLACE: confirm whether prices are inclusive of GST].</li>
          <li>Demo checkout orders placed while the storefront is in demo mode are for testing only and do not charge any payment method.</li>
          <li>Product size charts currently marked as placeholders will be finalised before live inventory ships.</li>
        </ul>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">2. Orders, Payments &amp; Waitlists</h2>
        <p class="text-sm sm:text-base text-cocoa/85 leading-relaxed">Joining the Monthly Club Box waitlist does not create a paid subscription or charge any card. [REPLACE: insert live order acceptance, cancellation, and payment gateway terms before launch].</p>
      </section>

      <section class="bg-white rounded-[28px] border-2 border-cocoa/15 p-6 sm:p-8 space-y-4">
        <h2 class="font-heading font-bold text-2xl text-cocoa">3. Intellectual Property &amp; Governing Law</h2>
        <p class="text-sm sm:text-base text-cocoa/85 leading-relaxed">All Snoot Club branding, copy, and artwork belong to [REPLACE: Legal entity name]. These terms are governed by the laws of India, with jurisdiction in [REPLACE: City, State courts]. Last updated: ${LAST_UPDATED_HUMAN}.</p>
      </section>
    `
  }
];

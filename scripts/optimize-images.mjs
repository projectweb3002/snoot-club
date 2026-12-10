#!/usr/bin/env node
/* ==========================================================================
   SNOOT CLUB — Image Optimization & 1200x630 Open Graph Generator
   Requires: npm install --save-dev sharp
   Usage: node scripts/optimize-images.mjs
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMG_DIR = path.resolve("assets/images");
const OG_DIR = path.resolve("assets/og");

const OG_MAP = {
  "og-home.jpg": "hero.jpg",
  "og-shop.jpg": "hero.jpg",
  "og-dogs.jpg": "mesh-harness.jpg",
  "og-cats.jpg": "boop-plush-toy.jpg",
  "og-cat-toys-play.jpg": "boop-plush-toy.jpg",
  "og-cat-beds-comfort.jpg": "gadda-bed.jpg",
  "og-cat-walk-travel.jpg": "mesh-harness.jpg",
  "og-cat-feeding-time.jpg": "katori-bowl-set.jpg",
  "og-cat-grooming-hygiene.jpg": "monsoon-towel.jpg",
  "og-cat-birthday-gifts.jpg": "festive-bandana.jpg",
  "og-mesh-harness.jpg": "mesh-harness.jpg",
  "og-gadda-bed.jpg": "gadda-bed.jpg",
  "og-katori-bowl-set.jpg": "katori-bowl-set.jpg",
  "og-monsoon-towel.jpg": "monsoon-towel.jpg",
  "og-festive-bandana.jpg": "festive-bandana.jpg",
  "og-boop-plush-toy.jpg": "boop-plush-toy.jpg",
  "og-birthday.jpg": "birthday-club.jpg",
  "og-club-box.jpg": "club-box.jpg",
  "og-about.jpg": "brand-family.jpg",
  "og-contact.jpg": "brand-family.jpg",
  "og-policy.jpg": "hero.jpg",
  "og-faq.jpg": "hero.jpg",
  "og-guides.jpg": "brand-family.jpg",
  "og-guide-harness.jpg": "mesh-harness.jpg",
  "og-guide-bed.jpg": "gadda-bed.jpg",
  "og-guide-monsoon.jpg": "monsoon-towel.jpg",
  "og-guide-birthday.jpg": "birthday-club.jpg",
  "og-guide-gifts.jpg": "brand-family.jpg"
};

async function run() {
  fs.mkdirSync(OG_DIR, { recursive: true });
  const files = fs.readdirSync(IMG_DIR).filter(f => /\.(jpg|jpeg|png)$/i.test(f));

  for (const file of files) {
    const src = path.join(IMG_DIR, file);
    const base = file.replace(/\.(jpg|jpeg|png)$/i, "");
    await sharp(src).webp({ quality: 82 }).toFile(path.join(IMG_DIR, `${base}.webp`));
    await sharp(src).avif({ quality: 55 }).toFile(path.join(IMG_DIR, `${base}.avif`));
    console.log(`Converted ${file} -> .webp + .avif`);
  }

  for (const [ogName, srcName] of Object.entries(OG_MAP)) {
    const src = path.join(IMG_DIR, srcName);
    const dest = path.join(OG_DIR, ogName);
    await sharp(src)
      .resize(1200, 630, { fit: "cover", position: "center" })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(dest);
    console.log(`Generated ${ogName} (1200x630) from ${srcName}`);
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

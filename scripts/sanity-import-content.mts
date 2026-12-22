// One-off import (Step 6e): copies the gallery photos + current site settings into Sanity.
// Run: node scripts/sanity-import-content.mts   (needs SANITY_API_TOKEN in .env.local; never printed)
// Uses createIfNotExists: documents the shop has already edited in /studio are NEVER overwritten.
// Reviews and the offer are not imported: the ones in src/data are dummies (dev/demo only);
// the shop adds the real ones in /studio.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "next-sanity";
import { siteConfig } from "../src/config/site.ts";
import { gallery } from "../src/data/gallery.ts";

process.loadEnvFile(".env.local");
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const token = process.env.SANITY_API_TOKEN;
if (!projectId || !token) throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_TOKEN in .env.local first.");
const client = createClient({ projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production", token, apiVersion: "2025-01-01", useCdn: false });

const slug = (src: string) => path.basename(src, path.extname(src));

for (const [i, g] of gallery.entries()) {
  const id = `gallery-${slug(g.src)}`;
  if (await client.getDocument(id)) {
    console.log(`skip     ${id} (already in Sanity)`);
    continue;
  }
  const file = path.join("public", g.src);
  const asset = await client.assets.upload("image", await readFile(file), { filename: path.basename(file) });
  await client.createIfNotExists({
    _id: id,
    _type: "galleryItem",
    image: { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: g.alt },
    caption: g.caption,
    featured: g.featured ?? false,
    order: i + 1,
  });
  console.log(`gallery  ${id}`);
}

const { contact, socials } = siteConfig;
await client.createIfNotExists({
  _id: "siteSettings",
  _type: "siteSettings",
  announcement: siteConfig.announcement,
  hours: contact.hours,
  openDays: [...contact.openingHours.days],
  opens: contact.openingHours.opens,
  closes: contact.openingHours.closes,
  ...(siteConfig.googleReviewsUrl && { googleReviewsUrl: siteConfig.googleReviewsUrl }),
  ...(socials.instagram && { instagram: socials.instagram }),
  ...(socials.tiktok && { tiktok: socials.tiktok }),
  ...(socials.facebook && { facebook: socials.facebook }),
});
console.log("settings siteSettings");
console.log(`Done: ${gallery.length} gallery photos checked, site settings ready.`);

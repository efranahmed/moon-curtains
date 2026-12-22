// One-off import: copies the current categories + products (src/data) into Sanity, photos included.
// Run: node scripts/sanity-import.mts
// Needs SANITY_API_TOKEN (Editor) in .env.local. The token is read here only and never printed.
// Safe to re-run: documents use fixed ids (category-<slug>, product-<slug>) and createIfNotExists,
// so anything the shop has edited in /studio is never overwritten. Sanity de-duplicates photo files.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "next-sanity";
import { categories } from "../src/data/categories.ts";
import { products } from "../src/data/products.ts";

process.loadEnvFile(".env.local");
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_TOKEN;
if (!projectId || !token) {
  throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_TOKEN in .env.local first.");
}

const client = createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false });

const uploaded = new Map<string, string>(); // public path → Sanity asset id
async function imageAsset(src: string): Promise<string> {
  const cached = uploaded.get(src);
  if (cached) return cached;
  const file = path.join("public", src);
  const asset = await client.assets.upload("image", await readFile(file), { filename: path.basename(file) });
  uploaded.set(src, asset._id);
  console.log(`  photo  ${src}`);
  return asset._id;
}

const image = async (src: string, alt: string) => ({
  _type: "image",
  asset: { _type: "reference", _ref: await imageAsset(src) },
  alt,
});

console.log(`Importing into ${projectId}/${dataset}`);

for (const [i, c] of categories.entries()) {
  await client.createIfNotExists({
    _id: `category-${c.slug}`,
    _type: "category",
    name: c.name,
    slug: { _type: "slug", current: c.slug },
    description: c.description,
    image: await image(c.image, `${c.name} by Moon Curtains in Dubai`),
    order: i + 1,
  });
  console.log(`category ${c.slug}`);
}

for (const p of products) {
  await client.createIfNotExists({
    _id: `product-${p.slug}`,
    _type: "product",
    name: p.name,
    slug: { _type: "slug", current: p.slug },
    code: p.code,
    category: { _type: "reference", _ref: `category-${p.categorySlug}` },
    images: await Promise.all(p.images.map(async (im, k) => ({ _key: `img${k}`, ...(await image(im.src, im.alt)) }))),
    fabric: p.fabric,
    colors: p.colors.map((col, k) => ({ _key: `col${k}`, _type: "object", name: col.name, hex: col.hex })),
    rooms: p.rooms,
    blackoutPercent: p.blackoutPercent,
    description: p.description,
    features: p.features,
    featured: p.featured ?? false,
    isNew: p.isNew ?? false,
    startingPrice: p.startingPrice,
    priceUnit: p.priceUnit,
  });
  console.log(`product  ${p.slug}`);
}

console.log(`Done: ${categories.length} categories, ${products.length} products, ${uploaded.size} photos.`);

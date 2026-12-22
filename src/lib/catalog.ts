import { cache } from "react";
import { sanityClient } from "../../sanity/lib/client";
import { categoriesQuery, productsQuery } from "../../sanity/lib/queries";
import { categories as fallbackCategories } from "@/data/categories";
import { products as fallbackProducts } from "@/data/products";
import type { Category, Product } from "@/types";

// Catalog data for every page. Source = Sanity (what the shop edits in /studio).
// Fallback = src/data, used when Sanity is not configured, unreachable or empty,
// so the site never shows an empty catalog.
// Pages are cached (ISR) and refreshed at most every REVALIDATE seconds; the "sanity"
// tag lets the publish webhook (Step 6f) refresh them instantly.
const REVALIDATE = 60;
const fetchOptions = { next: { revalidate: REVALIDATE, tags: ["sanity"] } };

// GROQ returns null for empty fields; our types (and checks like `blackoutPercent !== undefined`)
// expect the field to be missing instead. This drops every null property.
function withoutNulls<T>(items: T[]): T[] {
  return JSON.parse(JSON.stringify(items), (_key, value) => (value === null ? undefined : value)) as T[];
}

async function fetchList<T>(query: string, fallback: T[], label: string): Promise<T[]> {
  if (!sanityClient) return fallback;
  try {
    const items = await sanityClient.fetch<T[]>(query, {}, fetchOptions);
    return items.length > 0 ? withoutNulls(items) : fallback;
  } catch (error) {
    console.error(`[catalog] Sanity ${label} fetch failed, using src/data`, error);
    return fallback;
  }
}

// cache(): one request per page render, however many components ask.
export const getCategories = cache(() => fetchList<Category>(categoriesQuery, fallbackCategories, "categories"));

export const getProducts = cache(async (): Promise<Product[]> => {
  const products = await fetchList<Product>(productsQuery, fallbackProducts, "products");
  return products.filter((p) => p.images.length > 0); // a card needs a photo
});

export async function getCategory(slug: string): Promise<Category | undefined> {
  return (await getCategories()).find((c) => c.slug === slug);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug);
}

export async function productsInCategory(categorySlug: string): Promise<Product[]> {
  return (await getProducts()).filter((p) => p.categorySlug === categorySlug);
}

/** Same category first, then products sharing a room. Never includes the product itself. */
export async function relatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const others = (await getProducts()).filter((p) => p.slug !== product.slug);
  const sameCategory = others.filter((p) => p.categorySlug === product.categorySlug);
  const sameRoom = others.filter(
    (p) => p.categorySlug !== product.categorySlug && p.rooms.some((r) => product.rooms.includes(r)),
  );
  return [...sameCategory, ...sameRoom].slice(0, limit);
}

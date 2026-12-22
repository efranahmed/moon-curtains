import { sanityClient } from "./client";

// Cached Sanity read used by src/lib/catalog.ts and src/lib/content.ts.
// Pages are cached (ISR) and refreshed at most every 60 s; the "sanity" tag lets the
// publish webhook (Step 6f) refresh them instantly.
const fetchOptions = { next: { revalidate: 60, tags: ["sanity"] } };

// GROQ returns null for empty fields; our types (and checks like `blackoutPercent !== undefined`)
// expect the field to be missing instead. This drops every null property.
function withoutNulls<T>(data: T): T {
  return JSON.parse(JSON.stringify(data), (_key, value) => (value === null ? undefined : value)) as T;
}

/** Runs a GROQ query. Returns undefined when Sanity is not configured, fails or has no result. */
export async function sanityFetch<T>(query: string, label: string): Promise<T | undefined> {
  if (!sanityClient) return undefined;
  try {
    const data = await sanityClient.fetch<T | null>(query, {}, fetchOptions);
    return data === null ? undefined : withoutNulls(data);
  } catch (error) {
    console.error(`[sanity] ${label} fetch failed, using src/data`, error);
    return undefined;
  }
}

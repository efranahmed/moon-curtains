// Sanity connection settings. Project ID and dataset are public (not secrets).
// Set them in .env.local and on Vercel (see .env.example).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
// Pin the API version so Sanity changes never break the site silently.
export const apiVersion = "2025-01-01";

import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

// Read-only client for published content (no token: the dataset is public-read).
// useCdn false: Next.js caches the results itself (see src/lib/catalog.ts), and the
// revalidation webhook (Step 6f) needs fresh data, not a CDN copy.
export const sanityClient = projectId
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" })
  : null;

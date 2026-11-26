import type { MetadataRoute } from "next";
import { isDemoMode } from "@/lib/env";
import { siteUrl } from "@/lib/seo";

// /robots.txt: allow everything public, hide API and the CMS studio, point to the sitemap.
// Ad landing pages are NOT blocked here on purpose: they carry a noindex tag, which
// Google can only read if it is allowed to crawl them.
export default function robots(): MetadataRoute.Robots {
  // Demo/preview deployment: block all crawlers.
  if (isDemoMode) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/studio"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

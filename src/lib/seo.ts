import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { isDemoMode } from "@/lib/env";

/** Absolute site URL without trailing slash. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url).replace(/\/$/, "");

/** Turns "/images/x.webp" into a full URL; full URLs (e.g. Sanity CDN photos) pass through. */
export function absoluteUrl(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${siteUrl}${src}`;
}

export const defaultOgImage = {
  url: "/images/brand/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Moon Curtains: custom curtains and blinds in Dubai",
};

type OgImage = { url: string; width?: number; height?: number; alt?: string };

type PageSeo = {
  /** Keyword-first page title (≤ 60 chars). " | Moon Curtains" is appended unless absolute. */
  title: string;
  /** 120–160 chars: Dubai + benefit + CTA. */
  description: string;
  /** Path for the canonical URL, e.g. "/collections". */
  path: string;
  /** Use the title as-is (home page). */
  absolute?: boolean;
  /** Keep out of Google (ad landing pages). */
  noIndex?: boolean;
  image?: OgImage;
};

/** Builds consistent metadata (title, description, canonical, Open Graph, Twitter) for a page. */
export function pageMetadata({ title, description, path, absolute, noIndex, image }: PageSeo): Metadata {
  const fullTitle = absolute ? title : `${title} | ${siteConfig.name}`;
  const ogImage = image ?? defaultOgImage;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_AE",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    ...(isDemoMode ? { robots: { index: false, follow: false } } : noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

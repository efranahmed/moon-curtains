import { siteUrl } from "@/lib/seo";

export type Crumb = { name: string; path: string };

// schema.org BreadcrumbList: shows "Home › Collections › Majlis Curtains" in Google results.
export function BreadcrumbJsonLd({ items }: { items: Crumb[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      // Allowed exception (CLAUDE.md): JSON from our own data, "<" escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

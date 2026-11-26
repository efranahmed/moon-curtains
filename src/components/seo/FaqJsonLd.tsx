import type { FaqItem } from "@/data/faq";

// schema.org FAQPage: helps Google understand the questions and answers on the page.
// (Google currently shows FAQ rich results mainly for authoritative sites, but the
// markup is still valid and also helps AI search engines read the answers.)
export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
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

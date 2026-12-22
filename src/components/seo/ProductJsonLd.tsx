import { siteConfig } from "@/config/site";
import { isPriceVisible } from "@/lib/format";
import { absoluteUrl, siteUrl } from "@/lib/seo";
import type { Category, Product } from "@/types";

// schema.org Product. Offer + unit price only when the price is shown on the page
// (structured data must match visible content). No reviews/ratings until they are real.
export function ProductJsonLd({ product, category }: { product: Product; category?: Category }) {
  const url = `${siteUrl}/products/${product.slug}`;
  const hasPrice = isPriceVisible(product);

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.code,
    description: product.description,
    image: product.images.map((i) => absoluteUrl(i.src)),
    brand: { "@type": "Brand", name: siteConfig.name },
    category: category?.name,
    material: product.fabric,
    color: product.colors.map((c) => c.name).join(", "),
    url,
    ...(hasPrice && {
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "AED",
        price: product.startingPrice,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: product.startingPrice,
          priceCurrency: "AED",
          // UN/CEFACT codes: MTR = metre, MTK = square metre
          unitCode: product.priceUnit === "sqm" ? "MTK" : "MTR",
        },
        availability: "https://schema.org/InStock",
        seller: { "@id": `${siteUrl}/#business` },
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      // Allowed exception (CLAUDE.md): JSON from our own data, "<" escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

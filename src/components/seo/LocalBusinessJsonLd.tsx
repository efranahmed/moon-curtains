import { siteConfig } from "@/config/site";
import { siteUrl } from "@/lib/seo";

// schema.org LocalBusiness (HomeGoodsStore) so Google understands the shop:
// name, address, map location, phone, hours. Powers rich results + Google Maps.
// All values come from siteConfig so they always match the visible site (NAP).
export function LocalBusinessJsonLd() {
  const { contact, socials } = siteConfig;

  const data = {
    "@context": "https://schema.org",
    "@type": "HomeGoodsStore",
    "@id": `${siteUrl}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    slogan: siteConfig.slogan,
    url: siteUrl,
    logo: `${siteUrl}/images/brand/logo-full.png`,
    image: `${siteUrl}/images/brand/og-image.jpg`,
    telephone: `+${contact.whatsapp}`,
    email: contact.email,
    priceRange: "AED",
    currenciesAccepted: "AED",
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.addressParts.street,
      addressLocality: contact.addressParts.city,
      addressRegion: contact.addressParts.region,
      addressCountry: contact.addressParts.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.coordinates.lat,
      longitude: contact.coordinates.lng,
    },
    hasMap: contact.mapsUrl,
    areaServed: { "@type": "City", name: "Dubai" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: contact.openingHours.days,
      opens: contact.openingHours.opens,
      closes: contact.openingHours.closes,
    },
    sameAs: Object.values(socials).filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      // Allowed exception (see CLAUDE.md): JSON built from our own config. "<" is escaped
      // so no value can ever close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

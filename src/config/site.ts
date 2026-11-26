// Single source of truth for business info.
// TODO: replace placeholder values with real Moon Curtains details.
// (In the CMS step, these move to the Sanity "siteSettings" document.)
export const siteConfig = {
  name: "Moon Curtains",
  tagline: "Luxury Curtains Made for Dubai Homes",
  slogan: "Quality Curtains • Beautiful Spaces", // from the brand banner
  description:
    "Custom and ready-made curtains, blinds and drapes in Dubai. Free home measurement and installation. Chat with us on WhatsApp.",
  url: "https://mooncurtains.ae", // TODO: real domain
  announcement: "Free home measurement & installation across Dubai", // TODO: confirm offer
  defaultWhatsAppMessage: "Hi Moon Curtains, I'd like a free quote for curtains.",
  contact: {
    whatsapp: "971500000000", // TODO: digits only, with country code, no + or spaces
    phone: "+971 50 000 0000", // TODO
    email: "info@mooncurtains.ae", // TODO
    address: "Shop address, Dubai, UAE", // TODO
    mapsUrl: "https://maps.google.com", // TODO: Google Maps share link
    hours: "Sat–Thu 10:00–22:00", // TODO
  },
  socials: {
    tiktok: "", // TODO
    instagram: "", // TODO
    facebook: "", // TODO
  },
  nav: [
    { label: "Collections", href: "/collections" },
    { label: "Custom Curtains", href: "/custom" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

// Single source of truth for business info.
// Values marked TODO are still placeholders.
// (In the CMS step, these move to the Sanity "siteSettings" document.)
export const siteConfig = {
  name: "Moon Curtains",
  tagline: "Luxury Curtains Made for Dubai Homes",
  slogan: "Quality Curtains • Beautiful Spaces", // from the brand banner
  description:
    "Custom and ready-made curtains, blinds and drapes in Dubai. Free home measurement and installation. Chat with us on WhatsApp.",
  url: "https://mooncurtains.ae", // TODO: real domain
  announcement: "Free home measurement & installation across Dubai", // TODO: confirm offer
  defaultWhatsAppMessage: "Hi Moon Curtains, I'd like to book a free measurement for my curtains.",
  contact: {
    whatsapp: "971504026448", // digits only, with country code, no + or spaces
    phone: "+971 50 402 6448", // same number as WhatsApp (TODO: confirm it also takes calls)
    email: "info@mooncurtains.ae", // TODO
    address: "Shop FBO-13.06, Dragon Mart 1, International City, Dubai, UAE",
    // Opens the shop pin in Google Maps
    mapsUrl: "https://maps.google.com/maps?q=25.1739076%2C55.4172623&z=17&hl=en",
    // Opens turn-by-turn navigation (used by "Directions" buttons)
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=25.1739076%2C55.4172623",
    coordinates: { lat: 25.1739076, lng: 55.4172623 }, // for the map embed (Showroom section)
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

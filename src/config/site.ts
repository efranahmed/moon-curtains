// Single source of truth for business info.
// Values marked TODO are still placeholders.
// announcement, hours, openingHours, googleReviewsUrl and socials are only DEFAULTS: the shop edits
// them in Sanity Studio ("Site settings"), read through getSiteSettings() in src/lib/content.ts.
export const siteConfig = {
  name: "Moon Curtains",
  tagline: "Luxury Curtains Made for Dubai Homes",
  slogan: "Quality Curtains • Beautiful Spaces", // from the brand banner
  description:
    "Made-to-measure curtains & blinds in Dubai: wave, blackout, sheer and majlis curtains. Free home measurement & installation. Visit us at Dragon Mart 1.",
  url: "https://mooncurtains.ae", // TODO: real domain
  announcement: "Free home measurement & installation across Dubai", // TODO: confirm offer
  // Prices are hidden site-wide ("Price on request" + WhatsApp quote). Set to true to show
  // the "From AED XX / m" starting prices stored in src/data/products.ts again.
  showPrices: false as boolean,
  defaultWhatsAppMessage: "Hi Moon Curtains, I'd like to book a free measurement for my curtains.",
  contact: {
    whatsapp: "971504026448", // digits only, with country code, no + or spaces
    phone: "+971 50 402 6448", // same number as WhatsApp (TODO: confirm it also takes calls)
    address: "Shop FBO-13.06, Dragon Mart 1, International City, Dubai, UAE",
    // Same address split into fields for Google structured data (keep in sync with `address`)
    addressParts: {
      street: "Shop FBO-13.06, Dragon Mart 1, International City",
      city: "Dubai",
      region: "Dubai",
      country: "AE",
    },
    // Opens the shop pin in Google Maps
    mapsUrl: "https://maps.google.com/maps?q=25.1739076%2C55.4172623&z=17&hl=en",
    // Opens turn-by-turn navigation (used by "Directions" buttons)
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=25.1739076%2C55.4172623",
    coordinates: { lat: 25.1739076, lng: 55.4172623 }, // for the map embed (Showroom section)
    hours: "Sat–Thu 10:00–22:00", // TODO: confirm real opening hours
    // Same hours for Google structured data (keep in sync with `hours`). TODO: confirm.
    openingHours: {
      days: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "10:00",
      closes: "22:00",
    },
  },
  // Google Maps reviews page; the "Read our Google reviews" button stays hidden while empty.
  googleReviewsUrl: "", // TODO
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

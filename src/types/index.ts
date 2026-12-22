// Shared types. These mirror the Sanity schemas that get added in the CMS step.

export type Room = "living" | "bedroom" | "majlis" | "office" | "kids" | "dining";

export interface RoomInfo {
  slug: Room;
  name: string;
  text: string;
  image: string;
}

export interface Offer {
  /** Small label, e.g. "Limited time". */
  badge: string;
  title: string;
  text: string;
  /** Pre-filled WhatsApp message when the customer taps the offer. */
  whatsappMessage: string;
  /** Optional end date shown to the customer, e.g. "Valid until 31 December". */
  validUntil?: string;
  /** Dummy offer: shown in development only, never on the live site. */
  placeholder?: boolean;
}

export interface Testimonial {
  name: string;
  /** Area in Dubai, e.g. "Dubai Hills". */
  area: string;
  /** What they bought, e.g. "Wave curtains". */
  product: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** Dummy review: shown in development only, never on the live site. */
  placeholder?: boolean;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Shown in the home page "Our Work" section. */
  featured?: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description?: string;
  image: string;
}

export interface ProductColor {
  name: string;
  /** Swatch color, e.g. "#e8e0d0". */
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  /** Shop code the staff use on WhatsApp, e.g. "MC-W01". */
  code: string;
  name: string;
  categorySlug: string;
  fabric: string;
  colors: ProductColor[];
  rooms: Room[];
  /** Light blocking in %, e.g. 100 for full blackout. */
  blackoutPercent?: number;
  /** First image is the main/card image. */
  images: ProductImage[];
  /** Starting price in AED per priceUnit. */
  startingPrice?: number;
  priceUnit: "m" | "sqm";
  /** false = show "Ask for price" instead of the number. */
  showPrice: boolean;
  featured?: boolean;
  isNew?: boolean;
  description: string;
  /** Short selling points shown as a checklist on the product page. */
  features: string[];
}

/** Shop-wide settings the owner edits in Sanity ("Site settings"), with siteConfig as defaults. */
export interface SiteSettings {
  announcement: string;
  /** Shown on the site, e.g. "Sat–Thu 10:00–22:00". */
  hours: string;
  /** Same hours for Google structured data. */
  openingHours: { days: string[]; opens: string; closes: string };
  googleReviewsUrl: string;
  socials: { instagram: string; tiktok: string; facebook: string };
}

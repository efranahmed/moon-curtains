// Ad landing pages: one per TikTok / Instagram / Facebook campaign → /lp/<slug>.
// Each page is noindex (not for Google) and adds a "Ref" code to the WhatsApp message
// so the shop can see which advert brought the customer.
// TODO: replace these example campaigns with the real ad campaigns before boosting.

export type Campaign = {
  slug: string;
  /** Short code staff will see in WhatsApp, e.g. "LP-BLACKOUT". */
  ref: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  image: { src: string; alt: string };
  /** 3 short bullet promises shown under the headline. */
  bullets: string[];
  /** Products to show (slugs from src/data/products.ts). */
  productSlugs: string[];
};

export const campaigns: Campaign[] = [
  {
    slug: "blackout-curtains",
    ref: "LP-BLACKOUT",
    eyebrow: "Beat the Dubai Heat",
    headline: "Blackout Curtains That Keep Your Bedroom Cool & Dark",
    subheadline: "Made to measure for your windows, with free home measurement and professional installation.",
    image: { src: "/images/categories/blackout-sheer-curtains.webp", alt: "Beige blackout curtains with sheer in a Dubai bedroom" },
    bullets: ["Up to 100% light blocking", "Keeps rooms cooler in summer", "Free measurement anywhere in Dubai"],
    productSlugs: ["beige-blackout-sheer-set", "grey-dimout-double-layer", "blackout-vertical-blind", "champagne-velvet-tassel-curtain"],
  },
  {
    slug: "majlis-curtains",
    ref: "LP-MAJLIS",
    eyebrow: "Majlis & Villa Specialists",
    headline: "Grand Majlis Curtains, Tailored to Every Window",
    subheadline: "Curved, bay or double-height windows: we design, tailor and install it all.",
    image: { src: "/images/categories/majlis-curtains.webp", alt: "Majlis curtains on a curved bay window in Dubai" },
    bullets: ["Bent tracks for curved windows", "Velvet, jacquard & embroidered sheers", "Free home visit with fabric samples"],
    productSlugs: ["majlis-grand-sheer-set", "majlis-velvet-drape", "gold-swag-valance-set", "cream-jacquard-classic-curtain"],
  },
  {
    slug: "free-measurement",
    ref: "LP-FREE-MEASURE",
    eyebrow: "Free Home Measurement",
    headline: "New Curtains for Your Home? We Measure for Free",
    subheadline: "Choose from wave, sheer, blackout and classic styles. We visit, measure and give you an exact quote.",
    image: { src: "/images/categories/wave-curtains.webp", alt: "Ivory wave curtains in a modern Dubai home" },
    bullets: ["No obligation, no cost", "Fabric samples brought to you", "Professional installation"],
    productSlugs: ["ivory-linen-wave-curtain", "classic-white-voile-sheer", "beige-blackout-sheer-set", "mocha-pinch-pleat-curtain"],
  },
];

export function getCampaign(slug: string): Campaign | undefined {
  return campaigns.find((c) => c.slug === slug);
}

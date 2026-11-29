import type { Category } from "@/types";

// Temporary category data (moves to Sanity in Step 6).
// TODO: names and descriptions are provisional; the owner will rename them later.
// Order = display order on the home page and collections page.
export const categories: Category[] = [
  {
    slug: "wave-curtains",
    name: "Wave Curtains",
    description: "Soft, even ripple folds on a hidden ceiling track. Clean and modern.",
    image: "/images/categories/wave-curtains.webp",
  },
  {
    slug: "sheer-curtains",
    name: "Sheer Curtains",
    description: "Light, airy fabrics that soften the sun and keep your privacy.",
    image: "/images/categories/sheer-curtains.webp",
  },
  {
    slug: "blackout-sheer-curtains",
    name: "Blackout & Sheer",
    description: "Double layer: sheer for the day, blackout for deep sleep.",
    image: "/images/categories/blackout-sheer-curtains.webp",
  },
  {
    slug: "classic-royal-curtains",
    name: "Classic & Royal",
    description: "Rich fabrics, tassel trims and tiebacks for elegant villas.",
    image: "/images/categories/classic-royal-curtains.webp",
  },
  {
    slug: "swag-valance-curtains",
    name: "Swag & Valance",
    description: "Traditional draped valances with fringe and tassel details.",
    image: "/images/categories/swag-valance-curtains.webp",
  },
  {
    slug: "majlis-curtains",
    name: "Majlis Curtains",
    description: "Tailored for large, curved and bay windows in your majlis.",
    image: "/images/categories/majlis-curtains.webp",
  },
  {
    slug: "pinch-pleat-curtains",
    name: "Pinch Pleat",
    description: "Timeless tailored pleats with a full, structured drape.",
    image: "/images/categories/pinch-pleat-curtains.webp",
  },
  {
    slug: "vertical-blinds",
    name: "Vertical Blinds",
    description: "Practical light control for offices and wide windows.",
    image: "/images/categories/vertical-blinds.webp",
  },

  // Added for the Curtains / Blinds menu. TODO: real photos + products for each
  // (images below are stand-ins from similar installs; no products yet).
  {
    slug: "eyelet-curtains",
    name: "Eyelet Curtains",
    description: "Metal rings along the top for soft, even folds that glide easily on a rod.",
    image: "/images/gallery/arched-window-curtains.webp",
  },
  {
    slug: "easy-wave-curtains",
    name: "Easy Wave Curtains",
    description: "Smooth, uniform waves that stack neatly to the side when open.",
    image: "/images/gallery/villa-sheer-wave.webp",
  },
  {
    slug: "motorized-curtains",
    name: "Motorized Curtains",
    description: "Open and close with a remote, wall switch or your phone. Ideal for tall windows.",
    image: "/images/gallery/curved-wall-wave-curtain.webp",
  },
  {
    slug: "roller-blinds",
    name: "Roller Blinds",
    description: "Clean, minimal blinds that roll up neatly. Blackout and sunscreen fabrics.",
    image: "/images/gallery/vertical-blinds-office.webp",
  },
  {
    slug: "venetian-blinds",
    name: "Venetian Blinds",
    description: "Horizontal slats that tilt to control light and privacy precisely.",
    image: "/images/categories/vertical-blinds.webp",
  },
  {
    slug: "zebra-blinds",
    name: "Zebra Blinds",
    description: "Alternating sheer and solid bands for adjustable light, day and night.",
    image: "/images/gallery/vertical-blinds-office.webp",
  },
  {
    slug: "roman-blinds",
    name: "Roman Blinds",
    description: "Fabric blinds that fold into soft pleats as they rise. Elegant and cosy.",
    image: "/images/gallery/linen-wave-corner-led.webp",
  },
  {
    slug: "wooden-blinds",
    name: "Wooden Blinds",
    description: "Warm natural-wood slats that add texture and a premium feel.",
    image: "/images/categories/vertical-blinds.webp",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

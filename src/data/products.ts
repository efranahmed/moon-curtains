import type { Product, ProductColor, Room } from "@/types";

// ⚠️ DUMMY CATALOG (moves to Sanity in Step 6).
// TODO (launch blocker): replace with REAL products: names, codes, fabrics, colors,
// prices and photos. Photos below reuse existing install photos as stand-ins.

const C = {
  ivory: { name: "Ivory", hex: "#f3ede1" },
  white: { name: "White", hex: "#fbfbf8" },
  beige: { name: "Beige", hex: "#d9c8ab" },
  sand: { name: "Sand", hex: "#c8b28c" },
  champagne: { name: "Champagne", hex: "#d8c08f" },
  gold: { name: "Gold", hex: "#b8913f" },
  mocha: { name: "Mocha", hex: "#8a7358" },
  grey: { name: "Grey", hex: "#a9a9a4" },
  charcoal: { name: "Charcoal", hex: "#4a4a48" },
  navy: { name: "Navy", hex: "#1f2f4a" },
} satisfies Record<string, ProductColor>;

const img = (path: string, alt: string) => ({ src: `/images/${path}.webp`, alt });

export const products: Product[] = [
  // Wave curtains
  {
    slug: "ivory-linen-wave-curtain",
    code: "MC-W01",
    name: "Ivory Linen Wave Curtain",
    categorySlug: "wave-curtains",
    fabric: "Linen-look polyester",
    colors: [C.ivory, C.beige, C.grey],
    rooms: ["living", "bedroom", "majlis"],
    images: [
      img("categories/wave-curtains", "Ivory linen wave curtain on a ceiling track in a Dubai home"),
      img("gallery/linen-wave-corner-led", "Ivory linen wave curtains around a corner window with LED cove"),
    ],
    startingPrice: 65,
    priceUnit: "m",
    showPrice: true,
    featured: true,
    description:
      "Soft linen-look fabric hung in even, ripple-fold waves on a slim ceiling track. A clean, modern look for living rooms and bedrooms.",
    features: ["Even ripple folds", "Hidden ceiling track", "Machine washable", "Made to your exact size"],
  },
  {
    slug: "pearl-sheer-wave-curtain",
    code: "MC-W02",
    name: "Pearl Sheer Wave Curtain",
    categorySlug: "wave-curtains",
    fabric: "Fine voile",
    colors: [C.white, C.ivory],
    rooms: ["living", "majlis", "dining"],
    images: [
      img("gallery/villa-sheer-wave", "Pearl white sheer wave curtains across villa windows"),
      img("gallery/curved-wall-wave-curtain", "Sheer wave curtain following a curved wall"),
    ],
    startingPrice: 45,
    priceUnit: "m",
    showPrice: true,
    isNew: true,
    description: "Light, airy voile in a wave heading that softens Dubai sunlight while keeping your view and privacy.",
    features: ["Filters strong sunlight", "Daytime privacy", "Elegant wave folds", "Pairs with any blackout layer"],
  },

  // Sheer curtains
  {
    slug: "classic-white-voile-sheer",
    code: "MC-S01",
    name: "Classic White Voile Sheer",
    categorySlug: "sheer-curtains",
    fabric: "Voile",
    colors: [C.white, C.ivory],
    rooms: ["living", "bedroom", "dining"],
    images: [
      img("categories/sheer-curtains", "Classic white voile sheer curtains in a bright room"),
      img("gallery/villa-sheer-wave", "White voile sheers in a modern villa"),
    ],
    startingPrice: 35,
    priceUnit: "m",
    showPrice: true,
    featured: true,
    description: "A timeless white voile that lets light in and keeps glare out. Our most popular everyday sheer.",
    features: ["Soft diffused light", "Lightweight & easy care", "Works with rods or tracks"],
  },
  {
    slug: "linen-look-sheer",
    code: "MC-S02",
    name: "Linen-Look Sheer",
    categorySlug: "sheer-curtains",
    fabric: "Linen-look sheer",
    colors: [C.ivory, C.sand, C.grey],
    rooms: ["living", "bedroom", "office"],
    images: [
      img("gallery/linen-wave-corner-led", "Linen-look sheer curtains with natural texture"),
      img("categories/sheer-curtains", "Linen-look sheer curtains in daylight"),
    ],
    startingPrice: 40,
    priceUnit: "m",
    showPrice: true,
    description: "Natural slub texture with a relaxed, organic feel. Adds warmth to modern and minimal interiors.",
    features: ["Natural texture", "Soft light filtering", "Wrinkle resistant"],
  },

  // Blackout & sheer
  {
    slug: "beige-blackout-sheer-set",
    code: "MC-B01",
    name: "Beige Blackout + Sheer Set",
    categorySlug: "blackout-sheer-curtains",
    fabric: "Blackout weave + voile",
    colors: [C.beige, C.sand, C.grey],
    rooms: ["bedroom", "living"],
    blackoutPercent: 100,
    images: [
      img("categories/blackout-sheer-curtains", "Beige blackout curtains with white sheer and tiebacks"),
      img("gallery/beige-curtains-sheer-living", "Beige blackout and sheer double layer in a living room"),
    ],
    startingPrice: 85,
    priceUnit: "m",
    showPrice: true,
    featured: true,
    description:
      "Double layer: a sheer for soft daylight and a 100% blackout curtain for deep sleep and cooler rooms in summer.",
    features: ["100% blackout layer", "Keeps rooms cooler", "Sheer for daytime", "Tiebacks included"],
  },
  {
    slug: "grey-dimout-double-layer",
    code: "MC-B02",
    name: "Grey Dim-Out Double Layer",
    categorySlug: "blackout-sheer-curtains",
    fabric: "Dim-out weave + voile",
    colors: [C.grey, C.charcoal, C.ivory],
    rooms: ["bedroom", "office", "kids"],
    blackoutPercent: 85,
    images: [
      img("gallery/arched-window-curtains", "Grey dim-out curtains with sheer over an arched window"),
      img("categories/blackout-sheer-curtains", "Dim-out curtain with sheer layer"),
    ],
    startingPrice: 75,
    priceUnit: "m",
    showPrice: true,
    description: "Blocks most light while keeping a soft glow. Ideal for kids' rooms, home offices and TV rooms.",
    features: ["Blocks ~85% of light", "Reduces glare on screens", "Sheer layer included"],
  },

  // Classic & royal
  {
    slug: "champagne-velvet-tassel-curtain",
    code: "MC-C01",
    name: "Champagne Velvet with Tassel Trim",
    categorySlug: "classic-royal-curtains",
    fabric: "Velvet",
    colors: [C.champagne, C.gold, C.ivory],
    rooms: ["majlis", "living"],
    blackoutPercent: 90,
    images: [
      img("categories/classic-royal-curtains", "Champagne velvet curtains with tassel trim and tiebacks"),
      img("gallery/classic-cream-curtains-majlis", "Classic curtains in a gold-themed majlis"),
    ],
    startingPrice: 120,
    priceUnit: "m",
    showPrice: true,
    featured: true,
    description: "Rich velvet with a hand-finished tassel trim and matching tiebacks. Made for grand villas and majlis.",
    features: ["Luxurious heavy velvet", "Tassel trim & tiebacks", "Excellent insulation"],
  },
  {
    slug: "cream-jacquard-classic-curtain",
    code: "MC-C02",
    name: "Cream Jacquard Classic",
    categorySlug: "classic-royal-curtains",
    fabric: "Jacquard",
    colors: [C.ivory, C.champagne],
    rooms: ["majlis", "living", "dining"],
    images: [
      img("gallery/classic-cream-curtains-majlis", "Cream jacquard curtains with sheer in a classic majlis"),
      img("categories/classic-royal-curtains", "Classic jacquard curtain detail"),
    ],
    startingPrice: 95,
    priceUnit: "m",
    showPrice: true,
    description: "A woven jacquard pattern with a subtle sheen. Elegant, traditional and perfect with a sheer layer.",
    features: ["Woven jacquard pattern", "Subtle sheen", "Pairs with embroidered sheers"],
  },

  // Swag & valance
  {
    slug: "gold-swag-valance-set",
    code: "MC-V01",
    name: "Gold Swag & Valance Set",
    categorySlug: "swag-valance-curtains",
    fabric: "Satin + jacquard",
    colors: [C.gold, C.champagne],
    rooms: ["majlis", "living"],
    images: [
      img("gallery/gold-swag-valance", "Gold swag and valance curtain set with tassel fringe"),
      img("categories/swag-valance-curtains", "Swag valance with embroidered sheer"),
    ],
    priceUnit: "m",
    showPrice: false,
    featured: true,
    description:
      "Traditional draped swags with tassel fringe over full-length curtains. Custom designed for each window.",
    features: ["Custom swag design", "Tassel fringe trim", "Matching side panels"],
  },
  {
    slug: "damask-swag-valance-set",
    code: "MC-V02",
    name: "Damask Swag & Valance Set",
    categorySlug: "swag-valance-curtains",
    fabric: "Damask jacquard",
    colors: [C.sand, C.gold, C.ivory],
    rooms: ["majlis", "dining"],
    images: [
      img("categories/swag-valance-curtains", "Damask swag and valance curtains under a chandelier"),
      img("gallery/gold-swag-valance", "Swag valance curtain detail"),
    ],
    priceUnit: "m",
    showPrice: false,
    description: "Damask patterned valance with layered swags and an embroidered sheer for a royal finish.",
    features: ["Damask pattern", "Layered swags", "Embroidered sheer option"],
  },

  // Majlis
  {
    slug: "majlis-grand-sheer-set",
    code: "MC-M01",
    name: "Majlis Grand Sheer Set",
    categorySlug: "majlis-curtains",
    fabric: "Voile + linen-look",
    colors: [C.ivory, C.sand],
    rooms: ["majlis"],
    images: [
      img("categories/majlis-curtains", "Majlis curtains on curved bay windows"),
      img("gallery/majlis-sheer-chandelier", "Grand sheer curtains across a majlis window"),
    ],
    startingPrice: 55,
    priceUnit: "m",
    showPrice: true,
    description: "Floor-to-ceiling sheers with side panels, tailored for large and curved majlis windows.",
    features: ["Bent tracks for curved windows", "Floor-to-ceiling drop", "Side panels included"],
  },
  {
    slug: "majlis-velvet-drape",
    code: "MC-M02",
    name: "Majlis Velvet Drape",
    categorySlug: "majlis-curtains",
    fabric: "Velvet",
    colors: [C.sand, C.mocha, C.navy],
    rooms: ["majlis", "living"],
    blackoutPercent: 90,
    images: [
      img("gallery/majlis-sheer-chandelier", "Velvet drapes in a majlis with chandelier"),
      img("categories/majlis-curtains", "Velvet majlis curtains"),
    ],
    startingPrice: 110,
    priceUnit: "m",
    showPrice: true,
    isNew: true,
    description: "Heavy velvet drapes that frame wide majlis windows with warmth and a rich, quiet feel.",
    features: ["Heavy velvet", "Reduces echo & heat", "Made for wide windows"],
  },

  // Pinch pleat
  {
    slug: "mocha-pinch-pleat-curtain",
    code: "MC-P01",
    name: "Mocha Pinch Pleat Curtain",
    categorySlug: "pinch-pleat-curtains",
    fabric: "Textured polyester",
    colors: [C.mocha, C.sand, C.grey],
    rooms: ["living", "bedroom"],
    blackoutPercent: 80,
    images: [
      img("categories/pinch-pleat-curtains", "Mocha pinch pleat curtains with white sheer"),
      img("gallery/beige-curtains-sheer-living", "Pinch pleat curtains in a living room"),
    ],
    startingPrice: 70,
    priceUnit: "m",
    showPrice: true,
    description: "Tailored triple pinch pleats with a full, structured drape and a soft textured finish.",
    features: ["Triple pinch pleats", "Structured drape", "Optional blackout lining"],
  },
  {
    slug: "stone-grey-pinch-pleat-curtain",
    code: "MC-P02",
    name: "Stone Grey Pinch Pleat",
    categorySlug: "pinch-pleat-curtains",
    fabric: "Linen blend",
    colors: [C.grey, C.charcoal, C.ivory],
    rooms: ["bedroom", "office", "living"],
    images: [
      img("gallery/arched-window-curtains", "Stone grey pinch pleat curtains with tiebacks"),
      img("categories/pinch-pleat-curtains", "Pinch pleat curtain heading detail"),
    ],
    startingPrice: 70,
    priceUnit: "m",
    showPrice: true,
    description: "A calm stone grey in a linen blend. Classic pleats that suit modern and traditional homes.",
    features: ["Linen blend", "Classic pleat heading", "Tiebacks included"],
  },

  // Vertical blinds
  {
    slug: "white-vertical-blind",
    code: "MC-VB01",
    name: "White Vertical Blind",
    categorySlug: "vertical-blinds",
    fabric: "PVC-coated fabric",
    colors: [C.white, C.ivory, C.grey],
    rooms: ["office", "kids"],
    images: [
      img("categories/vertical-blinds", "White vertical blind covering a tall window"),
      img("gallery/vertical-blinds-office", "White vertical blinds in an office"),
    ],
    startingPrice: 55,
    priceUnit: "sqm",
    showPrice: true,
    featured: true,
    description: "Practical vertical slats that tilt to control light and glare. Easy to clean, great for offices.",
    features: ["Tilt to control light", "Wipe-clean slats", "Ideal for wide windows"],
  },
  {
    slug: "blackout-vertical-blind",
    code: "MC-VB02",
    name: "Blackout Vertical Blind",
    categorySlug: "vertical-blinds",
    fabric: "Blackout PVC",
    colors: [C.white, C.grey, C.charcoal],
    rooms: ["office", "bedroom"],
    blackoutPercent: 100,
    images: [
      img("gallery/vertical-blinds-office", "Blackout vertical blinds on office windows"),
      img("categories/vertical-blinds", "Blackout vertical blind slats"),
    ],
    startingPrice: 65,
    priceUnit: "sqm",
    showPrice: true,
    description: "Full blackout slats for meeting rooms, bedrooms and screens. Blocks heat and glare completely.",
    features: ["100% blackout", "Blocks heat & glare", "Easy-tilt wand"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsInCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function productsForRoom(room: Room): Product[] {
  return products.filter((p) => p.rooms.includes(room));
}

/** Same category first, then products sharing a room. Never includes the product itself. */
export function relatedProducts(product: Product, limit = 4): Product[] {
  const others = products.filter((p) => p.slug !== product.slug);
  const sameCategory = others.filter((p) => p.categorySlug === product.categorySlug);
  const sameRoom = others.filter(
    (p) => p.categorySlug !== product.categorySlug && p.rooms.some((r) => product.rooms.includes(r)),
  );
  return [...sameCategory, ...sameRoom].slice(0, limit);
}

export const featuredProducts = products.filter((p) => p.featured);

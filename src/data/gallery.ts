import type { GalleryItem } from "@/types";

// Real Moon Curtains installations (moves to Sanity in Step 6).
// featured = shown on the home page; the /gallery page will show all of them.
// TODO: add the area in Dubai for each project once the owner confirms (e.g. "Villa, Al Barsha").
export const gallery: GalleryItem[] = [
  {
    src: "/images/gallery/linen-wave-corner-led.webp",
    alt: "Off-white linen wave curtains around a corner window with LED cove lighting",
    caption: "Linen wave curtains with LED cove",
    width: 576,
    height: 1281,
    featured: true,
  },
  {
    src: "/images/gallery/classic-cream-curtains-majlis.webp",
    alt: "Cream jacquard curtains with tiebacks and sheer in a classic gold majlis",
    caption: "Classic jacquard with sheer",
    width: 960,
    height: 1280,
    featured: true,
  },
  {
    src: "/images/gallery/villa-sheer-wave.webp",
    alt: "Floor-to-ceiling white sheer wave curtains in a modern villa",
    caption: "Villa sheer wave curtains",
    width: 1200,
    height: 539,
    featured: true,
  },
  {
    src: "/images/gallery/gold-swag-valance.webp",
    alt: "Gold swag valance curtains with tassel fringe under a chandelier",
    caption: "Gold swag & valance",
    width: 1200,
    height: 539,
    featured: true,
  },
  {
    src: "/images/gallery/arched-window-curtains.webp",
    alt: "Grey curtains with tiebacks and sheer over an arched window",
    caption: "Arched window, double layer",
    width: 1200,
    height: 539,
    featured: true,
  },
  {
    src: "/images/gallery/majlis-sheer-chandelier.webp",
    alt: "Wide sheer curtains across a curved majlis window with crystal chandelier",
    caption: "Majlis sheer curtains",
    width: 1200,
    height: 539,
  },
  {
    src: "/images/gallery/beige-curtains-sheer-living.webp",
    alt: "Beige curtains with tiebacks and white sheer in a living room",
    caption: "Living room, beige & sheer",
    width: 1200,
    height: 539,
  },
  {
    src: "/images/gallery/curved-wall-wave-curtain.webp",
    alt: "Ivory wave curtain following a curved wall under a crystal chandelier",
    caption: "Curved wall wave curtain",
    width: 576,
    height: 1281,
  },
  {
    src: "/images/gallery/vertical-blinds-office.webp",
    alt: "White vertical blinds covering two office windows",
    caption: "Office vertical blinds",
    width: 1200,
    height: 539,
  },
  // Category cover photos (also real installs), shown on the full /gallery page.
  { src: "/images/categories/wave-curtains.webp", alt: "Ivory wave curtains on a ceiling track in a Dubai villa", caption: "Wave curtains", width: 1126, height: 1500 },
  { src: "/images/categories/sheer-curtains.webp", alt: "White sheer curtains with a pelmet in a bright living room", caption: "Sheer curtains", width: 1200, height: 539 },
  { src: "/images/categories/blackout-sheer-curtains.webp", alt: "Beige blackout curtains with sheer and tiebacks in a tall room", caption: "Blackout & sheer", width: 1126, height: 1500 },
  { src: "/images/categories/classic-royal-curtains.webp", alt: "Champagne velvet curtains with tassel trim in a classic majlis", caption: "Classic & royal", width: 1125, height: 1500 },
  { src: "/images/categories/swag-valance-curtains.webp", alt: "Swag and valance curtains with embroidered sheer and chandelier", caption: "Swag & valance", width: 1200, height: 539 },
  { src: "/images/categories/majlis-curtains.webp", alt: "Beige and grey sheer curtains around a curved majlis window", caption: "Majlis curtains", width: 576, height: 1281 },
  { src: "/images/categories/pinch-pleat-curtains.webp", alt: "Mocha pinch pleat curtains with white sheer in a living room", caption: "Pinch pleat", width: 1200, height: 539 },
  { src: "/images/categories/vertical-blinds.webp", alt: "White vertical blinds covering a tall office window", caption: "Vertical blinds", width: 576, height: 1281 },
];

export const featuredGallery = gallery.filter((g) => g.featured);

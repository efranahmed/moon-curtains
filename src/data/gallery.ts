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
];

export const featuredGallery = gallery.filter((g) => g.featured);

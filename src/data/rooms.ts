import type { RoomInfo } from "@/types";

// Temporary room data (moves to Sanity in Step 6).
// TODO: the bedroom photo is a stand-in; replace it with a real bedroom installation.
export const rooms: RoomInfo[] = [
  {
    slug: "living",
    name: "Living Room",
    text: "Soft light by day, cosy privacy at night.",
    image: "/images/gallery/beige-curtains-sheer-living.webp",
  },
  {
    slug: "bedroom",
    name: "Bedroom",
    text: "Blackout layers for deep, uninterrupted sleep.",
    image: "/images/gallery/curved-wall-wave-curtain.webp",
  },
  {
    slug: "majlis",
    name: "Majlis",
    text: "Grand drapes for large and curved windows.",
    image: "/images/gallery/majlis-sheer-chandelier.webp",
  },
  {
    slug: "office",
    name: "Office",
    text: "Clean blinds that cut glare on screens.",
    image: "/images/gallery/vertical-blinds-office.webp",
  },
];

/** Display labels for every room type (filters, product pages). */
export const roomLabels: Record<RoomInfo["slug"], string> = {
  living: "Living Room",
  bedroom: "Bedroom",
  majlis: "Majlis",
  office: "Office",
  kids: "Kids Room",
  dining: "Dining Room",
};

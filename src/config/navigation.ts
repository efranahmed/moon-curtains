// Main menu (header + mobile menu): Home · About · Curtains ▾ · Blinds ▾ · Contact · [Get A Quote].
// Links point to category pages (/collections/<slug>) or room filters (/collections?room=…).

export type NavLink = { label: string; href: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export function hasChildren(item: NavItem): item is { label: string; children: NavLink[] } {
  return "children" in item;
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Curtains",
    children: [
      { label: "Ripple Fold Curtain", href: "/collections/wave-curtains" },
      { label: "Eyelet Curtains", href: "/collections/eyelet-curtains" },
      { label: "Easy Wave Curtains", href: "/collections/easy-wave-curtains" },
      { label: "Bedroom Curtain", href: "/collections?room=bedroom" },
      { label: "Motorized Curtains", href: "/collections/motorized-curtains" },
      { label: "Sheer Curtains", href: "/collections/sheer-curtains" },
      { label: "Blackout Curtains", href: "/collections/blackout-sheer-curtains" },
      { label: "Living Room Curtain", href: "/collections?room=living" },
    ],
  },
  {
    label: "Blinds",
    children: [
      { label: "Roller Blinds", href: "/collections/roller-blinds" },
      { label: "Vertical Blinds", href: "/collections/vertical-blinds" },
      { label: "Venetian Blinds", href: "/collections/venetian-blinds" },
      { label: "Zebra Blinds", href: "/collections/zebra-blinds" },
      { label: "Roman Blinds", href: "/collections/roman-blinds" },
      { label: "Wooden Blinds", href: "/collections/wooden-blinds" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

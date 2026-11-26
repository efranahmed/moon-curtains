import { showPlaceholders } from "@/lib/env";
import type { Testimonial } from "@/types";

// TODO: replace with REAL customer reviews (e.g. copied from Google Maps with permission).
// Every entry marked `placeholder: true` is dummy text. It shows in `npm run dev` only
// (and in demo mode) and is automatically hidden in production builds, so fake reviews can never go live.
// When adding a real review, leave out `placeholder`.
export const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    area: "Dubai Hills",
    product: "Wave curtains",
    rating: 5,
    text: "They measured every window on the same day and the wave curtains fit perfectly. The living room finally feels finished.",
    placeholder: true,
  },
  {
    name: "Ahmed K.",
    area: "Al Barsha",
    product: "Majlis curtains",
    rating: 5,
    text: "Beautiful fabric choices for our majlis and a very neat installation. The team was on time and cleaned up after.",
    placeholder: true,
  },
  {
    name: "Priya R.",
    area: "JVC",
    product: "Blackout & sheer",
    rating: 5,
    text: "The blackout layer keeps the bedroom dark and cool, even in the afternoon. Quick replies on WhatsApp the whole way.",
    placeholder: true,
  },
  {
    name: "Omar S.",
    area: "Mirdif",
    product: "Classic curtains",
    rating: 5,
    text: "We visited the Dragon Mart showroom, picked a classic style with tassels, and it looks even better at home.",
    placeholder: true,
  },
];

/** Reviews that may be displayed in the current environment. */
export function visibleTestimonials(): Testimonial[] {
  return testimonials.filter((t) => !t.placeholder || showPlaceholders);
}

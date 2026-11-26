import { showPlaceholders } from "@/lib/env";
import type { Offer } from "@/types";

// Current promotion shown on the home page (and later on ad landing pages).
// TODO: replace with the REAL current offer from the owner, then remove `placeholder`.
// While `placeholder: true`, the banner shows in `npm run dev` only and is hidden in
// production, so a made-up discount can never go live. Set `currentOffer` to null for no offer.
export const currentOffer: Offer | null = {
  badge: "Limited Time",
  title: "Free Measurement + Free Installation",
  text: "Book this month and we measure, tailor and fit your curtains anywhere in Dubai at no extra cost.",
  whatsappMessage: "Hi Moon Curtains, I saw your offer on the website. I'd like to book a free measurement.",
  validUntil: "Valid this month only",
  placeholder: true,
};

/** The offer to display in the current environment, or null. */
export function visibleOffer(): Offer | null {
  if (!currentOffer) return null;
  if (currentOffer.placeholder && !showPlaceholders) return null;
  return currentOffer;
}

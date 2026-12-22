import { cache } from "react";
import { sanityFetch } from "../../sanity/lib/fetch";
import { galleryQuery, offerQuery, siteSettingsQuery, testimonialsQuery } from "../../sanity/lib/queries";
import { siteConfig } from "@/config/site";
import { gallery as fallbackGallery } from "@/data/gallery";
import { visibleOffer } from "@/data/offer";
import { visibleTestimonials } from "@/data/testimonials";
import type { GalleryItem, Offer, SiteSettings, Testimonial } from "@/types";

// Editable content (gallery, reviews, offer, settings). Source = Sanity (/studio).
// Fallback = src/data + siteConfig, so the site works if Sanity is empty or down.

export const getGallery = cache(async (): Promise<GalleryItem[]> => {
  const items = await sanityFetch<GalleryItem[]>(galleryQuery, "gallery");
  return items && items.length > 0 ? items : fallbackGallery;
});

export async function getFeaturedGallery(): Promise<GalleryItem[]> {
  return (await getGallery()).filter((g) => g.featured);
}

/** Real reviews from Sanity. Until the first one is added, the dev/demo-only dummies from src/data. */
export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const items = await sanityFetch<Testimonial[]>(testimonialsQuery, "reviews");
  return items && items.length > 0 ? items : visibleTestimonials();
});

type SanityOffer = Omit<Offer, "placeholder"> & { active: boolean };

/** The offer to show, or null. Once "Current offer" exists in Sanity, its on/off switch decides. */
export const getOffer = cache(async (): Promise<Offer | null> => {
  const offer = await sanityFetch<SanityOffer>(offerQuery, "offer");
  if (!offer) return visibleOffer();
  if (!offer.active || !offer.title) return null;
  return {
    badge: offer.badge,
    title: offer.title,
    text: offer.text,
    whatsappMessage: offer.whatsappMessage,
    validUntil: offer.validUntil,
  };
});

type SanitySettings = Partial<{
  announcement: string;
  hours: string;
  openDays: string[];
  opens: string;
  closes: string;
  googleReviewsUrl: string;
  instagram: string;
  tiktok: string;
  facebook: string;
}>;

/** Site settings: each field from Sanity when filled in, otherwise the siteConfig default. */
export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const s = (await sanityFetch<SanitySettings>(siteSettingsQuery, "settings")) ?? {};
  const { contact, socials } = siteConfig;
  return {
    announcement: s.announcement ?? siteConfig.announcement,
    hours: s.hours ?? contact.hours,
    openingHours: {
      days: s.openDays && s.openDays.length > 0 ? s.openDays : [...contact.openingHours.days],
      opens: s.opens ?? contact.openingHours.opens,
      closes: s.closes ?? contact.openingHours.closes,
    },
    googleReviewsUrl: s.googleReviewsUrl ?? siteConfig.googleReviewsUrl,
    socials: {
      instagram: s.instagram ?? socials.instagram,
      tiktok: s.tiktok ?? socials.tiktok,
      facebook: s.facebook ?? socials.facebook,
    },
  };
});

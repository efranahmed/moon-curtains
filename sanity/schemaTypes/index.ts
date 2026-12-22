import { category } from "./category";
import { galleryItem } from "./galleryItem";
import { offer } from "./offer";
import { product } from "./product";
import { siteSettings } from "./siteSettings";
import { testimonial } from "./testimonial";

export const schemaTypes = [product, category, galleryItem, testimonial, offer, siteSettings];

/** One-of-a-kind documents: edited at a fixed id, no "create new" button. */
export const singletonTypes = new Set(["offer", "siteSettings"]);

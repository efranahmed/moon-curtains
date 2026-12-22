// GROQ queries. Each one returns data already shaped like our app types (src/types),
// so pages don't care whether data came from Sanity or the src/data fallback.

export const categoriesQuery = /* groq */ `
*[_type == "category" && defined(slug.current)] | order(order asc, name asc) {
  "slug": slug.current,
  name,
  description,
  "image": image.asset->url
}`;

export const productsQuery = /* groq */ `
*[_type == "product" && defined(slug.current) && defined(category->slug.current)]
  | order(category->order asc, _createdAt asc) {
  "slug": slug.current,
  code,
  name,
  "categorySlug": category->slug.current,
  fabric,
  "colors": coalesce(colors[]{ name, hex }, []),
  "rooms": coalesce(rooms, []),
  blackoutPercent,
  "images": coalesce(images[defined(asset)]{ "src": asset->url, "alt": coalesce(alt, "") }, []),
  startingPrice,
  "priceUnit": coalesce(priceUnit, "m"),
  "showPrice": coalesce(showPrice, true),
  "featured": coalesce(featured, false),
  "isNew": coalesce(isNew, false),
  "description": coalesce(description, ""),
  "features": coalesce(features, [])
}`;

export const galleryQuery = /* groq */ `
*[_type == "galleryItem" && defined(image.asset)] | order(order asc, _createdAt desc) {
  "src": image.asset->url,
  "alt": coalesce(image.alt, caption, ""),
  "caption": coalesce(caption, ""),
  "width": image.asset->metadata.dimensions.width,
  "height": image.asset->metadata.dimensions.height,
  "featured": coalesce(featured, false)
}`;

export const testimonialsQuery = /* groq */ `
*[_type == "testimonial" && defined(text)] | order(_createdAt desc) {
  name, "area": coalesce(area, ""), "product": coalesce(product, ""), "rating": coalesce(rating, 5), text
}`;

// The singleton documents use their type name as id (see sanity/structure.ts).
export const offerQuery = /* groq */ `
*[_id == "offer"][0] { "active": coalesce(active, false), badge, title, text, validUntil, whatsappMessage }`;

export const siteSettingsQuery = /* groq */ `
*[_id == "siteSettings"][0] {
  announcement, hours, openDays, opens, closes, googleReviewsUrl, instagram, tiktok, facebook
}`;

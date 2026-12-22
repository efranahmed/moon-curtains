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

import type { Product } from "@/types";

/** "From AED 65 / m", or "Ask for price" when the price is hidden or missing. */
export function formatPrice(product: Pick<Product, "startingPrice" | "showPrice" | "priceUnit">): string {
  if (!product.showPrice || product.startingPrice === undefined) return "Ask for price";
  const unit = product.priceUnit === "sqm" ? "m²" : "m";
  return `From AED ${product.startingPrice} / ${unit}`;
}

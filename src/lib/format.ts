import { siteConfig } from "@/config/site";
import type { Product } from "@/types";

/** True when this product's price may be displayed (site switch + product data). */
export function isPriceVisible(product: Pick<Product, "startingPrice" | "showPrice">): boolean {
  return siteConfig.showPrices && product.showPrice && product.startingPrice !== undefined;
}

/** "From AED 65 / m" when prices are shown, otherwise "Price on request". */
export function formatPrice(product: Pick<Product, "startingPrice" | "showPrice" | "priceUnit">): string {
  if (!isPriceVisible(product)) return "Price on request";
  const unit = product.priceUnit === "sqm" ? "m²" : "m";
  return `From AED ${product.startingPrice} / ${unit}`;
}

import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

// Responsive product grid: 2 columns on mobile, 3 on tablet, 4 on desktop.
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}

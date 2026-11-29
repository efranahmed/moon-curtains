import { featuredProducts } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Featured products (product.featured = true). 4 on the home page: 2x2 on mobile, 1 row on desktop.
export function BestSellers() {
  const items = featuredProducts.slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="bestsellers-heading" className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          id="bestsellers-heading"
          eyebrow="Best Sellers"
          title="Our Most Loved Designs"
          text="Popular choices for Dubai homes. Tap a design for photos and colours, then ask us for a quote."
        />
        <div className="mt-8">
          <ProductGrid products={items} />
        </div>
        <div className="mt-8 text-center">
          <ButtonLink href="/collections" variant="outline">
            View All Designs
            <ChevronRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

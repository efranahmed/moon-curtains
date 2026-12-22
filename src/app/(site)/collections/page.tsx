import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCategories, getProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { FilterableProducts } from "@/components/product/FilterableProducts";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = pageMetadata({
  title: "Curtain Collections in Dubai",
  description:
    "Browse wave, sheer, blackout, classic, majlis and pinch pleat curtains plus vertical blinds, all made to measure in Dubai with free home measurement.",
  path: "/collections",
});

export default async function CollectionsPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  return (
    <main>
      <PageHeader
        breadcrumbs={[{ name: "Collections", path: "/collections" }]}
        eyebrow="Made to Measure in Dubai"
        title="Curtain Collections"
        text="Explore every style we make. Filter by room or colour, then ask us on WhatsApp for fabrics and prices."
      />

      {/* Category shortcuts: swipe row on mobile */}
      <section aria-labelledby="styles-heading" className="pt-8">
        <Container>
          <h2 id="styles-heading" className="font-serif text-2xl text-brand">
            Shop by Style
          </h2>
        </Container>
        <ul className="mx-auto mt-4 flex max-w-7xl snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <li key={c.slug} className="w-28 shrink-0 snap-start sm:w-32">
              <Link href={`/collections/${c.slug}`} className="group block text-center">
                <span className="relative block aspect-square overflow-hidden rounded-full border-2 border-white shadow-sm ring-1 ring-line">
                  <Image
                    src={c.image}
                    alt={`${c.name} by Moon Curtains Dubai`}
                    fill
                    sizes="128px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="mt-2 block text-sm font-medium leading-tight text-brand">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-designs-heading" className="py-8 sm:py-12">
        <Container>
          <h2 id="all-designs-heading" className="mb-4 font-serif text-2xl text-brand">
            All Designs
          </h2>
          {/* Fallback = full, unfiltered grid rendered on the server (crawlable by Google) */}
          <Suspense fallback={<ProductGrid products={products} />}>
            <FilterableProducts products={products} />
          </Suspense>
        </Container>
      </section>
    </main>
  );
}

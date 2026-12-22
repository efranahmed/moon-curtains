import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { getCategories, getCategory, productsInCategory } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { FilterableProducts } from "@/components/product/FilterableProducts";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";

type Props = { params: Promise<{ category: string }> };

// Pre-render every category at build time (fast + crawlable). Categories added later in
// Sanity render on first visit; unknown slugs still return a real 404 (notFound below).
export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) return {};
  // Uses the default JPG share image: WhatsApp/Facebook previews do not reliably support WebP.
  return pageMetadata({
    title: `${category.name} in Dubai`,
    description: `${category.description} Made to measure in Dubai with free home measurement and installation.`,
    path: `/collections/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const [items, categories] = await Promise.all([productsInCategory(category.slug), getCategories()]);
  const otherCategories = categories.filter((c) => c.slug !== category.slug);
  const enquiry = whatsappLink(
    `Hi ${siteConfig.name}, I'm interested in ${category.name}. Can you share fabrics and prices?`,
  );

  return (
    <main>
      <PageHeader
        breadcrumbs={[
          { name: "Collections", path: "/collections" },
          { name: category.name, path: `/collections/${category.slug}` },
        ]}
        eyebrow="Made to Measure in Dubai"
        title={`${category.name} in Dubai`}
        text={`${category.description} Free home measurement and professional installation included.`}
      />

      <section aria-label={`${category.name} designs`} className="py-8 sm:py-12">
        <Container>
          {/* Fallback = full category grid rendered on the server (crawlable by Google) */}
          {items.length > 0 ? (
            <Suspense fallback={<ProductGrid products={items} />}>
              <FilterableProducts products={items} />
            </Suspense>
          ) : (
            // Category without products yet (TODO: add products): photo + "ask us" instead of "0 designs".
            <div className="grid items-center gap-8 border border-line bg-white p-5 sm:p-8 lg:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-line">
                <Image
                  src={category.image}
                  alt={`${category.name} made to measure in Dubai`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-brand sm:text-3xl">{category.name} for Your Home</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  {category.description} We have many fabrics, colours and mechanisms in our showroom. Send us a
                  photo of your window and we&apos;ll share options and a quote.
                </p>
              </div>
            </div>
          )}

          <div className="mt-10 rounded-2xl bg-brand p-6 text-center text-white sm:p-8">
            <h2 className="font-serif text-2xl">Can&apos;t find your perfect {category.name.toLowerCase()}?</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/75">
              Our showroom has many more fabrics and colours. Send us a photo of your window and we&apos;ll suggest
              the best options.
            </p>
            <ButtonLink href={enquiry} variant="light" external className="mt-5">
              <WhatsAppIcon className="h-5 w-5" />
              Ask About {category.name}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section aria-labelledby="other-styles-heading" className="border-t border-line bg-white py-10">
        <Container>
          <h2 id="other-styles-heading" className="font-serif text-2xl text-brand">
            Explore Other Styles
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {otherCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/collections/${c.slug}`}
                  className="inline-block rounded-sm border border-line px-4 py-2 text-sm font-medium text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}

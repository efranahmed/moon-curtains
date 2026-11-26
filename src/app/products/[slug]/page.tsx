import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategory } from "@/data/categories";
import { getProduct, products, relatedProducts } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductJsonLd } from "@/components/seo/ProductJsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";

type Props = { params: Promise<{ slug: string }> };

// Every product is pre-rendered; unknown slugs are real 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name} in Dubai`,
    description: `${product.description} ${formatPrice(product)}. Free measurement & installation in Dubai.`.slice(0, 160),
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const related = relatedProducts(product);

  return (
    <main>
      <ProductJsonLd product={product} category={category} />

      <Container className="py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { name: "Collections", path: "/collections" },
            ...(category ? [{ name: category.name, path: `/collections/${category.slug}` }] : []),
            { name: product.name, path: `/products/${product.slug}` },
          ]}
        />

        <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <ProductGallery images={product.images} />
          <ProductInfo product={product} category={category} />
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-line bg-white py-10 sm:py-14">
          <Container>
            <h2 id="related-heading" className="font-serif text-2xl text-brand sm:text-3xl">
              You May Also Like
            </h2>
            <div className="mt-6">
              <ProductGrid products={related} />
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}

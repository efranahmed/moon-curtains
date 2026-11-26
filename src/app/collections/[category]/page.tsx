import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { categories, getCategory } from "@/data/categories";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

// Pre-render every category at build time (fast + crawlable).
// Unknown slugs return a real 404 instead of an empty 200 page (avoids "soft 404s").
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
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
  const category = getCategory(slug);
  if (!category) notFound();
  return <PagePlaceholder title={`${category.name} in Dubai`} step="Step 4" />;
}

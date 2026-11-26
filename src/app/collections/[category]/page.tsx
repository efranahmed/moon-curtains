import { PagePlaceholder } from "@/components/common/PagePlaceholder";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  return <PagePlaceholder title={`Category: ${category}`} step="Step 4" />;
}

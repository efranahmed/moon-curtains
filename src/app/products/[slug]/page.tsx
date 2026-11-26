import { PagePlaceholder } from "@/components/common/PagePlaceholder";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PagePlaceholder title={`Product: ${slug}`} step="Step 4" />;
}

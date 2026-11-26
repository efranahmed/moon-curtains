import { notFound } from "next/navigation";

// Product pages arrive in Step 4 (sample data + generateStaticParams + Product JSON-LD).
// Until then every product URL is a real 404, so Google never indexes empty pages.
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  await params;
  notFound();
}

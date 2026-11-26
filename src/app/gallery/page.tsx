import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Curtain Projects in Dubai",
  description: "See real Moon Curtains installations in Dubai villas, majlis, apartments and offices. Get inspired, then book your free measurement.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <PagePlaceholder title="Our Work" step="Step 5" />;
}

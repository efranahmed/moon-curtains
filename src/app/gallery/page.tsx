import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/common/PagePlaceholder";

export const metadata: Metadata = { title: "Our Work" };

export default function GalleryPage() {
  return <PagePlaceholder title="Our Work" step="Step 5" />;
}

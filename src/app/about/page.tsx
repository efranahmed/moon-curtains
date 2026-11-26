import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/common/PagePlaceholder";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return <PagePlaceholder title="About Us" step="Step 5" />;
}

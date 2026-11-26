import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/common/PagePlaceholder";

export const metadata: Metadata = { title: "Custom Curtains" };

export default function CustomPage() {
  return <PagePlaceholder title="Custom Curtains" step="Step 5" />;
}

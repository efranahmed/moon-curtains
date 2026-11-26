import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/common/PagePlaceholder";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return <PagePlaceholder title="FAQ" step="Step 5" />;
}

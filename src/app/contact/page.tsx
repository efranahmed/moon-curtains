import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/common/PagePlaceholder";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return <PagePlaceholder title="Contact Us" step="Step 5" />;
}

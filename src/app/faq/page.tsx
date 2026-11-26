import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Curtain FAQs: Prices, Measuring & Installation",
  description: "Answers about curtain prices, free measurement, delivery time, fabrics and installation in Dubai. Still unsure? Ask us anything on WhatsApp.",
  path: "/faq",
});

export default function FaqPage() {
  return <PagePlaceholder title="Curtain FAQs" step="Step 5" />;
}

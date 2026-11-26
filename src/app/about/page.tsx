import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Moon Curtains Dubai",
  description: "Moon Curtains is a curtain and blinds shop at Dragon Mart 1, Dubai, making made-to-measure curtains for homes, villas and offices across the UAE.",
  path: "/about",
});

export default function AboutPage() {
  return <PagePlaceholder title="About Moon Curtains" step="Step 5" />;
}

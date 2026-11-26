import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Custom Made Curtains in Dubai",
  description: "Tailor-made curtains for any window in Dubai: premium fabrics, free home measurement and professional installation by Moon Curtains.",
  path: "/custom",
});

export default function CustomPage() {
  return <PagePlaceholder title="Custom Made Curtains" step="Step 5" />;
}

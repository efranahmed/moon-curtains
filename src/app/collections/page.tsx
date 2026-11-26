import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Curtain Collections in Dubai",
  description: "Browse wave, sheer, blackout, classic, majlis and pinch pleat curtains plus vertical blinds, all made to measure in Dubai with free home measurement.",
  path: "/collections",
});

export default function CollectionsPage() {
  return <PagePlaceholder title="Curtain Collections" step="Step 4" />;
}

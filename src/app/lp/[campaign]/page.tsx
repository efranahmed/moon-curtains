import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ campaign: string }> };

// Ad landing pages: built for TikTok/Instagram/Facebook traffic, kept OUT of Google
// (noindex) because they repeat home page content.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { campaign } = await params;
  return pageMetadata({
    title: "Special Offer on Curtains in Dubai",
    description: "Limited-time offer from Moon Curtains Dubai. Book your free home measurement on WhatsApp today.",
    path: `/lp/${campaign}`,
    noIndex: true,
  });
}

export default async function CampaignLandingPage({ params }: Props) {
  const { campaign } = await params;
  return <PagePlaceholder title={`Campaign: ${campaign}`} step="Step 5" />;
}

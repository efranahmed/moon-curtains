import { PagePlaceholder } from "@/components/common/PagePlaceholder";

export default async function CampaignLandingPage({ params }: { params: Promise<{ campaign: string }> }) {
  const { campaign } = await params;
  return <PagePlaceholder title={`Campaign: ${campaign}`} step="Step 5" />;
}

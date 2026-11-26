import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Moon Curtains collects and uses your contact details when you message us on WhatsApp or send an enquiry through our website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <PagePlaceholder title="Privacy Policy" step="Step 7" />;
}

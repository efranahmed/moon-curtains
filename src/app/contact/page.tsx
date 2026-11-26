import { PagePlaceholder } from "@/components/common/PagePlaceholder";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us: Curtain Shop in Dragon Mart Dubai",
  description: `Visit our showroom at Dragon Mart 1, International City, or WhatsApp ${siteConfig.contact.phone} to book a free curtain measurement in Dubai.`,
  path: "/contact",
});

export default function ContactPage() {
  return <PagePlaceholder title="Contact Moon Curtains" step="Step 5" />;
}

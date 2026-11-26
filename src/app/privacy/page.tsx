import Link from "next/link";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Moon Curtains collects and uses your contact details when you message us on WhatsApp, call us or browse our website, and the choices you have.",
  path: "/privacy",
});

// TODO (owner): have this reviewed by a UAE legal advisor before launch. Update the
// "Last updated" date whenever tracking tools or data handling change.
const LAST_UPDATED = "26 November 2026";

export default function PrivacyPage() {
  const { contact } = siteConfig;

  return (
    <main>
      <PageHeader
        breadcrumbs={[{ name: "Privacy Policy", path: "/privacy" }]}
        title="Privacy Policy"
        text={`Last updated: ${LAST_UPDATED}`}
      />

      <Container className="max-w-3xl py-10 sm:py-14">
        <div className="space-y-8 leading-relaxed text-ink [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-brand [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-1.5">
          <section>
            <h2>Who we are</h2>
            <p>
              {siteConfig.name} is a curtain and blinds shop located at {contact.address}. This policy explains what
              information we collect when you use this website or contact us, and how we use it.
            </p>
          </section>

          <section>
            <h2>Information we collect</h2>
            <ul>
              <li>
                <strong>When you contact us on WhatsApp or by phone:</strong> your name, phone number and the details
                you share with us (for example your area, window sizes, photos and the products you are interested
                in).
              </li>
              <li>
                <strong>The enquiry form:</strong> the form on our Contact page does not send or store anything on
                our website. It only opens WhatsApp with your answers filled in, and you decide whether to send the
                message.
              </li>
              <li>
                <strong>Website usage:</strong> like most websites, we may collect anonymous information such as the
                pages you visit, the device you use and how you found us, through cookies and similar tools (see
                below).
              </li>
            </ul>
          </section>

          <section>
            <h2>How we use your information</h2>
            <ul>
              <li>To reply to your enquiries, share prices and book your free home measurement.</li>
              <li>To measure, make, deliver and install your order, and to provide after-sales support.</li>
              <li>To understand which pages and adverts work best so we can improve our website and marketing.</li>
            </ul>
            <p>We do not sell your personal information.</p>
          </section>

          <section>
            <h2>Cookies and third-party services</h2>
            <p>This website uses services from other companies that may set cookies or collect data:</p>
            <ul>
              <li>
                <strong>Google Maps</strong>: the embedded map showing our showroom location.
              </li>
              <li>
                <strong>WhatsApp (Meta)</strong>: when you tap a WhatsApp button, your conversation is handled by
                WhatsApp under its own privacy policy.
              </li>
              <li>
                <strong>Advertising and analytics tools</strong> such as the Meta Pixel, TikTok Pixel and Google
                Analytics, which help us measure visits and the results of our adverts on Facebook, Instagram and
                TikTok.
              </li>
            </ul>
            <p>
              You can block or delete cookies in your browser settings. Blocking cookies will not stop the website
              or WhatsApp buttons from working.
            </p>
          </section>

          <section>
            <h2>Sharing your information</h2>
            <p>
              We only share your details with people who help us complete your order (for example our installation
              team) or when required by law. The third-party services listed above process data according to their
              own privacy policies.
            </p>
          </section>

          <section>
            <h2>How long we keep it</h2>
            <p>
              We keep your contact and order details only as long as needed to complete your order, provide
              after-sales support and meet legal and accounting requirements in the UAE.
            </p>
          </section>

          <section>
            <h2>Your rights</h2>
            <p>
              In line with UAE data protection law, you can ask us to access, correct or delete the personal
              information we hold about you, or to stop using it for marketing. Just message us and we will respond
              as soon as possible.
            </p>
          </section>

          <section>
            <h2>Contact us</h2>
            <p>
              For any privacy question or request, contact us on{" "}
              <a
                href={whatsappLink(`Hi ${siteConfig.name}, I have a privacy request.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-accent-dark underline"
              >
                WhatsApp ({contact.phone})
              </a>{" "}
              or visit us at {contact.address}.
            </p>
            <p>
              Back to the{" "}
              <Link href="/" className="font-semibold text-brand-accent-dark underline">
                home page
              </Link>
              .
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}

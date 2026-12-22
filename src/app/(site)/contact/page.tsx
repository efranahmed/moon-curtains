import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { getCategories } from "@/lib/catalog";
import { getSiteSettings } from "@/lib/content";
import { Showroom } from "@/components/sections/home/Showroom";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = pageMetadata({
  title: "Contact Us: Curtain Shop in Dragon Mart Dubai",
  description: `Visit our showroom at Dragon Mart 1, International City, or WhatsApp ${siteConfig.contact.phone} to book a free curtain measurement in Dubai.`,
  path: "/contact",
});

export default async function ContactPage() {
  const [categories, settings] = await Promise.all([getCategories(), getSiteSettings()]);
  const { contact } = siteConfig;

  const methods = [
    {
      Icon: WhatsAppIcon,
      title: "WhatsApp",
      text: "Fastest reply. Send photos of your windows.",
      action: contact.phone,
      href: whatsappLink(siteConfig.defaultWhatsAppMessage),
      external: true,
      accent: "bg-whatsapp text-white",
    },
    {
      Icon: PhoneIcon,
      title: "Call us",
      text: settings.hours,
      action: contact.phone,
      href: phoneLink(),
      external: false,
      accent: "bg-brand text-white",
    },
    {
      Icon: MapPinIcon,
      title: "Visit the showroom",
      text: contact.address,
      action: "Get directions",
      href: contact.directionsUrl,
      external: true,
      accent: "bg-brand-accent text-brand-dark",
    },
  ];

  return (
    <main>
      <PageHeader
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="We're Here to Help"
        title="Contact Moon Curtains"
        text="Book a free home measurement, ask for prices or visit our showroom at Dragon Mart 1. Most enquiries get a reply on WhatsApp within minutes."
      />

      <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <section aria-labelledby="ways-heading">
          <h2 id="ways-heading" className="font-serif text-2xl text-brand sm:text-3xl">
            Ways to reach us
          </h2>
          <ul className="mt-5 space-y-3">
            {methods.map(({ Icon, title, text, action, href, external, accent }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-brand"
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${accent}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-brand">{title}</span>
                    <span className="block text-sm text-muted">{text}</span>
                    <span className="mt-1 block text-sm font-semibold text-brand-accent-dark">{action}</span>
                  </span>
                  <ChevronRightIcon className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="enquiry-heading" className="rounded-2xl border border-line bg-white p-5 sm:p-8">
          <h2 id="enquiry-heading" className="font-serif text-2xl text-brand sm:text-3xl">
            Book a free measurement
          </h2>
          <p className="mt-2 text-sm text-muted">
            Tell us a little about your windows and we&apos;ll arrange a visit at a time that suits you.
          </p>
          <div className="mt-6">
            <EnquiryForm styles={categories.map((c) => c.name)} />
          </div>
        </section>
      </Container>

      <div className="border-t border-line bg-white">
        <Showroom />
      </div>
    </main>
  );
}

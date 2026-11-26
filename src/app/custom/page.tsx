import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { faqGroups } from "@/data/faq";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = pageMetadata({
  title: "Custom Made Curtains in Dubai",
  description:
    "Tailor-made curtains for any window in Dubai: choose the heading style, fabric and lining. Free home measurement, premium fabrics and professional installation.",
  path: "/custom",
});

// Heading styles link to their category page when we have one (internal links for SEO).
const headings = [
  { name: "Wave / Ripple Fold", text: "Even, modern waves on a ceiling track. Clean and contemporary.", image: "/images/categories/wave-curtains.webp", href: "/collections/wave-curtains" },
  { name: "Pinch Pleat", text: "Tailored triple pleats with a full, structured drape. Timeless.", image: "/images/categories/pinch-pleat-curtains.webp", href: "/collections/pinch-pleat-curtains" },
  { name: "Swag & Valance", text: "Draped swags with fringe and tassels for a royal, traditional look.", image: "/images/categories/swag-valance-curtains.webp", href: "/collections/swag-valance-curtains" },
  { name: "Classic with Tiebacks", text: "Full drapes held open with matching tiebacks. Elegant and practical.", image: "/images/categories/classic-royal-curtains.webp", href: "/collections/classic-royal-curtains" },
];

const fabrics = [
  { name: "Blackout", text: "Blocks light and heat. Best for bedrooms and Dubai summers." },
  { name: "Dim-out", text: "Blocks most light with a soft glow. Great for living rooms and offices." },
  { name: "Sheer & voile", text: "Soft daylight and privacy. Perfect as a front layer." },
  { name: "Linen-look", text: "Natural texture for modern and minimal homes." },
  { name: "Velvet", text: "Rich, heavy and luxurious. Ideal for majlis and villas." },
  { name: "Jacquard & damask", text: "Woven patterns with a subtle sheen for classic interiors." },
];

// TODO: confirm which extras the shop offers (motorised tracks especially).
const extras = [
  "Ceiling tracks, bent tracks for curved and bay windows",
  "Decorative rods and finials",
  "Motorised tracks with remote or app control",
  "Blackout and thermal linings",
  "Tiebacks, tassels, trims and embroidery",
  "Double layers: sheer + blackout on one track",
];

export default function CustomPage() {
  const quickFaqs = faqGroups.find((g) => g.id === "measurement-installation")?.items.slice(0, 3) ?? [];

  return (
    <main>
      <PageHeader
        breadcrumbs={[{ name: "Custom Curtains", path: "/custom" }]}
        eyebrow="Made to Measure"
        title="Custom Made Curtains in Dubai"
        text="Every window is different. We measure your home for free, help you choose the style and fabric, then tailor and install curtains that fit perfectly."
      />

      {/* Heading styles */}
      <section aria-labelledby="styles-heading" className="py-12 sm:py-16">
        <Container>
          <SectionHeading
            id="styles-heading"
            eyebrow="Step 1"
            title="Choose Your Curtain Style"
            text="The heading is how the curtain hangs from the track or rod. It sets the whole look of the room."
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {headings.map((h) => (
              <li key={h.name}>
                <Link href={h.href} className="group block overflow-hidden rounded-2xl border border-line bg-white">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-line">
                    <Image
                      src={h.image}
                      alt={`${h.name} curtains made to measure in Dubai`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="block p-4">
                    <span className="block font-serif text-xl text-brand">{h.name}</span>
                    <span className="mt-1 block text-sm text-muted">{h.text}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent-dark">
                      See designs <ChevronRightIcon className="h-4 w-4" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Fabrics + extras */}
      <section aria-labelledby="fabrics-heading" className="bg-white py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading id="fabrics-heading" align="left" eyebrow="Step 2" title="Pick the Right Fabric" />
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {fabrics.map((f) => (
                <div key={f.name} className="rounded-2xl border border-line bg-surface p-4">
                  <dt className="font-semibold text-brand">{f.name}</dt>
                  <dd className="mt-1 text-sm text-muted">{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <SectionHeading id="extras-heading" align="left" eyebrow="Step 3" title="Add the Finishing Touches" />
            <ul className="mt-6 space-y-3">
              {extras.map((e) => (
                <li key={e} className="flex gap-3 rounded-2xl border border-line bg-surface p-4 text-ink">
                  <span aria-hidden className="font-bold text-brand-accent-dark">
                    ✓
                  </span>
                  {e}
                </li>
              ))}
            </ul>
            <ButtonLink
              href={whatsappLink(`Hi ${siteConfig.name}, I'd like custom curtains. Can you help me choose?`)}
              variant="whatsapp"
              external
              className="mt-6"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Get Expert Advice on WhatsApp
            </ButtonLink>
          </div>
        </Container>
      </section>

      <HowItWorks />

      {/* Short FAQ with link to the full page */}
      <section aria-labelledby="custom-faq-heading" className="py-12 sm:py-16">
        <Container className="max-w-3xl">
          <SectionHeading id="custom-faq-heading" eyebrow="Good to Know" title="Common Questions" />
          <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
            {quickFaqs.map((item) => (
              <details key={item.q} className="group px-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-brand">
                  <h3 className="text-base">{item.q}</h3>
                  <span aria-hidden className="text-xl text-brand-accent-dark transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-5 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-4 text-center">
            <Link href="/faq" className="text-sm font-semibold text-brand-accent-dark hover:underline">
              See all FAQs →
            </Link>
          </p>
        </Container>
      </section>

      <FinalCTA />
    </main>
  );
}

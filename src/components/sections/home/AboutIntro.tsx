import Image from "next/image";
import { siteConfig } from "@/config/site";
import { visibleStats } from "@/data/stats";
import { CountUp } from "@/components/motion/CountUp";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Intro: photo with a "Free Home Measurement" badge, short story, checklist, numbers, two actions.
const points = [
  "Free consultation and home measurement anywhere in Dubai",
  "Custom designs and fabrics for every window",
  "Neat, professional installation by our own team",
  "Motorized systems for smart homes and offices",
];

export function AboutIntro() {
  const stats = visibleStats();

  return (
    <section aria-labelledby="about-intro-heading" className="py-14 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="fade" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-line sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src="/images/gallery/classic-cream-curtains-majlis.webp"
              alt="Cream jacquard curtains with sheer installed by Moon Curtains in a Dubai majlis"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 bg-brand px-5 py-4 text-white shadow-lg sm:left-8">
            <span className="block font-serif text-2xl text-brand-accent">Free</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.2em]">Home Measurement</span>
          </div>
        </div>

        <div data-reveal="fade-up" data-delay="2" className="pt-4 lg:pt-0">
          <SectionHeading
            id="about-intro-heading"
            align="left"
            eyebrow={`About ${siteConfig.name}`}
            title="Curtain & Blinds Experts in Dubai"
            text="From our showroom at Dragon Mart 1 we design, supply and install made-to-measure curtains and blinds for apartments, villas, majlis and offices across Dubai."
          />

          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-ink">
                <span aria-hidden className="mt-0.5 font-bold text-brand-accent-dark">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>

          {stats.length > 0 && (
            <dl className="mt-7 flex gap-10 border-t border-line pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-4xl text-brand">
                    <CountUp value={s.value} />
                  </dd>
                  <dd className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink(siteConfig.defaultWhatsAppMessage)} variant="primary" external>
              <WhatsAppIcon className="h-4 w-4" />
              Get a Free Quote
            </ButtonLink>
            <ButtonLink href={phoneLink()} variant="outline">
              <PhoneIcon className="h-4 w-4" />
              {siteConfig.contact.phone}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

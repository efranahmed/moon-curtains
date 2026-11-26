import Image from "next/image";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { Showroom } from "@/components/sections/home/Showroom";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CurtainIcon, RulerIcon, StoreIcon, WhatsAppIcon, ZoomInIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = pageMetadata({
  title: "About Moon Curtains Dubai",
  description:
    "Moon Curtains is a curtain and blinds showroom at Dragon Mart 1, Dubai, designing, tailoring and installing made-to-measure curtains for homes, villas and offices.",
  path: "/about",
});

// TODO (owner): replace the dummy story with the real one (founder, year started,
// experience, team). No invented numbers: add stats only when they are true.
const values = [
  {
    Icon: RulerIcon,
    title: "Made to measure",
    text: "Every curtain is cut and tailored for your exact windows, never one-size-fits-all.",
  },
  {
    Icon: ZoomInIcon,
    title: "Real work, no stock photos",
    text: "What you see on our website are our own installations in homes across Dubai.",
  },
  {
    Icon: CurtainIcon,
    title: "Clear, honest pricing",
    text: "Starting prices on every design and a final quote after a free measurement. No surprises.",
  },
  {
    Icon: StoreIcon,
    title: "A showroom you can visit",
    text: "Touch the fabrics, compare colours in daylight and get advice face to face at Dragon Mart 1.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        breadcrumbs={[{ name: "About", path: "/about" }]}
        eyebrow={siteConfig.slogan}
        title="About Moon Curtains"
        text="A Dubai curtain showroom that designs, tailors and installs made-to-measure curtains and blinds for homes, villas, majlis and offices."
      />

      {/* Our story */}
      <section aria-labelledby="story-heading" className="py-12 sm:py-16">
        <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-line lg:aspect-[4/5]">
            <Image
              src="/images/gallery/classic-cream-curtains-majlis.webp"
              alt="Cream jacquard curtains with sheer installed by Moon Curtains in a Dubai majlis"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              id="story-heading"
              align="left"
              eyebrow="Our Story"
              title="Beautiful Windows, Made for Dubai Homes"
            />
            {/* TODO: dummy story. Replace with the owner's real story. */}
            <div className="mt-5 space-y-4 leading-relaxed text-ink">
              <p>
                Moon Curtains started with a simple idea: every home in Dubai deserves curtains that fit perfectly,
                look beautiful and stand up to the strong desert sun.
              </p>
              <p>
                From our showroom at Dragon Mart 1 we help families choose the right fabric, colour and style, then
                measure, tailor and install everything ourselves. From modern wave curtains in apartments to
                classic swags and grand drapes for villas and majlis, each project is made to measure.
              </p>
              <p>
                We keep things simple: a free home measurement, clear prices, quick replies on WhatsApp and a neat,
                professional installation.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink(siteConfig.defaultWhatsAppMessage)} variant="whatsapp" external>
                <WhatsAppIcon className="h-5 w-5" />
                Book a Free Measurement
              </ButtonLink>
              <ButtonLink href="/gallery" variant="outline">
                See Our Work
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="bg-white py-12 sm:py-16">
        <Container>
          <SectionHeading id="values-heading" eyebrow="What We Believe" title="Why Dubai Homes Choose Us" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-line bg-surface p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-brand-accent">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-serif text-xl text-brand">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <HowItWorks />
      <Showroom />
      <FinalCTA />
    </main>
  );
}

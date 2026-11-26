import Image from "next/image";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

// The banner already contains the logo + slogan, so it is shown uncropped at its
// natural ratio (1600x595) and the text card overlaps its bottom edge (the water).
// TODO: when real room photos arrive, consider a full-bleed photo hero instead.
const banner = {
  src: "/images/hero/moon-curtains-banner.webp",
  alt: "Moon Curtains logo over the Dubai skyline at sunset, framed by open curtains",
  width: 1600,
  height: 595,
};

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative">
      <Image
        src={banner.src}
        alt={banner.alt}
        width={banner.width}
        height={banner.height}
        priority
        sizes="100vw"
        className="h-auto w-full"
      />

      <Container className="relative -mt-6 sm:-mt-12 lg:-mt-28">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white px-5 py-8 text-center shadow-[0_10px_40px_rgba(7,35,63,0.12)] sm:px-10 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-accent-dark">
            Dubai Curtain Showroom
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-serif text-[28px] leading-tight text-brand sm:text-4xl lg:text-5xl"
          >
            {siteConfig.tagline}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Blackout, sheer and motorized curtains tailored to your windows, with free home measurement
            and professional installation.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <ButtonLink href={whatsappLink(siteConfig.defaultWhatsAppMessage)} variant="whatsapp" external>
              <WhatsAppIcon className="h-5 w-5" />
              Book a Free Measurement
            </ButtonLink>
            <ButtonLink href="/collections" variant="outline">
              Browse Designs
              <ChevronRightIcon className="h-5 w-5" />
            </ButtonLink>
          </div>

          <p className="mt-5 text-sm text-muted">Quick replies on WhatsApp · Visit our showroom in Dubai</p>
        </div>
      </Container>
    </section>
  );
}

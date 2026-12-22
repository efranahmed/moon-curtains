import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getOffer } from "@/lib/content";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icons";

// "Get a FREE Home Measurement" band over a photo, with the phone number as an alternative.
export async function MeasureCTA() {
  const offer = await getOffer();

  return (
    <section aria-labelledby="measure-heading" className="relative isolate overflow-hidden py-16 text-center text-white sm:py-24">
      <Image
        src="/images/gallery/beige-curtains-sheer-living.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-brand-dark/85" />
      <Container className="max-w-3xl">
        <div data-reveal="fade-up">
        {offer && (
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-accent">{offer.badge}</p>
        )}
        <h2 id="measure-heading" className="mt-3 font-serif text-3xl leading-tight sm:text-5xl">
          Get a FREE Home Measurement
        </h2>
        <span aria-hidden className="mx-auto mt-5 block h-px w-12 bg-brand-accent" />
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          Our specialist visits your home, measures every window and brings fabric samples so you can choose with
          confidence. No cost and no obligation.
        </p>
        <div className="mt-8">
          <ButtonLink href={whatsappLink(siteConfig.defaultWhatsAppMessage)} variant="light" external>
            <WhatsAppIcon className="h-4 w-4" />
            Book Free Measurement
          </ButtonLink>
        </div>
        <p className="mt-4 text-sm text-white/70">
          or call{" "}
          <a href={phoneLink()} className="font-semibold text-white underline-offset-4 hover:underline">
            {siteConfig.contact.phone}
          </a>
        </p>
        </div>
      </Container>
    </section>
  );
}

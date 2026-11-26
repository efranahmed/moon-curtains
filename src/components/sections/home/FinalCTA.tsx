import Image from "next/image";
import { siteConfig } from "@/config/site";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

// Last push before the footer: big photo card with WhatsApp + Call.
export function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-heading" className="pb-4 pt-8 sm:pt-12">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
          <Image
            src="/images/gallery/villa-sheer-wave.webp"
            alt="Floor-to-ceiling sheer wave curtains in a bright Dubai villa"
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="-z-20 object-cover"
          />
          <span aria-hidden className="absolute inset-0 -z-10 bg-brand/85" />

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-accent">{siteConfig.slogan}</p>
          <h2 id="final-cta-heading" className="mx-auto mt-3 max-w-2xl font-serif text-3xl leading-tight text-white sm:text-5xl">
            Ready to Transform Your Windows?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Send us a photo of your window on WhatsApp. We&apos;ll suggest styles, share prices and book your free
            home measurement.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <ButtonLink href={whatsappLink(siteConfig.defaultWhatsAppMessage)} variant="whatsapp" external>
              <WhatsAppIcon className="h-5 w-5" />
              Book a Free Measurement
            </ButtonLink>
            <ButtonLink href={phoneLink()} variant="outline-light">
              <PhoneIcon className="h-5 w-5" />
              Call {siteConfig.contact.phone}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

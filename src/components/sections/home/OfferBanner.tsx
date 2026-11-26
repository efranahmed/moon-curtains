import { visibleOffer } from "@/data/offer";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icons";

// Gold promo band. Renders nothing when there is no (real) offer; see src/data/offer.ts.
export function OfferBanner() {
  const offer = visibleOffer();
  if (!offer) return null;

  return (
    <section aria-labelledby="offer-heading" className="py-6 sm:py-10">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-accent-light via-brand-accent to-brand-accent-dark px-5 py-8 text-center sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-10 lg:text-left">
          {/* Decorative crescent echoing the logo */}
          <span
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border-[18px] border-white/15"
          />
          <div className="relative">
            <span className="inline-block rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent-light">
              {offer.badge}
            </span>
            <h2 id="offer-heading" className="mt-3 font-serif text-2xl leading-tight text-brand-dark sm:text-3xl">
              {offer.title}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-brand-dark/80 sm:text-base lg:mx-0">{offer.text}</p>
            {offer.validUntil && (
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-brand-dark/70">{offer.validUntil}</p>
            )}
          </div>
          <div className="relative mt-6 shrink-0 lg:mt-0">
            <ButtonLink href={whatsappLink(offer.whatsappMessage)} variant="primary" external>
              <WhatsAppIcon className="h-5 w-5" />
              Claim This Offer
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

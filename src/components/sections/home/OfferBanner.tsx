import { getOffer } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icons";

// Promo band: navy with a thin gold frame (premium, no gradients).
// Renders nothing when there is no (real) offer; see src/lib/content.ts.
export async function OfferBanner() {
  const offer = await getOffer();
  if (!offer) return null;

  return (
    <section aria-labelledby="offer-heading" className="py-6 sm:py-10">
      <Container>
        <div className="bg-brand-dark p-1.5">
          <div className="border border-brand-accent/50 px-5 py-8 text-center sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-10 lg:text-left">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-accent">{offer.badge}</p>
              <h2 id="offer-heading" className="mt-3 font-serif text-2xl leading-tight text-white sm:text-3xl">
                {offer.title}
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-white/75 sm:text-base lg:mx-0">{offer.text}</p>
              {offer.validUntil && (
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-brand-accent-light">{offer.validUntil}</p>
              )}
            </div>
            <div className="mt-6 shrink-0 lg:mt-0">
              <ButtonLink href={whatsappLink(offer.whatsappMessage)} variant="light" external>
                <WhatsAppIcon className="h-4 w-4" />
                Claim This Offer
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

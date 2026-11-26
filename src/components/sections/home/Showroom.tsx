import { siteConfig } from "@/config/site";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ClockIcon, MapPinIcon, PhoneIcon, StoreIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// "Visit our showroom": address, hours, directions + an embedded Google Map.
// The map iframe needs no API key and is lazy-loaded so it never slows the first screen.
export function Showroom() {
  const { contact } = siteConfig;
  const { lat, lng } = contact.coordinates;
  const mapEmbedUrl = `https://www.google.com/maps?q=${lat},${lng}&z=16&hl=en&output=embed`;

  const details = [
    { Icon: MapPinIcon, label: "Address", value: contact.address },
    { Icon: ClockIcon, label: "Opening hours", value: contact.hours },
    { Icon: PhoneIcon, label: "Call or WhatsApp", value: contact.phone, href: phoneLink() },
  ];

  return (
    <section aria-labelledby="showroom-heading" className="py-12 sm:py-16">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading
            id="showroom-heading"
            align="left"
            eyebrow="Visit Our Showroom"
            title="See & Touch the Fabrics at Dragon Mart 1"
            text="Colours and textures look different in real life. Visit us to compare fabrics, get expert advice and book your free measurement on the spot."
          />

          {/* Valid <dl>: each <div> holds only a <dt> + <dd>; the icon sits inside the <dt>. */}
          <dl className="mt-6 space-y-4">
            {details.map(({ Icon, label, value, href }) => (
              <div key={label} className="relative min-h-11 pl-15">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-brand/5 text-brand-accent-dark"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  {label}
                </dt>
                <dd className="mt-0.5 font-medium text-brand">
                  {href ? (
                    <a href={href} className="hover:text-brand-accent-dark">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={contact.directionsUrl} variant="primary" external>
              <MapPinIcon className="h-5 w-5" />
              Get Directions
            </ButtonLink>
            <ButtonLink href={whatsappLink(siteConfig.defaultWhatsAppMessage)} variant="whatsapp" external>
              <WhatsAppIcon className="h-5 w-5" />
              Book a Free Measurement
            </ButtonLink>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-line bg-line shadow-[0_10px_40px_rgba(7,35,63,0.10)]">
          <iframe
            src={mapEmbedUrl}
            title={`Map showing ${siteConfig.name} at Dragon Mart 1, Dubai`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block aspect-[4/3] w-full border-0 lg:aspect-square"
          />
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand shadow-md hover:bg-surface"
          >
            <StoreIcon className="h-4 w-4 text-brand-accent-dark" />
            Open in Google Maps
          </a>
        </div>
      </Container>
    </section>
  );
}

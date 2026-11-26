import Image from "next/image";
import { siteConfig } from "@/config/site";
import { featuredGallery } from "@/data/gallery";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// "Our Work": real installs in a mosaic. Tall photos span 2 rows, wide photos span 2 columns.
// Mobile (2 cols): tall, tall / wide / wide / wide / CTA.
// Desktop (3 cols): tall | wide,wide  then  wide | tall + CTA  (rearranged with lg:order-*).
const desktopOrder = ["lg:order-1", "lg:order-5", "lg:order-2", "lg:order-3", "lg:order-4"];

export function ProjectGallery() {
  return (
    <section aria-labelledby="gallery-heading" className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          id="gallery-heading"
          eyebrow="Our Work"
          title="Real Homes. Real Installations."
          text="Every photo is a Moon Curtains project in the UAE. No stock images."
        />

        <ul className="mt-8 grid auto-rows-[150px] grid-cols-2 gap-3 sm:mt-10 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[220px] lg:grid-cols-3">
          {featuredGallery.map((item, i) => {
            const tall = item.height > item.width;
            return (
              <li
                key={item.src}
                className={`relative overflow-hidden rounded-2xl bg-line ${
                  tall ? "row-span-2" : "col-span-2"
                } ${desktopOrder[i] ?? ""}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={tall ? "(min-width: 1024px) 33vw, 50vw" : "(min-width: 1024px) 66vw, 100vw"}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-brand-dark/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm sm:bottom-3 sm:left-3 sm:text-xs">
                  {item.caption}
                </span>
              </li>
            );
          })}

          {/* CTA tile fills the last slot */}
          <li className="col-span-2 flex flex-col items-center justify-center rounded-2xl bg-brand p-6 text-center text-white lg:order-6">
            <p className="font-serif text-xl sm:text-2xl">Want this look at home?</p>
            <p className="mt-1 text-sm text-white/70">We measure for free, anywhere in Dubai.</p>
            <ButtonLink
              href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
              variant="whatsapp"
              external
              className="mt-4 min-h-11 px-5 py-2.5 text-sm"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Book a Free Measurement
            </ButtonLink>
          </li>
        </ul>

        <div className="mt-8 text-center">
          <ButtonLink href="/gallery" variant="outline">
            View Full Gallery
            <ChevronRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

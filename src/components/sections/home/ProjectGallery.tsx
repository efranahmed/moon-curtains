import { siteConfig } from "@/config/site";
import { featuredGallery } from "@/data/gallery";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGalleryGrid } from "./ProjectGalleryGrid";

// "Our Work": real installs in a zoomable mosaic (grid + lightbox live in ProjectGalleryGrid).
export function ProjectGallery() {
  return (
    <section aria-labelledby="gallery-heading" className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          id="gallery-heading"
          eyebrow="Our Work"
          title="Real Homes. Real Installations."
          text="Every photo is a Moon Curtains project in the UAE. No stock images. Tap any photo to zoom in."
        />

        <ProjectGalleryGrid items={featuredGallery}>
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
        </ProjectGalleryGrid>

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

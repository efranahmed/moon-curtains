import Link from "next/link";
import { getFeaturedGallery, getGallery } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGalleryGrid } from "./ProjectGalleryGrid";

// "Our Work": real installs in a zoomable mosaic (grid + lightbox live in ProjectGalleryGrid).
// The last tile links to the full gallery (navigation, not another booking CTA).
export async function ProjectGallery() {
  const [gallery, featuredGallery] = await Promise.all([getGallery(), getFeaturedGallery()]);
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
          <li className="col-span-2 lg:order-6">
            <Link
              href="/gallery"
              className="group flex h-full flex-col items-center justify-center rounded-2xl border border-brand/15 bg-white p-6 text-center transition-colors hover:border-brand"
            >
              <span className="font-serif text-3xl text-brand">{gallery.length}+</span>
              <span className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Projects in our gallery</span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.15em] text-brand-accent-dark">
                See all projects
                <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        </ProjectGalleryGrid>
      </Container>
    </section>
  );
}

import { getGallery } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = pageMetadata({
  title: "Our Curtain Projects in Dubai",
  description:
    "See real Moon Curtains installations in Dubai villas, majlis, apartments and offices. Get inspired, then book your free measurement.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const gallery = await getGallery();
  return (
    <main>
      <PageHeader
        breadcrumbs={[{ name: "Gallery", path: "/gallery" }]}
        eyebrow="Our Work"
        title="Curtain Projects Across Dubai"
        text={`${gallery.length} real installations by our team: wave, sheer, blackout, classic and majlis curtains, plus blinds. Tap any photo to zoom in.`}
      />
      <Container className="py-8 sm:py-12">
        <MasonryGallery items={gallery} />
      </Container>
      <FinalCTA />
    </main>
  );
}

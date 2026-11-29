import Image from "next/image";
import { gallery } from "@/data/gallery";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// "Trusted by homes & businesses": slow, endless strip of our real install photos.
// The list is rendered twice so the CSS marquee can loop seamlessly; the copy is aria-hidden.
// Stops for reduce-motion users (they can scroll the strip by hand).
export function TrustedStrip() {
  const photos = gallery.slice(0, 10);

  return (
    <section aria-labelledby="trusted-heading" className="overflow-hidden bg-white py-14 sm:py-20">
      <Container>
        <SectionHeading
          id="trusted-heading"
          eyebrow="Our Projects"
          title="Trusted by Homes & Businesses Across Dubai"
          text="Villas, apartments, majlis and offices: every photo is a real Moon Curtains installation."
        />
      </Container>

      <div data-reveal="fade" data-delay="2" className="mt-10 overflow-x-auto [scrollbar-width:none] motion-safe:overflow-hidden [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-3 motion-safe:animate-[marquee_60s_linear_infinite] hover:[animation-play-state:paused] sm:gap-4">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex gap-3 sm:gap-4">
              {photos.map((p) => (
                <li key={p.src} className="relative h-48 w-40 shrink-0 overflow-hidden rounded-md bg-line sm:h-64 sm:w-56">
                  <Image
                    src={p.src}
                    alt={copy === 0 ? p.alt : ""}
                    fill
                    sizes="224px"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

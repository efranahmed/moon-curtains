import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/data/rooms";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// "Shop by room". Mobile: horizontal swipe row with scroll-snap (no JS needed).
// Desktop: 4-column grid. Links prefill the room filter on /collections (Step 4).
export function ShopByRoom() {
  return (
    <section aria-labelledby="rooms-heading" className="bg-white py-12 sm:py-16">
      <Container>
        <SectionHeading
          id="rooms-heading"
          eyebrow="Shop by Room"
          title="Curtains for Every Space"
          text="Every room needs different light and privacy. Start with yours."
        />
      </Container>

      {/* Full-bleed on mobile so cards can swipe edge to edge; contained grid on lg */}
      <div className="mx-auto mt-8 max-w-7xl lg:px-8">
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none] sm:px-6 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {rooms.map((room) => (
            <li key={room.slug} className="w-[72%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <Link
                href={`/collections?room=${room.slug}`}
                className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
              >
                <span className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-line">
                  <Image
                    src={room.image}
                    alt={`Curtains for a ${room.name.toLowerCase()} in Dubai by Moon Curtains`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 72vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="mt-3 flex items-start justify-between gap-2">
                  <span>
                    <span className="block font-serif text-xl text-brand">{room.name}</span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{room.text}</span>
                  </span>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ChevronRightIcon className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-2 px-4 text-center text-xs text-muted lg:hidden" aria-hidden>
          Swipe to see more →
        </p>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/lib/catalog";
import type { Category } from "@/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// "Our Services": 8 service cards (photo, name, short text, Read More) linking to category pages.
// Chosen to use categories with real install photos first.
const serviceSlugs = [
  "wave-curtains",
  "sheer-curtains",
  "blackout-sheer-curtains",
  "motorized-curtains",
  "classic-royal-curtains",
  "majlis-curtains",
  "roller-blinds",
  "vertical-blinds",
];

export async function Services() {
  const categories = await getCategories();
  const services = serviceSlugs.map((s) => categories.find((c) => c.slug === s)).filter((c): c is Category => Boolean(c));

  return (
    <section aria-labelledby="services-heading" className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow="Our Services"
          title="Curtains & Blinds for Every Window"
          text="Tailored, supplied and installed across Dubai. Choose a style to see designs."
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal="fade-up" data-delay={(i % 4) + 1}>
              <Link href={`/collections/${s.slug}`} className="group flex h-full flex-col overflow-hidden border border-line bg-white">
                <span className="relative block aspect-[4/5] overflow-hidden bg-line">
                  <Image
                    src={s.image}
                    alt={`${s.name} installed in a Dubai home by Moon Curtains`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-1 flex-col p-3 sm:p-5">
                  <span className="font-serif text-lg leading-snug text-brand sm:text-xl">{s.name}</span>
                  <span className="mt-1.5 hidden text-sm leading-snug text-muted sm:block">{s.description}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-accent-dark">
                    Read More <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ButtonLink href="/collections" variant="outline">
            View All Collections
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

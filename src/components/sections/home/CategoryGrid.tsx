import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// "Shop by style": photo cards linking to each category page.
// 2 columns on mobile (thumb-friendly), 4 on desktop.
export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-heading" className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          id="categories-heading"
          eyebrow="Shop by Style"
          title="Find the Perfect Curtains"
          text="Real installations from Dubai homes. Tap a style to see designs and fabrics."
        />

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/collections/${category.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              >
                <Image
                  src={category.image}
                  alt={`${category.name} installed in a Dubai home by Moon Curtains`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Dark gradient so the white text stays readable on any photo */}
                <span className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                  <span className="block font-serif text-lg leading-tight text-white sm:text-xl">{category.name}</span>
                  <span className="mt-1 hidden text-sm leading-snug text-white/80 sm:block">{category.description}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
                    Explore <ChevronRightIcon className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <ButtonLink href="/collections" variant="outline">
            View All Collections
            <ChevronRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

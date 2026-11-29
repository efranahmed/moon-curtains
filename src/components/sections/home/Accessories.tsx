import Image from "next/image";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Curtain accessories: tracks, rods, tiebacks, motors. TODO: owner to confirm the range + add product photos.
const items = [
  { title: "Tracks & Rods", text: "Ceiling, wall and bent tracks, plus decorative rods and finials." },
  { title: "Tiebacks & Tassels", text: "Fabric, leather and tassel tiebacks to frame your curtains." },
  { title: "Motors & Remotes", text: "Quiet curtain motors with remote, switch or smartphone control." },
  { title: "Linings & Trims", text: "Blackout and thermal linings, fringes, tassel trims and embroidery." },
];

export function Accessories() {
  return (
    <section aria-labelledby="accessories-heading" className="py-14 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="fade" className="relative aspect-[4/3] overflow-hidden rounded-xl bg-line lg:order-2">
          <Image
            src="/images/gallery/gold-swag-valance.webp"
            alt="Gold swag valance with tassel trim and matching curtain accessories"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading
            id="accessories-heading"
            align="left"
            eyebrow="Finishing Touches"
            title="Curtain Accessories"
            text="The right hardware and details make curtains look and work their best. We supply and fit everything."
          />
          <dl data-reveal="fade-up" data-delay="2" className="mt-6 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
            {items.map((i) => (
              <div key={i.title} className="bg-surface p-5">
                <dt className="font-semibold text-brand">{i.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{i.text}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink
            href={whatsappLink(`Hi ${siteConfig.name}, I'd like to ask about curtain accessories.`)}
            variant="primary"
            external
            className="mt-7"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Ask About Accessories
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

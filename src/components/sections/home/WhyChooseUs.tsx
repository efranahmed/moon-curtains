import { Container } from "@/components/ui/Container";
import { CurtainIcon, RulerIcon, StoreIcon, ToolsIcon } from "@/components/ui/Icons";

// Four reasons on a navy band. TODO: owner to confirm each claim.
const reasons = [
  { Icon: CurtainIcon, title: "Premium Fabrics", text: "Hundreds of blackout, sheer, linen, velvet and jacquard options." },
  { Icon: RulerIcon, title: "Made to Measure", text: "Every curtain and blind is cut to your exact window size." },
  { Icon: ToolsIcon, title: "Our Own Installers", text: "Trained technicians fit everything neatly and on time." },
  { Icon: StoreIcon, title: "Visit Our Showroom", text: "See and touch the fabrics at Dragon Mart 1 before you decide." },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="bg-brand py-14 text-white sm:py-20">
      <Container>
        <div data-reveal="fade-up" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-accent">Why Choose Us</p>
          <h2 id="why-heading" className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">
            Quality You Can See and Feel
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-px w-12 bg-brand-accent" />
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ Icon, title, text }, i) => (
            <li key={title} data-reveal="fade-up" data-delay={i + 1} className="bg-brand p-7 text-center">
              <Icon className="mx-auto h-8 w-8 text-brand-accent" />
              <h3 className="mt-4 font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

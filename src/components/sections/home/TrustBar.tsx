import { Container } from "@/components/ui/Container";
import { RulerIcon, ScissorsIcon, StoreIcon, ToolsIcon } from "@/components/ui/Icons";

// Short trust promises right under the hero: answers "why you?" in one glance.
// Premium style: thin gold line icons in a hairline grid (no bubbles, no card borders).
// TODO: confirm each promise with the owner (e.g. is installation free everywhere?).
const items = [
  { Icon: RulerIcon, title: "Free Measurement", text: "We visit your home anywhere in Dubai" },
  { Icon: ScissorsIcon, title: "Made to Measure", text: "Tailored to fit every window perfectly" },
  { Icon: ToolsIcon, title: "Expert Installation", text: "Neat, professional fitting by our team" },
  { Icon: StoreIcon, title: "Visit Our Showroom", text: "Touch the fabrics at Dragon Mart 1" },
];

export function TrustBar() {
  return (
    <section aria-label="Why choose Moon Curtains" className="py-10 sm:py-14">
      <Container>
        {/* gap-px over a line-coloured background draws 1px dividers between cells */}
        <ul className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
          {items.map(({ Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center bg-surface px-3 py-6 text-center sm:px-6 sm:py-8">
              <Icon className="h-7 w-7 text-brand-accent-dark" />
              <span className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand sm:text-sm">
                {title}
              </span>
              <span className="mt-1.5 text-xs leading-snug text-muted sm:text-sm">{text}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

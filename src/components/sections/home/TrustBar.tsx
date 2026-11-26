import { Container } from "@/components/ui/Container";
import { RulerIcon, ScissorsIcon, StoreIcon, ToolsIcon } from "@/components/ui/Icons";

// Short trust promises right under the hero: answers "why you?" in one glance.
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
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map(({ Icon, title, text }) => (
            <li
              key={title}
              className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-white px-3 py-5 text-center lg:flex-row lg:items-start lg:gap-4 lg:px-5 lg:text-left"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/5 text-brand-accent-dark">
                <Icon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-brand sm:text-base">{title}</span>
                <span className="mt-1 block text-xs leading-snug text-muted sm:text-sm">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

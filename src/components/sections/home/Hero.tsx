import { getOffer } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { RulerIcon, ToolsIcon } from "@/components/ui/Icons";
import { BillboardSlider, type BillboardSlide } from "./BillboardSlider";

// Hero: install photos turning like a tri-vision billboard behind a fixed message and two promise badges.
// No buttons here (owner request): the header "Get a Quote" and floating WhatsApp/Call buttons cover it.
// If an offer is active (Sanity "Current offer", see src/lib/content.ts) it is shown as the eyebrow.
// TODO: when the owner confirms them, replace the badges with concrete promises
// (e.g. "X-Year Warranty", "Installed in X Days").
const slides: BillboardSlide[] = [
  { src: "/images/categories/classic-royal-curtains.webp", alt: "Champagne velvet curtains with tassel trim in a Dubai majlis", width: 1125, height: 1500 },
  { src: "/images/categories/blackout-sheer-curtains.webp", alt: "Beige blackout curtains with sheer in a tall Dubai room", width: 1126, height: 1500 },
  { src: "/images/categories/wave-curtains.webp", alt: "Ivory wave curtains on a ceiling track in a Dubai villa", width: 1126, height: 1500 },
];

const badges = [
  { Icon: RulerIcon, label: "Free Home", strong: "Measurement" },
  { Icon: ToolsIcon, label: "Professional", strong: "Installation" },
];

export async function Hero() {
  const offer = await getOffer();

  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-brand-dark">
      <BillboardSlider slides={slides} />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-brand-dark/20 lg:bg-gradient-to-r lg:from-brand-dark/90 lg:via-brand-dark/55 lg:to-transparent" />

      <Container className="flex min-h-[70svh] flex-col justify-end pb-12 pt-20 text-white sm:min-h-[520px] sm:pb-14 lg:justify-center lg:pb-20">
        <div className="max-w-xl">
          <p className="inline-block border border-brand-accent/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-brand-accent-light">
            {offer ? offer.title : "Dubai Curtain Showroom"}
          </p>
          <h1 id="hero-heading" className="mt-4 font-serif text-[36px] leading-[1.08] sm:text-5xl lg:text-6xl">
            Made-to-Measure Curtains &amp; Blinds in Dubai
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/80 sm:text-lg">
            Designed, tailored and installed by our own team, from a single window to a full villa.
          </p>

          <ul className="mt-6 grid max-w-sm grid-cols-2 gap-3">
            {badges.map(({ Icon, label, strong }) => (
              <li key={strong} className="flex items-center gap-2.5 border border-white/20 bg-white/5 px-3 py-2.5 backdrop-blur-sm">
                <Icon className="h-6 w-6 shrink-0 text-brand-accent" />
                <span className="text-xs leading-tight text-white/80">
                  {label}
                  <strong className="block text-sm font-semibold text-white">{strong}</strong>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

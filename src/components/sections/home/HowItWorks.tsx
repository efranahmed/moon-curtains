import { Container } from "@/components/ui/Container";

// 4-step process: shows ad visitors how easy buying is (no checkout, just chat).
// Premium style: large gold serif numerals with thin rules instead of icon bubbles.
// Mobile: stacked list. Desktop: one row of 4.
// TODO: confirm timings (e.g. "within 24 hours", "3–7 days") with the owner.
const steps = [
  { title: "Book a Free Consultation", text: "Message us on WhatsApp or call. We answer your questions and arrange a visit." },
  { title: "Choose Fabrics & Styles", text: "Compare samples at home or in our Dragon Mart 1 showroom with expert advice." },
  { title: "Precise Measurement", text: "We measure every window carefully, so the fit is perfect first time." },
  { title: "Tailored & Installed", text: "Your curtains and blinds are made to order and fitted neatly by our team." },
];

export function HowItWorks({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <section
      aria-labelledby="how-heading"
      className={`py-14 sm:py-20 ${dark ? "bg-brand text-white" : "bg-surface text-brand"}`}
    >
      <Container>
        <div data-reveal="fade-up" className="mx-auto max-w-2xl text-center">
          <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${dark ? "text-brand-accent" : "text-brand-accent-dark"}`}>
            How It Works
          </p>
          <h2 id="how-heading" className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">
            Beautiful Curtains in 4 Easy Steps
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-px w-12 bg-brand-accent" />
          <p className={`mt-4 text-base sm:text-lg ${dark ? "text-white/75" : "text-muted"}`}>
            No online checkout, no guesswork. We guide you all the way.
          </p>
        </div>

        <ol className="mx-auto mt-10 grid max-w-md gap-8 lg:mt-14 lg:max-w-none lg:grid-cols-4 lg:gap-10">
          {steps.map(({ title, text }, i) => (
            <li key={title} data-reveal="fade-up" data-delay={i + 1} className={`border-t pt-5 ${dark ? "border-white/15" : "border-line"}`}>
              <span className={`font-serif text-4xl leading-none ${dark ? "text-brand-accent" : "text-brand-accent-dark"}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-xl">{title}</h3>
              <p className={`mt-1.5 text-sm leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

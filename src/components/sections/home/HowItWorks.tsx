import { Container } from "@/components/ui/Container";

// 4-step process: shows ad visitors how easy buying is (no checkout, just chat).
// Premium style: large gold serif numerals with thin rules instead of icon bubbles.
// Mobile: stacked list. Desktop: one row of 4.
// TODO: confirm timings (e.g. "within 24 hours", "3–7 days") with the owner.
const steps = [
  { title: "Choose a Design", text: "Browse our styles online or visit the showroom at Dragon Mart 1." },
  { title: "Chat on WhatsApp", text: "Send us the design you like. We reply quickly with options and prices." },
  { title: "Free Measurement", text: "Our team visits your home and measures every window, at no cost." },
  { title: "Made & Installed", text: "Your curtains are tailored and professionally fitted, usually within 3–7 days." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="bg-brand py-14 text-white sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-accent">How It Works</p>
          <h2 id="how-heading" className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">
            Beautiful Curtains in 4 Easy Steps
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-px w-12 bg-brand-accent" />
          <p className="mt-4 text-base text-white/75 sm:text-lg">No online checkout, no guesswork. We guide you all the way.</p>
        </div>

        <ol className="mx-auto mt-10 grid max-w-md gap-8 lg:mt-14 lg:max-w-none lg:grid-cols-4 lg:gap-10">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="border-t border-white/15 pt-5">
              <span className="font-serif text-4xl leading-none text-brand-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-xl">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

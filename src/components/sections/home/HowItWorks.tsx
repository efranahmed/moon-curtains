import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CurtainIcon, RulerIcon, ToolsIcon, WhatsAppIcon } from "@/components/ui/Icons";

// 4-step process: shows ad visitors how easy buying is (no checkout, just chat).
// Mobile: vertical timeline. Desktop: one row with a connecting line.
// TODO: confirm timings (e.g. "within 24 hours", "3–7 days") with the owner.
const steps = [
  { Icon: CurtainIcon, title: "Choose a Design", text: "Browse our styles online or visit the showroom at Dragon Mart 1." },
  { Icon: WhatsAppIcon, title: "Chat on WhatsApp", text: "Send us the design you like. We reply quickly with options and prices." },
  { Icon: RulerIcon, title: "Free Measurement", text: "Our team visits your home and measures every window, at no cost." },
  { Icon: ToolsIcon, title: "Made & Installed", text: "Your curtains are tailored and professionally fitted, usually within 3–7 days." },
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
          <p className="mt-3 text-base text-white/75 sm:text-lg">No online checkout, no guesswork. We guide you all the way.</p>
        </div>

        <ol className="relative mx-auto mt-10 max-w-md space-y-8 lg:mt-14 lg:grid lg:max-w-none lg:grid-cols-4 lg:gap-8 lg:space-y-0">
          {/* Connecting line: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-white/15 lg:hidden" />
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-white/15 lg:block" />

          {steps.map(({ Icon, title, text }, i) => (
            <li key={title} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-accent/60 bg-brand-dark text-brand-accent lg:h-14 lg:w-14">
                <Icon className="h-6 w-6" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-accent text-[11px] font-bold text-brand-dark">
                  {i + 1}
                </span>
              </span>
              <div className="pt-1 lg:pt-0">
                <h3 className="font-serif text-xl">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <ButtonLink href={whatsappLink(siteConfig.defaultWhatsAppMessage)} variant="whatsapp" external>
            <WhatsAppIcon className="h-5 w-5" />
            Start with Step 2: Chat Now
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

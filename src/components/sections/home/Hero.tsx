import { preload } from "react-dom";
import { siteConfig } from "@/config/site";
import { HeroVideo } from "./HeroVideo";

// Video hero (portrait 4:5 clip, ~0.6 MB). Starts as the curtains begin to open (no static intro).
// Mobile: video fills the first screen, heading overlaid at the bottom.
// Desktop: split layout, heading left, framed video right (the clip is portrait and
// low-res, so it is never stretched full-width where it would look blurry).
// TODO: a higher-resolution original (not sent via WhatsApp) would look sharper.
const video = {
  webm: "/videos/red-wave-curtains-opening-dubai-v2.webm",
  mp4: "/videos/red-wave-curtains-opening-dubai-v2.mp4",
  poster: "/images/hero/red-wave-curtains-poster-v2.webp",
  label: "Red wave curtains opening in a bright Dubai home, installed by Moon Curtains",
};

export function Hero() {
  // The poster is the first thing painted (LCP): fetch it early.
  preload(video.poster, { as: "image", fetchPriority: "high" });

  return (
    <section aria-labelledby="hero-heading" className="relative bg-surface">
      {/* Not <Container>: on mobile the video must run edge to edge (no side padding). */}
      <div className="mx-auto w-full max-w-7xl lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:px-8 lg:py-14">
        {/* Video */}
        <div className="relative lg:order-2">
          <div className="relative aspect-[4/5] max-h-[78vh] w-full overflow-hidden lg:max-h-[80vh]">
            <HeroVideo webm={video.webm} mp4={video.mp4} poster={video.poster} label={video.label} />
            {/* Mobile: dark gradient so the overlaid heading stays readable */}
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/25 to-transparent lg:hidden" />
          </div>
          {/* Desktop: thin offset gold frame */}
          <span aria-hidden className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full border border-brand-accent/60 lg:block" />
        </div>

        {/* Text: overlaid on the video on mobile, beside it on desktop */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-8 text-white sm:px-8 lg:static lg:order-1 lg:p-0 lg:text-brand">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-accent-light lg:text-brand-accent-dark">
            Dubai Curtain Showroom
          </p>
          <h1 id="hero-heading" className="mt-3 font-serif text-[34px] leading-[1.1] sm:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>
          <span aria-hidden className="mt-5 block h-px w-12 bg-brand-accent" />
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/85 sm:text-lg lg:text-muted">
            Blackout, sheer and motorized curtains tailored to your windows, with free home measurement and
            professional installation.
          </p>
        </div>
      </div>
    </section>
  );
}

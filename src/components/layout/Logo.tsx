import Image from "next/image";
import Link from "next/link";

// Horizontal logo: moon + curtain icon (image) with the wordmark set in Cinzel,
// matching the official logo. Horizontal fits a slim mobile header far better
// than the square original (public/images/brand/logo-full.png).
// `light` = for dark backgrounds (footer): white curtains + white text.
export function Logo({ light = false, priority = false }: { light?: boolean; priority?: boolean }) {
  // Accessible name comes from the visible text ("MOON Curtains") + sr-only "home",
  // so screen readers announce exactly what sighted users see.
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2">
      <Image
        src={light ? "/images/brand/logo-icon-light.png" : "/images/brand/logo-icon.png"}
        alt=""
        width={204}
        height={192}
        priority={priority}
        className="h-10 w-auto sm:h-11"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[22px] font-bold tracking-[0.06em] sm:text-2xl ${light ? "text-white" : "text-brand"}`}
        >
          MOON
        </span>{" "}
        <span
          className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.32em] ${light ? "text-brand-accent-light" : "text-brand"}`}
        >
          Curtains
        </span>
      </span>
      <span className="sr-only"> home</span>
    </Link>
  );
}

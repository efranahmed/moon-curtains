import Link from "next/link";
import { siteConfig } from "@/config/site";
import { MoonIcon } from "@/components/ui/Icons";

// TODO: replace the text wordmark with the real logo once it is added to
// public/images/brand/ (use next/image with priority).
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label={`${siteConfig.name} home`} className="flex items-center gap-2">
      <MoonIcon className="h-7 w-7 text-brand-accent" />
      <span className="leading-none">
        <span
          className={`block whitespace-nowrap font-serif text-lg font-semibold tracking-wide sm:text-xl ${light ? "text-white" : "text-brand"}`}
        >
          Moon Curtains
        </span>
        <span className={`block text-[10px] uppercase tracking-[0.25em] ${light ? "text-white/70" : "text-muted"}`}>
          Dubai
        </span>
      </span>
    </Link>
  );
}

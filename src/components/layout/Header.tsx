import Link from "next/link";
import { hasChildren, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getSiteSettings } from "@/lib/content";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { buttonBase } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

// Sticky header. Top bar: announcement + "Get a Quote".
// Desktop (lg+): Home · About · Curtains ▾ · Blinds ▾ · Contact · phone · [Get A Quote].
// Dropdowns are CSS-only: open on hover and on keyboard focus (focus-within).
// Mobile: logo + hamburger (MobileMenu with accordion submenus).
export async function Header() {
  const { announcement } = await getSiteSettings();
  const quote = whatsappLink(siteConfig.defaultWhatsAppMessage);

  return (
    <header className="sticky top-0 z-40">
      <div className="flex items-center justify-center gap-3 bg-brand-dark px-4 py-1.5 text-[11px] font-medium tracking-wide text-white sm:text-xs">
        <span>{announcement}</span>
        <a
          href={quote}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 rounded-sm bg-brand-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-dark sm:inline-block"
        >
          Get a Quote →
        </a>
      </div>

      <div className="border-b border-line bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Logo priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {mainNav.map((item) =>
                hasChildren(item) ? (
                  <li key={item.label} className="group relative">
                    <button
                      type="button"
                      aria-haspopup="true"
                      className="flex items-center gap-1 py-6 text-sm font-medium text-ink transition-colors hover:text-brand-accent-dark group-focus-within:text-brand-accent-dark"
                    >
                      {item.label}
                      <ChevronRightIcon className="h-3.5 w-3.5 rotate-90 transition-transform group-hover:-rotate-90" />
                    </button>
                    <ul className="invisible absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 border border-line bg-white py-2 opacity-0 shadow-[0_12px_30px_rgba(7,35,63,0.12)] transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block px-5 py-2.5 text-sm text-ink transition-colors hover:bg-surface hover:text-brand-accent-dark focus-visible:bg-surface"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm font-medium text-ink transition-colors hover:text-brand-accent-dark">
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={phoneLink()} className="hidden items-center gap-2 text-sm font-medium text-brand xl:flex">
              <PhoneIcon className="h-4 w-4" />
              {siteConfig.contact.phone}
            </a>
            {/* Wrapper controls visibility: buttonBase sets inline-flex, which would override "hidden". */}
            <span className="hidden sm:block">
              <a
                href={quote}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonBase} min-h-11 bg-brand px-5 text-white hover:bg-brand-light`}
              >
                <WhatsAppIcon className="h-4 w-4" />
                Get A Quote
              </a>
            </span>
            <MobileMenu />
          </div>
        </Container>
      </div>
    </header>
  );
}

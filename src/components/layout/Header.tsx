import Link from "next/link";
import { siteConfig } from "@/config/site";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

// Mobile-first sticky header.
// Mobile: logo + WhatsApp icon + hamburger. Desktop (lg+): full nav, phone, WhatsApp button.
export function Header() {
  return (
    <header className="sticky top-0 z-40">
      {/* Announcement bar */}
      <div className="bg-brand-dark px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-white sm:text-xs">
        {siteConfig.announcement}
      </div>

      <div className="border-b border-line bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Logo priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-ink transition-colors hover:text-brand-accent-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={phoneLink()}
              className="hidden items-center gap-2 text-sm font-medium text-brand xl:flex"
            >
              <PhoneIcon className="h-4 w-4" />
              {siteConfig.contact.phone}
            </a>

            <a
              href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark sm:flex"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Book Free Measurement
            </a>

            {/* Icon-only WhatsApp on very small screens */}
            <a
              href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-white sm:hidden"
            >
              <WhatsAppIcon className="h-6 w-6" />
            </a>

            <MobileMenu />
          </div>
        </Container>
      </div>
    </header>
  );
}

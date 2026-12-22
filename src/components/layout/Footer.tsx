import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getCategories } from "@/lib/catalog";
import { getSiteSettings } from "@/lib/content";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { Logo } from "./Logo";



const socialIconClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors";

export async function Footer() {
  const { contact } = siteConfig;
  const settings = await getSiteSettings();
  // Icons always show. Without a URL (Sanity "Site settings") they render as plain (non-clickable)
  // icons, never as "#" dead links (bad for SEO and UX). Adding the URL makes them links.
  const socialLinks: { label: string; href: string; Icon: typeof InstagramIcon }[] = [
    { label: "Instagram", href: settings.socials.instagram, Icon: InstagramIcon },
    { label: "TikTok", href: settings.socials.tiktok, Icon: TikTokIcon },
    { label: "Facebook", href: settings.socials.facebook, Icon: FacebookIcon },
  ];
  // First 5 categories, from the same data as the collections page.
  const footerCategories = (await getCategories()).slice(0, 5).map((c) => ({
    label: c.name,
    href: `/collections/${c.slug}`,
  }));
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-brand text-white/80">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        {/* Brand */}
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed">{siteConfig.description}</p>
          <ul className="flex gap-3" aria-label="Social media">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Moon Curtains on ${label}`}
                    className={`${socialIconClass} hover:border-brand-accent hover:text-brand-accent`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ) : (
                  // TODO: add the real profile URL in Sanity "Site settings"
                  <span className={socialIconClass} title={`${label} coming soon`}>
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{label} (coming soon)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <FooterColumn title="Quick Links">
          {[...siteConfig.nav, { label: "FAQ", href: "/faq" }].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-brand-accent">
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        {/* Categories */}
        <FooterColumn title="Curtains">
          {footerCategories.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-brand-accent">
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        {/* Visit / contact */}
        <FooterColumn title="Visit Our Showroom">
          <li>
            <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-brand-accent">
              <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
              {contact.address}
            </a>
          </li>
          <li className="flex gap-3">
            <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
            {settings.hours}
          </li>
          <li>
            <a href={phoneLink()} className="flex gap-3 hover:text-brand-accent">
              <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
              {contact.phone}
            </a>
          </li>
          <li>
            <a
              href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 hover:text-brand-accent"
            >
              <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
              WhatsApp us
            </a>
          </li>
        </FooterColumn>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <Link href="/privacy" className="hover:text-brand-accent">
            Privacy Policy
          </Link>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-serif text-lg text-white">{title}</h2>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}

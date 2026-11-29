"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { hasChildren, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buttonBase } from "@/components/ui/ButtonLink";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { ChevronRightIcon, CloseIcon, MapPinIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

// Hamburger + full-screen drawer, shown below the lg breakpoint.
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close when the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll and allow Escape to close while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex h-11 w-11 items-center justify-center rounded-full text-brand hover:bg-brand/5"
      >
        <MenuIcon className="h-6 w-6" />
      </button>

      {/* Portal to <body>: the header's backdrop-blur would otherwise trap this fixed overlay. */}
      {open && createPortal(
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <div className="absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col bg-surface shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <span className="font-serif text-lg text-brand">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full text-brand hover:bg-brand/5"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-line">
                {mainNav.map((item) =>
                  hasChildren(item) ? (
                    // Accordion submenu (Curtains / Blinds): native <details>, no extra JS.
                    <li key={item.label}>
                      <details className="group [&_summary::-webkit-details-marker]:hidden">
                        <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-medium text-ink">
                          {item.label}
                          <ChevronRightIcon className="h-5 w-5 rotate-90 text-muted transition-transform group-open:-rotate-90" />
                        </summary>
                        <ul className="mb-3 border-l border-brand-accent/40 pl-4">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href} className="block py-2.5 text-[15px] text-ink hover:text-brand-accent-dark">
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center justify-between py-4 text-lg font-medium ${
                          (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                            ? "text-brand-accent-dark"
                            : "text-ink"
                        }`}
                      >
                        {item.label} <ChevronRightIcon className="h-5 w-5 text-muted" />
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-line p-5">
              <a
                href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonBase} w-full bg-brand text-white`}
              >
                <WhatsAppIcon className="h-5 w-5" /> Get A Quote
              </a>
              <a
                href={phoneLink()}
                className={`${buttonBase} w-full border border-brand text-brand`}
              >
                <PhoneIcon className="h-5 w-5" /> Call {siteConfig.contact.phone}
              </a>
              <p className="flex items-start gap-2 pt-1 text-sm text-muted">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" />
                {siteConfig.contact.address}
              </p>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}

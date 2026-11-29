import { siteConfig } from "@/config/site";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

// Fixed bottom bar on mobile/tablet (hidden on lg+). The #1 conversion element for ad traffic.
// Footer has matching bottom padding so content is never hidden behind it.
export function MobileCTABar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden"
    >
      <div className="grid grid-cols-[1fr_2fr_1fr] gap-2 px-3 py-2">
        <a
          href={phoneLink()}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-xs font-medium text-brand"
        >
          <PhoneIcon className="h-5 w-5" />
          Call
        </a>
        <a
          href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-sm bg-whatsapp text-xs font-semibold uppercase tracking-[0.12em] text-white active:bg-whatsapp-dark"
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp Us
        </a>
        <a
          href={siteConfig.contact.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-xs font-medium text-brand"
        >
          <MapPinIcon className="h-5 w-5" />
          Directions
        </a>
      </div>
    </nav>
  );
}

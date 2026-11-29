import { siteConfig } from "@/config/site";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

// Stacked floating buttons (bottom-right, every page, mobile + desktop):
// WhatsApp on top, Call below. Desktop shows a label tooltip on hover/focus.
// Thin white ring around each button so it stands out on both dark and light sections.
const bubble =
  "flex h-14 w-14 items-center justify-center rounded-full border-2 border-white text-white shadow-lg transition-transform hover:scale-105";
const tip =
  "pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-sm bg-white px-3 py-1.5 text-sm font-medium text-ink opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={`group relative ${bubble} bg-whatsapp`}
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className={tip}>Chat on WhatsApp</span>
      </a>
      <a href={phoneLink()} aria-label={`Call ${siteConfig.contact.phone}`} className={`group relative ${bubble} bg-brand`}>
        <PhoneIcon className="h-6 w-6" />
        <span className={tip}>Call {siteConfig.contact.phone}</span>
      </a>
    </div>
  );
}

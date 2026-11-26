import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";

// Floating WhatsApp button for desktop (lg+). On mobile the MobileCTABar does this job.
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 lg:flex"
    >
      <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink opacity-0 shadow-md transition-opacity group-hover:opacity-100">
        Need help? Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-30 motion-reduce:hidden" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}

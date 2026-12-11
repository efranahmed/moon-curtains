import { Analytics } from "@/components/analytics/Analytics";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";

// Everything around a public page: header, footer, floating WhatsApp/Call, scroll reveal,
// LocalBusiness JSON-LD and ad tracking. Used by app/(site)/layout.tsx and app/not-found.tsx.
// The admin panel (/studio) lives outside it, so it gets none of this.
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LocalBusinessJsonLd />
      <DemoBanner />
      <Header />
      {children}
      <Footer />
      <FloatingContact />
      <RevealObserver />
      {/* Without JavaScript, scroll-reveal content must still be visible */}
      <noscript>
        <style>{"[data-reveal]{opacity:1}"}</style>
      </noscript>
      <Analytics />
    </>
  );
}

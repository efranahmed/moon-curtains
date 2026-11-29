import type { Metadata, Viewport } from "next";
import { Cinzel, Inter, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/config/site";
import { isDemoMode } from "@/lib/env";
import { defaultOgImage, siteUrl } from "@/lib/seo";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { Header } from "@/components/layout/Header";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { Analytics } from "@/components/analytics/Analytics";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { RevealObserver } from "@/components/motion/RevealObserver";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["700"], variable: "--font-cinzel", display: "swap" });

// Site-wide SEO defaults. Each page overrides title/description/canonical via pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Custom Curtains & Blinds in Dubai`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  category: "Home & Garden",
  openGraph: {
    siteName: siteConfig.name,
    locale: "en_AE",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", images: [defaultOgImage.url] },
  // Demo/preview deployment: keep the whole site out of Google (see src/lib/env.ts).
  robots: isDemoMode
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets the mobile CTA bar respect the iPhone home-indicator area
  themeColor: "#07233f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${cinzel.variable}`}>
      <body className="min-h-screen font-sans antialiased">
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
      </body>
    </html>
  );
}

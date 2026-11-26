import { BestSellers } from "@/components/sections/home/BestSellers";
import { CategoryGrid } from "@/components/sections/home/CategoryGrid";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { Hero } from "@/components/sections/home/Hero";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { OfferBanner } from "@/components/sections/home/OfferBanner";
import { ProjectGallery } from "@/components/sections/home/ProjectGallery";
import { ShopByRoom } from "@/components/sections/home/ShopByRoom";
import { Showroom } from "@/components/sections/home/Showroom";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { TrustBar } from "@/components/sections/home/TrustBar";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Curtains & Blinds in Dubai | Made to Measure | Moon Curtains",
  description: siteConfig.description,
  path: "/",
  absolute: true,
});

// Home page: composed of one section per file from src/components/sections/home/.
// OfferBanner and Testimonials render nothing in production until real content is added.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <CategoryGrid />
      <OfferBanner />
      <BestSellers />
      <ShopByRoom />
      <HowItWorks />
      <ProjectGallery />
      <Testimonials />
      <Showroom />
      <FinalCTA />
    </main>
  );
}

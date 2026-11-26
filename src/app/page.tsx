import { CategoryGrid } from "@/components/sections/home/CategoryGrid";
import { Hero } from "@/components/sections/home/Hero";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { ShopByRoom } from "@/components/sections/home/ShopByRoom";
import { TrustBar } from "@/components/sections/home/TrustBar";

// Home page: composed of one section per file from src/components/sections/home/.
// Next sections (Before/After + gallery, Reels, Testimonials, ...) get added here one step at a time.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <CategoryGrid />
      <ShopByRoom />
      <HowItWorks />
    </main>
  );
}

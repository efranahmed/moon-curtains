import { CategoryGrid } from "@/components/sections/home/CategoryGrid";
import { Hero } from "@/components/sections/home/Hero";
import { ShopByRoom } from "@/components/sections/home/ShopByRoom";
import { TrustBar } from "@/components/sections/home/TrustBar";

// Home page: composed of one section per file from src/components/sections/home/.
// Next sections (Best sellers, How it works, ...) get added here one step at a time.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <CategoryGrid />
      <ShopByRoom />
    </main>
  );
}

import { CategoryGrid } from "@/components/sections/home/CategoryGrid";
import { Hero } from "@/components/sections/home/Hero";
import { TrustBar } from "@/components/sections/home/TrustBar";

// Home page: composed of one section per file from src/components/sections/home/.
// Next sections (Rooms, Best sellers, ...) get added here one step at a time.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <CategoryGrid />
    </main>
  );
}

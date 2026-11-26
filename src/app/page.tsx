import { Hero } from "@/components/sections/home/Hero";
import { TrustBar } from "@/components/sections/home/TrustBar";

// Home page: composed of one section per file from src/components/sections/home/.
// Next sections (Categories, Rooms, ...) get added here one step at a time.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
    </main>
  );
}

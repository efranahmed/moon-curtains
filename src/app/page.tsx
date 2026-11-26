import { Hero } from "@/components/sections/home/Hero";

// Home page: composed of one section per file from src/components/sections/home/.
// Next sections (TrustBar, Categories, ...) get added here one step at a time.
export default function HomePage() {
  return (
    <main>
      <Hero />
    </main>
  );
}

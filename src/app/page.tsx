import { siteConfig } from "@/config/site";

// Home page. Sections from src/components/sections/home/* get composed here in Step 3.
export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="font-serif text-4xl text-brand md:text-6xl">{siteConfig.name}</h1>
      <p className="mt-4 text-lg text-muted">{siteConfig.tagline}</p>
      <p className="mt-8 text-sm text-muted">Setup complete. Home sections coming in Step 3.</p>
    </main>
  );
}

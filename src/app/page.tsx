import { AboutIntro } from "@/components/sections/home/AboutIntro";
import { Accessories } from "@/components/sections/home/Accessories";
import { Hero } from "@/components/sections/home/Hero";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { MeasureCTA } from "@/components/sections/home/MeasureCTA";
import { Services } from "@/components/sections/home/Services";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { TrustedStrip } from "@/components/sections/home/TrustedStrip";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Curtains & Blinds in Dubai | Made to Measure | Moon Curtains",
  description: siteConfig.description,
  path: "/",
  absolute: true,
});

// Home page section order (lead-generation landing structure):
// Hero → About → Why Choose Us → Services → Free Measurement → How It Works →
// Trusted by (projects) → Happy Customers → Accessories.
// Testimonials (+ numbers) render only real content in production.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutIntro />
      <WhyChooseUs />
      <Services />
      <MeasureCTA />
      <HowItWorks tone="light" />
      <TrustedStrip />
      <Testimonials />
      <Accessories />
    </main>
  );
}

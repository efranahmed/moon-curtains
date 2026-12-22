import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { campaigns, getCampaign } from "@/data/campaigns";
import { getProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import type { Product } from "@/types";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { Showroom } from "@/components/sections/home/Showroom";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { TrustBar } from "@/components/sections/home/TrustBar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = { params: Promise<{ campaign: string }> };

// Ad landing pages (TikTok / Instagram / Facebook). Pre-rendered for speed, unknown slugs 404.
// Kept OUT of Google (noindex) because they repeat home page content.
export const dynamicParams = false;

export function generateStaticParams() {
  return campaigns.map((c) => ({ campaign: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { campaign: slug } = await params;
  const campaign = getCampaign(slug);
  if (!campaign) return {};
  return pageMetadata({
    // Keep titles short: long ad headlines fall back to the eyebrow.
    title: campaign.headline.length <= 55 ? campaign.headline : `${campaign.eyebrow}: Curtains in Dubai`,
    description: campaign.subheadline,
    path: `/lp/${campaign.slug}`,
    noIndex: true,
  });
}

export default async function CampaignLandingPage({ params }: Props) {
  const { campaign: slug } = await params;
  const campaign = getCampaign(slug);
  if (!campaign) notFound();

  const catalog = await getProducts();
  const products = campaign.productSlugs
    .map((s) => catalog.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p));
  // The Ref code tells the shop which advert this customer came from.
  const cta = whatsappLink(
    `Hi ${siteConfig.name}, I saw your ad and I'd like to book a free measurement. (Ref: ${campaign.ref})`,
  );

  return (
    <main>
      {/* Hero: photo background, one clear action */}
      <section aria-labelledby="lp-heading" className="relative isolate overflow-hidden">
        <Image src={campaign.image.src} alt={campaign.image.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-dark via-brand-dark/75 to-brand-dark/30" />
        <Container className="flex min-h-[78vh] flex-col justify-end py-10 sm:min-h-[70vh] sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-accent">{campaign.eyebrow}</p>
          <h1 id="lp-heading" className="mt-3 max-w-2xl font-serif text-4xl leading-tight text-white sm:text-5xl">
            {campaign.headline}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">{campaign.subheadline}</p>
          <ul className="mt-5 space-y-2 text-white">
            {campaign.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span aria-hidden className="text-brand-accent">
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <ButtonLink href={cta} variant="light" external className="w-full sm:w-auto">
              <WhatsAppIcon className="h-5 w-5" />
              Book My Free Measurement
            </ButtonLink>
          </div>
        </Container>
      </section>

      <TrustBar />

      {products.length > 0 && (
        <section aria-labelledby="lp-products-heading" className="pb-12 sm:pb-16">
          <Container>
            <SectionHeading id="lp-products-heading" eyebrow="Popular Choices" title="Designs Customers Love" />
            <div className="mt-8">
              <ProductGrid products={products} />
            </div>
          </Container>
        </section>
      )}

      <HowItWorks />
      <Testimonials />
      <Showroom />
      <FinalCTA />
    </main>
  );
}

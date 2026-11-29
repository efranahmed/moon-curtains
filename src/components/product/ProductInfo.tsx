import Link from "next/link";
import { siteConfig } from "@/config/site";
import { roomLabels } from "@/data/rooms";
import { formatPrice, isPriceVisible } from "@/lib/format";
import { siteUrl } from "@/lib/seo";
import { phoneLink, productQuoteLink } from "@/lib/whatsapp";
import type { Category, Product } from "@/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon, RulerIcon, ToolsIcon, WhatsAppIcon } from "@/components/ui/Icons";

function lightControl(p: Product): string {
  if (p.blackoutPercent === undefined) return "Light filtering";
  if (p.blackoutPercent === 100) return "100% blackout";
  return `${p.blackoutPercent}% dim-out`;
}

// Right column of the product page: name, price, colors, specs and the order CTAs.
export function ProductInfo({ product, category }: { product: Product; category?: Category }) {
  const orderLink = productQuoteLink({
    name: product.name,
    code: product.code,
    url: `${siteUrl}/products/${product.slug}`,
  });

  const specs = [
    { label: "Fabric", value: product.fabric },
    { label: "Light control", value: lightControl(product) },
    { label: "Best for", value: product.rooms.map((r) => roomLabels[r]).join(", ") },
    { label: "Product code", value: product.code },
  ];

  return (
    <div>
      {category && (
        <Link
          href={`/collections/${category.slug}`}
          className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent-dark hover:underline"
        >
          {category.name}
        </Link>
      )}
      <h1 className="mt-2 font-serif text-3xl leading-tight text-brand sm:text-4xl">{product.name}</h1>

      <p className="mt-3 text-xl font-semibold text-brand">{formatPrice(product)}</p>
      <p className="mt-1 text-sm text-muted">
        {isPriceVisible(product)
          ? "Final price depends on your window size, after a free measurement."
          : "Prices depend on your window size and fabric. Message us on WhatsApp for a quick quote."}
      </p>

      <p className="mt-5 leading-relaxed text-ink">{product.description}</p>

      <div className="mt-6">
        <h2 className="text-sm font-semibold text-brand">Available colours</h2>
        <ul className="mt-2 flex flex-wrap gap-3">
          {product.colors.map((c) => (
            <li key={c.name} className="flex items-center gap-2 text-sm text-ink">
              {/* Inline style: swatch color is data, not a design token */}
              <span className="h-6 w-6 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
              {c.name}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted">More colours available in our showroom.</p>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={orderLink} variant="primary" external className="flex-1">
          <WhatsAppIcon className="h-5 w-5" />
          Get a Quote on WhatsApp
        </ButtonLink>
        <ButtonLink href={phoneLink()} variant="outline">
          <PhoneIcon className="h-5 w-5" />
          Call Us
        </ButtonLink>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <li className="flex items-center gap-2 rounded-xl bg-white p-3 text-brand">
          <RulerIcon className="h-5 w-5 shrink-0 text-brand-accent-dark" /> Free measurement
        </li>
        <li className="flex items-center gap-2 rounded-xl bg-white p-3 text-brand">
          <ToolsIcon className="h-5 w-5 shrink-0 text-brand-accent-dark" /> Expert installation
        </li>
      </ul>

      <div className="mt-8 border-t border-line pt-6">
        <h2 className="font-serif text-xl text-brand">Details</h2>
        <dl className="mt-3 divide-y divide-line text-sm">
          {specs.map((s) => (
            <div key={s.label} className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted">{s.label}</dt>
              <dd className="text-right font-medium text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-6 font-serif text-xl text-brand">Why you&apos;ll love it</h2>
        <ul className="mt-3 space-y-2 text-sm text-ink">
          {product.features.map((f) => (
            <li key={f} className="flex gap-2">
              <span aria-hidden className="text-brand-accent-dark">
                ✓
              </span>
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted">
          Visit us at {siteConfig.contact.address} to see and touch this fabric.
        </p>
      </div>
    </div>
  );
}

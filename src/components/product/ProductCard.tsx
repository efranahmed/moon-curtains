import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { productQuoteLink } from "@/lib/whatsapp";
import { siteUrl } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/ui/Icons";

// Product card: photo + name link to the product page; separate WhatsApp button
// (two links side by side, never nested, which is valid HTML and good for SEO).
export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;
  const image = product.images[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-line">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 flex flex-wrap gap-1.5">
          {product.isNew && (
            <span className="rounded-sm bg-brand-accent px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-dark">
              New
            </span>
          )}
          {product.blackoutPercent !== undefined && (
            <span className="rounded-sm bg-brand/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
              {product.blackoutPercent === 100 ? "Blackout" : `${product.blackoutPercent}% dim-out`}
            </span>
          )}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[11px] uppercase tracking-wider text-muted">{product.fabric}</p>
        <h3 className="mt-1 font-serif text-base leading-snug text-brand sm:text-lg">
          <Link href={href} className="hover:text-brand-accent-dark">
            {product.name}
          </Link>
        </h3>

        <ul className="mt-2 flex gap-1.5" aria-label="Available colors">
          {product.colors.map((c) => (
            <li key={c.name}>
              {/* Inline style is needed here: the swatch color is data, not a design token */}
              <span
                title={c.name}
                className="block h-4 w-4 rounded-full border border-black/10"
                style={{ backgroundColor: c.hex }}
              />
              <span className="sr-only">{c.name}</span>
            </li>
          ))}
        </ul>

        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent-dark">{formatPrice(product)}</p>

        {/* mt-auto pushes the button to the card bottom so buttons line up across a row */}
        <div className="mt-auto pt-3">
          <a
            href={productQuoteLink({ name: product.name, code: product.code, url: `${siteUrl}${href}` })}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-10 items-center justify-center gap-1.5 rounded-sm border border-brand/30 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>
              Get Price<span className="hidden sm:inline">&nbsp;on WhatsApp</span>
              {/* Name = visible text + product (screen readers); no aria-label so they always match */}
              <span className="sr-only">: {product.name}</span>
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

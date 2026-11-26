"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/types";
import { HoverZoom } from "@/components/ui/HoverZoom";
import { ZoomInIcon } from "@/components/ui/Icons";
import { Lightbox } from "@/components/ui/Lightbox";

// Main photo + thumbnails. The first image is the LCP element, so it gets priority.
// 4:3 on mobile so the name, price and Order button are visible without scrolling.
// Desktop: hover shows a round magnifier. Click/tap opens the full-screen Lightbox (zoom + swipe).
export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const current = images[active] ?? images[0];

  return (
    <div>
      <button
        type="button"
        onClick={() => setViewer(active)}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
      >
        <HoverZoom src={current.src} className="aspect-[4/3] sm:aspect-[4/5]">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            priority={active === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </HoverZoom>
        {/* Accessible name = this + image alt + visible hint (no aria-label, so they always match) */}
        <span className="sr-only">Open photo full screen: </span>
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-brand shadow">
          <ZoomInIcon className="h-4 w-4" />
          <span className="sm:hidden">Tap to zoom</span>
          <span className="hidden sm:inline">Hover to magnify · click to enlarge</span>
        </span>
      </button>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="Product photos">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}: ${img.alt}`}
                aria-current={i === active}
                className={`relative block h-20 w-16 overflow-hidden rounded-xl border-2 transition-colors sm:h-24 sm:w-20 ${
                  i === active ? "border-brand" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox images={images} index={viewer} onClose={() => setViewer(null)} onIndexChange={setViewer} />
    </div>
  );
}

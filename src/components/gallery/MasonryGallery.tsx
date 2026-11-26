"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/types";
import { HoverZoom } from "@/components/ui/HoverZoom";
import { ZoomInIcon } from "@/components/ui/Icons";
import { Lightbox } from "@/components/ui/Lightbox";

// Pinterest-style masonry (CSS columns): every photo keeps its real shape.
// Hover = round magnifier (desktop); click/tap = full-screen Lightbox with zoom + swipe.
export function MasonryGallery({ items }: { items: GalleryItem[] }) {
  const [viewer, setViewer] = useState<number | null>(null);

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {items.map((item, i) => (
          <li key={item.src} className="relative mb-3 break-inside-avoid overflow-hidden rounded-2xl bg-line sm:mb-4">
            <button
              type="button"
              onClick={() => setViewer(i)}
              aria-label={`Open photo full screen: ${item.alt}`}
              className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              <HoverZoom src={item.src} size={150}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="block h-auto w-full"
                />
              </HoverZoom>
            </button>
            <span className="pointer-events-none absolute bottom-2 left-2 max-w-[85%] truncate rounded-full bg-brand-dark/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm sm:text-xs">
              {item.caption}
            </span>
            <span
              aria-hidden
              className="pointer-events-none absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-brand shadow"
            >
              <ZoomInIcon className="h-4 w-4" />
            </span>
          </li>
        ))}
      </ul>

      <Lightbox
        images={items.map((g) => ({ src: g.src, alt: g.alt }))}
        index={viewer}
        onClose={() => setViewer(null)}
        onIndexChange={setViewer}
      />
    </>
  );
}

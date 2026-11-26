"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/types";
import { HoverZoom } from "@/components/ui/HoverZoom";
import { ZoomInIcon } from "@/components/ui/Icons";
import { Lightbox } from "@/components/ui/Lightbox";

// Mosaic of project photos. Tall photos span 2 rows, wide photos span 2 columns.
// Mobile (2 cols): tall, tall / wide / wide / wide / CTA.
// Desktop (3 cols): tall | wide,wide  then  wide | tall + CTA  (rearranged with lg:order-*).
// Hover = round magnifier (desktop); click/tap = full-screen Lightbox with zoom.
const desktopOrder = ["lg:order-1", "lg:order-5", "lg:order-2", "lg:order-3", "lg:order-4"];

export function ProjectGalleryGrid({ items, children }: { items: GalleryItem[]; children?: React.ReactNode }) {
  const [viewer, setViewer] = useState<number | null>(null);

  return (
    <>
      <ul className="mt-8 grid auto-rows-[150px] grid-cols-2 gap-3 sm:mt-10 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[220px] lg:grid-cols-3">
        {items.map((item, i) => {
          const tall = item.height > item.width;
          return (
            <li
              key={item.src}
              className={`relative overflow-hidden rounded-2xl bg-line ${tall ? "row-span-2" : "col-span-2"} ${
                desktopOrder[i] ?? ""
              }`}
            >
              <button
                type="button"
                onClick={() => setViewer(i)}
                aria-label={`Open photo full screen: ${item.alt}`}
                className="block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              >
                <HoverZoom src={item.src} size={150} className="h-full w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={tall ? "(min-width: 1024px) 33vw, 50vw" : "(min-width: 1024px) 66vw, 100vw"}
                    className="object-cover"
                  />
                </HoverZoom>
              </button>
              <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-brand-dark/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm sm:bottom-3 sm:left-3 sm:text-xs">
                {item.caption}
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-brand shadow sm:right-3 sm:top-3"
              >
                <ZoomInIcon className="h-4 w-4" />
              </span>
            </li>
          );
        })}
        {children}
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

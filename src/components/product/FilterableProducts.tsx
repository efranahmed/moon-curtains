"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { roomLabels } from "@/data/rooms";
import { whatsappLink } from "@/lib/whatsapp";
import type { Product, Room } from "@/types";
import { ProductGrid } from "./ProductGrid";

// Room + color filters, stored in the URL (?room=living&color=Beige) so the
// "Shop by Room" links work and filtered views can be shared on WhatsApp.
// Must be rendered inside <Suspense> (useSearchParams); see the pages using it.
export function FilterableProducts({ products }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const room = params.get("room") as Room | null;
  const color = params.get("color");

  // On mobile the chip rows scroll sideways: bring the active chip into view
  // (horizontal only, so the page itself never jumps).
  const filtersRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    filtersRef.current?.querySelectorAll<HTMLElement>("[role=group]").forEach((row) => {
      const active = row.querySelector<HTMLElement>("[aria-pressed=true]");
      if (active) row.scrollLeft = active.offsetLeft - row.offsetLeft - 16;
    });
  }, [room, color]);

  const roomOptions = [...new Set(products.flatMap((p) => p.rooms))];
  const colorOptions = [...new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values()];

  const filtered = products.filter(
    (p) => (!room || p.rooms.includes(room)) && (!color || p.colors.some((c) => c.name === color)),
  );

  function setFilter(key: "room" | "color", value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      active ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand"
    }`;

  return (
    <div>
      {/* Filters: horizontal scroll rows on mobile */}
      <div ref={filtersRef} className="space-y-3">
        {roomOptions.length > 1 && (
          <div role="group" aria-label="Filter by room" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
            <button type="button" className={chip(!room)} aria-pressed={!room} onClick={() => setFilter("room", null)}>
              All rooms
            </button>
            {roomOptions.map((r) => (
              <button key={r} type="button" className={chip(room === r)} aria-pressed={room === r} onClick={() => setFilter("room", r)}>
                {roomLabels[r]}
              </button>
            ))}
          </div>
        )}

        {colorOptions.length > 1 && (
          <div role="group" aria-label="Filter by color" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
            <button type="button" className={chip(!color)} aria-pressed={!color} onClick={() => setFilter("color", null)}>
              All colors
            </button>
            {colorOptions.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`${chip(color === c.name)} inline-flex items-center gap-2`}
                aria-pressed={color === c.name}
                onClick={() => setFilter("color", c.name)}
              >
                {/* Inline style: swatch color is data, not a design token */}
                <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "design" : "designs"}
      </p>

      <div className="mt-3">
        {filtered.length > 0 ? (
          <ProductGrid products={filtered} />
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center">
            <p className="font-serif text-xl text-brand">No designs match these filters</p>
            <p className="mt-2 text-sm text-muted">We have many more fabrics in our showroom. Ask us on WhatsApp.</p>
            <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => router.replace(pathname, { scroll: false })}
                className="rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand"
              >
                Clear filters
              </button>
              <a
                href={whatsappLink(siteConfig.defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

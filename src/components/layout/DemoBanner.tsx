import { isDemoMode } from "@/lib/env";

// Thin notice shown only on the demo/preview deployment (NEXT_PUBLIC_DEMO_MODE=true).
export function DemoBanner() {
  if (!isDemoMode) return null;
  return (
    <div role="note" className="bg-amber-100 px-4 py-1.5 text-center text-xs font-medium text-amber-900">
      Preview version: products, prices and reviews are sample content.
    </div>
  );
}

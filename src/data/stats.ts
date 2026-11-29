import { showPlaceholders } from "@/lib/env";

// Headline numbers ("500+ Homes in Dubai"). TODO: replace with the owner's REAL figures and
// remove `placeholder`. Placeholders show only in development / demo mode, never on the live site.
export type Stat = { value: string; label: string; placeholder?: boolean };

export const stats: Stat[] = [
  { value: "500+", label: "Homes in Dubai", placeholder: true },
  { value: "10+", label: "Years of Experience", placeholder: true },
];

export function visibleStats(): Stat[] {
  return stats.filter((s) => !s.placeholder || showPlaceholders);
}

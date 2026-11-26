import Link from "next/link";
import { BreadcrumbJsonLd, type Crumb } from "@/components/seo/BreadcrumbJsonLd";
import { ChevronRightIcon } from "./Icons";

// Visible breadcrumb trail ("Home › Collections › ...") + matching BreadcrumbList JSON-LD.
// Pass the trail after "Home"; the last item is the current page.
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <BreadcrumbJsonLd items={trail} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-xs text-muted">
          {trail.map((crumb, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className="text-brand">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.path} className="hover:text-brand">
                      {crumb.name}
                    </Link>
                    <ChevronRightIcon className="h-3 w-3" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

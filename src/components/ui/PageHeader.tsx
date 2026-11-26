import Link from "next/link";
import { BreadcrumbJsonLd, type Crumb } from "@/components/seo/BreadcrumbJsonLd";
import { ChevronRightIcon } from "./Icons";
import { Container } from "./Container";

type Props = {
  /** Trail after "Home"; the last item is the current page. */
  breadcrumbs: Crumb[];
  eyebrow?: string;
  title: string;
  text?: string;
};

// Top of inner pages: visible breadcrumbs + matching BreadcrumbList JSON-LD + the page <h1>.
export function PageHeader({ breadcrumbs, eyebrow, title, text }: Props) {
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...breadcrumbs];

  return (
    <div className="border-b border-line bg-white">
      <BreadcrumbJsonLd items={trail} />
      <Container className="py-6 sm:py-10">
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
        {eyebrow && (
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-accent-dark">{eyebrow}</p>
        )}
        <h1 className="mt-2 font-serif text-3xl leading-tight text-brand sm:text-5xl">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
      </Container>
    </div>
  );
}

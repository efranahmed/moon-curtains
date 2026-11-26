import type { Crumb } from "@/components/seo/BreadcrumbJsonLd";
import { Breadcrumbs } from "./Breadcrumbs";
import { Container } from "./Container";

type Props = {
  /** Trail after "Home"; the last item is the current page. */
  breadcrumbs: Crumb[];
  eyebrow?: string;
  title: string;
  text?: string;
};

// Top of inner pages: breadcrumbs (+ JSON-LD) and the page <h1>.
export function PageHeader({ breadcrumbs, eyebrow, title, text }: Props) {
  return (
    <div className="border-b border-line bg-white">
      <Container className="py-6 sm:py-10">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && (
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-accent-dark">{eyebrow}</p>
        )}
        <h1 className="mt-2 font-serif text-3xl leading-tight text-brand sm:text-5xl">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
      </Container>
    </div>
  );
}

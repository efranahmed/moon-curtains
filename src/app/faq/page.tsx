import { siteConfig } from "@/config/site";
import { allFaqs, faqGroups } from "@/data/faq";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = pageMetadata({
  title: "Curtain FAQs: Prices, Measuring & Installation",
  description:
    "Answers about curtain prices, free measurement, delivery time, fabrics and installation in Dubai. Still unsure? Ask us anything on WhatsApp.",
  path: "/faq",
});

// Accordion uses native <details>/<summary>: no JavaScript, keyboard accessible,
// and every answer is in the HTML for Google.
export default function FaqPage() {
  return (
    <main>
      <FaqJsonLd items={allFaqs} />
      <PageHeader
        breadcrumbs={[{ name: "FAQ", path: "/faq" }]}
        eyebrow="Help Centre"
        title="Frequently Asked Questions"
        text="Everything you need to know about prices, measuring, fabrics and ordering made-to-measure curtains in Dubai."
      />

      <Container className="py-8 sm:py-12">
        {/* Jump links to each group */}
        <nav aria-label="FAQ topics" className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          <ul className="flex gap-2 sm:flex-wrap">
            {faqGroups.map((g) => (
              <li key={g.id} className="shrink-0">
                <a
                  href={`#${g.id}`}
                  className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-brand hover:border-brand"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto mt-8 max-w-3xl space-y-10">
          {faqGroups.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}>
              <h2 id={`${group.id}-heading`} className="font-serif text-2xl text-brand sm:text-3xl">
                {group.title}
              </h2>
              <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white">
                {group.items.map((item) => (
                  <details key={item.q} className="group px-5 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-brand">
                      <h3 className="text-base">{item.q}</h3>
                      <span
                        aria-hidden
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/5 text-xl leading-none text-brand-accent-dark transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="pb-5 leading-relaxed text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-brand p-6 text-center text-white sm:p-10">
          <h2 className="font-serif text-2xl sm:text-3xl">Still have a question?</h2>
          <p className="mx-auto mt-2 max-w-md text-white/75">
            Message us on WhatsApp. Send a photo of your window and we&apos;ll answer with options and prices.
          </p>
          <ButtonLink
            href={whatsappLink(`Hi ${siteConfig.name}, I have a question about curtains.`)}
            variant="whatsapp"
            external
            className="mt-6"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}

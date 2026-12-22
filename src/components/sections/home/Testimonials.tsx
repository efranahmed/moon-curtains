import { visibleStats } from "@/data/stats";
import { CountUp } from "@/components/motion/CountUp";
import { getSiteSettings, getTestimonials } from "@/lib/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon, StarIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Customer reviews. Mobile: swipe row. Desktop: grid.
// Renders nothing when there are no real reviews (placeholders are dev-only, see data file).
// No Review/AggregateRating JSON-LD until reviews are real (Google policy).
export async function Testimonials() {
  const [reviews, settings] = await Promise.all([getTestimonials(), getSiteSettings()]);
  const stats = visibleStats();
  if (reviews.length === 0) return null;

  const reviewsUrl = settings.googleReviewsUrl;

  return (
    <section aria-labelledby="reviews-heading" className="bg-white py-12 sm:py-16">
      <Container>
        <SectionHeading
          id="reviews-heading"
          eyebrow="Customer Reviews"
          title="Happy Customers Across Dubai"
          text="What our customers say after their curtains go up."
        />
        {stats.length > 0 && (
          <dl className="mx-auto mt-8 flex max-w-md justify-center gap-12 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-4xl text-brand">
                  <CountUp value={s.value} />
                </dd>
                <dd className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>

      <div className="mx-auto mt-8 max-w-7xl lg:px-8">
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none] sm:px-6 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {reviews.map((review, i) => (
            <li key={review.name} data-reveal="fade-up" data-delay={(i % 4) + 1} className="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <div className="flex gap-0.5 text-brand-accent" aria-label={`Rated ${review.rating} out of 5`} role="img">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon key={i} className={`h-4 w-4 ${i < review.rating ? "" : "opacity-25"}`} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">
                  <p>&ldquo;{review.text}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-serif text-white"
                  >
                    {review.name.charAt(0)}
                  </span>
                  <span className="leading-tight">
                    <span className="block font-semibold text-brand">{review.name}</span>
                    <span className="block text-xs text-muted">
                      {review.area} · {review.product}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-2 px-4 text-center text-xs text-muted lg:hidden" aria-hidden>
          Swipe to read more →
        </p>
      </div>

      {reviewsUrl && (
        <div className="mt-8 text-center">
          <ButtonLink href={reviewsUrl} variant="outline" external>
            Read our Google reviews
            <ChevronRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>
      )}
    </section>
  );
}

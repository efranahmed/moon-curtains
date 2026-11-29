// Consistent section title block: small gold eyebrow, serif heading, optional intro.
type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
};

export function SectionHeading({ id, eyebrow, title, text, align = "center" }: Props) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div data-reveal="fade-up" className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-accent-dark">{eyebrow}</p>
      )}
      <h2 id={id} className="mt-2 font-serif text-3xl leading-tight text-brand sm:text-4xl">
        {title}
      </h2>
      <span aria-hidden className={`mt-4 block h-px w-12 bg-brand-accent ${align === "center" ? "mx-auto" : ""}`} />
      {text && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
    </div>
  );
}

import Link from "next/link";

// Premium button style: rectangular (2px radius), small uppercase letter-spaced label.
// Brand navy is the main action colour. WhatsApp green is reserved for the mobile
// bottom bar + floating button, where it instantly signals "WhatsApp".
type Variant = "primary" | "light" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  /** Navy: main action on light backgrounds. */
  primary: "bg-brand text-white hover:bg-brand-light",
  /** White: main action on dark/photo backgrounds. */
  light: "bg-white text-brand hover:bg-brand-accent-light",
  /** Navy outline: secondary action on light backgrounds. */
  outline: "border border-brand text-brand hover:bg-brand hover:text-white",
  /** White outline: secondary action on dark backgrounds. */
  "outline-light": "border border-white/60 text-white hover:bg-white hover:text-brand",
};

type Props = {
  href: string;
  variant?: Variant;
  /** Opens in a new tab with safe rel attributes (use for WhatsApp, maps, socials). */
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

export const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-7 sm:tracking-[0.14em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";

export function ButtonLink({ href, variant = "primary", external = false, className = "", children }: Props) {
  const classes = `${buttonBase} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

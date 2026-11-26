import Link from "next/link";

type Variant = "whatsapp" | "primary" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  whatsapp: "bg-whatsapp text-white shadow-sm hover:bg-whatsapp-dark",
  primary: "bg-brand text-white shadow-sm hover:bg-brand-light",
  outline: "border border-brand text-brand hover:bg-brand hover:text-white",
  "outline-light": "border border-white/70 text-white hover:bg-white hover:text-brand",
};

type Props = {
  href: string;
  variant?: Variant;
  /** Opens in a new tab with safe rel attributes (use for WhatsApp, maps, socials). */
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

// Pill-shaped call-to-action link. Internal links use next/link; external ones a plain <a>.
export function ButtonLink({ href, variant = "primary", external = false, className = "", children }: Props) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${variants[variant]} ${className}`;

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

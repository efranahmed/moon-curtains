import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-serif text-4xl text-brand">Page not found</h1>
      <p className="mt-4 text-muted">The page you are looking for does not exist.</p>
      <Link href="/" className="mt-8 inline-block rounded-sm bg-brand px-7 py-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-white">
        Back to home
      </Link>
    </main>
  );
}

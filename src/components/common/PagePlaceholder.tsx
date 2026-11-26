// Temporary placeholder used by pages that are not built yet.
// Delete this component once every page has real content.
export function PagePlaceholder({ title, step }: { title: string; step: string }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-24">
      <h1 className="font-serif text-4xl text-brand">{title}</h1>
      <p className="mt-4 text-muted">This page will be built in {step}.</p>
    </main>
  );
}

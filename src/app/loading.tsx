export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-1 w-24 animate-pulse rounded-full bg-[var(--accent-violet)]" />
      <div className="mt-6 h-10 w-2/3 animate-pulse rounded-2xl bg-[var(--bg-elevated)]" />
      <div className="mt-3 h-5 w-1/2 animate-pulse rounded-xl bg-[var(--bg-elevated)]" />
    </div>
  );
}

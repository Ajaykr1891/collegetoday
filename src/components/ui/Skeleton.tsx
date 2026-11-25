import clsx from "clsx";

/** Grey pulsing placeholder shown while content loads. Hidden from screen readers. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={clsx("animate-pulse rounded-xl bg-navy-100", className)} />;
}

/** Ready-made loading placeholder for a card with a few lines of text. */
export function CardSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="rounded-3xl bg-white p-6 shadow-card">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="mt-4 h-8 w-2/3" />
      <Skeleton className="mt-6 h-3 w-full" />
      <Skeleton className="mt-2 h-3 w-5/6" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

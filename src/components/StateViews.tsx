import { formatCampTime } from "@/lib/domain";
import { Button } from "./Button";

/** Skeleton rows while the first load is in flight. */
export function LoadingRows({ rows = 5 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col gap-2">
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={i}
          aria-hidden
          className="flex min-h-14 animate-pulse items-center gap-3 rounded-xl border border-line bg-surface-alt px-3"
        >
          <div className="size-8 flex-none rounded-full bg-night" />
          <div className="flex flex-1 flex-col gap-1.5">
            <div className="h-3 w-2/5 rounded bg-night" />
            <div className="h-2.5 w-3/5 rounded bg-night" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-line px-4 py-9 text-center text-sm text-muted">
      <b className="mb-1 block font-bold text-ink">{title}</b>
      {children}
    </div>
  );
}

export function ErrorState({
  message = "Could not load data.",
  onRetry,
}: {
  message?: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-xl border border-alert-line bg-alert-bg px-4 py-6 text-center text-sm text-alert-text"
    >
      <p>{message}</p>
      <Button variant="secondary" className="w-40" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}

/** Shown when cached data is displayed because the latest fetch failed. */
export function StaleBanner({ updatedAt }: { updatedAt: number | null }) {
  return (
    <div
      role="status"
      className="rounded-[10px] border border-dashed border-line-strong bg-surface px-3.5 py-3 text-[13px] text-dark"
    >
      {updatedAt === null
        ? "Offline — showing saved data"
        : `Offline — showing data from ${formatCampTime(updatedAt)}`}
    </div>
  );
}

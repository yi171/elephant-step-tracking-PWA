import type { AlertType } from "@/lib/domain";

const GOOD: readonly AlertType[] = ["recovered", "back_online"];

export function AlertRow({
  type,
  title,
  time,
  detail,
  unread,
  onClick,
}: {
  type: AlertType;
  title: string;
  time: string;
  detail: string;
  unread: boolean;
  onClick: () => void;
}) {
  const good = GOOD.includes(type);
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-16 w-full items-start gap-3 rounded-xl border p-3 text-left ${
        unread ? "border-info-line bg-info-bg" : "border-line bg-surface-alt"
      }`}
    >
      <span
        aria-hidden
        className={`flex size-8 flex-none items-center justify-center rounded-full border text-sm font-bold ${
          good
            ? "border-line bg-night text-muted"
            : "border-alert-line bg-alert-bg text-alert-text"
        }`}
      >
        {good ? "✓" : "!"}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className={`text-[15px] ${unread ? "font-bold" : "font-semibold"}`}>{title}</span>
          <span className="flex-none text-xs text-muted">{time}</span>
        </span>
        <span className="block text-[13px] text-muted">{detail}</span>
      </span>
      {unread && (
        <>
          <span aria-hidden className="mt-1.5 size-2.5 flex-none rounded-full bg-info-line" />
          <span className="sr-only">Unread</span>
        </>
      )}
    </button>
  );
}

import type { ReactNode } from "react";
import type { AlertType } from "@/lib/domain";

const GOOD: readonly AlertType[] = ["recovered", "back_online"];

const svg = {
  viewBox: "0 0 16 16",
  width: 16,
  height: 16,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** One symbol per alert type, so the problem reads at a glance. */
const ICONS: Record<AlertType, ReactNode> = {
  // Low activity: trending down
  below_baseline: (
    <svg {...svg}>
      <path d="M3 4l4 4 2-2 4 5M13 7v4H9" />
    </svg>
  ),
  // No movement: pause
  no_movement: (
    <svg {...svg}>
      <path d="M6 3v10M10 3v10" />
    </svg>
  ),
  // Collar offline: crossed-out signal
  collar_offline: (
    <svg {...svg}>
      <path d="M3 13a7 7 0 0 1 3-9M13 13a7 7 0 0 0-1-8M8 11v.01M2 2l12 12" />
    </svg>
  ),
  // Back to normal
  recovered: (
    <svg {...svg}>
      <path d="M3 8.5l3.5 3.5L13 4.5" />
    </svg>
  ),
  back_online: (
    <svg {...svg}>
      <path d="M3 8.5l3.5 3.5L13 4.5" />
    </svg>
  ),
};

export function AlertRow({
  type,
  title,
  time,
  unread,
  onClick,
}: {
  type: AlertType;
  title: string;
  time: string;
  unread: boolean;
  onClick: () => void;
}) {
  const good = GOOD.includes(type);
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-16 w-full items-center gap-3 rounded-xl border p-3 text-left ${
        unread ? "border-info-line bg-info-bg" : "border-line bg-surface-alt"
      }`}
    >
      <span
        aria-hidden
        className={`flex size-9 flex-none items-center justify-center rounded-full border ${
          good
            ? "border-line bg-night text-muted"
            : "border-alert-line bg-alert-bg text-alert-text"
        }`}
      >
        {ICONS[type]}
      </span>
      <span className="min-w-0 flex-1 text-[17px] leading-snug">
        <span className={unread ? "font-bold" : "font-semibold"}>{title}</span>
      </span>
      <span className="flex-none self-start pt-0.5 text-xs text-muted">{time}</span>
      {unread && (
        <>
          <span aria-hidden className="size-2.5 flex-none rounded-full bg-info-line" />
          <span className="sr-only">Unread</span>
        </>
      )}
    </button>
  );
}

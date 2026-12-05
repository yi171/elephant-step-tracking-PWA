export type Status = "normal" | "low" | "offline";

const STYLE: Record<Status, string> = {
  normal: "border-line-strong bg-bg text-dark",
  low: "border-alert-line bg-alert-bg text-alert-text",
  offline: "border-dashed border-line-strong bg-surface text-muted",
};

const LABEL: Record<Status, string> = {
  normal: "Normal",
  low: "Low activity",
  offline: "Offline",
};

export function StatusPill({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-[11px] border px-2.5 py-1 text-[11px] font-semibold ${STYLE[status]}`}
    >
      {LABEL[status]}
    </span>
  );
}

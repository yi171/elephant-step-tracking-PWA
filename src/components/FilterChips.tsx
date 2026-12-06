import type { HerdResponse } from "@/lib/api/types";
import type { HerdFilter } from "@/lib/herd/view";

const CHIPS: {
  value: HerdFilter;
  label: string;
  count: keyof HerdResponse["counts"];
  idle: string;
  active: string;
}[] = [
  { value: "all", label: "All", count: "all",
    idle: "border-info-line bg-info-bg text-info-text",
    active: "border-info-text bg-info-text text-bg" },
  { value: "attention", label: "Needs attention", count: "attention",
    idle: "border-alert-line bg-alert-bg text-alert-text",
    active: "border-alert-text bg-alert-text text-bg" },
  { value: "offline", label: "Offline", count: "offline",
    idle: "border-dashed border-line-strong bg-surface text-muted",
    active: "border-dark bg-dark text-bg" },
];

export function FilterChips({
  counts,
  value,
  onChange,
}: {
  counts: HerdResponse["counts"];
  value: HerdFilter;
  onChange: (v: HerdFilter) => void;
}) {
  return (
    <div role="group" aria-label="Filter" className="flex flex-wrap gap-2">
      {CHIPS.map((c) => (
        <button
          key={c.value}
          type="button"
          aria-pressed={value === c.value}
          onClick={() => onChange(c.value)}
          className={`min-h-11 rounded-full border px-3.5 text-[13px] font-semibold ${
            value === c.value ? c.active : c.idle
          }`}
        >
          {c.label} {counts[c.count]}
        </button>
      ))}
    </div>
  );
}

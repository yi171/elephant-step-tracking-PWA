import type { HerdResponse } from "@/lib/api/types";
import type { HerdFilter } from "@/lib/herd/view";

const CHIPS: { value: HerdFilter; label: string; count: keyof HerdResponse["counts"] }[] = [
  { value: "all", label: "All", count: "all" },
  { value: "attention", label: "Needs attention", count: "attention" },
  { value: "offline", label: "Offline", count: "offline" },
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
            value === c.value ? "border-dark bg-dark text-bg" : "border-line-strong bg-bg text-dark"
          }`}
        >
          {c.label} {counts[c.count]}
        </button>
      ))}
    </div>
  );
}

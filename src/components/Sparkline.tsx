/** 96×14 hourly steps line. Hours without data are skipped, as in the prototype. */
export function Sparkline({ values }: { values: readonly (number | null)[] }) {
  const vals = values.filter((v): v is number => v !== null);
  if (vals.length < 2) return null;
  const max = Math.max(...vals, 1);
  const n = vals.length;
  const points = vals
    .map((v, i) => `${((i / (n - 1)) * 94 + 1).toFixed(1)},${(13 - (v / max) * 12).toFixed(1)}`)
    .join(" ");
  return (
    <svg width="96" height="14" viewBox="0 0 96 14" aria-hidden="true" className="mt-1 flex-none">
      <polyline
        points={points}
        fill="none"
        stroke="var(--color-data)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

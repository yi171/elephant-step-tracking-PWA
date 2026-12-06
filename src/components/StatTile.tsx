/** One number with a label, in a card. Three of these sit in a row. */
export function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-h-[68px] min-w-0 flex-1 flex-col justify-center gap-0.5 rounded-xl border border-line bg-bg px-2.5 py-2.5">
      <b className="truncate text-[17px] font-bold leading-tight">{value}</b>
      <span className="text-xs text-muted">{label}</span>
    </div>
  );
}

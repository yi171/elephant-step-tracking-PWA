import Link from "next/link";
import type { HerdRow } from "@/lib/api/types";
import { formatCampTime } from "@/lib/domain";
import { ago } from "@/lib/herd/view";
import { Sparkline } from "./Sparkline";
import { StatusPill } from "./StatusPill";

const fmt = new Intl.NumberFormat("en-US");

export function subtitle(row: HerdRow): string {
  if (row.status === "offline") return `${row.tag} · last sync ${ago(row.minutesSinceSync)}`;
  if (row.baselineDay !== null) return `${row.tag} · baseline day ${row.baselineDay} of 7`;
  return row.tag;
}

export function ElephantRow({ row, selected = false }: { row: HerdRow; selected?: boolean }) {
  const offline = row.status === "offline";
  return (
    <Link
      href={`/elephants/${row.id}`}
      aria-current={selected ? "page" : undefined}
      className={`flex min-h-[72px] items-center gap-3 rounded-xl border bg-bg p-3 ${
        selected ? "border-2 border-dark" : "border-line"
      }`}
    >
      <span aria-hidden className="size-10 flex-none rounded-full bg-night" />
      <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <span className="block max-w-full truncate text-[15px] font-semibold">{row.name}</span>
        <span className="block max-w-full truncate text-xs text-muted">{subtitle(row)}</span>
        <StatusPill status={row.status} />
      </span>
      <span className="flex flex-none flex-col items-end">
        <b className="text-[22px] leading-none font-bold tabular-nums">{fmt.format(row.stepsToday)}</b>
        <span className="mt-0.5 text-[11px] text-muted">
          {offline ? `as of ${formatCampTime(new Date(row.lastSyncAt))}` : "steps today"}
        </span>
        {!offline && <Sparkline values={row.sparkline} />}
      </span>
    </Link>
  );
}

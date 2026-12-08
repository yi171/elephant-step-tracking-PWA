import Link from "next/link";
import type { HerdRow } from "@/lib/api/types";
import { formatCampTime } from "@/lib/domain";
import { ago } from "@/lib/herd/view";
import { Sparkline } from "./Sparkline";
import { StatusPill } from "./StatusPill";

const fmt = new Intl.NumberFormat("en-US");

const AVATARS = [
  "bg-avatar-1", "bg-avatar-2", "bg-avatar-3", "bg-avatar-4",
  "bg-avatar-5", "bg-avatar-6", "bg-avatar-7", "bg-avatar-8",
];

/** Stable colour per elephant, derived from its id. */
function avatarClass(id: string): string {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATARS[h % AVATARS.length];
}

function stepsColor(row: HerdRow): string {
  if (row.status === "offline") return "text-muted";
  if (row.status === "low") return "text-alert-text";
  if (row.baselineDay !== null) return "text-info-text";
  return "text-active-text";
}

export function subtitle(row: HerdRow): string | null {
  if (row.status === "offline") return `last sync ${ago(row.minutesSinceSync)}`;
  if (row.baselineDay !== null) return `Only ${row.baselineDay} days of data`;
  return null;
}

export function ElephantRow({ row, selected = false }: { row: HerdRow; selected?: boolean }) {
  const offline = row.status === "offline";
  const note = subtitle(row);
  return (
    <Link
      href={`/elephants/${row.id}`}
      aria-current={selected ? "page" : undefined}
      className={`flex min-h-[94px] items-center gap-3 rounded-xl border bg-bg p-3 ${
        selected ? "border-2 border-dark" : "border-line"
      }`}
    >
      <span
        aria-hidden
        className={`size-13 flex-none rounded-full border border-line ${avatarClass(row.id)}`}
      />
      <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <span className="block max-w-full truncate text-[17px] font-semibold">{row.name}</span>
        {note && <span className="block max-w-full truncate text-[14px] text-muted">{note}</span>}
        {row.status !== "normal" && <StatusPill status={row.status} />}
      </span>
      <span className="flex flex-none flex-col items-end">
        <b className={`text-[28px] leading-none font-bold tabular-nums ${stepsColor(row)}`}>{fmt.format(row.stepsToday)}</b>
        {offline ? (
          <span className="mt-0.5 text-[14px] text-muted">
            as of {formatCampTime(new Date(row.lastSyncAt))}
          </span>
        ) : (
          <Sparkline values={row.sparkline} />
        )}
      </span>
    </Link>
  );
}

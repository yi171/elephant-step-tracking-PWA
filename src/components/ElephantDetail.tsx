"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import { DailyChart } from "./DailyChart";
import { apiSend, HttpError, useApi } from "@/lib/client";
import type { ElephantResponse } from "@/lib/api/types";
import {
  collarCardLine,
  collarRows,
  compareText,
  dayTiles,
  pickBanner,
  rangeTiles,
  stepsLabel,
  stripLabels,
  updatedText,
  formatSteps,
  type Banner,
} from "@/lib/domain";
import { Button } from "./Button";
import { HourlyChart } from "./HourlyChart";
import { SegmentedControl } from "./SegmentedControl";
import { Sheet } from "./Sheet";
import { ErrorState, LoadingRows, StaleBanner } from "./StateViews";
import { StatTile } from "./StatTile";
import { useToast } from "./Toast";

type Range = "day" | "week" | "month";
const RANGES = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
] as const;

const isRange = (v: string | null): v is Range => v === "day" || v === "week" || v === "month";

/**
 * Last range picked in this session. Each bottom tab is its own route, so the
 * detail pane remounts on every tab switch; this keeps the range across them.
 */
let lastRange: Range = "day";

/** `?range=` wins (refresh / shared link), else the last pick. Client only. */
function initialRange(): Range {
  if (typeof window === "undefined") return "day";
  const v = new URLSearchParams(window.location.search).get("range");
  return isRange(v) ? v : lastRange;
}

const BANNER_STYLE: Record<Banner["kind"], string> = {
  offline: "border-dashed border-line-strong bg-surface text-dark",
  no_movement: "border-alert-line bg-alert-bg text-alert-text",
  low: "border-alert-line bg-alert-bg text-alert-text",
  building: "border-info-line bg-info-bg text-info-text",
};

const CELL_STYLE = { active: "bg-active", resting: "bg-resting", nodata: "bg-line" } as const;

const BACK = (
  <Link
    href="/"
    className="-ml-1 inline-flex min-h-11 items-center px-1 text-[15px] text-dark md:hidden"
  >
    ‹ Elephants
  </Link>
);

function MoreButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label="More"
      onClick={onClick}
      className="flex size-11 flex-none items-center justify-center rounded-xl text-[20px] font-bold text-dark"
    >
      ···
    </button>
  );
}

export function ElephantDetail({ id }: { id: string }) {
  const { data, error, stale, updatedAt, refresh } = useApi<ElephantResponse>(
    `/api/elephants/${id}`,
  );
  const toast = useToast();
  const [range, setRangeState] = useState<Range>(initialRange);
  const setRange = (r: Range) => {
    lastRange = r;
    setRangeState(r);
    const url = new URL(window.location.href);
    if (r === "day") url.searchParams.delete("range");
    else url.searchParams.set("range", r);
    window.history.replaceState(window.history.state, "", url);
  };
  const [sheet, setSheet] = useState<"more" | "collar" | null>(null);

  if (!data) {
    if (error instanceof HttpError && error.status === 404) notFound();
    return (
      <div className="flex flex-col gap-3">
        {BACK}
        {error ? (
          <ErrorState onRetry={() => void refresh()} />
        ) : (
          <LoadingRows rows={3} />
        )}
      </div>
    );
  }

  const { elephant, evaluation: ev, now, rules } = data;
  const offline = ev.rules.collarOffline.triggered;
  const banner = pickBanner(ev, elephant);
  const tiles = dayTiles(ev);
  const strip = stripLabels(ev.cells);
  const subtitle = `${elephant.tag}  | Collar ${elephant.collar.id}`;

  const markChecked = async () => {
    setSheet(null);
    try {
      await apiSend("POST", `/api/elephants/${id}/checked`);
      toast("Marked as checked");
    } catch {
      toast("Could not mark as checked. Try again.");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Phone nav bar */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center md:hidden">
        <div>{BACK}</div>
        <div className="min-w-0 text-center">
          <h1 className="truncate text-[17px] font-bold leading-tight">{elephant.name}</h1>
          <p className="truncate text-xs text-muted">{subtitle}</p>
        </div>
        <div className="flex justify-end">
          <MoreButton onClick={() => setSheet("more")} />
        </div>
      </div>
      {/* iPad pane header */}
      <div className="hidden items-center gap-3 md:flex">
        <h1 className="text-[22px] font-bold leading-tight">{elephant.name}</h1>
        <span className="min-w-0 flex-1 truncate text-[13px] text-muted">{subtitle}</span>
        <MoreButton onClick={() => setSheet("more")} />
      </div>

      {stale && <StaleBanner updatedAt={updatedAt} />}

      {banner && (
        <div role="status" className={`rounded-[10px] border px-3.5 py-3 text-[13px] ${BANNER_STYLE[banner.kind]}`}>
          <b className="mb-0.5 block text-sm">{banner.title}</b>
          {banner.text}
        </div>
      )}

      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-[40px] font-bold leading-none">{formatSteps(ev.stepsToday)}</span>
          <span className="text-sm text-muted">{stepsLabel(ev)}</span>
        </div>
        <p className="mt-1.5 text-[13px] text-muted">{compareText(ev)}</p>
        <p className="mt-0.5 text-[13px] text-muted">{updatedText(ev)}</p>
      </div>

      <SegmentedControl label="Range" options={RANGES} value={range} onChange={setRange} />

      {range === "day" ? (
        <>
          <section className="rounded-xl border border-line bg-bg p-3">
            <div className="mb-2 flex items-baseline justify-between">
              <b className="text-sm">Steps per hour</b>
              <span className="text-xs text-muted">Today</span>
            </div>
            <HourlyChart
              today={ev.todayHours}
              avg={ev.avgHours}
              now={now}
              offlineSyncAt={offline ? ev.lastSyncAt : null}
            />
          </section>

          <div className="flex gap-2.5">
            {tiles.map((t) => (
              <StatTile key={t.label} value={t.value} label={t.label} />
            ))}
          </div>
        </>
      ) : (
        <>
          <section className="rounded-xl border border-line bg-bg p-3">
            <div className="mb-2 flex items-baseline justify-between">
              <b className="text-sm">Steps per day</b>
              <span className="text-xs text-muted">{range === "week" ? "Last 7 days" : "Last 30 days"}</span>
            </div>
            <DailyChart
              key={range}
              days={range === "week" ? ev.week : ev.month}
              avg={range === "week" ? ev.weekAvg : ev.monthAvg}
              label={`Steps per day, ${range === "week" ? "last 7 days" : "last 30 days"}`}
            />
          </section>

          <div className="flex gap-2.5">
            {rangeTiles(range === "week" ? ev.week : ev.month, rules.belowBaseline.pct).map((t) => (
              <StatTile key={t.label} value={t.value} label={t.label} />
            ))}
          </div>
        </>
      )}

      <button
        type="button"
        onClick={() => setSheet("collar")}
        className="flex min-h-14 items-center gap-2 rounded-xl border border-line bg-bg px-3 py-2.5 text-left"
      >
        <span className="min-w-0 flex-1">
          <b className="block text-[15px]">Collar {elephant.collar.id}</b>
          <span className="block text-xs text-muted">{collarCardLine(elephant, ev)}</span>
        </span>
        <span aria-hidden className="text-xl text-muted">
          ›
        </span>
      </button>

      <section className="rounded-xl border border-line bg-bg p-3">
        <b className="text-sm">Activity last 24h</b>
        <div className="mt-2.5 flex gap-0.5" role="img" aria-label="Active and resting hours, oldest first">
          {ev.cells.map((c, i) => (
            <i
              key={i}
              title={`${String(c.hour).padStart(2, "0")}:00 · ${c.steps == null ? "no data" : `${formatSteps(c.steps)} steps`}`}
              className={`h-7 min-w-0 flex-1 rounded-[2px] ${CELL_STYLE[c.state]}`}
            />
          ))}
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-muted">
          <span>{strip.first}</span>
          <span>{strip.last}</span>
        </div>
        <div className="mt-2 flex gap-4 text-[13px] ">
          {(
            [
              ["Active", "bg-active"],
              ["Resting", "bg-resting"],
              ["No data", "bg-line"],
            ] as const
          ).map(([label, cls]) => (
            <span key={label} className="flex items-center gap-1.5">
              <i aria-hidden className={`inline-block size-2.5 rounded-[2px] ${cls}`} />
              {label}
            </span>
          ))}
        </div>
      </section>

      <Sheet open={sheet === "more"} onClose={() => setSheet(null)} title={elephant.name}>
        <div className="flex flex-col gap-2">
          <Button variant="secondary" onClick={() => void markChecked()}>
            Mark as checked
          </Button>
          <Button variant="secondary" onClick={() => setSheet("collar")}>
            Collar details
          </Button>
        </div>
      </Sheet>
      <Sheet open={sheet === "collar"} onClose={() => setSheet(null)} title={`Collar ${elephant.collar.id}`}>
        <dl className="flex flex-col">
          {collarRows(elephant, ev).map((r) => (
            <div key={r.label} className="flex justify-between gap-4 border-b border-line py-2.5 text-[15px] last:border-b-0">
              <dt className="text-muted">{r.label}</dt>
              <dd className="text-right font-semibold">{r.value}</dd>
            </div>
          ))}
        </dl>
      </Sheet>
    </div>
  );
}

"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  CHART_HEIGHT,
  hourChartGeometry,
  hourTooltip,
  type Instant,
} from "@/lib/domain";

const FALLBACK_WIDTH = 330;

/**
 * Today's steps per clock hour (solid bars) against the 7-day average (dashed
 * outline bars). SVG at the card's real width. Tap a bar for its numbers, tap
 * it again to hide them.
 */
export function HourlyChart({
  today,
  avg,
  now,
  offlineSyncAt = null,
}: {
  today: readonly (number | null)[];
  avg: readonly number[] | null;
  /** The API response's `now`. */
  now: Instant;
  /** Last sync time; pass only when the collar is offline. */
  offlineSyncAt?: Instant | null;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(FALLBACK_WIDTH);
  const [tip, setTip] = useState<number | null>(null);

  // Layout effect: measure before first paint so the chart never flashes at the fallback width.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth || FALLBACK_WIDTH);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const g = hourChartGeometry({ width, today, avg, now, offlineSyncAt });
  const label = tip === null ? null : hourTooltip(tip, today, avg);
  const tipW = label ? label.length * 5.7 + 12 : 0;
  const tipX = label ? Math.min(Math.max(0, tip! * g.slot + g.slot / 2 - tipW / 2), g.width - tipW) : 0;
  const bottom = g.axisY + 1;

  return (
    <div>
      <div ref={box} className="w-full">
        <svg
          width={g.width}
          height={CHART_HEIGHT}
          viewBox={`0 0 ${g.width} ${CHART_HEIGHT}`}
          role="group"
          aria-label="Steps per hour today"
          className="block max-w-full select-none text-[10px]"
        >
          {g.nightBands.map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={g.top} width={b.width} height={g.plotHeight} className="fill-night-tint" />
              <text x={b.x + 4} y={g.top + 11} className="fill-night-text" fontWeight={600}>
                Night
              </text>
            </g>
          ))}
          {g.bars.map((b, h) =>
            b ? (
              <rect
                key={`b${h}`}
                x={b.x}
                y={b.y}
                width={b.width}
                height={b.height}
                className={tip === h ? "fill-data-hi" : "fill-data"}
              />
            ) : null,
          )}
          {g.avgBars?.map((b, h) => (
            <rect
              key={`a${h}`}
              x={b.x}
              y={b.y}
              width={b.width}
              height={b.height}
              fill="none"
              strokeWidth={1.5}
              strokeDasharray="3 2"
              className="stroke-avg"
            />
          ))}
          <line x1={0} x2={g.width} y1={g.axisY} y2={g.axisY} className="stroke-line-strong" />
          {g.syncX !== null && (
            <>
              <line
                x1={g.syncX}
                x2={g.syncX}
                y1={g.top}
                y2={bottom}
                strokeWidth={2}
                strokeDasharray="4 3"
                className="stroke-sync"
              />
              <text x={g.syncX + 4} y={g.top + 24} fontWeight={600} className="fill-sync">
                Last sync
              </text>
            </>
          )}
          <line
            x1={g.nowX}
            x2={g.nowX}
            y1={g.top}
            y2={bottom}
            strokeWidth={2}
            className="stroke-now"
          />
          <text x={g.nowX + 4} y={g.top + 11} fontWeight={700} className="fill-now">
            Now
          </text>
          {g.ticks.map((t) => (
            <text key={t.hour} x={t.x} y={CHART_HEIGHT - 3} textAnchor={t.anchor} className="fill-muted">
              {String(t.hour).padStart(2, "0")}:00
            </text>
          ))}
          {/* Tap targets: a full-height column per hour. */}
          {Array.from({ length: 24 }, (_, h) => (
            <rect
              key={`t${h}`}
              x={h * g.slot}
              y={g.top}
              width={g.slot}
              height={g.plotHeight}
              fill="transparent"
              role="button"
              tabIndex={0}
              aria-label={hourTooltip(h, today, avg)}
              aria-pressed={tip === h}
              className="cursor-pointer outline-none focus-visible:stroke-ink"
              onClick={() => setTip(tip === h ? null : h)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTip(tip === h ? null : h);
                }
              }}
            />
          ))}
          {label && (
            <g pointerEvents="none">
              <rect x={tipX} y={0} width={tipW} height={16} rx={4} className="fill-ink" />
              <text x={tipX + 6} y={11.5} className="fill-bg">
                {label}
              </text>
            </g>
          )}
        </svg>
      </div>
      <div className="mt-2 flex gap-4 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <i aria-hidden className="inline-block size-2.5 rounded-[2px] bg-data" />
          Today
        </span>
        {avg && (
          <span className="flex items-center gap-1.5">
            <i aria-hidden className="inline-block size-2.5 border-[1.5px] border-dashed border-avg" />
            7-day average
          </span>
        )}
      </div>
    </div>
  );
}

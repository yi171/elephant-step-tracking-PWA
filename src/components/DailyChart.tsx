"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { dailyChartGeometry, dayTooltip, type DayTotal } from "@/lib/domain";

const FALLBACK_WIDTH = 330;

/**
 * Daily step totals as SVG bars (Week: 7, Month: 30) with a dashed average
 * line. Today's partial bar is lighter with a dashed outline. Tap a bar for its
 * numbers, tap it again to hide them.
 */
export function DailyChart({
  days,
  avg,
  label,
}: {
  days: readonly DayTotal[];
  avg: number | null;
  /** Accessible name, e.g. "Steps per day, last 7 days". */
  label: string;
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

  const g = dailyChartGeometry({ width, days, avg });
  const text = tip === null || !days[tip] ? null : dayTooltip(days[tip]);
  const tipW = text ? text.length * 5.7 + 12 : 0;
  const tipX = text ? Math.min(Math.max(0, tip! * g.slot + g.slot / 2 - tipW / 2), g.width - tipW) : 0;
  const toggle = (i: number) => setTip(tip === i ? null : i);

  return (
    <div>
      <div ref={box} className="w-full">
        <svg
          width={g.width}
          height={g.height}
          viewBox={`0 0 ${g.width} ${g.height}`}
          role="group"
          aria-label={label}
          className="block max-w-full select-none text-[10px]"
        >
          {g.avgLine && (
            <line
              x1={0}
              x2={g.width}
              y1={g.avgLine.y}
              y2={g.avgLine.y}
              strokeWidth={1.5}
              strokeDasharray="4 3"
              className="stroke-avg"
            />
          )}
          {g.bars.map((b, i) =>
            b ? (
              <rect
                key={`b${i}`}
                x={b.x}
                y={b.y}
                width={b.width}
                height={b.height}
                className={tip === i ? "fill-data-hi" : "fill-data"}
                {...(b.today
                  ? { opacity: 0.45, strokeWidth: 1.5, strokeDasharray: "3 2", stroke: "currentColor" }
                  : {})}
              />
            ) : null,
          )}
          {g.stubs.map((s, i) =>
            s ? (
              <line
                key={`s${i}`}
                x1={s.x1}
                x2={s.x2}
                y1={s.y}
                y2={s.y}
                strokeDasharray="2 2"
                className="stroke-line-strong"
              />
            ) : null,
          )}
          <line x1={0} x2={g.width} y1={g.axisY} y2={g.axisY} className="stroke-line-strong" />
          {g.bars.map((b, i) =>
            b?.valueLabel ? (
              <text
                key={`v${i}`}
                x={b.valueLabel.x}
                y={b.valueLabel.y}
                textAnchor="middle"
                fontSize={9}
                className={b.valueLabel.inside ? "fill-bg" : "fill-muted"}
              >
                {b.valueLabel.text}
              </text>
            ) : null,
          )}
          {g.avgLine && (
            <text
              x={g.width - 2}
              y={g.avgLine.y - 3}
              textAnchor="end"
              fontSize={9}
              fontWeight={600}
              paintOrder="stroke"
              strokeWidth={3}
              className="fill-ink stroke-bg"
            >
              {g.avgLine.label}
            </text>
          )}
          {g.labels.map((l) => (
            <text key={l.index} x={l.x} y={g.height - 3} textAnchor={l.anchor} className="fill-muted">
              {l.text}
            </text>
          ))}
          {/* Tap targets: a full-height column per day. */}
          {days.map((d, i) => (
            <rect
              key={`t${i}`}
              x={i * g.slot}
              y={g.top}
              width={g.slot}
              height={g.plotHeight}
              fill="transparent"
              role="button"
              tabIndex={0}
              aria-label={dayTooltip(d)}
              aria-pressed={tip === i}
              className="cursor-pointer outline-none focus-visible:stroke-ink"
              onClick={() => toggle(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggle(i);
                }
              }}
            />
          ))}
          {text && (
            <g pointerEvents="none">
              <rect x={tipX} y={0} width={tipW} height={16} rx={4} className="fill-ink" />
              <text x={tipX + 6} y={11.5} className="fill-bg">
                {text}
              </text>
            </g>
          )}
        </svg>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <i aria-hidden className="inline-block size-2.5 rounded-[2px] bg-data" />
          Daily total
        </span>
        <span className="flex items-center gap-1.5">
          <i aria-hidden className="inline-block size-2.5 rounded-[2px] border border-dashed border-ink bg-data/45" />
          Today so far
        </span>
        {avg !== null && (
          <span className="flex items-center gap-1.5">
            <i aria-hidden className="inline-block h-0 w-3.5 border-t-[1.5px] border-dashed border-avg" />
            Average
          </span>
        )}
      </div>
    </div>
  );
}

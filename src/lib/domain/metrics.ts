// Rules engine. Pure: time is always passed in, nothing reads the clock.
// Reference: metrics() in docs/reference/lofi-prototype.html, spec §5.

import {
  DEFAULT_RULES,
  type Alert,
  type DaySteps,
  type Elephant,
  type RuleSettings,
  type Status,
} from "./types";
import {
  MS_HOUR,
  MS_MINUTE,
  addCampDays,
  campDate,
  campHour,
  campInstant,
  formatCampTime,
} from "./time";

/** An hour with fewer steps than this counts as resting. */
export const RESTING_STEPS_PER_HOUR = 150;
/** Steps in one hour of continuous walking (assumption to confirm). */
export const ACTIVE_STEPS_PER_HOUR = 2400;
/** Below-baseline is only evaluated once the average-to-now reaches this. */
export const MIN_BASELINE_STEPS = 800;
/** Full days of data needed for a baseline. */
export const BASELINE_DAYS = 7;

export type CellState = "active" | "resting" | "nodata";

export interface ActivityCell {
  /** Camp clock hour 0-23 this cell covers. */
  hour: number;
  steps: number | null;
  state: CellState;
}

export interface DayTotal {
  date: string;
  /** null = no data for that day. Today is partial (up to the last sync). */
  steps: number | null;
  today: boolean;
}

export interface Evaluation {
  elephantId: string;
  status: Status;
  lastSyncAt: string;
  minutesSinceSync: number;

  /** Steps today, counted only up to the last sync. */
  stepsToday: number;
  /** 24 values: whole hours, the last partial hour pro-rated, null after the last sync. */
  todayHours: (number | null)[];
  /** 7-day average per clock hour, or null with fewer than 7 full days. */
  avgHours: number[] | null;
  /** 7-day average cumulated up to the last sync. */
  avgToNow: number | null;
  /** (today - avgToNow) / avgToNow * 100; null without a baseline. */
  deltaPct: number | null;
  baselineBuilding: boolean;
  /** "day N of 7" while building, else null. */
  baselineDay: number | null;

  lastStepAt: string | null;
  minutesSinceStep: number | null;

  rules: {
    collarOffline: { enabled: boolean; triggered: boolean };
    noMovement: { enabled: boolean; triggered: boolean };
    belowBaseline: {
      enabled: boolean;
      /** Baseline exists and avgToNow >= 800. */
      evaluable: boolean;
      /** Below the threshold now (status effect), even if the alert is suppressed. */
      triggered: boolean;
      /** Suppressed by no-movement for the same elephant. */
      suppressed: boolean;
      /** When the cumulative count first crossed below the threshold today. */
      crossedAt: string | null;
    };
  };

  /** Last 24 clock hours, oldest first, ending with the current hour. */
  cells: ActivityCell[];
  activeHours: number;
  longestRestHours: number;

  /** Daily totals, oldest first, today (partial) last. */
  week: DayTotal[];
  month: DayTotal[];
  weekAvg: number | null;
  monthAvg: number | null;

  /** Alerts raised today (ids are stable). */
  alerts: Alert[];
}

const sum = (a: readonly (number | null)[]) => a.reduce<number>((s, v) => s + (v ?? 0), 0);
const iso = (ms: number) => new Date(ms).toISOString();
const isFull = (h: readonly (number | null)[] | undefined): h is number[] =>
  !!h && h.length === 24 && h.every((v) => v != null);

export function formatDuration(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const r = m % 60;
  return h <= 0 ? `${r} min` : `${h} h${r ? ` ${r} m` : ""}`;
}

export const alertId = (type: Alert["type"], elephantId: string, date: string) =>
  `${type}-${elephantId}-${date}`;

export function evaluateElephant(
  elephant: Elephant,
  days: readonly DaySteps[],
  now: Date,
  rules: RuleSettings = DEFAULT_RULES,
): Evaluation {
  const nowMs = now.getTime();
  const today = campDate(now);
  const todayStart = campInstant(today).getTime();
  const nowHour = Math.floor(campHour(now));

  const byDate = new Map<string, readonly (number | null)[]>();
  for (const d of days) if (d.elephantId === elephant.id) byDate.set(d.date, d.hours);
  const hoursOn = (offset: number) => byDate.get(addCampDays(today, offset));

  // Data is only known up to the last sync.
  const lastSyncMs = Math.min(Date.parse(elephant.collar.lastSyncAt), nowMs);
  const minutesSinceSync = Math.max(0, (nowMs - lastSyncMs) / MS_MINUTE);
  const cutH = Math.min(24, Math.max(0, (lastSyncMs - todayStart) / MS_HOUR));
  const offline = rules.collarOffline.enabled && minutesSinceSync >= rules.collarOffline.hours * 60;

  const raw = hoursOn(0);
  const todayHours: (number | null)[] = Array.from({ length: 24 }, (_, h) => {
    const v = raw?.[h] ?? null;
    if (v == null) return null;
    if (h + 1 <= cutH) return v;
    if (h < cutH) return Math.round(v * (cutH - h));
    return null;
  });
  const stepsToday = sum(todayHours);

  // 7-day hourly average: needs the 7 previous days complete.
  const prev = Array.from({ length: BASELINE_DAYS }, (_, i) => hoursOn(-(i + 1)));
  const avgHours = prev.every(isFull)
    ? Array.from({ length: 24 }, (_, h) => sum(prev.map((p) => p![h])) / BASELINE_DAYS)
    : null;
  let fullPrev = 0;
  while (fullPrev < BASELINE_DAYS && isFull(prev[fullPrev])) fullPrev++;
  const baselineBuilding = avgHours === null;
  const baselineDay = baselineBuilding ? Math.min(BASELINE_DAYS, fullPrev + 1) : null;

  let avgToNow: number | null = null;
  let deltaPct: number | null = null;
  if (avgHours) {
    avgToNow = 0;
    for (let h = 0; h < 24; h++) {
      avgToNow += h + 1 <= cutH ? avgHours[h] : h < cutH ? avgHours[h] * (cutH - h) : 0;
    }
    deltaPct = avgToNow > 0 ? ((stepsToday - avgToNow) / avgToNow) * 100 : null;
  }

  // Below baseline: now, and when the cumulative count first crossed.
  const bb = rules.belowBaseline;
  const keep = 1 - bb.pct / 100;
  const evaluable = avgHours !== null && avgToNow !== null && avgToNow >= MIN_BASELINE_STEPS;
  const belowNow = bb.enabled && evaluable && stepsToday < avgToNow! * keep;
  let crossedMs: number | null = null;
  if (bb.enabled && avgHours) {
    let ct = 0;
    let ca = 0;
    for (let h = 0; h < 24; h++) {
      const v = todayHours[h];
      if (v == null) break;
      const whole = h + 1 <= cutH;
      ct += v;
      ca += whole ? avgHours[h] : avgHours[h] * (cutH - h);
      if (ca >= MIN_BASELINE_STEPS && ct < ca * keep) {
        crossedMs = whole ? todayStart + (h + 1) * MS_HOUR : lastSyncMs;
        break;
      }
    }
  }

  // Last step: latest hour with steps > 0, today first, then yesterday.
  let lastStepMs: number | null = null;
  for (let h = 23; h >= 0 && lastStepMs === null; h--) {
    const v = todayHours[h];
    if (v != null && v > 0) lastStepMs = h + 1 <= cutH ? todayStart + (h + 1) * MS_HOUR : lastSyncMs;
  }
  const yesterday = hoursOn(-1);
  for (let h = 23; h >= 0 && lastStepMs === null && yesterday; h--) {
    const v = yesterday[h];
    if (v != null && v > 0) lastStepMs = todayStart - (24 - (h + 1)) * MS_HOUR;
  }
  const minutesSinceStep = lastStepMs === null ? null : Math.max(0, (nowMs - lastStepMs) / MS_MINUTE);
  const nm = rules.noMovement;
  const noMove =
    nm.enabled && !offline && minutesSinceStep !== null && minutesSinceStep >= nm.hours * 60;

  const status: Status = offline ? "offline" : noMove || belowNow ? "low" : "normal";

  // Alerts raised today.
  const alerts: Alert[] = [];
  if (offline) {
    alerts.push({
      id: alertId("collar_offline", elephant.id, today),
      type: "collar_offline",
      elephantId: elephant.id,
      at: iso(lastSyncMs + rules.collarOffline.hours * MS_HOUR),
      title: `Collar offline: ${elephant.name}`,
      detail: `No data for ${formatDuration(minutesSinceSync)}`,
      readAt: null,
    });
  }
  if (noMove) {
    alerts.push({
      id: alertId("no_movement", elephant.id, today),
      type: "no_movement",
      elephantId: elephant.id,
      at: iso(lastStepMs! + nm.hours * MS_HOUR),
      title: `No movement: ${elephant.name}`,
      detail: `No steps recorded since ${formatCampTime(lastStepMs!)}`,
      readAt: null,
    });
  } else if (belowNow) {
    alerts.push({
      id: alertId("below_baseline", elephant.id, today),
      type: "below_baseline",
      elephantId: elephant.id,
      at: iso(crossedMs ?? lastSyncMs),
      title: `Low activity: ${elephant.name}`,
      detail: `${Math.round(-(deltaPct ?? 0))}% below the 7-day average`,
      readAt: null,
    });
  }

  // Last 24 clock hours, ending with the current hour.
  const cells: ActivityCell[] = [];
  for (let i = 0; i < 24; i++) {
    const hh = nowHour - 23 + i;
    const v = hh < 0 ? (yesterday?.[hh + 24] ?? null) : todayHours[hh];
    let state: ActivityCell["state"] = "nodata";
    if (v != null) {
      const covered = hh === nowHour ? Math.max(0.15, Math.min(campHour(now), cutH) - nowHour) : 1;
      state = v >= RESTING_STEPS_PER_HOUR * covered ? "active" : "resting";
    }
    cells.push({ hour: (hh + 24) % 24, steps: v, state });
  }
  const activeHours = todayHours.reduce<number>(
    (s, v) => s + (v == null ? 0 : Math.min(1, v / ACTIVE_STEPS_PER_HOUR)),
    0,
  );
  let longestRestHours = 0;
  let run = 0;
  for (const c of cells) {
    run = c.state === "resting" ? run + 1 : 0;
    longestRestHours = Math.max(longestRestHours, run);
  }

  // Daily totals: n-1 previous days plus today (partial).
  const totalOn = (offset: number): number | null => {
    const h = hoursOn(offset);
    return h ? sum(h) : null;
  };
  const series = (n: number): DayTotal[] => {
    const out: DayTotal[] = [];
    for (let d = n - 1; d >= 1; d--) out.push({ date: addCampDays(today, -d), steps: totalOn(-d), today: false });
    out.push({ date: today, steps: stepsToday, today: true });
    return out;
  };
  const avgOfPrev = (n: number): number | null => {
    const t = Array.from({ length: n }, (_, i) => totalOn(-(i + 1)));
    return t.every((x) => x !== null) ? sum(t) / n : null;
  };

  return {
    elephantId: elephant.id,
    status,
    lastSyncAt: iso(lastSyncMs),
    minutesSinceSync,
    stepsToday,
    todayHours,
    avgHours,
    avgToNow,
    deltaPct,
    baselineBuilding,
    baselineDay,
    lastStepAt: lastStepMs === null ? null : iso(lastStepMs),
    minutesSinceStep,
    rules: {
      collarOffline: { enabled: rules.collarOffline.enabled, triggered: offline },
      noMovement: { enabled: nm.enabled, triggered: noMove },
      belowBaseline: {
        enabled: bb.enabled,
        evaluable,
        triggered: belowNow,
        suppressed: belowNow && noMove,
        crossedAt: crossedMs === null ? null : iso(crossedMs),
      },
    },
    cells,
    activeHours,
    longestRestHours,
    week: series(7),
    month: series(30),
    weekAvg: avgOfPrev(7),
    monthAvg: avgOfPrev(30),
    alerts,
  };
}

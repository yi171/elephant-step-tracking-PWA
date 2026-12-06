// Pure response builders: data, now, rules and read state in, response out.
// No I/O, no clock. The route files are thin wrappers around these.

import { evaluateElephant, type Evaluation } from "@/lib/domain/metrics";
import type { Alert, Camp, DaySteps, Elephant, RuleSettings } from "@/lib/domain/types";
import type {
  AlertFilter,
  AlertItem,
  AlertsResponse,
  ElephantResponse,
  HerdResponse,
  HerdRow,
} from "./types";

/** Alert id -> ISO time it was marked read. */
export type ReadState = Readonly<Record<string, string>>;

/** One camp's slice of the data. */
export interface CampData {
  camp: Camp;
  elephants: Elephant[];
  days: DaySteps[];
  historicalAlerts: Alert[];
}

const evalAll = (data: CampData, now: Date, rules: RuleSettings) =>
  data.elephants.map((e) => ({ elephant: e, evaluation: evaluateElephant(e, data.days, now, rules) }));

export function buildHerd(data: CampData, now: Date, demo: boolean, rules: RuleSettings): HerdResponse {
  const rows: HerdRow[] = evalAll(data, now, rules).map(({ elephant: e, evaluation: ev }) => ({
    id: e.id,
    name: e.name,
    tag: e.tag,
    collarId: e.collar.id,
    status: ev.status,
    stepsToday: ev.stepsToday,
    deltaPct: ev.deltaPct,
    baselineDay: ev.baselineDay,
    lastSyncAt: ev.lastSyncAt,
    minutesSinceSync: ev.minutesSinceSync,
    sparkline: ev.cells.map((c) => c.steps),
  }));
  const online = rows.filter((r) => r.status !== "offline").map((r) => r.lastSyncAt);
  return {
    now: now.toISOString(),
    demo,
    camp: data.camp,
    updatedAt: online.length ? online.reduce((a, b) => (Date.parse(a) >= Date.parse(b) ? a : b)) : null,
    counts: {
      all: rows.length,
      attention: rows.filter((r) => r.status === "low").length,
      offline: rows.filter((r) => r.status === "offline").length,
    },
    rows,
  };
}

/** `null` when the elephant isn't in `data`. */
export function buildElephant(
  data: CampData,
  id: string,
  now: Date,
  demo: boolean,
  rules: RuleSettings,
): ElephantResponse | null {
  const elephant = data.elephants.find((e) => e.id === id);
  if (!elephant) return null;
  const evaluation: Evaluation = evaluateElephant(elephant, data.days, now, rules);
  return { now: now.toISOString(), demo, elephant, evaluation, rules };
}

/** All alerts of the camp (today's + historical), newest first, `readAt` from `read`. */
export function collectAlerts(data: CampData, now: Date, rules: RuleSettings, read: ReadState): AlertItem[] {
  const names = new Map(data.elephants.map((e) => [e.id, e.name]));
  const today = evalAll(data, now, rules).flatMap((x) => x.evaluation.alerts);
  const seen = new Set<string>();
  const items: AlertItem[] = [];
  for (const a of [...today, ...data.historicalAlerts]) {
    if (seen.has(a.id) || !names.has(a.elephantId)) continue;
    seen.add(a.id);
    items.push({
      ...a,
      elephantName: names.get(a.elephantId)!,
      // Historical alerts arrive already read; the store can only add reads.
      readAt: read[a.id] ?? a.readAt,
    });
  }
  return items.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}

export function buildAlerts(
  data: CampData,
  now: Date,
  demo: boolean,
  rules: RuleSettings,
  read: ReadState,
  filter: AlertFilter,
): AlertsResponse {
  const all = collectAlerts(data, now, rules, read);
  const unread = all.filter((a) => a.readAt === null);
  return {
    now: now.toISOString(),
    demo,
    unreadCount: unread.length,
    alerts: filter === "unread" ? unread : all,
  };
}

/** Ids of unread alerts, for "mark all read" (camp) or "checked" (one elephant). */
export function unreadAlertIds(
  data: CampData,
  now: Date,
  rules: RuleSettings,
  read: ReadState,
  elephantId?: string,
): string[] {
  return collectAlerts(data, now, rules, read)
    .filter((a) => a.readAt === null && (elephantId === undefined || a.elephantId === elephantId))
    .map((a) => a.id);
}

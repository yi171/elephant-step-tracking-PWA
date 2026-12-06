import { campDate, campInstant } from "@/lib/domain/time";
import type { DemoTime } from "./types";

export interface ResolvedNow {
  now: Date;
  demo: boolean;
}

const ISO_8601 = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

/** Parse an ISO 8601 date-time with an explicit offset. null if invalid. */
export function parseAt(at: string): Date | null {
  if (!ISO_8601.test(at)) return null;
  const ms = Date.parse(at);
  return Number.isNaN(ms) ? null : new Date(ms);
}

/**
 * Which time is "now": a valid `at` wins; otherwise demo time (today's camp
 * date at 14:02 camp time); otherwise the real time. `demo` is true only when
 * the demo time was applied. Returns null for an invalid `at`.
 */
export function resolveNow(
  at: string | null,
  demoTime: DemoTime,
  realNow: Date,
): ResolvedNow | null {
  if (at !== null) {
    const parsed = parseAt(at);
    return parsed ? { now: parsed, demo: false } : null;
  }
  if (demoTime === "14:02") {
    return { now: campInstant(campDate(realNow), 14 + 2 / 60), demo: true };
  }
  return { now: realNow, demo: false };
}

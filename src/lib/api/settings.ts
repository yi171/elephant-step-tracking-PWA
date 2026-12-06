import { DEFAULT_RULES } from "@/lib/domain/types";
import { CAMP_ID } from "@/lib/mock/generator";
import type { Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  campId: CAMP_ID,
  rules: DEFAULT_RULES,
  notifications: { push: false, quietHours: "off" },
  language: "en",
  demoTime: "14:02",
};

/** Allowed ranges (assumptions to confirm with the vets). */
export const LIMITS = {
  noMovementHours: { min: 1, max: 12 },
  belowBaselinePct: { min: 10, max: 90 },
  collarOfflineHours: { min: 1, max: 24 },
} as const;

export type ValidationResult =
  | { ok: true; settings: Settings }
  | { ok: false; error: string };

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

class Invalid extends Error {}
const fail = (msg: string): never => {
  throw new Invalid(msg);
};

function onlyKeys(o: Obj, allowed: readonly string[], path: string) {
  for (const k of Object.keys(o)) if (!allowed.includes(k)) fail(`Unknown key: ${path}${k}`);
}
function obj(v: unknown, path: string): Obj {
  return isObj(v) ? v : fail(`${path} must be an object`);
}
function bool(v: unknown, path: string): boolean {
  return typeof v === "boolean" ? v : fail(`${path} must be a boolean`);
}
function num(v: unknown, path: string, min: number, max: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max) {
    return fail(`${path} must be a number from ${min} to ${max}`);
  }
  return v;
}
function oneOf<T extends string>(v: unknown, path: string, allowed: readonly T[]): T {
  return typeof v === "string" && (allowed as readonly string[]).includes(v)
    ? (v as T)
    : fail(`${path} must be one of ${allowed.join(", ")}`);
}

/**
 * Merge a partial settings object over `current` and validate it. Unknown keys
 * and out-of-range values are rejected. `campIds` are the camps that exist.
 */
export function applySettingsPatch(
  current: Settings,
  patch: unknown,
  campIds: readonly string[],
): ValidationResult {
  try {
    const p = obj(patch, "settings");
    onlyKeys(p, ["campId", "rules", "notifications", "language", "demoTime"], "");
    const next: Settings = structuredClone(current);

    if ("campId" in p) next.campId = oneOf(p.campId, "campId", campIds);
    if ("language" in p) next.language = oneOf(p.language, "language", ["en", "th"]);
    if ("demoTime" in p) next.demoTime = oneOf(p.demoTime, "demoTime", ["live", "14:02"]);

    if ("notifications" in p) {
      const n = obj(p.notifications, "notifications");
      onlyKeys(n, ["push", "quietHours"], "notifications.");
      if ("push" in n) next.notifications.push = bool(n.push, "notifications.push");
      if ("quietHours" in n) {
        next.notifications.quietHours = oneOf(n.quietHours, "notifications.quietHours", [
          "off",
          "22:00-06:00",
          "23:00-05:00",
        ]);
      }
    }

    if ("rules" in p) {
      const r = obj(p.rules, "rules");
      onlyKeys(r, ["noMovement", "belowBaseline", "collarOffline"], "rules.");
      const rule = (
        key: "noMovement" | "belowBaseline" | "collarOffline",
        field: "hours" | "pct",
        min: number,
        max: number,
      ) => {
        if (!(key in r)) return;
        const o = obj(r[key], `rules.${key}`);
        onlyKeys(o, ["enabled", field], `rules.${key}.`);
        const target = next.rules[key] as { enabled: boolean } & Record<string, number | boolean>;
        if ("enabled" in o) target.enabled = bool(o.enabled, `rules.${key}.enabled`);
        if (field in o) target[field] = num(o[field], `rules.${key}.${field}`, min, max);
      };
      rule("noMovement", "hours", LIMITS.noMovementHours.min, LIMITS.noMovementHours.max);
      rule("belowBaseline", "pct", LIMITS.belowBaselinePct.min, LIMITS.belowBaselinePct.max);
      rule("collarOffline", "hours", LIMITS.collarOfflineHours.min, LIMITS.collarOfflineHours.max);
    }
    return { ok: true, settings: next };
  } catch (e) {
    if (e instanceof Invalid) return { ok: false, error: e.message };
    throw e;
  }
}

/** Stored settings from an untrusted source: invalid or missing -> defaults. */
export function parseStoredSettings(raw: unknown, campIds: readonly string[]): Settings {
  if (raw === undefined || raw === null) return structuredClone(DEFAULT_SETTINGS);
  const r = applySettingsPatch(DEFAULT_SETTINGS, raw, campIds);
  return r.ok ? r.settings : structuredClone(DEFAULT_SETTINGS);
}

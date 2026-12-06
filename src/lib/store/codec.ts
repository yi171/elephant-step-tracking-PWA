// Pure cookie (de)serialisation for the dummy-phase store.

import { MS_DAY } from "@/lib/domain/time";
import { parseStoredSettings } from "@/lib/api/settings";
import type { Settings } from "@/lib/api/types";
import type { ReadIds } from ".";

export const SETTINGS_COOKIE = "nei_settings";
export const READ_COOKIE = "nei_read";
export const READ_TTL_DAYS = 31;
const MAX_READ_IDS = 300;

function parseJson(raw: string | undefined): unknown {
  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export function decodeSettings(raw: string | undefined, campIds: readonly string[]): Settings {
  return parseStoredSettings(parseJson(raw), campIds);
}

export const encodeSettings = (s: Settings): string => JSON.stringify(s);

/** Valid entries only; entries older than 31 days (relative to `now`) are dropped. */
export function decodeReadIds(raw: string | undefined, now: Date): ReadIds {
  const v = parseJson(raw);
  const out: ReadIds = {};
  if (typeof v !== "object" || v === null || Array.isArray(v)) return out;
  const cutoff = now.getTime() - READ_TTL_DAYS * MS_DAY;
  for (const [id, at] of Object.entries(v)) {
    if (typeof at !== "string") continue;
    const ms = Date.parse(at);
    if (Number.isNaN(ms) || ms < cutoff) continue;
    out[id] = at;
  }
  return out;
}

export function addReadIds(current: ReadIds, ids: readonly string[], now: Date): ReadIds {
  const next = { ...decodeReadIds(JSON.stringify(current), now) };
  for (const id of ids) next[id] ??= now.toISOString();
  const entries = Object.entries(next).sort((a, b) => Date.parse(b[1]) - Date.parse(a[1]));
  return Object.fromEntries(entries.slice(0, MAX_READ_IDS));
}

export const encodeReadIds = (r: ReadIds): string => JSON.stringify(r);

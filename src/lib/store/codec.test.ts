import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS } from "@/lib/api/settings";
import { addReadIds, decodeReadIds, decodeSettings, encodeReadIds, encodeSettings } from "./codec";

const now = new Date("2026-12-06T07:02:00Z");
const daysAgo = (n: number) => new Date(now.getTime() - n * 86_400_000).toISOString();

describe("settings cookie", () => {
  it("round-trips", () => {
    const s = { ...DEFAULT_SETTINGS, language: "th" as const };
    expect(decodeSettings(encodeSettings(s), ["camp-1"])).toEqual(s);
  });
  it("falls back to defaults for missing, malformed or invalid values", () => {
    expect(decodeSettings(undefined, ["camp-1"])).toEqual(DEFAULT_SETTINGS);
    expect(decodeSettings("{not json", ["camp-1"])).toEqual(DEFAULT_SETTINGS);
    expect(decodeSettings('{"language":"zz"}', ["camp-1"])).toEqual(DEFAULT_SETTINGS);
  });
});

describe("read cookie", () => {
  it("prunes ids older than 31 days", () => {
    const raw = JSON.stringify({ old: daysAgo(32), recent: daysAgo(30) });
    expect(Object.keys(decodeReadIds(raw, now))).toEqual(["recent"]);
  });
  it("ignores malformed values", () => {
    expect(decodeReadIds(undefined, now)).toEqual({});
    expect(decodeReadIds("[1]", now)).toEqual({});
    expect(decodeReadIds('{"a":5,"b":"nope"}', now)).toEqual({});
  });
  it("adds ids without overwriting earlier read times", () => {
    const first = addReadIds({}, ["a"], new Date(daysAgo(1)));
    const next = addReadIds(first, ["a", "b"], now);
    expect(next.a).toBe(daysAgo(1));
    expect(next.b).toBe(now.toISOString());
    expect(decodeReadIds(encodeReadIds(next), now)).toEqual(next);
  });
});

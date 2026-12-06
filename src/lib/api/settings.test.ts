import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS, applySettingsPatch, parseStoredSettings } from "./settings";

const camps = ["camp-1", "camp-2"];
const patch = (p: unknown) => applySettingsPatch(DEFAULT_SETTINGS, p, camps);

describe("applySettingsPatch", () => {
  it("merges a partial object", () => {
    const r = patch({ rules: { belowBaseline: { pct: 30 } }, language: "th" });
    expect(r.ok && r.settings.rules.belowBaseline).toEqual({ enabled: true, pct: 30 });
    expect(r.ok && r.settings.rules.noMovement).toEqual(DEFAULT_SETTINGS.rules.noMovement);
    expect(r.ok && r.settings.language).toBe("th");
  });

  it("does not mutate the current settings", () => {
    patch({ rules: { noMovement: { enabled: false } } });
    expect(DEFAULT_SETTINGS.rules.noMovement.enabled).toBe(true);
  });

  it("rejects unknown keys at every level", () => {
    expect(patch({ foo: 1 }).ok).toBe(false);
    expect(patch({ rules: { foo: {} } }).ok).toBe(false);
    expect(patch({ rules: { noMovement: { pct: 3 } } }).ok).toBe(false);
    expect(patch({ notifications: { sound: true } }).ok).toBe(false);
  });

  it("rejects out-of-range and wrong-typed values", () => {
    expect(patch({ rules: { noMovement: { hours: 0 } } }).ok).toBe(false);
    expect(patch({ rules: { noMovement: { hours: 99 } } }).ok).toBe(false);
    expect(patch({ rules: { belowBaseline: { pct: 5 } } }).ok).toBe(false);
    expect(patch({ rules: { belowBaseline: { pct: 100 } } }).ok).toBe(false);
    expect(patch({ rules: { collarOffline: { hours: Number.NaN } } }).ok).toBe(false);
    expect(patch({ rules: { collarOffline: { enabled: "yes" } } }).ok).toBe(false);
    expect(patch({ language: "fr" }).ok).toBe(false);
    expect(patch({ demoTime: "09:00" }).ok).toBe(false);
    expect(patch({ campId: "camp-9" }).ok).toBe(false);
    expect(patch({ notifications: { quietHours: "01:00-02:00" } }).ok).toBe(false);
    expect(patch(null).ok).toBe(false);
    expect(patch([]).ok).toBe(false);
  });
});

describe("parseStoredSettings", () => {
  it("falls back to defaults when missing or invalid", () => {
    expect(parseStoredSettings(undefined, camps)).toEqual(DEFAULT_SETTINGS);
    expect(parseStoredSettings({ language: "xx" }, camps)).toEqual(DEFAULT_SETTINGS);
    expect(parseStoredSettings("junk", camps)).toEqual(DEFAULT_SETTINGS);
  });
});

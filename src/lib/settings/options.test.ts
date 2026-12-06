import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS } from "@/lib/api/settings";
import {
  THRESHOLD_OPTIONS,
  demoTimeLabel,
  languageLabel,
  mergeSettingsPatch,
  quietHoursLabel,
  ruleValueLabel,
  thresholdLabel,
  thresholdOptionLabel,
} from "./options";

describe("threshold options", () => {
  it("matches the spec", () => {
    expect(THRESHOLD_OPTIONS.noMovement).toEqual([1, 2, 3, 4, 6]);
    expect(THRESHOLD_OPTIONS.belowBaseline).toEqual([30, 40, 50, 60]);
    expect(THRESHOLD_OPTIONS.collarOffline).toEqual([2, 3, 4, 6, 12]);
  });
  it("includes every default threshold", () => {
    const r = DEFAULT_SETTINGS.rules;
    expect(THRESHOLD_OPTIONS.noMovement).toContain(r.noMovement.hours);
    expect(THRESHOLD_OPTIONS.belowBaseline).toContain(r.belowBaseline.pct);
    expect(THRESHOLD_OPTIONS.collarOffline).toContain(r.collarOffline.hours);
  });
});

describe("labels", () => {
  it("formats thresholds", () => {
    expect(thresholdLabel("noMovement", 2)).toBe("after 2 h");
    expect(thresholdLabel("belowBaseline", 40)).toBe("40% below average");
    expect(thresholdLabel("collarOffline", 3)).toBe("after 3 h");
    expect(thresholdOptionLabel("noMovement", 2)).toBe("After 2 h");
  });
  it("shows Off for a disabled rule", () => {
    const rules = structuredClone(DEFAULT_SETTINGS.rules);
    expect(ruleValueLabel(rules, "belowBaseline")).toBe("40% below average");
    rules.belowBaseline.enabled = false;
    expect(ruleValueLabel(rules, "belowBaseline")).toBe("Off");
  });
  it("formats quiet hours, language and demo time", () => {
    expect(quietHoursLabel("off")).toBe("Off");
    expect(quietHoursLabel("22:00-06:00")).toBe("22:00–06:00");
    expect(languageLabel("en")).toBe("English");
    expect(languageLabel("th")).toBe("ไทย");
    expect(demoTimeLabel("14:02")).toBe("14:02 (demo)");
    expect(demoTimeLabel("live")).toBe("Live");
  });
});

describe("mergeSettingsPatch", () => {
  it("merges nested fields without mutating the base", () => {
    const base = structuredClone(DEFAULT_SETTINGS);
    const next = mergeSettingsPatch(base, {
      rules: { noMovement: { enabled: false } },
      notifications: { quietHours: "23:00-05:00" },
      demoTime: "live",
    });
    expect(next.rules.noMovement).toEqual({ enabled: false, hours: 2 });
    expect(next.rules.belowBaseline).toEqual(base.rules.belowBaseline);
    expect(next.notifications).toEqual({ push: false, quietHours: "23:00-05:00" });
    expect(next.demoTime).toBe("live");
    expect(base).toEqual(DEFAULT_SETTINGS);
  });
});

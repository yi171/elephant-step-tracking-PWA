import { describe, expect, it } from "vitest";
import { generateDummyData, historicalAlerts } from "@/lib/mock";
import { evaluateElephant } from "./metrics";
import { campInstant } from "./time";
import { DEFAULT_RULES, type DaySteps, type RuleSettings } from "./types";

const at = (h: number, date = "2026-12-05") => campInstant(date, h);
const NOW = at(14 + 2 / 60);

function run(now: Date, id: string, rules: RuleSettings = DEFAULT_RULES) {
  const data = generateDummyData(now);
  const e = data.elephants.find((x) => x.id === id)!;
  return evaluateElephant(e, data.days, now, rules);
}
function herd(now: Date, rules: RuleSettings = DEFAULT_RULES) {
  const data = generateDummyData(now);
  return data.elephants.map((e) => evaluateElephant(e, data.days, now, rules));
}
const rules = (patch: Partial<Record<keyof RuleSettings, object>>): RuleSettings =>
  ({
    noMovement: { ...DEFAULT_RULES.noMovement, ...patch.noMovement },
    belowBaseline: { ...DEFAULT_RULES.belowBaseline, ...patch.belowBaseline },
    collarOffline: { ...DEFAULT_RULES.collarOffline, ...patch.collarOffline },
  }) as RuleSettings;

describe("scenarios at 14:02 camp time", () => {
  const all = herd(NOW);
  const byId = Object.fromEntries(all.map((r) => [r.elephantId, r]));

  it("sets statuses", () => {
    expect(byId["03"].status).toBe("low");
    expect(byId["11"].status).toBe("low");
    expect(byId["07"].status).toBe("offline");
    for (const r of all.filter((x) => !["03", "11", "07"].includes(x.elephantId))) {
      expect(r.status).toBe("normal");
    }
  });

  it("03 is below baseline, 11 is no movement since 08:00", () => {
    expect(byId["03"].rules.belowBaseline.triggered).toBe(true);
    expect(byId["03"].rules.noMovement.triggered).toBe(false);
    expect(byId["03"].deltaPct).toBeLessThan(-40);
    expect(byId["11"].rules.noMovement.triggered).toBe(true);
    expect(byId["11"].lastStepAt).toBe(at(8).toISOString());
    expect(byId["11"].rules.belowBaseline.suppressed).toBe(true);
  });

  it("12 is baseline building with no average and no below-baseline alert", () => {
    const r = byId["12"];
    expect(r.baselineBuilding).toBe(true);
    expect(r.baselineDay).toBe(3);
    expect(r.avgHours).toBeNull();
    expect(r.avgToNow).toBeNull();
    expect(r.deltaPct).toBeNull();
    expect(r.alerts).toEqual([]);
    expect(r.status).toBe("normal");
  });

  it("raises exactly 3 alerts with stable ids", () => {
    const alerts = all.flatMap((r) => r.alerts);
    expect(alerts.map((a) => a.id).sort()).toEqual([
      "below_baseline-03-2026-12-05",
      "collar_offline-07-2026-12-05",
      "no_movement-11-2026-12-05",
    ]);
    expect(alerts.find((a) => a.type === "below_baseline")!.title).toBe("Low activity: Elephant 03");
  });

  it("07 counts steps only up to 10:40", () => {
    const r = byId["07"];
    expect(r.lastSyncAt).toBe(at(10 + 40 / 60).toISOString());
    expect(r.todayHours.slice(11).every((v) => v === null)).toBe(true);
    const data = generateDummyData(NOW);
    const raw = data.days.find((d) => d.elephantId === "07" && d.date === "2026-12-05")!.hours;
    const expected =
      raw.slice(0, 10).reduce<number>((s, v) => s + (v ?? 0), 0) + Math.round(raw[10]! * (40 / 60));
    expect(r.stepsToday).toBe(expected);
    expect(r.alerts[0].detail).toBe("No data for 3 h 22 m");
  });

  it("returns the 24 cells, daily totals and stats", () => {
    const r = byId["01"];
    expect(r.cells).toHaveLength(24);
    expect(r.cells[23].hour).toBe(14);
    expect(r.week).toHaveLength(7);
    expect(r.month).toHaveLength(30);
    expect(r.week[6]).toMatchObject({ date: "2026-12-05", today: true, steps: r.stepsToday });
    expect(r.weekAvg).toBeGreaterThan(0);
    expect(r.monthAvg).toBeGreaterThan(0);
    expect(r.activeHours).toBeGreaterThan(0);
    expect(byId["07"].cells.slice(-3).every((c) => c.state === "nodata")).toBe(true);
    expect(byId["12"].monthAvg).toBeNull();
  });
});

describe("rule toggles and thresholds", () => {
  it("turning each rule off removes its alert and its status effect", () => {
    const noMove = rules({ noMovement: { enabled: false } });
    expect(run(NOW, "11", noMove).status).toBe("low"); // falls back to below-baseline
    expect(run(NOW, "11", noMove).alerts.map((a) => a.type)).toEqual(["below_baseline"]);
    expect(run(NOW, "11", rules({ noMovement: { enabled: false }, belowBaseline: { enabled: false } }))).toMatchObject({
      status: "normal",
      alerts: [],
    });
    expect(run(NOW, "03", rules({ belowBaseline: { enabled: false } }))).toMatchObject({
      status: "normal",
      alerts: [],
    });
    const off = run(NOW, "07", rules({ collarOffline: { enabled: false } }));
    // No longer offline, so the stale data now shows as no movement since 10:40.
    expect(off.alerts.map((a) => a.type)).toEqual(["no_movement"]);
    expect(off.status).toBe("low");
    const both = run(NOW, "07", rules({ collarOffline: { enabled: false }, noMovement: { enabled: false } }));
    expect(both.status).toBe("normal");
    expect(both.alerts).toEqual([]);
  });

  it("offline suppresses no-movement", () => {
    const r = run(NOW, "07");
    expect(r.rules.noMovement.triggered).toBe(false);
    expect(r.alerts.map((a) => a.type)).toEqual(["collar_offline"]);
  });

  it("thresholds move results the expected way", () => {
    const quiet = { noMovement: { enabled: false } };
    expect(run(NOW, "07", rules({ ...quiet, collarOffline: { hours: 4 } })).status).toBe("normal"); // 3h22 < 4h
    expect(run(NOW, "07", rules({ ...quiet, collarOffline: { hours: 3 } })).status).toBe("offline");
    expect(run(NOW, "11", rules({ noMovement: { hours: 7 } })).rules.noMovement.triggered).toBe(false); // 6h02
    expect(run(NOW, "11", rules({ noMovement: { hours: 6 } })).rules.noMovement.triggered).toBe(true);
    expect(run(NOW, "03", rules({ belowBaseline: { pct: 70 } })).status).toBe("normal"); // ~-44%
    expect(run(NOW, "03", rules({ belowBaseline: { pct: 20 } })).status).toBe("low");
    expect(run(NOW, "01", rules({ belowBaseline: { pct: 1 } })).alerts.length).toBeLessThanOrEqual(1);
  });
});

describe("edge cases", () => {
  it("midnight rollover at 00:30: one partial hour today, strip uses yesterday", () => {
    const now = at(0.5);
    const r = run(now, "01");
    const hours = r.todayHours;
    expect(hours[0]).not.toBeNull();
    expect(hours.slice(1).every((v) => v === null)).toBe(true);
    expect(r.stepsToday).toBe(hours[0]);
    expect(r.cells).toHaveLength(24);
    expect(r.cells[23].hour).toBe(0);
    expect(r.cells[0].hour).toBe(1);
    const data = generateDummyData(now);
    const yest = data.days.find((d) => d.elephantId === "01" && d.date === "2026-12-04")!.hours;
    expect(r.cells[1].steps).toBe(yest[2]);
    expect(r.cells[22].steps).toBe(yest[23]);
  });

  it("night at 02:00: no below-baseline alerts (average-to-now < 800)", () => {
    const now = at(2);
    const all = herd(now);
    for (const r of all) {
      expect(r.alerts.some((a) => a.type === "below_baseline")).toBe(false);
      if (r.avgToNow !== null) expect(r.avgToNow).toBeLessThan(800);
    }
    expect(all.find((r) => r.elephantId === "03")!.status).toBe("normal");
  });

  it("is a pure function of its inputs", () => {
    expect(run(NOW, "03")).toEqual(run(NOW, "03"));
  });

  it("needs 7 full days: a hole in the week disables the baseline", () => {
    const data = generateDummyData(NOW);
    const e = data.elephants.find((x) => x.id === "03")!;
    const days: DaySteps[] = data.days.map((d) =>
      d.elephantId === "03" && d.date === "2026-12-02" ? { ...d, hours: d.hours.map((v, h) => (h === 5 ? null : v)) } : d,
    );
    const r = evaluateElephant(e, days, NOW);
    expect(r.avgHours).toBeNull();
    expect(r.baselineDay).toBe(3);
    expect(r.alerts).toEqual([]);
  });

  it("historical alerts match the prototype", () => {
    const h = historicalAlerts(NOW);
    expect(h.map((a) => a.id)).toEqual([
      "recovered-05-2026-12-04",
      "below_baseline-05-2026-12-04",
      "back_online-07-2026-12-03",
      "collar_offline-07-2026-12-03",
    ]);
    expect(h.every((a) => a.readAt !== null)).toBe(true);
  });
});

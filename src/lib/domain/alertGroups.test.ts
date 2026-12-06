import { describe, expect, it } from "vitest";
import { alertGroupLabel, alertRowTitle, alertTimeLabel, groupAlerts } from "./alertGroups";

// Camp is UTC+7. now = 6 Dec 00:30 camp time = 5 Dec 17:30Z.
const NOW = "2026-12-05T17:30:00Z";

describe("alertGroupLabel", () => {
  it("today: just after camp midnight", () => {
    expect(alertGroupLabel("2026-12-05T17:00:00Z", NOW)).toBe("Today");
  });
  it("yesterday: one minute before camp midnight", () => {
    expect(alertGroupLabel("2026-12-05T16:59:00Z", NOW)).toBe("Yesterday");
  });
  it("uses camp date, not UTC date", () => {
    // 23:30 UTC on 5 Dec is 06:30 on 6 Dec in camp.
    expect(alertGroupLabel("2026-12-05T23:30:00Z", "2026-12-06T10:00:00Z")).toBe("Today");
  });
  it("earlier: two days back", () => {
    expect(alertGroupLabel("2026-12-03T16:59:00Z", NOW)).toBe("Earlier");
  });
  it("yesterday across a month boundary", () => {
    expect(alertGroupLabel("2026-11-30T05:00:00Z", "2026-12-01T05:00:00Z")).toBe("Yesterday");
  });
});

describe("alertTimeLabel", () => {
  it("HH:MM in camp time for today and yesterday", () => {
    expect(alertTimeLabel("2026-12-05T17:05:00Z", NOW)).toBe("00:05");
    expect(alertTimeLabel("2026-12-05T10:00:00Z", NOW)).toBe("17:00");
  });
  it("day and month for earlier, by camp date", () => {
    expect(alertTimeLabel("2026-12-03T10:00:00Z", NOW)).toBe("3 Dec");
    // 20:00Z on 3 Nov is 04 Nov in camp.
    expect(alertTimeLabel("2026-11-03T20:00:00Z", NOW)).toBe("4 Nov");
  });
});

describe("groupAlerts", () => {
  it("groups in order, keeps item order, drops empty groups", () => {
    const items = [
      { id: "a", at: "2026-12-05T17:10:00Z" },
      { id: "b", at: "2026-12-05T10:00:00Z" },
      { id: "c", at: "2026-12-04T10:00:00Z" },
      { id: "d", at: "2026-11-30T10:00:00Z" },
    ];
    const g = groupAlerts(items, NOW);
    expect(g.map((x) => x.label)).toEqual(["Today", "Yesterday", "Earlier"]);
    expect(g[2].items.map((i) => i.id)).toEqual(["c", "d"]);
    expect(groupAlerts(items.slice(2), NOW).map((x) => x.label)).toEqual(["Earlier"]);
    expect(groupAlerts([], NOW)).toEqual([]);
  });
});

describe("alertRowTitle", () => {
  it("does not repeat the elephant name", () => {
    expect(alertRowTitle("Elephant 07", "Collar offline: Elephant 07")).toBe("Elephant 07 · Collar offline");
  });
  it("keeps titles without the name suffix", () => {
    expect(alertRowTitle("Elephant 03", "Recovered")).toBe("Elephant 03 · Recovered");
  });
});

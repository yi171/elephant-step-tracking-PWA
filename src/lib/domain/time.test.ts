import { afterEach, describe, expect, it } from "vitest";
import { addCampDays, campDate, campHour, campInstant, formatCampTime } from "./time";

const originalTz = process.env.TZ;
afterEach(() => {
  if (originalTz === undefined) delete process.env.TZ;
  else process.env.TZ = originalTz;
});

describe("camp time (UTC+7)", () => {
  it("converts a UTC instant to camp date and fractional hour", () => {
    const t = new Date("2026-12-05T07:02:00Z"); // 14:02 camp
    expect(campDate(t)).toBe("2026-12-05");
    expect(campHour(t)).toBeCloseTo(14 + 2 / 60, 9);
    expect(formatCampTime(t)).toBe("14:02");
  });

  it("rolls the camp date over at 17:00 UTC", () => {
    expect(campDate("2026-12-05T16:59:00Z")).toBe("2026-12-05");
    expect(campDate("2026-12-05T17:00:00Z")).toBe("2026-12-06");
    expect(campHour("2026-12-05T17:30:00Z")).toBeCloseTo(0.5, 9);
  });

  it("converts back and round-trips", () => {
    expect(campInstant("2026-12-05", 14.5).toISOString()).toBe("2026-12-05T07:30:00.000Z");
    expect(campInstant("2026-12-05").toISOString()).toBe("2026-12-04T17:00:00.000Z");
    const t = new Date("2026-03-01T23:15:00Z");
    expect(campInstant(campDate(t), campHour(t)).getTime()).toBe(t.getTime());
  });

  it("adds days across month and year ends", () => {
    expect(addCampDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addCampDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it.each(["UTC", "America/New_York", "Asia/Bangkok", "Pacific/Auckland"])(
    "does not depend on the machine time zone (%s)",
    (tz) => {
      process.env.TZ = tz;
      const t = new Date("2026-07-01T20:10:00Z"); // 03:10 on 2 July camp time
      expect(campDate(t)).toBe("2026-07-02");
      expect(campHour(t)).toBeCloseTo(3 + 10 / 60, 9);
      expect(campInstant("2026-07-02", 3 + 10 / 60).getTime()).toBe(t.getTime());
      expect(addCampDays("2026-07-02", -2)).toBe("2026-06-30");
    },
  );
});

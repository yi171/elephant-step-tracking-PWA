import { describe, expect, it } from "vitest";
import { generateDummyData } from "./generator";

const NOW = new Date("2026-12-05T07:02:00Z"); // 14:02 camp

describe("generateDummyData", () => {
  it("is deterministic", () => {
    expect(generateDummyData(NOW)).toEqual(generateDummyData(new Date(NOW)));
  });

  it("returns the two camps and 12 elephants", () => {
    const d = generateDummyData(NOW);
    expect(d.camps).toEqual([
      { id: "camp-1", name: "Camp name", collarCount: 12 },
      { id: "camp-2", name: "Second camp", collarCount: 0 },
    ]);
    expect(d.elephants).toHaveLength(12);
    expect(d.elephants[2]).toMatchObject({ id: "03", name: "Elephant 03", tag: "Tag #003", collar: { id: "C-003" } });
    expect(d.elephants[6].collar).toMatchObject({ battery: 12, signal: "none" });
  });

  it("has 30 days plus today, 2 for the new collar, ending at now", () => {
    const d = generateDummyData(NOW);
    const of = (id: string) => d.days.filter((x) => x.elephantId === id);
    expect(of("01")).toHaveLength(31);
    expect(of("12")).toHaveLength(3);
    expect(d.elephants[11].firstDataDate).toBe("2026-12-03");
    expect(d.elephants[0].firstDataDate).toBe("2026-11-05");
    const today = of("01").find((x) => x.date === "2026-12-05")!;
    expect(today.hours).toHaveLength(24);
    expect(today.hours[14]).not.toBeNull();
    expect(today.hours[15]).toBeNull();
    for (const x of of("01").filter((y) => y.date !== "2026-12-05")) {
      expect(x.hours.every((v) => v !== null && v >= 0)).toBe(true);
    }
  });

  it("gives the same history for a date regardless of now", () => {
    const a = generateDummyData(NOW).days.find((x) => x.elephantId === "02" && x.date === "2026-12-01");
    const b = generateDummyData(new Date("2026-12-06T07:02:00Z")).days.find(
      (x) => x.elephantId === "02" && x.date === "2026-12-01",
    );
    expect(a).toEqual(b);
  });
});

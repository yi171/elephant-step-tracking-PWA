// Herd list filtering and sorting. Pure: rows in, rows out.
// Port of visibleHerd() from the prototype.

import type { HerdRow } from "@/lib/api/types";

export type HerdFilter = "all" | "attention" | "offline";
export type HerdSort = "attention" | "name" | "most" | "least";

export const SORT_LABEL: Record<HerdSort, string> = {
  attention: "needs attention",
  name: "name",
  most: "most steps",
  least: "fewest steps",
};

const severity = (r: HerdRow) => (r.status === "low" ? 0 : r.status === "offline" ? 1 : 2);
const byName = (a: HerdRow, b: HerdRow) => a.name.localeCompare(b.name, "en", { numeric: true });

export function matchesFilter(row: HerdRow, filter: HerdFilter): boolean {
  if (filter === "attention") return row.status === "low";
  if (filter === "offline") return row.status === "offline";
  return true;
}

export function matchesQuery(row: HerdRow, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return `${row.name} ${row.tag} ${row.collarId}`.toLowerCase().includes(q);
}

export function compareRows(sort: HerdSort): (a: HerdRow, b: HerdRow) => number {
  switch (sort) {
    case "name":
      return byName;
    case "most":
      return (a, b) => b.stepsToday - a.stepsToday || byName(a, b);
    case "least":
      return (a, b) => a.stepsToday - b.stepsToday || byName(a, b);
    default:
      // low (largest shortfall first), then offline, then normal by name.
      return (a, b) =>
        severity(a) - severity(b) ||
        (severity(a) === 0 ? (a.deltaPct ?? 0) - (b.deltaPct ?? 0) : 0) ||
        byName(a, b);
  }
}

export function visibleHerd(
  rows: readonly HerdRow[],
  opts: { filter: HerdFilter; query: string; sort: HerdSort },
): HerdRow[] {
  return rows
    .filter((r) => matchesFilter(r, opts.filter) && matchesQuery(r, opts.query))
    .sort(compareRows(opts.sort));
}

/** "just now", "5 min ago", "3 h ago", "2 d ago". */
export function ago(minutes: number): string {
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${Math.round(minutes)} min ago`;
  const h = Math.floor(minutes / 60);
  return h < 24 ? `${h} h ago` : `${Math.floor(h / 24)} d ago`;
}

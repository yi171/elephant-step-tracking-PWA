import { addCampDays, campDate, formatCampTime, type Instant } from "./time";

export type AlertGroupLabel = "Today" | "Yesterday" | "Earlier";

export interface AlertGroup<T> {
  label: AlertGroupLabel;
  items: T[];
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Which group an alert belongs to, by camp date relative to `now`. */
export function alertGroupLabel(at: Instant, now: Instant): AlertGroupLabel {
  const today = campDate(now);
  const d = campDate(at);
  if (d === today) return "Today";
  if (d === addCampDays(today, -1)) return "Yesterday";
  return "Earlier";
}

/** "HH:MM" for today and yesterday, "4 Dec" (camp date) for earlier. */
export function alertTimeLabel(at: Instant, now: Instant): string {
  if (alertGroupLabel(at, now) !== "Earlier") return formatCampTime(at);
  const [, m, d] = campDate(at).split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

/** Groups items (kept in input order) under Today / Yesterday / Earlier; empty groups are dropped. */
export function groupAlerts<T extends { at: string }>(items: readonly T[], now: Instant): AlertGroup<T>[] {
  const groups: AlertGroup<T>[] = [
    { label: "Today", items: [] },
    { label: "Yesterday", items: [] },
    { label: "Earlier", items: [] },
  ];
  for (const item of items) {
    groups.find((g) => g.label === alertGroupLabel(item.at, now))!.items.push(item);
  }
  return groups.filter((g) => g.items.length > 0);
}

/** "Elephant 07 · Collar offline": the alert title already ends in ": <name>", so drop the repeat. */
export function alertRowTitle(elephantName: string, title: string): string {
  const suffix = `: ${elephantName}`;
  const label = title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
  return `${elephantName} · ${label}`;
}

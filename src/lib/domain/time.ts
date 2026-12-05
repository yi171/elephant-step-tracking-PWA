// Camp time = Asia/Bangkok = UTC+7, no daylight saving. This is the ONLY
// module that knows the offset. Nothing here reads the machine's time zone.

export const CAMP_UTC_OFFSET_HOURS = 7;

export const MS_MINUTE = 60_000;
export const MS_HOUR = 3_600_000;
export const MS_DAY = 86_400_000;

const OFFSET_MS = CAMP_UTC_OFFSET_HOURS * MS_HOUR;

export type Instant = Date | string | number;

const toMs = (i: Instant): number =>
  typeof i === "number" ? i : i instanceof Date ? i.getTime() : Date.parse(i);

/** Camp date ("YYYY-MM-DD") of a UTC instant. */
export function campDate(instant: Instant): string {
  return new Date(toMs(instant) + OFFSET_MS).toISOString().slice(0, 10);
}

/** Fractional camp hour of day, 0 <= h < 24 (14:30 -> 14.5). */
export function campHour(instant: Instant): number {
  const ms = (((toMs(instant) + OFFSET_MS) % MS_DAY) + MS_DAY) % MS_DAY;
  return ms / MS_HOUR;
}

/** UTC instant for a camp date and fractional camp hour (default midnight). */
export function campInstant(date: string, hour = 0): Date {
  return new Date(Date.parse(`${date}T00:00:00Z`) + hour * MS_HOUR - OFFSET_MS);
}

/** Camp date `n` days after `date` (n may be negative). */
export function addCampDays(date: string, n: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + n * MS_DAY)
    .toISOString()
    .slice(0, 10);
}

/** "HH:MM" in camp time. */
export function formatCampTime(instant: Instant): string {
  const total = Math.floor(campHour(instant) * 60 + 1e-6);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

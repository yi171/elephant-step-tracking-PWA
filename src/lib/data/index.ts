// The only module that knows the data is dummy. To use real collar data,
// replace the bodies below; the builders and the UI stay the same.

import type { CampData } from "@/lib/api/builders";
import { generateDummyData } from "@/lib/mock";
import type { Camp, Elephant } from "@/lib/domain/types";
import { campInstant } from "@/lib/domain/time";

/** Camps do not depend on the time. */
export function getCamps(): Camp[] {
  return generateDummyData(campInstant("2000-01-01", 12)).camps;
}

/** `null` for an unknown camp. */
export function getCampData(campId: string, now: Date): CampData | null {
  const d = generateDummyData(now);
  const camp = d.camps.find((c) => c.id === campId);
  if (!camp) return null;
  const elephants = d.elephants.filter((e) => e.campId === campId);
  const ids = new Set(elephants.map((e) => e.id));
  return {
    camp,
    elephants,
    days: d.days.filter((x) => ids.has(x.elephantId)),
    historicalAlerts: d.historicalAlerts.filter((a) => ids.has(a.elephantId)),
  };
}

/** The elephant's camp data, or null for an unknown id. */
export function getElephantData(id: string, now: Date): { elephant: Elephant; data: CampData } | null {
  const d = generateDummyData(now);
  const elephant = d.elephants.find((e) => e.id === id);
  return elephant ? { elephant, data: getCampData(elephant.campId, now)! } : null;
}

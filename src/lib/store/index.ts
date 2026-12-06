import type { Settings } from "@/lib/api/types";

/** Alert id -> ISO time it was marked read. */
export type ReadIds = Record<string, string>;

/**
 * Per-user state behind an interface: cookies now, a database later.
 * Only this module (and its implementation) knows where state lives.
 */
export interface Store {
  getSettings(): Promise<Settings>;
  /** Persists already-validated settings. */
  saveSettings(settings: Settings): Promise<void>;
  getReadIds(): Promise<ReadIds>;
  markRead(ids: readonly string[], now: Date): Promise<void>;
}

export { cookieStore } from "./cookie";

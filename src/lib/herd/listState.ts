import type { HerdFilter, HerdSort } from "./view";

/**
 * Elephant list view state (search, filter, sort, scroll position) that must
 * survive route changes: every page mounts its own list instance. Kept in a
 * module variable, which lives for the whole client-side session. It is not
 * persisted across full reloads, so server and client first renders agree.
 */
export type ListState = { query: string; filter: HerdFilter; sort: HerdSort; scrollTop: number };

let state: ListState = { query: "", filter: "all", sort: "attention", scrollTop: 0 };

export function readListState(): ListState {
  return state;
}

export function writeListState(patch: Partial<ListState>): void {
  state = { ...state, ...patch };
}

"use client";

import { useSyncExternalStore } from "react";
import { WIDE_QUERY } from "@/lib/herd/selection";

const subscribe = (cb: () => void) => {
  const mql = window.matchMedia(WIDE_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

/** True at >= 768 px (sidebar + detail pane). False on the server, so phones render first. */
export function useIsWide(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => false,
  );
}

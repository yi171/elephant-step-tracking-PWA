"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { createApiStore, EMPTY_SNAPSHOT, LOADING_SNAPSHOT, type ApiSnapshot } from "./store";

const POLL_MS = 60_000;

function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

let store: ReturnType<typeof createApiStore> | null = null;
function getStore() {
  store ??= createApiStore({
    fetch: (url, init) => fetch(url, init),
    storage: browserStorage(),
  });
  return store;
}

export type UseApiResult<T> = {
  data: T | undefined;
  error: Error | null;
  loading: boolean;
  /** Showing cached data because the latest fetch failed. */
  stale: boolean;
  /** Epoch ms of the data being shown. */
  updatedAt: number | null;
  refresh: () => Promise<void>;
};

const noop = () => () => {};

export function useApi<T>(url: string | null): UseApiResult<T> {
  const snap = useSyncExternalStore(
    url ? (cb) => getStore().subscribe(url, cb) : noop,
    () => (url ? getStore().getSnapshot<T>(url) : (EMPTY_SNAPSHOT as ApiSnapshot<T>)),
    // Server and first hydration render: no cache access, so markup matches.
    () => (url ? (LOADING_SNAPSHOT as ApiSnapshot<T>) : (EMPTY_SNAPSHOT as ApiSnapshot<T>)),
  );

  useEffect(() => {
    if (!url) return;
    const s = getStore();
    const run = () => {
      if (document.visibilityState === "visible") void s.refresh(url);
    };
    run();
    const timer = setInterval(run, POLL_MS);
    const onOnline = () => void s.refresh(url);
    document.addEventListener("visibilitychange", run);
    window.addEventListener("online", onOnline);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", run);
      window.removeEventListener("online", onOnline);
    };
  }, [url]);

  const refresh = useCallback(
    () => (url ? getStore().refresh(url) : Promise.resolve()),
    [url],
  );

  return {
    data: snap.data,
    error: snap.error,
    loading: snap.loading,
    stale: snap.stale,
    updatedAt: snap.updatedAt,
    refresh,
  };
}

/** POST / PUT JSON. Refetches every mounted useApi on success; throws on non-2xx. */
export function apiSend<T = unknown>(
  method: "POST" | "PUT",
  url: string,
  body?: unknown,
): Promise<T | undefined> {
  return getStore().send<T>(method, url, body);
}

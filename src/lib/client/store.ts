// Framework-free cache, request de-duplication and invalidation for useApi.
// Everything environment-specific (fetch, storage, clock) is injected so it
// can be unit-tested in node.

export type ApiSnapshot<T = unknown> = {
  /** Last good response (fresh, or cached from an earlier visit). */
  data: T | undefined;
  /** Error from the latest failed fetch; cleared by the next success. */
  error: Error | null;
  /** A request is in flight and there is nothing to show yet. */
  loading: boolean;
  /** `data` is cached and the latest fetch failed. */
  stale: boolean;
  /** Epoch ms when `data` was fetched, or null. */
  updatedAt: number | null;
};

export type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

export type FetchLike = (
  url: string,
  init?: { method?: string; headers?: Record<string, string>; body?: string; cache?: "no-store" },
) => Promise<{
  ok: boolean;
  status: number;
  headers?: { get(name: string): string | null };
  json(): Promise<unknown>;
  text(): Promise<string>;
}>;

export class HttpError extends Error {
  constructor(public status: number, message?: string) {
    super(message ?? `Request failed (${status})`);
    this.name = "HttpError";
  }
}

export const EMPTY_SNAPSHOT: ApiSnapshot = Object.freeze({
  data: undefined,
  error: null,
  loading: false,
  stale: false,
  updatedAt: null,
});

export const LOADING_SNAPSHOT: ApiSnapshot = Object.freeze({
  ...EMPTY_SNAPSHOT,
  loading: true,
});

type Entry = {
  snapshot: ApiSnapshot;
  listeners: Set<() => void>;
  inflight: Promise<void> | null;
  /** Bumped by invalidate so an older in-flight request can't mask it. */
  generation: number;
};

export type ApiStoreOptions = {
  fetch: FetchLike;
  storage?: StorageLike | null;
  now?: () => number;
  prefix?: string;
};

export function createApiStore({
  fetch,
  storage = null,
  now = Date.now,
  prefix = "nei:api:",
}: ApiStoreOptions) {
  const entries = new Map<string, Entry>();

  function readCache(url: string): { data: unknown; at: number } | null {
    try {
      const raw = storage?.getItem(prefix + url);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { data?: unknown; at?: unknown };
      if (parsed && typeof parsed.at === "number" && "data" in parsed) {
        return { data: parsed.data, at: parsed.at };
      }
    } catch {
      // Corrupt entry or storage blocked: behave as if there is no cache.
    }
    return null;
  }

  function writeCache(url: string, data: unknown, at: number) {
    try {
      storage?.setItem(prefix + url, JSON.stringify({ data, at }));
    } catch {
      // Quota exceeded or private mode: the in-memory copy still works.
    }
  }

  function entry(url: string): Entry {
    let e = entries.get(url);
    if (!e) {
      const cached = readCache(url);
      e = {
        snapshot: cached
          ? { ...EMPTY_SNAPSHOT, data: cached.data, updatedAt: cached.at }
          : EMPTY_SNAPSHOT,
        listeners: new Set(),
        inflight: null,
        generation: 0,
      };
      entries.set(url, e);
    }
    return e;
  }

  function set(e: Entry, next: ApiSnapshot) {
    const s = e.snapshot;
    if (
      s.data === next.data &&
      s.error === next.error &&
      s.loading === next.loading &&
      s.stale === next.stale &&
      s.updatedAt === next.updatedAt
    ) {
      return;
    }
    e.snapshot = next;
    e.listeners.forEach((l) => l());
  }

  function getSnapshot<T>(url: string): ApiSnapshot<T> {
    return entry(url).snapshot as ApiSnapshot<T>;
  }

  /** Fetch once per URL at a time; concurrent callers share the request. */
  function refresh(url: string): Promise<void> {
    const e = entry(url);
    if (e.inflight) return e.inflight;
    const generation = e.generation;
    const hasData = e.snapshot.data !== undefined;
    if (!hasData) set(e, { ...e.snapshot, loading: true });

    const run = (async () => {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new HttpError(res.status);
        const data = await res.json();
        // The service worker answers from its cache when the network is down.
        // That is not a fresh response: keep it out of the local cache and mark it stale.
        if (res.headers?.get("x-sw-from-cache")) {
          const swAt = Number(res.headers.get("x-sw-cached-at"));
          const cur = e.snapshot;
          set(e, {
            data: cur.data !== undefined ? cur.data : data,
            error: new Error("Offline"),
            loading: false,
            stale: true,
            updatedAt:
              cur.data !== undefined ? cur.updatedAt : Number.isFinite(swAt) && swAt > 0 ? swAt : null,
          });
          return;
        }
        const at = now();
        writeCache(url, data, at);
        set(e, { data, error: null, loading: false, stale: false, updatedAt: at });
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        const has = e.snapshot.data !== undefined;
        set(e, { ...e.snapshot, error, loading: false, stale: has });
      }
    })().finally(() => {
      e.inflight = null;
      // A write happened while we were fetching: our response may predate it.
      if (e.generation !== generation && e.listeners.size > 0) void refresh(url);
    });
    e.inflight = run;
    return run;
  }

  function subscribe(url: string, listener: () => void): () => void {
    const e = entry(url);
    e.listeners.add(listener);
    return () => {
      e.listeners.delete(listener);
    };
  }

  /** Refetch every URL that currently has a mounted subscriber. */
  function invalidateAll(): Promise<void> {
    const jobs: Promise<void>[] = [];
    for (const [url, e] of entries) {
      if (e.listeners.size === 0) continue;
      e.generation++;
      jobs.push(refresh(url));
    }
    return Promise.all(jobs).then(() => undefined);
  }

  /** POST / PUT JSON; on success every mounted hook refetches. */
  async function send<T = unknown>(
    method: "POST" | "PUT",
    url: string,
    body?: unknown,
  ): Promise<T | undefined> {
    const res = await fetch(url, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!res.ok) throw new HttpError(res.status);
    void invalidateAll();
    const text = await res.text();
    if (!text) return undefined;
    try {
      return JSON.parse(text) as T;
    } catch {
      return undefined;
    }
  }

  return { getSnapshot, subscribe, refresh, invalidateAll, send };
}

export type ApiStore = ReturnType<typeof createApiStore>;

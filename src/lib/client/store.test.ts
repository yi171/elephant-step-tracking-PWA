import { describe, expect, it, vi } from "vitest";
import { createApiStore, HttpError, type FetchLike, type StorageLike } from "./store";

const memoryStorage = (init: Record<string, string> = {}): StorageLike & { map: Map<string, string> } => {
  const map = new Map(Object.entries(init));
  return {
    map,
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, v),
  };
};

const ok = (body: unknown): Awaited<ReturnType<FetchLike>> => ({
  ok: true,
  status: 200,
  json: async () => body,
  text: async () => JSON.stringify(body),
});
const fail = (status = 500): Awaited<ReturnType<FetchLike>> => ({
  ok: false,
  status,
  json: async () => ({}),
  text: async () => "",
});

describe("createApiStore", () => {
  it("starts empty, then loading, then fresh data", async () => {
    const store = createApiStore({ fetch: async () => ok({ n: 1 }), now: () => 1000 });
    expect(store.getSnapshot("/a").data).toBeUndefined();
    const p = store.refresh("/a");
    expect(store.getSnapshot("/a").loading).toBe(true);
    await p;
    expect(store.getSnapshot("/a")).toEqual({
      data: { n: 1 }, error: null, loading: false, stale: false, updatedAt: 1000,
    });
  });

  it("returns cached data immediately from storage and persists fresh data", async () => {
    const storage = memoryStorage({ "nei:api:/a": JSON.stringify({ data: { n: 0 }, at: 5 }) });
    const store = createApiStore({ fetch: async () => ok({ n: 2 }), storage, now: () => 9 });
    expect(store.getSnapshot("/a")).toMatchObject({ data: { n: 0 }, updatedAt: 5, loading: false });
    await store.refresh("/a");
    expect(store.getSnapshot("/a").data).toEqual({ n: 2 });
    expect(JSON.parse(storage.map.get("nei:api:/a")!)).toEqual({ data: { n: 2 }, at: 9 });
  });

  it("ignores corrupt cache and throwing storage", async () => {
    const storage = memoryStorage({ "nei:api:/a": "{not json" });
    const throwing: StorageLike = {
      getItem: () => { throw new Error("blocked"); },
      setItem: () => { throw new Error("quota"); },
    };
    expect(createApiStore({ fetch: async () => ok(1), storage }).getSnapshot("/a").data).toBeUndefined();
    const s = createApiStore({ fetch: async () => ok(1), storage: throwing });
    await s.refresh("/a");
    expect(s.getSnapshot("/a").data).toBe(1);
  });

  it("keeps cached data and flags stale + error when a fetch fails", async () => {
    const storage = memoryStorage({ "nei:api:/a": JSON.stringify({ data: "old", at: 5 }) });
    const store = createApiStore({ fetch: async () => fail(503), storage });
    await store.refresh("/a");
    const s = store.getSnapshot("/a");
    expect(s.data).toBe("old");
    expect(s.stale).toBe(true);
    expect(s.error).toBeInstanceOf(HttpError);
    expect(s.updatedAt).toBe(5);
  });

  it("reports error without stale when there is no cache, and network errors too", async () => {
    const store = createApiStore({ fetch: async () => { throw new TypeError("offline"); } });
    await store.refresh("/a");
    expect(store.getSnapshot("/a")).toMatchObject({ data: undefined, stale: false, loading: false });
    expect(store.getSnapshot("/a").error?.message).toBe("offline");
  });

  it("clears error and stale on the next success", async () => {
    let good = false;
    const store = createApiStore({
      fetch: async () => (good ? ok("new") : fail()),
      storage: memoryStorage({ "nei:api:/a": JSON.stringify({ data: "old", at: 1 }) }),
    });
    await store.refresh("/a");
    good = true;
    await store.refresh("/a");
    expect(store.getSnapshot("/a")).toMatchObject({ data: "new", error: null, stale: false });
  });

  it("shares one request between concurrent refreshes", async () => {
    const fetch = vi.fn(async () => ok(1));
    const store = createApiStore({ fetch });
    await Promise.all([store.refresh("/a"), store.refresh("/a"), store.refresh("/a")]);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("keeps a stable snapshot reference when nothing changed", async () => {
    const store = createApiStore({ fetch: async () => ok(1), now: () => 1 });
    await store.refresh("/a");
    const a = store.getSnapshot("/a");
    expect(store.getSnapshot("/a")).toBe(a);
  });

  it("notifies subscribers and stops after unsubscribe", async () => {
    const store = createApiStore({ fetch: async () => ok(1) });
    const l = vi.fn();
    const off = store.subscribe("/a", l);
    await store.refresh("/a");
    expect(l).toHaveBeenCalled();
    l.mockClear();
    off();
    await store.refresh("/a");
    expect(l).not.toHaveBeenCalled();
  });

  it("send() refetches mounted URLs only, and returns the body", async () => {
    let n = 0;
    const calls: string[] = [];
    const store = createApiStore({
      fetch: async (url, init) => {
        calls.push(`${init?.method ?? "GET"} ${url}`);
        return init?.method === "PUT" ? ok({ saved: true }) : ok(++n);
      },
    });
    store.subscribe("/mounted", () => {});
    store.getSnapshot("/unmounted");
    await store.refresh("/mounted");
    calls.length = 0;
    const res = await store.send("PUT", "/settings", { a: 1 });
    expect(res).toEqual({ saved: true });
    await new Promise((r) => setTimeout(r, 0));
    expect(calls).toEqual(["PUT /settings", "GET /mounted"]);
  });

  it("send() throws on non-2xx and does not invalidate", async () => {
    const fetch = vi.fn(async () => fail(400));
    const store = createApiStore({ fetch });
    store.subscribe("/m", () => {});
    await expect(store.send("POST", "/x", {})).rejects.toMatchObject({ status: 400 });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("send() sends JSON body and header", async () => {
    const fetch = vi.fn<FetchLike>(async () => ok({}));
    await createApiStore({ fetch }).send("POST", "/x", { a: 1 });
    expect(fetch).toHaveBeenCalledWith("/x", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: '{"a":1}',
    });
  });

  it("refetches again if invalidated while a request was in flight", async () => {
    let n = 0;
    const resolvers: (() => void)[] = [];
    const store = createApiStore({
      fetch: () =>
        new Promise((resolve) => {
          const v = ++n;
          resolvers.push(() => resolve(ok(v)));
        }),
    });
    store.subscribe("/a", () => {});
    const first = store.refresh("/a");
    void store.invalidateAll(); // joins the in-flight request, bumps generation
    resolvers[0]();
    await first;
    await new Promise((r) => setTimeout(r, 0));
    expect(resolvers).toHaveLength(2);
    resolvers[1]();
    await new Promise((r) => setTimeout(r, 0));
    expect(store.getSnapshot("/a").data).toBe(2);
  });

  it("marks a service-worker cache answer as stale and does not persist it", async () => {
    const swAnswer = {
      ...ok({ n: 7 }),
      headers: { get: (k: string) => ({ "x-sw-from-cache": "1", "x-sw-cached-at": "4000" })[k] ?? null },
    };
    const storage = memoryStorage();
    const store = createApiStore({ fetch: async () => swAnswer, storage, now: () => 9000 });
    await store.refresh("/a");
    expect(store.getSnapshot("/a")).toMatchObject({
      data: { n: 7 }, stale: true, updatedAt: 4000, loading: false,
    });
    expect(store.getSnapshot("/a").error).toBeInstanceOf(Error);
    expect(storage.map.size).toBe(0);
  });

  it("keeps existing data and its time when the service worker answers from cache", async () => {
    const storage = memoryStorage({ "nei:api:/a": JSON.stringify({ data: { n: 1 }, at: 5 }) });
    const swAnswer = {
      ...ok({ n: 1 }),
      headers: { get: (k: string) => ({ "x-sw-from-cache": "1", "x-sw-cached-at": "4000" })[k] ?? null },
    };
    const store = createApiStore({ fetch: async () => swAnswer, storage });
    store.getSnapshot("/a");
    await store.refresh("/a");
    expect(store.getSnapshot("/a")).toMatchObject({ stale: true, updatedAt: 5 });
  });
});

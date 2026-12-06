// Step Monitor service worker. Plain JS, no dependencies.
// Bump VERSION when this file's caching rules change; caches from other
// versions are deleted on activate. /_next/static files are content-hashed,
// so their cache entries never go stale.
const VERSION = "v1";
const STATIC_CACHE = `nei-static-${VERSION}`;
const PAGE_CACHE = `nei-pages-${VERSION}`;
const API_CACHE = `nei-api-${VERSION}`;
const CURRENT = [STATIC_CACHE, PAGE_CACHE, API_CACHE];
const OFFLINE_URL = "/offline.html";
// A weak signal can hang for a minute; give up on the network sooner than that.
const NETWORK_TIMEOUT_MS = 5000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGE_CACHE)
      .then((cache) => cache.add(new Request(OFFLINE_URL, { cache: "reload" })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => !CURRENT.includes(k)).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  // Never touch POST / PUT / etc.
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js") return;

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(req, STATIC_CACHE));
  } else if (url.pathname.startsWith("/api/")) {
    event.respondWith(networkFirstApi(req));
  } else if (url.pathname === OFFLINE_URL) {
    event.respondWith(caches.match(OFFLINE_URL).then((hit) => hit || fetch(req)));
  } else {
    event.respondWith(networkFirstPage(req));
  }
});

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

function fetchWithTimeout(req) {
  const network = fetch(req);
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("timeout")), NETWORK_TIMEOUT_MS),
  );
  // If the timeout wins, the request keeps going and may still fill the cache.
  network.catch(() => {});
  return { network, raced: Promise.race([network, timeout]) };
}

/** Pages, RSC payloads, manifest, icons: network, then cache, then offline page. */
async function networkFirstPage(req) {
  const cache = await caches.open(PAGE_CACHE);
  const { network, raced } = fetchWithTimeout(req);
  network
    .then((res) => {
      if (res.ok && !res.redirected) cache.put(req, res.clone());
    })
    .catch(() => {});
  try {
    const res = await raced;
    if (res.status < 500) return res;
  } catch {
    // offline or too slow: fall through to the cache
  }
  const hit = await cache.match(req);
  if (hit) return hit;
  if (req.mode === "navigate") {
    const offline = await caches.match(OFFLINE_URL);
    if (offline) return offline;
  }
  return Response.error();
}

/** GET /api/*: network, then cache. Cached answers are marked so the app can say they are old. */
async function networkFirstApi(req) {
  const cache = await caches.open(API_CACHE);
  const { network, raced } = fetchWithTimeout(req);
  network
    .then(async (res) => {
      if (res.ok) cache.put(req, await stamp(res.clone(), {}));
    })
    .catch(() => {});
  try {
    const res = await raced;
    if (res.status < 500) return res;
  } catch {
    // offline or too slow: fall through to the cache
  }
  const hit = await cache.match(req);
  if (hit) return stamp(hit, { "x-sw-from-cache": "1" });
  return Response.error();
}

/** Copy a response, recording when it was cached (and any extra headers). */
async function stamp(res, extra) {
  const headers = new Headers(res.headers);
  if (!headers.has("x-sw-cached-at")) headers.set("x-sw-cached-at", String(Date.now()));
  for (const [k, v] of Object.entries(extra)) headers.set(k, v);
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers });
}

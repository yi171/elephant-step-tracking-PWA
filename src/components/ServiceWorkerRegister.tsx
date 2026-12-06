"use client";

import { useEffect } from "react";

/** Registers /sw.js in production builds only (dev would cache stale chunks). */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch(() => {
        // Not installable here (private mode, http): the app still works online.
      });
  }, []);
  return null;
}

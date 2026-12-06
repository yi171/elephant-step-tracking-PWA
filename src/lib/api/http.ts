import { resolveNow, type ResolvedNow } from "./now";
import type { Settings } from "./types";

const NO_STORE = { "Cache-Control": "no-store" };

export const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: NO_STORE });
export const noContent = () => new Response(null, { status: 204, headers: NO_STORE });
export const error = (status: number, message: string) => json({ error: message }, status);

/** Resolve "now" for a request, or a 400 response for a bad `at`. */
export function nowFor(url: URL, settings: Settings): ResolvedNow | Response {
  return (
    resolveNow(url.searchParams.get("at"), settings.demoTime, new Date()) ??
    error(400, "Invalid `at`: expected an ISO 8601 date-time, e.g. 2026-12-06T14:02:00+07:00")
  );
}

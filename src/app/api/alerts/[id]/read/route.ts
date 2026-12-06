import type { NextRequest } from "next/server";
import { error, noContent, nowFor } from "@/lib/api/http";
import { isAlertId } from "@/lib/api/ids";
import { cookieStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest, ctx: RouteContext<"/api/alerts/[id]/read">) {
  const { id } = await ctx.params;
  if (!isAlertId(id)) return error(400, "Invalid alert id");
  const settings = await cookieStore.getSettings();
  const t = nowFor(req.nextUrl, settings);
  if (t instanceof Response) return t;
  await cookieStore.markRead([id], t.now);
  return noContent();
}

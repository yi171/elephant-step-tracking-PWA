import { renderIcon, type IconKind } from "@/lib/pwa/iconImage";

// Manifest icons: /pwa-icon/192, /pwa-icon/512, /pwa-icon/maskable
const ICONS: Record<string, { size: number; kind: IconKind }> = {
  "192": { size: 192, kind: "any" },
  "512": { size: 512, kind: "any" },
  maskable: { size: 512, kind: "maskable" },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ICONS).map((name) => ({ name }));
}

export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  const icon = ICONS[name];
  if (!icon) return new Response("Not found", { status: 404 });
  return renderIcon(icon.size, icon.kind);
}

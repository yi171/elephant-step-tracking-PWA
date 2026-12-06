import { json } from "@/lib/api/http";
import { getCamps } from "@/lib/data";

export const dynamic = "force-dynamic";

export function GET() {
  return json(getCamps());
}

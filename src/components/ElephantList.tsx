import Link from "next/link";
import { StatusPill } from "./StatusPill";

// Static placeholders. Real data arrives with the herd list issue.
const PLACEHOLDERS = [
  { id: "01", name: "Elephant 01", tag: "Tag #001" },
  { id: "02", name: "Elephant 02", tag: "Tag #002" },
  { id: "03", name: "Elephant 03", tag: "Tag #003" },
] as const;

export function ElephantList({ selectedId }: { selectedId?: string }) {
  const Title = selectedId ? "h2" : "h1";
  return (
    <>
      <Title className="mb-3 text-[28px] font-bold leading-tight">Elephants</Title>
      <ul className="flex flex-col gap-2.5">
        {PLACEHOLDERS.map((e) => {
          const selected = e.id === selectedId;
          return (
            <li key={e.id}>
              <Link
                href={`/elephants/${e.id}`}
                aria-current={selected ? "page" : undefined}
                className={`flex min-h-16 items-center gap-3 rounded-xl border bg-bg p-3 ${
                  selected ? "border-2 border-dark" : "border-line"
                }`}
              >
                <span aria-hidden className="size-10 flex-none rounded-full bg-night" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold">{e.name}</span>
                  <span className="block text-xs text-muted">{e.tag}</span>
                </span>
                <StatusPill status="normal" />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

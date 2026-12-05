import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex h-dvh flex-col items-center justify-center gap-3 p-4 text-center">
      <h1 className="text-[22px] font-bold">Not found</h1>
      <p className="text-[15px] text-muted">This page does not exist.</p>
      <Link href="/" className="inline-flex min-h-11 items-center text-[15px] font-semibold text-dark underline">
        ‹ Elephants
      </Link>
    </main>
  );
}

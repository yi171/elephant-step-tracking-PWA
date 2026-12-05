import Link from "next/link";

export default function InstallPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-3 px-4 pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))]">
      <h1 className="text-[28px] font-bold leading-tight">Install</h1>
      <p className="text-[15px] text-muted">Install guide placeholder</p>
      <Link href="/" className="inline-flex min-h-11 items-center text-[15px] font-semibold text-dark underline">
        ‹ Elephants
      </Link>
    </main>
  );
}

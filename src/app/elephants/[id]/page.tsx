import Link from "next/link";
import { notFound } from "next/navigation";
import { ElephantList } from "@/components/ElephantList";
import { SplitLayout } from "@/components/SplitLayout";

const VALID_ID = /^(0[1-9]|1[0-2])$/;

export default async function ElephantPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!VALID_ID.test(id)) notFound();

  return (
    <SplitLayout
      phoneView="detail"
      list={<ElephantList selectedId={id} />}
      detail={
        <>
          <Link
            href="/"
            className="-ml-1 mb-2 inline-flex min-h-11 items-center px-1 text-[15px] text-dark md:hidden"
          >
            ‹ Elephants
          </Link>
          <h1 className="text-[28px] font-bold leading-tight">Elephant {id}</h1>
          <p className="mt-2 text-[15px] text-muted">Detail placeholder</p>
        </>
      }
    />
  );
}

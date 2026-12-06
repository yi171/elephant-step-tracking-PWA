import { ElephantDetail } from "@/components/ElephantDetail";
import { SelectionDefaults } from "@/components/SelectionDefaults";
import { EmptyPane, SplitLayout } from "@/components/SplitLayout";
import { parseSelectedId, SELECTION_PARAM } from "@/lib/herd/selection";
import { AlertsList } from "./AlertsList";

export default async function AlertsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const selectedId = parseSelectedId((await searchParams)[SELECTION_PARAM]);
  return (
    <>
      <SelectionDefaults tab="alerts" selectedId={selectedId} />
      <SplitLayout
        phoneView="list"
        selectedId={selectedId}
        list={<AlertsList />}
        detail={selectedId ? <ElephantDetail id={selectedId} /> : <EmptyPane />}
      />
    </>
  );
}

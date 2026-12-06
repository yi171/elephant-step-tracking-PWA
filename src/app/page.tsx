import { ElephantList } from "@/components/ElephantList";
import { SelectionDefaults } from "@/components/SelectionDefaults";
import { EmptyPane, SplitLayout } from "@/components/SplitLayout";

export default function HerdPage() {
  return (
    <>
      {/* iPad: opens the first elephant needing attention. Phones keep the list. */}
      <SelectionDefaults tab="elephants" selectedId={null} />
      <SplitLayout phoneView="list" list={<ElephantList />} detail={<EmptyPane />} />
    </>
  );
}

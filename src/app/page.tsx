import { ElephantList } from "@/components/ElephantList";
import { EmptyPane, SplitLayout } from "@/components/SplitLayout";

export default function HerdPage() {
  return (
    <SplitLayout phoneView="list" list={<ElephantList />} detail={<EmptyPane />} />
  );
}

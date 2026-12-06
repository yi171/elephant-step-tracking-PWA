import { EmptyPane, SplitLayout } from "@/components/SplitLayout";
import { AlertsList } from "./AlertsList";

export default function AlertsPage() {
  return <SplitLayout phoneView="list" list={<AlertsList />} detail={<EmptyPane />} />;
}

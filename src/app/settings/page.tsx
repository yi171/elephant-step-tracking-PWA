import { SplitLayout } from "@/components/SplitLayout";
import { SettingsScreen } from "./SettingsScreen";

export default function SettingsPage() {
  return (
    <SplitLayout
      phoneView="list"
      list={<SettingsScreen />}
      detail={<p className="mt-24 text-center text-[15px] text-muted">Changes apply right away</p>}
    />
  );
}

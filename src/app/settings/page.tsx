import { EmptyPane, SplitLayout } from "@/components/SplitLayout";

export default function SettingsPage() {
  return (
    <SplitLayout
      phoneView="list"
      list={
        <>
          <h1 className="mb-3 text-[28px] font-bold leading-tight">Settings</h1>
          <p className="text-[15px] text-muted">Settings placeholder</p>
        </>
      }
      detail={<EmptyPane />}
    />
  );
}

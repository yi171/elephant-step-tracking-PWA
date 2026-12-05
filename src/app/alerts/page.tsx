import { EmptyPane, SplitLayout } from "@/components/SplitLayout";

export default function AlertsPage() {
  return (
    <SplitLayout
      phoneView="list"
      list={
        <>
          <h1 className="mb-3 text-[28px] font-bold leading-tight">Alerts</h1>
          <p className="text-[15px] text-muted">Alerts placeholder</p>
        </>
      }
      detail={<EmptyPane />}
    />
  );
}

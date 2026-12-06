import { TabBar } from "./TabBar";

/**
 * App shell. Phone (< 768 px): one column, either the list or the detail,
 * content scrolls, tab bar pinned at the bottom.
 * iPad (>= 768 px): 340 px sidebar (list + tab bar) beside the detail pane.
 */
export function SplitLayout({
  phoneView,
  list,
  detail,
  selectedId = null,
}: {
  /** Which side is shown on phones. */
  phoneView: "list" | "detail";
  list: React.ReactNode;
  detail: React.ReactNode;
  /** Elephant shown in the iPad pane, passed on to the tab bar links. */
  selectedId?: string | null;
}) {
  return (
    <div className="flex h-dvh">
      <aside
        className={`min-h-0 w-full flex-col md:flex md:w-[340px] md:flex-none md:border-r md:border-line ${
          phoneView === "list" ? "flex" : "hidden"
        }`}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-[max(16px,env(safe-area-inset-top))] pb-5">
          {list}
        </div>
        <TabBar selectedId={selectedId} />
      </aside>
      <main
        className={`min-h-0 min-w-0 flex-1 flex-col md:flex ${
          phoneView === "detail" ? "flex" : "hidden"
        }`}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-[max(16px,env(safe-area-inset-top))] pb-5 md:p-6">
          {detail}
        </div>
        <TabBar className="md:hidden" selectedId={selectedId} />
      </main>
    </div>
  );
}

export function EmptyPane() {
  return (
    <p className="mt-24 text-center text-[15px] text-muted">
      Select an elephant to see its steps
    </p>
  );
}

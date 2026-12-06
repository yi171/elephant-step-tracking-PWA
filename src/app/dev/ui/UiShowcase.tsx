"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Sheet } from "@/components/Sheet";
import { SegmentedControl } from "@/components/SegmentedControl";
import { useToast } from "@/components/Toast";
import { EmptyState, ErrorState, LoadingRows, StaleBanner } from "@/components/StateViews";
import { TabBar } from "@/components/TabBar";
import { useApi } from "@/lib/client";

const RANGE = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
] as const;
const UNITS = [
  { value: "steps", label: "Steps" },
  { value: "pct", label: "Percent" },
] as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</h2>
      {children}
    </section>
  );
}

export function UiShowcase() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState<(typeof RANGE)[number]["value"]>("day");
  const [unit, setUnit] = useState<(typeof UNITS)[number]["value"]>("steps");
  // Fetching a URL that does not exist shows the error state (no cache -> error).
  const broken = useApi<unknown>("/api/dev-ui-missing");

  return (
    <div className="flex h-dvh flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-[max(16px,env(safe-area-inset-top))] pb-6">
        <div className="mx-auto flex max-w-xl flex-col gap-6">
          <h1 className="text-xl font-bold">UI showcase</h1>

          <Section title="Sheet + Toast">
            <Button onClick={() => setOpen(true)}>Open sheet</Button>
            <Button variant="secondary" onClick={() => toast("Saved · 14:30")}>
              Fire toast
            </Button>
          </Section>

          <Section title="SegmentedControl (3 options)">
            <SegmentedControl label="Range" options={RANGE} value={range} onChange={setRange} />
            <p className="text-xs text-muted">Selected: {range}</p>
          </Section>
          <Section title="SegmentedControl (2 options)">
            <SegmentedControl label="Unit" options={UNITS} value={unit} onChange={setUnit} />
          </Section>

          <Section title="LoadingRows">
            <LoadingRows rows={3} />
          </Section>
          <Section title="EmptyState">
            <EmptyState title="No alerts">Nothing needs a look right now.</EmptyState>
          </Section>
          <Section title="ErrorState">
            <ErrorState message="Could not load elephants." onRetry={() => toast("Retry tapped")} />
          </Section>
          <Section title="StaleBanner">
            <StaleBanner updatedAt={Date.parse("2026-01-01T15:30:00Z")} />
          </Section>

          <Section title="useApi (live: missing URL)">
            <p className="text-xs text-muted">
              loading: {String(broken.loading)} · stale: {String(broken.stale)} · error:{" "}
              {broken.error?.message ?? "none"}
            </p>
            <Button variant="secondary" onClick={() => void broken.refresh()}>
              Refresh
            </Button>
          </Section>
        </div>
      </div>
      <TabBar />

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="Sheet title"
        description="Tap outside, press Escape or Close to dismiss."
      >
        <SegmentedControl label="Range" options={RANGE} value={range} onChange={setRange} />
        <Button
          className="mt-3.5"
          onClick={() => {
            setOpen(false);
            toast("Sheet action done");
          }}
        >
          Primary action
        </Button>
      </Sheet>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertRow } from "@/components/AlertRow";
import { SegmentedControl } from "@/components/SegmentedControl";
import { EmptyState, ErrorState, LoadingRows, StaleBanner } from "@/components/StateViews";
import { useToast } from "@/components/Toast";
import { apiSend, useApi } from "@/lib/client";
import type { AlertFilter, AlertsResponse } from "@/lib/api/types";
import { alertTimeLabel, groupAlerts } from "@/lib/domain";

export const alertsUrl = (filter: AlertFilter) => `/api/alerts?filter=${filter}`;

export function AlertsList() {
  const [filter, setFilter] = useState<AlertFilter>("unread");
  const router = useRouter();
  const toast = useToast();
  // Always subscribe to the unread URL too: it is the TabBar's URL, so the request is shared.
  const unread = useApi<AlertsResponse>(alertsUrl("unread"));
  const all = useApi<AlertsResponse>(alertsUrl("all"));
  const current = filter === "unread" ? unread : all;
  const { data } = current;
  const unreadCount = unread.data?.unreadCount ?? data?.unreadCount ?? 0;

  const open = async (id: string, elephantId: string, isUnread: boolean) => {
    if (isUnread) {
      try {
        await apiSend("POST", `/api/alerts/${encodeURIComponent(id)}/read`);
      } catch {
        toast("Could not mark as read");
      }
    }
    router.push(`/elephants/${elephantId}`);
  };

  const markAll = async () => {
    try {
      await apiSend("POST", "/api/alerts/read-all");
      toast("All alerts marked read");
    } catch {
      toast("Could not mark all read");
    }
  };

  return (
    <>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h1 className="text-[28px] font-bold leading-tight">Alerts</h1>
        {unreadCount > 0 && (
          <button type="button" onClick={markAll} className="-mr-2 min-h-11 px-2 text-sm font-semibold text-dark underline">
            Mark all read
          </button>
        )}
      </div>
      <SegmentedControl<AlertFilter>
        label="Filter alerts"
        className="mb-3"
        value={filter}
        onChange={setFilter}
        options={[
          { value: "unread", label: `Unread (${unreadCount})` },
          { value: "all", label: "All" },
        ]}
      />
      <div className="flex flex-col gap-3">
        {current.stale && <StaleBanner updatedAt={current.updatedAt} />}
        {!data && current.error ? (
          <ErrorState message="Could not load alerts." onRetry={() => void current.refresh()} />
        ) : !data ? (
          <LoadingRows />
        ) : data.alerts.length === 0 ? (
          <EmptyState title={filter === "unread" ? "No unread alerts" : "No alerts yet"} />
        ) : (
          groupAlerts(data.alerts, data.now).map((g) => (
            <section key={g.label} aria-label={g.label} className="flex flex-col gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wide text-muted">{g.label}</h2>
              {g.items.map((a) => {
                const isUnread = a.readAt === null;
                return (
                  <AlertRow
                    key={a.id}
                    type={a.type}
                    title={`${a.elephantName} · ${a.title}`}
                    time={alertTimeLabel(a.at, data.now)}
                    detail={a.detail}
                    unread={isUnread}
                    onClick={() => void open(a.id, a.elephantId, isUnread)}
                  />
                );
              })}
            </section>
          ))
        )}
      </div>
    </>
  );
}

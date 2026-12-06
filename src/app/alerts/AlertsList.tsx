"use client";

import { useRouter } from "next/navigation";
import { AlertRow } from "@/components/AlertRow";
import { EmptyState, ErrorState, LoadingRows, StaleBanner } from "@/components/StateViews";
import { useToast } from "@/components/Toast";
import { apiSend, useApi, useIsWide } from "@/lib/client";
import { alertTargetHref } from "@/lib/herd/selection";
import type { AlertFilter, AlertsResponse } from "@/lib/api/types";
import { alertRowTitle, alertTimeLabel, groupAlerts } from "@/lib/domain";

export const alertsUrl = (filter: AlertFilter) => `/api/alerts?filter=${filter}`;

export function AlertsList() {
  const router = useRouter();
  const wide = useIsWide();
  const toast = useToast();
  // One chronological list (read + unread). The unread URL is the TabBar's, so the request is shared.
  const unread = useApi<AlertsResponse>(alertsUrl("unread"));
  const current = useApi<AlertsResponse>(alertsUrl("all"));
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
    router.push(alertTargetHref(elephantId, wide));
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
      <div className="flex flex-col gap-3">
        {current.stale && <StaleBanner updatedAt={current.updatedAt} />}
        {!data && current.error ? (
          <ErrorState message="Could not load alerts." onRetry={() => void current.refresh()} />
        ) : !data ? (
          <LoadingRows />
        ) : data.alerts.length === 0 ? (
          <EmptyState title="No alerts yet" />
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
                    title={alertRowTitle(a.elephantName, a.title)}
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

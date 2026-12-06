"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { HerdResponse, Settings } from "@/lib/api/types";
import { useApi, useIsWide } from "@/lib/client";
import { defaultSelectedId, defaultSelectionHref, type Tab } from "@/lib/herd/selection";

/**
 * iPad only: when no elephant is selected, replace the URL with the first one
 * needing attention. Renders nothing. Replace (not push) keeps Back sensible.
 */
export function SelectionDefaults({ tab, selectedId }: { tab: Tab; selectedId: string | null }) {
  const router = useRouter();
  const wide = useIsWide();
  const settings = useApi<Settings>(wide && !selectedId ? "/api/settings" : null);
  const campId = settings.data?.campId ?? null;
  const herd = useApi<HerdResponse>(
    wide && !selectedId && campId ? `/api/camps/${encodeURIComponent(campId)}/herd` : null,
  );
  const defaultId = herd.data ? defaultSelectedId(herd.data.rows) : null;

  useEffect(() => {
    const href = defaultSelectionHref({ tab, wide, selectedId, defaultId });
    if (href) router.replace(href);
  }, [tab, wide, selectedId, defaultId, router]);

  return null;
}

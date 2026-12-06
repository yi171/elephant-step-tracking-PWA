"use client";

import { useState } from "react";
import type { Camp } from "@/lib/domain";
import type { Settings } from "@/lib/api/types";
import { apiSend, useApi } from "@/lib/client";
import { OptionSheet } from "./OptionSheet";

/** Camp selection sheet. Saves `campId` with PUT /api/settings. Reused by Settings. */
export function CampPicker({
  open,
  onClose,
  currentId,
}: {
  open: boolean;
  onClose: () => void;
  currentId: string | null;
}) {
  const camps = useApi<Camp[]>(open ? "/api/camps" : null);
  const [failed, setFailed] = useState(false);

  const pick = async (campId: string) => {
    if (campId === currentId) return onClose();
    try {
      await apiSend<Settings>("PUT", "/api/settings", { campId });
      setFailed(false);
      onClose();
    } catch {
      setFailed(true);
    }
  };

  return (
    <OptionSheet
      open={open}
      onClose={onClose}
      title="Choose camp"
      options={(camps.data ?? []).map((c) => ({
        value: c.id,
        label: c.name,
        detail: `${c.collarCount} collar${c.collarCount === 1 ? "" : "s"}`,
      }))}
      value={currentId}
      onSelect={pick}
    >
      {camps.loading && !camps.data && <p className="py-3 text-sm text-muted">Loading camps…</p>}
      {camps.error && !camps.data && <p className="py-3 text-sm text-alert-text">Could not load camps.</p>}
      {failed && <p role="alert" className="py-2 text-sm text-alert-text">Could not save. Try again.</p>}
    </OptionSheet>
  );
}

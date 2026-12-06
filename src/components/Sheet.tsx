"use client";

import { useEffect, useId, useRef } from "react";
import { Button } from "./Button";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/**
 * Bottom sheet on phones, centred dialog at >= 768 px.
 * Closes on backdrop tap, Escape and the Close button. Focus moves in on open
 * and returns to the previously focused element (the trigger) on close.
 */
export function Sheet({
  open,
  onClose,
  title,
  description,
  children,
  closeLabel = "Close",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  closeLabel?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    const panel = panelRef.current!;
    panel.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
      } else if (e.key === "Tab") {
        const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (items.length === 0) {
          e.preventDefault();
          return;
        }
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === panel)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (trigger?.isConnected) trigger.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-20 flex items-end justify-center bg-black/35 md:items-center"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[78dvh] w-full flex-col overflow-y-auto rounded-t-2xl bg-bg px-4 pt-2 pb-[max(16px,env(safe-area-inset-bottom))] outline-none md:max-h-[80dvh] md:w-[420px] md:rounded-2xl md:pb-4"
      >
        <div aria-hidden className="mx-auto mb-3 h-1 w-9 flex-none rounded-full bg-line md:hidden" />
        <h2 id={titleId} className="mb-1.5 text-[17px] font-bold">
          {title}
        </h2>
        {description && (
          <p id={descId} className="mb-2 text-[13px] leading-snug text-muted">
            {description}
          </p>
        )}
        {children}
        <Button variant="secondary" className="mt-3.5" onClick={onClose}>
          {closeLabel}
        </Button>
      </div>
    </div>
  );
}

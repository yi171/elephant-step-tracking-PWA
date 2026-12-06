"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const TOAST_MS = 2200;

type ToastFn = (message: string) => void;
const ToastContext = createContext<ToastFn | null>(null);

/** Returns `toast(message)`. Must be used under <ToastProvider> (root layout). */
export function useToast(): ToastFn {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

/** One short message at a time, auto-dismissed, shown above the tab bar. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const toast = useCallback<ToastFn>((m) => {
    clearTimeout(timer.current);
    setMessage(m);
    timer.current = setTimeout(() => setMessage(null), TOAST_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);
  const value = useMemo(() => toast, [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+76px)] z-30 flex justify-center px-4"
      >
        {message && (
          <div className="rounded-[10px] bg-ink px-3.5 py-2.5 text-[13px] text-bg shadow-[0_6px_20px_rgba(0,0,0,0.25)]">
            {message}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

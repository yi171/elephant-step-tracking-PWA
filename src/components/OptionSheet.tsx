"use client";

import { Sheet } from "./Sheet";

/** A sheet with one tappable row per option; the current one is checked. */
export function OptionSheet<V extends string>({
  open,
  onClose,
  title,
  description,
  options,
  value,
  onSelect,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  options: readonly { value: V; label: string; detail?: string }[];
  value: V | null;
  onSelect: (v: V) => void;
  children?: React.ReactNode;
}) {
  return (
    <Sheet open={open} onClose={onClose} title={title} description={description}>
      <ul role="listbox" aria-label={title} className="flex flex-col">
        {options.map((o) => (
          <li key={o.value} role="option" aria-selected={o.value === value}>
            <button
              type="button"
              onClick={() => onSelect(o.value)}
              className="flex min-h-12 w-full items-center justify-between gap-3 border-b border-line py-2 text-left text-[15px]"
            >
              <span>
                {o.label}
                {o.detail && <span className="block text-xs text-muted">{o.detail}</span>}
              </span>
              <span aria-hidden className="text-dark">{o.value === value ? "✓" : ""}</span>
            </button>
          </li>
        ))}
      </ul>
      {children}
    </Sheet>
  );
}

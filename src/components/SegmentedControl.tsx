"use client";

import { useId, useRef } from "react";

export type Segment<V extends string> = { value: V; label: string };

/** 2–3 options as an accessible radio group (arrow keys move the selection). */
export function SegmentedControl<V extends string>({
  options,
  value,
  onChange,
  label,
  className = "",
}: {
  options: readonly Segment<V>[];
  value: V;
  onChange: (value: V) => void;
  /** Accessible name of the group. */
  label: string;
  className?: string;
}) {
  const name = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (from: number, delta: number) => {
    const next = (from + delta + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`flex rounded-[9px] border border-line bg-surface p-[3px] ${className}`}
    >
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            name={name}
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                move(i, 1);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                move(i, -1);
              }
            }}
            className={`flex min-h-11 flex-1 items-center justify-center rounded-[7px] border text-[13px] ${
              on
                ? "border-line-strong bg-bg font-semibold text-ink"
                : "border-transparent text-dark"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

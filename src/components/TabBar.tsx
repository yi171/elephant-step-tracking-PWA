"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Elephants", match: (p: string) => p === "/" || p.startsWith("/elephants") },
  { href: "/alerts", label: "Alerts", match: (p: string) => p.startsWith("/alerts") },
  { href: "/settings", label: "Settings", match: (p: string) => p.startsWith("/settings") },
];

// Placeholder until the alerts feature supplies the unread count.
const ALERTS_BADGE = 3;

export function TabBar({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className={`flex flex-none border-t border-line bg-surface-alt px-2 pt-2 pb-[max(10px,env(safe-area-inset-bottom))] ${className}`}
    >
      {TABS.map((tab) => {
        const active = tab.match(pathname);
        const badge = tab.href === "/alerts" ? ALERTS_BADGE : 0;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 flex-1 flex-col items-center gap-1 text-[11px] ${
              active ? "font-semibold text-ink" : "text-muted"
            }`}
          >
            <span
              aria-hidden
              className={`relative block size-6 rounded-md border ${
                active ? "border-dark bg-dark" : "border-line-strong bg-bg"
              }`}
            >
              {badge > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-alert-line px-1 text-[10px] font-bold leading-none text-bg">
                  {badge}
                </span>
              )}
            </span>
            <span>
              {tab.label}
              {badge > 0 && <span className="sr-only">, {badge} unread</span>}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

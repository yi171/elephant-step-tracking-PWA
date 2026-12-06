"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/Button";
import { currentDevice, markInstallSeen } from "@/lib/pwa/browser";
import type { InstallDevice } from "@/lib/pwa/device";

const subscribe = () => () => {};

const STEPS: Record<InstallDevice, string[]> = {
  iphone: ["Tap the Share button", "Choose “Add to Home Screen”", "Open the app from your Home Screen"],
  ipad: ["Tap the Share button", "Choose “Add to Home Screen”", "Open the app from your Home Screen"],
  other: ["Open the browser menu", "Choose “Install app” or “Add to Home screen”", "Open the app from your Home Screen"],
};

const HINT: Record<InstallDevice, string> = {
  iphone: "Share button is in the Safari toolbar ▼",
  ipad: "Share button is next to the address bar ▲",
  other: "Not on iOS? Use the browser menu → “Install app” or “Add to Home screen”.",
};

export function InstallGuide() {
  const router = useRouter();
  // Server render and hydration assume iPhone (the main device); the real value follows.
  const device = useSyncExternalStore<InstallDevice>(subscribe, currentDevice, () => "iphone");

  const proceed = () => {
    markInstallSeen();
    router.replace("/");
  };

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-4 pt-[max(24px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))]">
      <div className="flex flex-col items-center text-center">
        <div
          aria-hidden
          className="flex size-20 items-center justify-center rounded-[22px] border border-line bg-night text-[22px] font-bold text-dark"
        >
          SM
        </div>
        <h1 className="mt-4 text-[28px] font-bold leading-tight">Step Monitor</h1>
        <p className="mt-2 text-sm text-muted">
          Add the app to your Home Screen to open it full screen, even with a weak signal.
        </p>
      </div>

      <section className="mt-6 rounded-2xl border border-line px-4 py-4">
        <h2 className="text-base font-bold">Add to your Home Screen</h2>
        <ol className="mt-4 flex flex-col gap-4">
          {STEPS[device].map((text, i) => (
            <li key={text} className="flex items-center gap-3 text-[15px] font-semibold">
              <span className="flex size-8 flex-none items-center justify-center rounded-full bg-dark text-sm font-bold text-bg">
                {i + 1}
              </span>
              {text}
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-3 flex flex-col gap-3">
        <Button onClick={proceed}>I’ve added it, continue</Button>
        <Button variant="secondary" onClick={proceed}>
          Continue in browser
        </Button>
      </div>

      <p className="mt-auto pt-8 text-center text-xs text-muted">{HINT[device]}</p>
    </main>
  );
}

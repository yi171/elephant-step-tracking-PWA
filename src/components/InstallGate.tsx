"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { shouldAutoShowInstall } from "@/lib/pwa/device";
import { isStandalone, markInstallSeen, readInstallSeen } from "@/lib/pwa/browser";

/** Sends a first-time browser-tab visitor to /install, once. Never in standalone mode. */
export function InstallGate() {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    if (pathname === "/install") return;
    if (shouldAutoShowInstall(isStandalone(), readInstallSeen())) {
      markInstallSeen();
      router.replace("/install");
    }
  }, [pathname, router]);
  return null;
}


import { INSTALL_SEEN_KEY, detectDevice, type InstallDevice } from "./device";

export function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches === true ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function readInstallSeen(): boolean {
  try {
    return window.localStorage.getItem(INSTALL_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function markInstallSeen(): void {
  try {
    window.localStorage.setItem(INSTALL_SEEN_KEY, "1");
  } catch {
    // Storage blocked: the guide may show again next visit.
  }
}

export function currentDevice(): InstallDevice {
  return detectDevice(navigator.userAgent, navigator.maxTouchPoints ?? 0);
}

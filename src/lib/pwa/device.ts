// Device detection for the install guide. Pure so it can be unit-tested;
// the browser wiring lives in useInstallContext.

export type InstallDevice = "iphone" | "ipad" | "other";

/** iPadOS 13+ Safari reports a Mac user agent, so fall back to touch points. */
export function detectDevice(ua: string, maxTouchPoints: number): InstallDevice {
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && maxTouchPoints > 1)) return "ipad";
  if (/iPhone|iPod/.test(ua)) return "iphone";
  return "other";
}

export const INSTALL_SEEN_KEY = "nei:install-seen";

/** First visit in a normal browser tab, and the guide hasn't been shown yet. */
export function shouldAutoShowInstall(standalone: boolean, seen: boolean): boolean {
  return !standalone && !seen;
}

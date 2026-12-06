import { describe, expect, it } from "vitest";
import { detectDevice, shouldAutoShowInstall } from "./device";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1";
const IPAD_OLD = "Mozilla/5.0 (iPad; CPU OS 12_0 like Mac OS X) AppleWebKit/605.1.15";
const MAC_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15";

describe("detectDevice", () => {
  it("detects iPhone", () => expect(detectDevice(IPHONE, 5)).toBe("iphone"));
  it("detects iPad by user agent", () => expect(detectDevice(IPAD_OLD, 5)).toBe("ipad"));
  it("detects iPadOS that reports as a Mac", () => expect(detectDevice(MAC_UA, 5)).toBe("ipad"));
  it("treats a real Mac as other", () => expect(detectDevice(MAC_UA, 0)).toBe("other"));
  it("treats Android as other", () =>
    expect(detectDevice("Mozilla/5.0 (Linux; Android 14) Chrome/120", 5)).toBe("other"));
});

describe("shouldAutoShowInstall", () => {
  it("shows once in a browser tab", () => expect(shouldAutoShowInstall(false, false)).toBe(true));
  it("does not nag after it was shown", () => expect(shouldAutoShowInstall(false, true)).toBe(false));
  it("never shows in standalone mode", () => expect(shouldAutoShowInstall(true, false)).toBe(false));
});

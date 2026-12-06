import type { Metadata, Viewport } from "next";
import "./globals.css";
import { InstallGate } from "@/components/InstallGate";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { ToastProvider } from "@/components/Toast";

export const metadata: Metadata = {
  title: "Step Monitor",
  description: "Elephant step count monitor for veterinarians.",
  appleWebApp: {
    capable: true,
    title: "Step Monitor",
    // The UI is white, so dark status-bar text on a light bar.
    statusBarStyle: "default",
  },
  // Next only emits the unprefixed mobile-web-app-capable; keep the iOS-specific tag too.
  other: { "apple-mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // Same value as the `bg` token (--color-bg); metadata cannot read CSS variables.
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ServiceWorkerRegister />
        <InstallGate />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}

import type { MetadataRoute } from "next";
import { BG } from "@/lib/pwa/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Step Monitor",
    short_name: "Steps",
    description: "Elephant step count monitor for veterinarians.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: BG,
    theme_color: BG,
    icons: [
      { src: "/pwa-icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/maskable", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

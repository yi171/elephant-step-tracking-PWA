import type { Metadata } from "next";
import { UiShowcase } from "./UiShowcase";

export const metadata: Metadata = { title: "UI showcase", robots: { index: false } };

export default function Page() {
  return <UiShowcase />;
}

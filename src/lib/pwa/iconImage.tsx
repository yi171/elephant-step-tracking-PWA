import { ImageResponse } from "next/og";
import { BG, DARK } from "./theme";

export type IconKind = "any" | "maskable" | "apple";

/**
 * Placeholder logo: a plain square with "SM". `any` icons have rounded corners;
 * `maskable` and `apple` are full-bleed because the OS applies its own mask
 * (maskable keeps the text inside the central 80% safe zone).
 */
export function renderIcon(size: number, kind: IconKind): ImageResponse {
  const fullBleed = kind !== "any";
  const fontSize = Math.round(size * (kind === "maskable" ? 0.34 : 0.42));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: DARK,
          color: BG,
          fontSize,
          fontWeight: 700,
          letterSpacing: -fontSize * 0.02,
          borderRadius: fullBleed ? 0 : Math.round(size * 0.22),
        }}
      >
        SM
      </div>
    ),
    { width: size, height: size },
  );
}

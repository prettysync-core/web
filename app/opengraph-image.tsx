import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

// Rendered once at build time, as the static export requires.
export const dynamic = "force-static";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
 * Social preview image. ImageResponse cannot read CSS custom properties, so
 * the token values are repeated here as literal colours.
 */
const background = "#0a0a0b";
const foreground = "#f4f3f1";
const muted = "#8e8e93";
const accent = "#ff4d8d";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background,
        color: foreground,
      }}
    >
      <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.02em" }}>{site.name}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: "-0.03em", maxWidth: 900 }}>
          We build the software your business is missing.
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 30, color: muted }}>
          <span>Book a free process audit.</span>
          <span style={{ color: accent }}>{site.location}</span>
        </div>
      </div>
    </div>,
    size,
  );
}

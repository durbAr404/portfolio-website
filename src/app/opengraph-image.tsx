/**
 * Social share image for the site (Open Graph / LinkedIn previews), generated at build time.
 */
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#1B1C1E",
        color: "#F2F1EE",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
          color: "#A7A9AE",
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        <span>{site.role}</span>
        <span style={{ color: "#FF5A4D" }}>Portfolio</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 104,
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: -4,
            textTransform: "uppercase",
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            height: 6,
            width: 160,
            background: "#C8231B",
          }}
        />
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 32,
            color: "#A7A9AE",
          }}
        >
          AI applications · Backend · Full-stack
        </div>
      </div>
    </div>,
    size,
  );
}

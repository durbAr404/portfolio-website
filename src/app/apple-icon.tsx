/**
 * Apple touch icon, generated at build time from the SBD logo mark.
 */
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#1B1C1E",
      }}
    >
      <svg width="180" height="180" viewBox="0 0 32 32">
        <rect x="7" y="8.5" width="14" height="3" fill="#F2F1EE" />
        <rect x="7" y="14.5" width="12" height="3" fill="#F2F1EE" />
        <rect x="21" y="14.5" width="4" height="3" fill="#FF5A4D" />
        <rect x="7" y="20.5" width="9" height="3" fill="#F2F1EE" />
      </svg>
    </div>,
    size,
  );
}

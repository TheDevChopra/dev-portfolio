import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ background: "#f6f5f1", color: "#0c0c0d", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80 }}>
        <div style={{ fontSize: 34, fontStyle: "italic", color: "#6d6c68" }}>Introducing</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>Dev Chopra.</div>
          <div style={{ fontSize: 56, fontStyle: "italic", color: "#2b44ff", lineHeight: 1.3 }}>The whole growth team, in one person.</div>
        </div>
        <div style={{ fontSize: 30, color: "#6d6c68" }}>{`${profile.role}`}</div>
      </div>
    ),
    size,
  );
}

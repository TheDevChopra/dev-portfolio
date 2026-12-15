import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ background: "#f6f5f1", color: "#0c0c0d", width: "100%", height: "100%", display: "flex", padding: 72, alignItems: "stretch" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ fontSize: 32, fontStyle: "italic", color: "#6d6c68" }}>Introducing</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 128, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>Dev Chopra.</div>
            <div style={{ fontSize: 46, fontStyle: "italic", color: "#2b44ff", lineHeight: 1.3, marginTop: 12 }}>The whole growth team, in one person.</div>
          </div>
          <div style={{ fontSize: 28, color: "#6d6c68" }}>{`${profile.role} · devchopra.life`}</div>
        </div>
      </div>
    ),
    size,
  );
}

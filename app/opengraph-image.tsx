import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ background: "#0a0a0a", color: "#f4f1ea", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80 }}>
        <div style={{ fontSize: 28, color: "#8a8780" }}>{profile.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 128, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>Growth,</div>
          <div style={{ fontSize: 128, fontStyle: "italic", color: "#d4ff3a", lineHeight: 1.1 }}>engineered.</div>
        </div>
        <div style={{ fontSize: 30, color: "#8a8780" }}>{`${profile.role} · Marketing × GTM × Engineering × AI`}</div>
      </div>
    ),
    size,
  );
}

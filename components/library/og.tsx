import { ImageResponse } from "next/og";
import { KINDS, getDoc, type Kind } from "@/lib/library";

export const ogSize = { width: 1200, height: 630 };

/** Per-document social card: type, title and byline on the site's paper and cobalt palette. */
export function docOgImage(kind: Kind, slug: string) {
  const d = getDoc(kind, slug);
  const label = KINDS.find((k) => k.kind === kind)?.singular ?? "";
  const title = d?.title ?? "Dev Chopra";
  return new ImageResponse(
    (
      <div style={{ background: "#f6f5f1", color: "#0c0c0d", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ background: "#2b44ff", color: "#fff", borderRadius: 999, padding: "8px 22px", fontSize: 26 }}>{label}</div>
          {d?.category ? <div style={{ fontSize: 26, color: "#6d6c68" }}>{d.category}</div> : null}
        </div>
        <div style={{ fontSize: title.length > 70 ? 56 : 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.08, display: "flex" }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#6d6c68" }}>
          <div style={{ display: "flex" }}>Dev Chopra · {d?.dateLabel ?? ""}</div>
          <div style={{ display: "flex", color: "#2b44ff" }}>{d ? `${d.minutes} min read` : ""}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}

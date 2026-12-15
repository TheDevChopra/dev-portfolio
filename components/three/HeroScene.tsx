"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const GrowthCore = dynamic(() => import("./GrowthCore"), { ssr: false, loading: () => null });

/** Static stand-in for the 3D scene: same composition, zero JavaScript cost. Shown first, and kept where 3D would be slow. */
function Poster() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="hp-core" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#8f9bff" />
          <stop offset="35%" stopColor="#2b44ff" />
          <stop offset="100%" stopColor="#0d1a8c" />
        </radialGradient>
        <radialGradient id="hp-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1a2bd6" stopOpacity=".28" />
          <stop offset="100%" stopColor="#1a2bd6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="350" rx="120" ry="18" fill="url(#hp-shadow)" />
      <g fill="none" stroke="#0c0c0d" strokeOpacity=".22" strokeWidth="1.2">
        <ellipse cx="200" cy="200" rx="150" ry="58" transform="rotate(-14 200 200)" />
        <ellipse cx="200" cy="200" rx="172" ry="96" transform="rotate(22 200 200)" />
        <ellipse cx="200" cy="200" rx="128" ry="168" transform="rotate(-38 200 200)" />
      </g>
      <circle cx="200" cy="200" r="84" fill="url(#hp-core)" />
      <ellipse cx="172" cy="166" rx="26" ry="12" fill="#fff" opacity=".35" transform="rotate(-24 172 166)" />
      <circle cx="62" cy="232" r="9" fill="#e9e9ef" stroke="#0c0c0d" strokeOpacity=".15" />
      <circle cx="318" cy="104" r="9" fill="#0c0c0d" />
      <circle cx="300" cy="300" r="9" fill="#ff6a3d" />
    </svg>
  );
}

/** Real GPU only: software renderers (no graphics chip, most lab speed tests) get the poster instead. */
function canRender3D() {
  if (typeof window === "undefined") return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory && nav.deviceMemory < 4) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

export function HeroScene() {
  const [live, setLive] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  // Start the 3D scene only once the page is idle, so it never competes with first paint.
  useEffect(() => {
    if (!canRender3D()) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const start = () => setLive(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 2500 });
    else setTimeout(start, 1200);
  }, []);

  // Pause rendering while the hero is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-full w-full">
      <div className={`absolute inset-0 transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}><Poster /></div>
      {live && <div className="absolute inset-0"><GrowthCore running={visible} /></div>}
    </div>
  );
}

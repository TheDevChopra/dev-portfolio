"use client";
import { motion } from "framer-motion";

/**
 * Four hand-built illustrations, one per feature. Line-art in ink with cobalt and signal-orange accents.
 * They animate continuously; `on` replays their entrance when the feature becomes active.
 */
const INK = "#0c0c0d", COBALT = "#2b44ff", SIGNAL = "#ff6a3d", PAPER = "#f6f5f1";
const ease = [0.16, 1, 0.3, 1] as const;

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 480 480" className="h-full w-full" role="img" aria-label={label}>
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" fill={INK} opacity=".09" />
        </pattern>
        <linearGradient id="cob" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4a5fff" />
          <stop offset="1" stopColor="#1a2bd6" />
        </linearGradient>
      </defs>
      <rect width="480" height="480" rx="36" fill="url(#dots)" />
      {children}
    </svg>
  );
}

/** 01: Finds the real problem. A funnel with users falling through; a lens finds the leak. */
export function ResearchArt() {
  const layers = [
    { y: 120, w: 300 }, { y: 175, w: 240 }, { y: 230, w: 180 }, { y: 285, w: 120 },
  ];
  return (
    <Frame label="A funnel with users falling through and a magnifying glass finding the leak">
      {layers.map((l, i) => (
        <motion.g key={i} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.7, ease }}>
          <ellipse cx="240" cy={l.y} rx={l.w / 2} ry="16" fill={i === 2 ? "#ffe3d9" : "#fff"} stroke={INK} strokeWidth="2" />
        </motion.g>
      ))}
      <path d="M90 120 L180 285 M390 120 L300 285" stroke={INK} strokeWidth="2" fill="none" opacity=".25" />
      {Array.from({ length: 9 }).map((_, i) => (
        <motion.circle
          key={i} r="6" cx={170 + (i % 5) * 35} fill={i % 3 === 0 ? COBALT : INK}
          animate={{ cy: [70, 300], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.29, ease: "easeIn" }}
        />
      ))}
      {/* leak */}
      {[0, 1, 2].map((i) => (
        <motion.circle key={`l${i}`} r="5" fill={SIGNAL} cx={330}
          animate={{ cy: [232, 320], cx: [318, 350 + i * 8], opacity: [1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.5 }} />
      ))}
      {/* lens */}
      <motion.g animate={{ x: [0, 14, 0], y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <circle cx="352" cy="232" r="46" fill="#ffffffcc" stroke={INK} strokeWidth="3" />
        <circle cx="352" cy="232" r="46" fill="none" stroke={COBALT} strokeWidth="1.5" strokeDasharray="4 6" />
        <line x1="386" y1="266" x2="424" y2="304" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <text x="352" y="238" textAnchor="middle" fontSize="18" fontWeight="700" fill={SIGNAL}>leak</text>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
        <rect x="60" y="360" width="170" height="64" rx="16" fill={INK} />
        <text x="80" y="388" fontSize="13" fill="#ffffff99">PMF research</text>
        <text x="80" y="411" fontSize="20" fontWeight="700" fill="#fff">125+ signups</text>
      </motion.g>
      <circle cx="240" cy="330" r="14" fill="url(#cob)" />
    </Frame>
  );
}

/** 02: Tells a sharper story. A target with the message landing dead centre, speech bubbles around. */
export function StoryArt() {
  return (
    <Frame label="A target with an arrow in the bullseye, surrounded by speech bubbles">
      {[130, 100, 70, 40].map((r, i) => (
        <motion.circle key={r} cx="240" cy="250" r={r} fill={i % 2 ? "#fff" : PAPER} stroke={INK} strokeWidth="2"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08, type: "spring", stiffness: 140, damping: 14 }}
          style={{ transformOrigin: "240px 250px" }} />
      ))}
      <circle cx="240" cy="250" r="16" fill="url(#cob)" />
      <motion.g initial={{ x: 180, y: -180, opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ delay: 0.45, duration: 0.7, ease }}>
        <line x1="240" y1="250" x2="380" y2="110" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M380 110 l18 -6 l-6 18 z M372 104 l22 -22 M386 118 l22 -22" stroke={INK} strokeWidth="3" fill={SIGNAL} />
      </motion.g>
      {[
        { x: 40, y: 60, w: 150, t: "ICP" },
        { x: 300, y: 360, w: 150, t: "Positioning" },
        { x: 30, y: 380, w: 130, t: "6 brands" },
      ].map((b, i) => (
        <motion.g key={b.t} animate={{ y: [0, -6, 0] }} transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}>
          <motion.g initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.7 + i * 0.12, type: "spring" }} style={{ transformOrigin: `${b.x}px ${b.y}px` }}>
            <rect x={b.x} y={b.y} width={b.w} height="46" rx="23" fill={i === 1 ? COBALT : "#fff"} stroke={INK} strokeWidth="2" />
            <path d={`M${b.x + 30} ${b.y + 46} l8 12 l6 -12`} fill={i === 1 ? COBALT : "#fff"} stroke={INK} strokeWidth="2" />
            <text x={b.x + b.w / 2} y={b.y + 29} textAnchor="middle" fontSize="16" fontWeight="600" fill={i === 1 ? "#fff" : INK}>{b.t}</text>
          </motion.g>
        </motion.g>
      ))}
    </Frame>
  );
}

/** 03: Builds what it needs. A page assembling itself, block by block, under a cursor. */
export function BuildArt() {
  const blocks = [
    { x: 92, y: 140, w: 296, h: 26, c: INK },
    { x: 92, y: 182, w: 190, h: 70, c: "url(#cob)" },
    { x: 296, y: 182, w: 92, h: 70, c: SIGNAL },
    { x: 92, y: 268, w: 92, h: 70, c: "#fff" },
    { x: 194, y: 268, w: 92, h: 70, c: "#fff" },
    { x: 296, y: 268, w: 92, h: 70, c: "#fff" },
  ];
  return (
    <Frame label="A web page assembling itself block by block">
      <motion.rect x="70" y="90" width="340" height="280" rx="18" fill="#fff" stroke={INK} strokeWidth="2.5"
        initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} style={{ transformOrigin: "240px 230px" }} />
      <line x1="70" y1="122" x2="410" y2="122" stroke={INK} strokeWidth="2" />
      {[92, 108, 124].map((x, i) => <circle key={x} cx={x} cy="106" r="5" fill={[SIGNAL, "#ffc93d", "#3ddc84"][i]} />)}
      {blocks.map((b, i) => (
        <motion.rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="10" fill={b.c} stroke={INK} strokeWidth="2"
          animate={{ opacity: [0, 1, 1, 1, 0], y: [-24, 0, 0, 0, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.2 + i * 0.22, times: [0, 0.1, 0.5, 0.9, 1], ease }} />
      ))}
      <motion.g animate={{ x: [0, -150, -40, 0], y: [0, 40, 150, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        <path d="M360 300 l0 38 l10 -10 l8 18 l8 -4 l-8 -17 l14 0 z" fill={INK} stroke="#fff" strokeWidth="2" />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
        <rect x="290" y="392" width="150" height="50" rx="14" fill={INK} />
        <text x="365" y="423" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff" fontFamily="var(--font-geist-mono)">{"</> shipped"}</text>
      </motion.g>
      <text x="70" y="420" fontSize="44" fontWeight="800" fill={INK} letterSpacing="-2">31</text>
      <text x="124" y="420" fontSize="13" fill={INK} opacity=".6">public repos</text>
    </Frame>
  );
}

/** 04: Runs the growth engine. Gears drive a compounding bar chart. */
export function EngineArt() {
  const bars = [40, 54, 70, 88, 110, 136, 166];
  const gear = (cx: number, cy: number, r: number, teeth: number) => {
    const pts: string[] = [];
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i * Math.PI) / teeth, rr = i % 2 ? r : r + 10;
      pts.push(`${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`);
    }
    return pts.join(" ");
  };
  return (
    <Frame label="Two gears driving a rising bar chart">
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "130px 330px" }}>
        <polygon points={gear(130, 330, 58, 12)} fill="url(#cob)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="130" cy="330" r="18" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      </motion.g>
      <motion.g animate={{ rotate: -360 }} transition={{ duration: 7, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "214px 256px" }}>
        <polygon points={gear(214, 256, 34, 8)} fill={SIGNAL} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="214" cy="256" r="10" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      </motion.g>
      <line x1="250" y1="400" x2="440" y2="400" stroke={INK} strokeWidth="2.5" />
      {bars.map((h, i) => (
        <motion.rect key={i} x={258 + i * 25} width="18" rx="4" fill={i === bars.length - 1 ? COBALT : "#fff"} stroke={INK} strokeWidth="2"
          initial={{ height: 0, y: 400 }} animate={{ height: h, y: 400 - h }} transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease }} />
      ))}
      <motion.path d="M262 350 C 320 330, 380 290, 440 210" fill="none" stroke={COBALT} strokeWidth="3" strokeDasharray="6 8"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 1.2, ease }} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4, type: "spring" }} style={{ transformOrigin: "370px 130px" }}>
        <rect x="300" y="100" width="150" height="60" rx="18" fill={INK} />
        <text x="375" y="138" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">+10% / mo</text>
      </motion.g>
    </Frame>
  );
}

export const featureArt = [ResearchArt, StoryArt, BuildArt, EngineArt];

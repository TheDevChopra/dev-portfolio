"use client";
import { motion } from "framer-motion";

/** A small animated illustration per project, drawn in the card's own colours. */
export function WorkCover({ slug, light }: { slug: string; light: boolean }) {
  const fg = light ? "#0c0c0d" : "#ffffff";
  const dim = light ? "#0c0c0d22" : "#ffffff33";
  const acc = "#ff6a3d";

  const art: Record<string, React.ReactNode> = {
    tapqr: (
      <g>
        {Array.from({ length: 49 }).map((_, i) => {
          const on = (i * 7 + (i % 5) * 3) % 3 !== 0 || [0, 1, 7, 8, 5, 6, 12, 13, 35, 36, 42, 43].includes(i);
          return on ? <rect key={i} x={20 + (i % 7) * 18} y={20 + Math.floor(i / 7) * 18} width="14" height="14" rx="3" fill={fg} opacity={0.85} /> : null;
        })}
        {[0, 1, 2].map((k) => (
          <motion.circle key={k} cx="240" cy="83" r="14" fill="none" stroke={acc} strokeWidth="3"
            animate={{ r: [14, 70], opacity: [1, 0] }} transition={{ duration: 2.2, delay: k * 0.7, repeat: Infinity, ease: "easeOut" }} />
        ))}
        <circle cx="240" cy="83" r="12" fill={acc} />
      </g>
    ),
    "veena-studio": (
      <g>
        {Array.from({ length: 28 }).map((_, i) => (
          <motion.rect key={i} x={12 + i * 11} width="6" rx="3" fill={i % 6 === 0 ? acc : fg} y={83}
            animate={{ height: [10, 20 + ((i * 37) % 90), 10], y: [78, 73 - ((i * 37) % 90) / 2, 78] }}
            transition={{ duration: 1.4 + (i % 4) * 0.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.04 }} />
        ))}
      </g>
    ),
    "build-archive": (
      <g>
        {Array.from({ length: 31 }).map((_, i) => (
          <motion.rect key={i} x={14 + (i % 11) * 28} y={30 + Math.floor(i / 11) * 40} width="20" height="20" rx="5"
            fill={i === 30 ? acc : fg} initial={{ opacity: 0.1 }} whileInView={{ opacity: i === 30 ? 1 : 0.8 }} transition={{ delay: i * 0.035 }} viewport={{ once: true }} />
        ))}
      </g>
    ),
    "narranova-labs": (
      <g>
        {[[40, 40], [40, 126], [160, 83], [280, 40], [280, 126]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="14" fill={i === 2 ? acc : "none"} stroke={fg} strokeWidth="2.5" />
        ))}
        {["M54 40 L146 83", "M54 126 L146 83", "M174 83 L266 40", "M174 83 L266 126"].map((d, i) => (
          <g key={i}>
            <path d={d} stroke={dim} strokeWidth="2" />
            <motion.path d={d} stroke={fg} strokeWidth="2.5" strokeDasharray="6 120" animate={{ strokeDashoffset: [0, -126] }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: i * 0.3 }} />
          </g>
        ))}
      </g>
    ),
    "creator-economy": (
      <g>
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} cx={90 + i * 70} cy="83" r="52" fill={i === 1 ? acc : "none"} stroke={fg} strokeWidth="2.5" fillOpacity={0.9}
            animate={{ cy: [83, 73, 83] }} transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }} />
        ))}
      </g>
    ),
    "trippilot-ai": (
      <g>
        <motion.path d="M20 140 C 80 20, 150 160, 200 70 S 290 40, 310 30" fill="none" stroke={fg} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} />
        {[[20, 140], [200, 70], [310, 30]].map(([x, y], i) => (
          <g key={i}><circle cx={x} cy={y} r="9" fill={i === 2 ? acc : fg} /><circle cx={x} cy={y} r="17" fill="none" stroke={fg} strokeOpacity=".3" /></g>
        ))}
      </g>
    ),
    buildwithdev: (
      <g>
        {[0, 1, 2, 3].map((i) => (
          <motion.g key={i} animate={{ y: [0, -6, 0] }} transition={{ duration: 2.6, delay: i * 0.25, repeat: Infinity, ease: "easeInOut" }}>
            <path d={`M160 ${120 - i * 26} l60 -24 l-60 -24 l-60 24 z`} fill={i === 3 ? acc : light ? "#fff" : "#ffffff22"} stroke={fg} strokeWidth="2.5" strokeLinejoin="round" />
          </motion.g>
        ))}
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 320 166" className="h-auto w-full max-w-[340px]" aria-hidden>
      {art[slug] ?? null}
    </svg>
  );
}

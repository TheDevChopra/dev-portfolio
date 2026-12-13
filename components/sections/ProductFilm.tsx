"use client";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DUR = 3200;
const ease = [0.16, 1, 0.3, 1] as const;

/** Each scene: a word, a line, and a small looping illustration. */
const scenes: { word: string; line: string; art: React.ReactNode }[] = [
  {
    word: "Research", line: "Talk to users. Read the threads. Find the real problem.",
    art: (
      <g>
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.circle key={i} cx={40 + (i % 6) * 44} cy={40 + Math.floor(i / 6) * 44} r="9"
            fill={i === 14 ? "#ff6a3d" : "#ffffff"} initial={{ opacity: 0.15 }} animate={{ opacity: i === 14 ? 1 : [0.15, 0.6, 0.15] }}
            transition={{ duration: 2, delay: (i % 7) * 0.12, repeat: Infinity }} />
        ))}
        <motion.circle cx="216" cy="128" r="30" fill="none" stroke="#fff" strokeWidth="3" initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6, duration: 0.7, ease }} style={{ transformOrigin: "216px 128px" }} />
      </g>
    ),
  },
  {
    word: "Strategy", line: "Pick the one bet that moves the number.",
    art: (
      <g>
        {[0, 1, 2].map((i) => (
          <motion.path key={i} d={`M30 ${200 - i * 10} C 120 ${200 - i * 10}, 140 ${110 + i * 40}, 290 ${60 + i * 60}`} fill="none"
            stroke={i === 0 ? "#fff" : "#ffffff40"} strokeWidth={i === 0 ? 4 : 2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: i * 0.2, duration: 1.2, ease }} />
        ))}
        <motion.circle cx="290" cy="60" r="12" fill="#ff6a3d" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: "spring" }} />
      </g>
    ),
  },
  {
    word: "Design", line: "Shape the flow until it explains itself.",
    art: (
      <g>
        <motion.rect x="40" y="30" width="250" height="180" rx="16" fill="none" stroke="#fff" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease }} />
        {[[60, 60, 120, 14], [60, 90, 200, 50], [60, 156, 90, 34], [166, 156, 104, 34]].map(([x, y, w, h], i) => (
          <motion.rect key={i} x={x} y={y} width={w} height={h} rx="7" fill={i === 1 ? "#ffffff" : "#ffffff40"}
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.15, duration: 0.5, ease }} />
        ))}
      </g>
    ),
  },
  {
    word: "Build", line: "Ship it. This week, not next quarter.",
    art: (
      <g fontFamily="var(--font-geist-mono)" fontSize="15" fill="#fff">
        {["const growth = await ship(idea);", "track(growth, 'activation');", "if (works) scale(); else learn();", "// deployed ✓"].map((t, i) => (
          <motion.text key={i} x="30" y={60 + i * 38} initial={{ opacity: 0, x: 10 }} animate={{ opacity: i === 3 ? 0.6 : 1, x: 0 }} transition={{ delay: 0.25 + i * 0.4, duration: 0.4 }}>{t}</motion.text>
        ))}
        <motion.rect x="30" y="196" width="10" height="18" fill="#ff6a3d" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.9, repeat: Infinity }} />
      </g>
    ),
  },
  {
    word: "Launch", line: "Put it in front of the people who need it.",
    art: (
      <g>
        {[0, 1, 2, 3].map((i) => (
          <motion.circle key={i} cx="165" cy="130" r="20" fill="none" stroke="#fff" strokeWidth="2"
            animate={{ r: [20, 120], opacity: [0.9, 0] }} transition={{ duration: 2.4, delay: i * 0.6, repeat: Infinity, ease: "easeOut" }} />
        ))}
        <circle cx="165" cy="130" r="20" fill="#ff6a3d" />
      </g>
    ),
  },
  {
    word: "Growth", line: "Measure, learn, compound. Every single week.",
    art: (
      <g>
        {[30, 44, 60, 80, 104, 132, 166].map((h, i) => (
          <motion.rect key={i} x={40 + i * 36} width="24" rx="5" fill={i === 6 ? "#ff6a3d" : "#fff"}
            initial={{ height: 0, y: 220 }} animate={{ height: h, y: 220 - h }} transition={{ delay: i * 0.12, duration: 0.6, ease }} />
        ))}
      </g>
    ),
  },
];

/** "The film": a 20-second motion-graphic loop with real video-player chrome. Plays when on screen. */
export function ProductFilm() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const on = playing && inView;

  useEffect(() => {
    if (!on) return;
    const id = setTimeout(() => setI((x) => (x + 1) % scenes.length), DUR);
    return () => clearTimeout(id);
  }, [i, on]);

  const s = scenes[i];
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="flex items-center gap-2 text-sm text-mute"><span className="h-1.5 w-1.5 rounded-full bg-cobalt" />The film</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-0.035em] md:text-[56px]">
            How it works, <span className="font-serif font-normal italic text-mute">in twenty seconds.</span>
          </h2>
        </div>
      </div>
      <div ref={ref} className="relative overflow-hidden rounded-[32px] bg-cobalt text-white shadow-[0_60px_120px_-50px_rgba(43,68,255,.7)]">
        <div className="pointer-events-none absolute -top-1/2 left-1/3 h-[140%] w-[60%] rounded-full bg-white/10 blur-[100px]" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[.12]" />
        <div className="relative grid aspect-[16/10] items-center gap-6 p-8 md:aspect-[16/8] md:grid-cols-[1fr_1fr] md:p-14">
          <AnimatePresence mode="wait">
            <motion.div key={`t${i}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5, ease }}>
              <p className="font-mono text-sm text-white/60">0{i + 1} / 0{scenes.length}</p>
              <p className="mt-3 text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.05em]">{s.word}.</p>
              <p className="mt-5 max-w-sm font-serif text-xl italic text-white/80 md:text-2xl">{s.line}</p>
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.svg key={`a${i}`} viewBox="0 0 330 240" className="hidden w-full md:block" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.5, ease }}>
              {s.art}
            </motion.svg>
          </AnimatePresence>
        </div>
        {/* player chrome */}
        <div className="relative flex items-center gap-4 border-t border-white/15 px-6 py-4 md:px-10">
          <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"} className="grid h-9 w-9 place-items-center rounded-full bg-white text-cobalt transition hover:scale-105">
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
          </button>
          <div className="flex flex-1 gap-1.5">
            {scenes.map((sc, k) => (
              <button key={sc.word} onClick={() => setI(k)} aria-label={sc.word} className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
                <span
                  key={`${k}-${i}-${on}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-white"
                  style={{ width: k < i ? "100%" : k > i ? "0%" : undefined, animation: k === i && on ? `film-fill ${DUR}ms linear forwards` : undefined }}
                />
              </button>
            ))}
          </div>
          <p className="hidden font-mono text-xs text-white/70 sm:block">00:{String(i * 3 + 3).padStart(2, "0")} / 00:{scenes.length * 3 + 2}</p>
        </div>
      </div>
    </section>
  );
}

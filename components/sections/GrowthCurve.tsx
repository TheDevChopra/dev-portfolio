"use client";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const W = 1000, H = 520, PAD = 40;
const months = Array.from({ length: 13 }, (_, i) => ({ m: i, v: Math.pow(1.1, i) }));
const max = months[12].v;
const pt = (m: number, v: number) => [PAD + (m / 12) * (W - PAD * 2), H - PAD - ((v - 1) / (max - 1)) * (H - PAD * 2.4)] as const;
const linePath = months.map((d, i) => `${i ? "L" : "M"}${pt(d.m, d.v).join(" ")}`).join(" ");
const areaPath = `${linePath} L${pt(12, 1)[0]} ${H - PAD} L${PAD} ${H - PAD} Z`;
const flatPath = `M${pt(0, 1).join(" ")} L${pt(12, 1 + 0.1 * 12).join(" ")}`; // same 10%, never compounded

/** Motion graphic: what Dev's verified 10% month-over-month rate compounds into over a year, drawn by scroll. */
export function GrowthCurve() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const draw = useTransform(scrollYProgress, [0.05, 0.85], [0, 1], { clamp: true });
  const [month, setMonth] = useState(0);
  useMotionValueEvent(draw, "change", (v) => setMonth(Math.round(v * 12)));
  const [dx, dy] = pt(month, Math.pow(1.1, month));

  return (
    <section ref={ref} className="relative" style={{ height: "260vh" }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="flex items-center gap-2 text-sm text-mute"><span className="h-1.5 w-1.5 rounded-full bg-ink/30" />Performance</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.04] tracking-[-0.035em] md:text-[48px]">
                10% a month <span className="text-mute">doesn&apos;t sound like much</span>
              </h2>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm text-mute">Month {String(month).padStart(2, "0")} / 12</p>
              <p className="text-[clamp(3.5rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.06em] text-cobalt tabular-nums">
                {Math.pow(1.1, month).toFixed(2)}×
              </p>
            </div>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-6 max-h-[46vh] w-full" role="img" aria-label="Chart: 10 percent monthly growth compounds to 3.14 times in twelve months">
            <defs>
              <linearGradient id="gc-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#2b44ff" stopOpacity=".28" />
                <stop offset="1" stopColor="#2b44ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {months.map((d) => (
              <g key={d.m}>
                <line x1={pt(d.m, 1)[0]} x2={pt(d.m, 1)[0]} y1={PAD} y2={H - PAD} stroke="#0c0c0d" strokeOpacity=".06" />
                <text x={pt(d.m, 1)[0]} y={H - 12} textAnchor="middle" fontSize="13" fill="#6d6c68" fontFamily="var(--font-geist-mono)">{d.m === 0 ? "Now" : `M${d.m}`}</text>
              </g>
            ))}
            <line x1={PAD} x2={W - PAD} y1={H - PAD} y2={H - PAD} stroke="#0c0c0d" strokeOpacity=".25" />
            <motion.path d={flatPath} fill="none" stroke="#6d6c68" strokeWidth="2" strokeDasharray="5 7" style={{ opacity: draw }} />
            <motion.path d={areaPath} fill="url(#gc-area)" style={{ opacity: draw }} />
            <motion.path d={linePath} fill="none" stroke="#2b44ff" strokeWidth="4" strokeLinecap="round" style={{ pathLength: draw }} />
            <circle cx={dx} cy={dy} r="9" fill="#2b44ff" />
            <circle cx={dx} cy={dy} r="18" fill="#2b44ff" opacity=".18" />
          </svg>
          <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-mute">
            It&apos;s the rate Dev helped a San Francisco startup grow at, month over month, during his engagement there. The curve shows what that rate would compound to if held for a full year:{" "}
            <span className="font-semibold text-ink">3.1×</span>. The dashed line is the same 10% without compounding: 2.2×.
          </p>
        </div>
      </div>
    </section>
  );
}

import { profile } from "@/content/profile";

/** The hero picture: Dev's operating loop drawn as a system, with signal flowing round it. */
export function GrowthLoop() {
  const steps = profile.tagline; // Research → Growth
  const cx = 260, cy = 260, r = 178;
  const pts = steps.map((s, i) => {
    const a = (-90 + (i * 360) / steps.length) * (Math.PI / 180);
    return { s, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <div className="relative aspect-square w-full max-w-[520px]">
      <div className="absolute inset-[12%] rounded-full bg-cobalt/10 blur-3xl" />
      <svg viewBox="0 0 520 520" className="relative h-full w-full" role="img" aria-label="Growth loop: research, strategy, design, build, launch, growth">
        <defs>
          <radialGradient id="core" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#4a5fff" />
            <stop offset="100%" stopColor="#1a2bd6" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgb(12 12 13 / .1)" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#2b44ff" strokeWidth="1.5" className="flow" />
        <circle cx={cx} cy={cy} r={r - 58} fill="none" stroke="rgb(12 12 13 / .06)" strokeDasharray="2 6" />
        <circle cx={cx} cy={cy} r="74" fill="url(#core)" />
        <circle cx={cx} cy={cy} r="74" fill="none" stroke="rgb(255 255 255 / .35)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="#fff" fontSize="30" fontStyle="italic" fontFamily="var(--font-serif)">compound</text>
        <text x={cx} y={cy + 20} textAnchor="middle" fill="rgb(255 255 255 / .7)" fontSize="11" letterSpacing=".5">every week</text>
        {pts.map((p, i) => (
          <g key={p.s}>
            <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgb(12 12 13 / .05)" />
            <rect x={p.x - 52} y={p.y - 17} width="104" height="34" rx="17" fill="#fff" stroke="rgb(12 12 13 / .1)" />
            <circle cx={p.x - 34} cy={p.y} r="3.5" fill={i === steps.length - 1 ? "#2b44ff" : "#0c0c0d"} />
            <text x={p.x - 24} y={p.y + 4.5} fill="#0c0c0d" fontSize="13" fontWeight="500" fontFamily="var(--font-geist)">{p.s}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

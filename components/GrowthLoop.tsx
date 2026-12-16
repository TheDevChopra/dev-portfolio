import { profile } from "@/content/profile";

/** Dev's operating loop drawn as a system: six steps around one core that compounds. */
export function GrowthLoop() {
  const steps = profile.tagline; // Research → Growth
  const cx = 260, cy = 260, r = 178;
  const pts = steps.map((s, i) => {
    const a = (-90 + (i * 360) / steps.length) * (Math.PI / 180);
    return { s, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <div className="relative aspect-square w-full max-w-[520px]">
      <svg viewBox="0 0 520 520" className="relative h-full w-full" role="img" aria-label="Growth loop: research, strategy, design, build, launch, growth">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgb(12 12 13 / .18)" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={r - 58} fill="none" stroke="rgb(12 12 13 / .06)" strokeDasharray="2 6" />
        <circle cx={cx} cy={cy} r="74" fill="#0c0c0d" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="#f6f5f1" fontSize="24" fontWeight="500" fontFamily="var(--font-geist)">Compound</text>
        <text x={cx} y={cy + 20} textAnchor="middle" fill="rgb(246 245 241 / .6)" fontSize="12" fontFamily="var(--font-geist-mono)">every week</text>
        {pts.map((p) => (
          <g key={p.s}>
            <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgb(12 12 13 / .05)" />
            <rect x={p.x - 52} y={p.y - 17} width="104" height="34" rx="17" fill="#fff" stroke="rgb(12 12 13 / .1)" />
            <circle cx={p.x - 34} cy={p.y} r="3.5" fill="#0c0c0d" />
            <text x={p.x - 24} y={p.y + 4.5} fill="#0c0c0d" fontSize="13" fontWeight="500" fontFamily="var(--font-geist)">{p.s}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** The hero "product shot": Dev Chopra's growth facts, set like a nutrition label. Every line is a real figure. */
const rows: { k: string; v: string; strong?: boolean; indent?: boolean }[] = [
  { k: "Product", v: "100%", strong: true },
  { k: "PMF research, UX, new builds", v: "", indent: true },
  { k: "Growth", v: "100%", strong: true },
  { k: "Positioning, social, distribution", v: "", indent: true },
  { k: "AI", v: "100%", strong: true },
  { k: "Agents, automation, 30+ product sprint", v: "", indent: true },
  { k: "Handoffs", v: "0%", strong: true },
];

const proven = [
  ["Month-over-month growth", "10%"],
  ["Signups from PMF research", "125+"],
  ["Brands run at once", "6"],
  ["Public repos shipped", "31"],
];

export function FactsLabel() {
  return (
    <div className="relative w-full max-w-[400px]">
      <div className="absolute -inset-6 rounded-[40px] bg-cobalt/15 blur-3xl" />
      <div className="relative rotate-[1.5deg] rounded-[22px] border border-ink/80 bg-card p-6 font-sans text-ink shadow-[0_40px_80px_-40px_rgba(12,12,13,.45)] transition duration-500 hover:rotate-0">
        <p className="text-[40px] font-black leading-none tracking-[-0.04em]">Growth Facts</p>
        <div className="mt-2 flex justify-between border-b border-ink pb-2 text-[13px]">
          <span>Serving size</span>
          <span className="font-semibold">1 whole growth team</span>
        </div>
        <div className="flex items-end justify-between border-b-[10px] border-ink py-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider">In market since</p>
            <p className="text-[34px] font-black leading-none tracking-[-0.03em]">2022</p>
          </div>
          <p className="text-right text-[13px] leading-tight">
            7 versions<br />6 companies · 3 in the US
          </p>
        </div>
        <p className="border-b border-ink py-1.5 text-right text-[11px] font-semibold">% Daily value*</p>
        {rows.map((r) => (
          <div key={r.k} className={`flex justify-between border-b border-ink/25 py-1.5 text-[13.5px] ${r.indent ? "pl-4 text-mute" : ""}`}>
            <span className={r.strong ? "font-bold" : ""}>{r.k}</span>
            <span className={r.strong ? "font-bold" : ""}>{r.v}</span>
          </div>
        ))}
        <div className="mt-1 border-t-[6px] border-ink pt-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider">Proven in the field</p>
          {proven.map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-ink/25 py-1.5 text-[13.5px]">
              <span>{k}</span>
              <span className="font-bold">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[10.5px] leading-snug text-mute">
          * Contains: research, strategy, design, code and launch. Made in Delhi, shipped worldwide. Best served to teams that need to grow.
        </p>
      </div>
    </div>
  );
}

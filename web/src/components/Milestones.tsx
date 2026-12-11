"use client";
import { useState } from "react";
import type { MilestoneGroup } from "@/lib/content";

const CAT: Record<string, [string, string, string]> = {
  movement: ["Movement", "🤸", "#c2562b"],
  communication: ["Communication", "💬", "#1f7a68"],
  social: ["Social", "🤗", "#c2346b"],
  learning: ["Learning", "💡", "#6b4a9c"],
};
const AGE = ["👶", "🍼", "🧸", "🚼", "👣", "🧩", "🎨", "🚲", "🎒"];

export default function Milestones({ groups }: { groups: MilestoneGroup[] }) {
  const [id, setId] = useState(groups[0]?.id);
  const n = Math.max(0, groups.findIndex((x) => x.id === id));
  const g = groups[n];
  const cats = Array.from(new Set(g.milestones.map((m) => m.category)));
  const arrow = "rounded-full border border-ink/15 px-5 py-2 text-sm font-semibold hover:bg-ink hover:text-cream";
  return (
    <div className="wrap pb-8">
      {/* age timeline; scrolls sideways on small screens */}
      <div role="tablist" aria-label="Age group" className="flex overflow-x-auto pb-2 pt-3">
        {groups.map((x, i) => (
          <button key={x.id} role="tab" aria-selected={i === n} onClick={() => setId(x.id)} className="group relative flex min-w-[104px] flex-1 flex-col items-center gap-2 pt-1">
            <span className={`absolute top-[27px] h-1 w-full ${i === 0 ? "left-1/2 !w-1/2" : i === groups.length - 1 ? "right-1/2 !w-1/2" : "left-0"} ${i <= n ? "bg-[#1f7a68]" : "bg-ink/10"}`} aria-hidden />
            <span className={`relative grid h-12 w-12 place-items-center rounded-full border-2 text-2xl transition-transform group-hover:scale-110 ${i === n ? "scale-125 border-[#1f7a68] bg-[#1f7a68] shadow-lg" : i < n ? "border-[#1f7a68] bg-white" : "border-ink/15 bg-white"}`} aria-hidden>{AGE[i % AGE.length]}</span>
            <span className={`text-sm ${i === n ? "font-bold" : "text-ink-soft"}`}>{x.label}</span>
          </button>
        ))}
      </div>

      <div className="card mt-4 overflow-hidden" role="tabpanel">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#2f8a8f] to-[#1b5264] px-6 py-5 text-white md:px-8">
          <h2 className="display flex items-center gap-4 text-3xl md:text-4xl"><span key={g.id} className="bob" aria-hidden>{AGE[n % AGE.length]}</span>{g.label}</h2>
          <p className="text-sm text-white/80">What many children are doing around now</p>
        </div>
        <div key={g.id} className="grid md:grid-cols-2">
          {cats.map((c) => {
            const [name, icon, colour] = CAT[c] ?? [c, "⭐", "#1f7a68"];
            return (
              <section key={c} className="flex gap-4 border-b border-ink/10 px-6 py-5 md:px-8 md:odd:border-r">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-2xl" style={{ background: `color-mix(in srgb, ${colour} 14%, white)` }} aria-hidden>{icon}</span>
                <div>
                  <h3 className="display text-xl" style={{ color: colour }}>{name}</h3>
                  <ul className="mt-2 space-y-2">{g.milestones.filter((m) => m.category === c).map((m) => <li key={m.id} className="flex gap-2.5"><span style={{ color: colour }} aria-hidden>✓</span>{m.title}</li>)}</ul>
                </div>
              </section>
            );
          })}
        </div>
        <div className="flex justify-between gap-3 px-6 py-4 md:px-8">
          <button className={`${arrow} ${n === 0 ? "invisible" : ""}`} onClick={() => setId(groups[n - 1].id)}>← {groups[n - 1]?.label}</button>
          <button className={`${arrow} ${n === groups.length - 1 ? "invisible" : ""}`} onClick={() => setId(groups[n + 1].id)}>{groups[n + 1]?.label} →</button>
        </div>
      </div>
      <p className="mt-5 text-center text-sm text-ink-soft">Every child develops at their own pace. These are general guides, not a test. If you are worried about your child&rsquo;s development, please speak to your pediatrician.</p>
    </div>
  );
}

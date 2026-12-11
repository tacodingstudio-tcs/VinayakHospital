"use client";
import { useLocal } from "@/lib/useLocal";
import type { BagCategory } from "@/lib/content";

const COLOURS = ["#c2346b", "#1f7a68", "#c2562b", "#6b4a9c"];
const icon = (title: string) =>
  /mom|mother/i.test(title) ? "🤱" : /baby/i.test(title) ? "👶" : /document|paper/i.test(title) ? "📄" : /companion|partner|dad|family/i.test(title) ? "🤝" : "🎒";

export default function BagChecklist({ cats }: { cats: BagCategory[] }) {
  const [done, setDone] = useLocal<Record<string, boolean>>("vinayak.bag", {});
  const total = cats.reduce((n, c) => n + c.items.length, 0);
  const count = cats.reduce((n, c) => n + c.items.filter((i) => done[i.id]).length, 0);
  const pct = total ? Math.round((count / total) * 100) : 0;
  const cheer = pct === 100 ? "All packed. You are ready!" : pct >= 50 ? "More than halfway there." : pct > 0 ? "Good start, keep going." : "Let's start packing.";

  return (
    <div className="wrap pb-8">
      <div className="card sticky top-[72px] md:top-[120px] z-10 mb-6 flex items-center gap-4 px-5 py-3" role="status" aria-live="polite">
        <span className="text-3xl" aria-hidden>{pct === 100 ? "🎉" : "🧳"}</span>
        <div className="flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <p className="font-bold">{cheer}</p>
            <p className="text-sm text-ink-soft">{count} of {total} packed · {pct}%</p>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-gradient-to-r from-[#c2346b] via-[#c2562b] to-[#1f7a68] transition-all duration-500" style={{ width: `${pct}%` }} /></div>
        </div>
        <button className="rounded-full border border-ink/15 px-4 py-1.5 text-sm font-semibold hover:bg-ink/5" onClick={() => setDone({})}>Reset</button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {cats.map((c, n) => {
          const packed = c.items.filter((i) => done[i.id]).length;
          // first three cards share a row; the rest are half-width with their items in two columns
          const wide = n >= 3;
          const span = wide ? "md:col-span-2 lg:col-span-3" : n === 2 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2";
          return (
            <section key={c.key} className={`reveal card flex flex-col overflow-hidden ${span}`} style={{ "--c": COLOURS[n % COLOURS.length] } as React.CSSProperties} aria-labelledby={`bag-${c.key}`}>
              <header className="flex items-center gap-3 border-t-[6px] border-[var(--c)] px-5 py-4" style={{ background: "color-mix(in srgb, var(--c) 10%, white)" }}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-2xl shadow-sm" aria-hidden>{icon(c.title)}</span>
                <h2 id={`bag-${c.key}`} className="display flex-1 h-card">{c.title}</h2>
                <span className="rounded-full bg-[var(--c)] px-3 py-1 text-xs font-bold text-white">{packed}/{c.items.length}</span>
              </header>
              <div className="flex flex-1 flex-col p-3">
                {c.note && <p className="px-2 pb-3 text-sm text-ink-soft">{c.note}</p>}
                <ul className={`grid flex-1 gap-1.5 ${wide ? "sm:grid-cols-2" : ""}`}>
                  {c.items.map((i) => (
                    <li key={i.id}>
                      <label className="flex h-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:translate-x-1" style={{ background: `color-mix(in srgb, var(--c) ${done[i.id] ? 14 : 5}%, white)` }}>
                        <input type="checkbox" checked={!!done[i.id]} onChange={(e) => setDone((p) => ({ ...p, [i.id]: e.target.checked }))} className="h-5 w-5 shrink-0 accent-[var(--c)]" />
                        <span className={`flex-1 ${done[i.id] ? "text-ink/45 line-through" : ""}`}>{i.label}</span>
                        {i.optional && <span className="rounded-full bg-white px-2 py-0.5 text-xs text-ink-soft">optional</span>}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
      <p className="mt-8 text-sm text-ink-soft">Your ticks are saved only in this browser. Nothing is sent to us.</p>
    </div>
  );
}

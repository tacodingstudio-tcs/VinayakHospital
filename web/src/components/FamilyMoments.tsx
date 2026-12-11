"use client";
import { useEffect, useState } from "react";

const MOMENTS = [
  ["🤍", "Two lines on a pregnancy test."],
  ["💓", "That first heartbeat."],
  ["🤰", "A mother's nervous smile."],
  ["👶", "The first cry of a newborn."],
  ["💉", "A child's first vaccination."],
  ["🫶", "A parent's anxious visit."],
];

// One moment at a time on a dark stage, over a running heartbeat line.
export default function FamilyMoments() {
  const [n, setN] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setN((x) => (x + 1) % MOMENTS.length), 3200);
    return () => clearTimeout(t);
  }, [n, hold]);
  const [icon, line] = MOMENTS[n];

  return (
    <section className="relative isolate mx-3 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1b5264] to-[#2c8085] py-4 text-center text-white md:mx-6" aria-labelledby="mom-h">
      <span className="mom-glow mom-warm absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden />
      <svg className="absolute inset-x-0 top-1/2 -z-10 h-40 w-full -translate-y-1/2" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden>
        <path className="mom-beat" pathLength={100} d="M0 80 H250 l20-14 20 14 H340 l16 22 24-92 26 118 18-48 H520 l24-20 24 20 H760 l16 22 24-92 26 118 18-48 H960 l20-14 20 14 H1200" fill="none" stroke="#ffc9a3" strokeWidth="2.5" />
      </svg>
      <div className="wrap">
        <p className="folio !text-[#ffc9a3]">Every family has a story</p>
        <h2 id="mom-h" className="display mt-2 text-2xl md:text-3xl">Moments in a family&rsquo;s life.</h2>
        <div className="flex min-h-[140px] flex-col items-center justify-center" aria-hidden>
          <span key={`i${n}`} className="mom-icon text-4xl md:text-5xl">{icon}</span>
          <p key={n} className="mom-line display mt-3 max-w-5xl text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.05]">{line}</p>
        </div>
        <ul className="sr-only">{MOMENTS.map(([, t]) => <li key={t}>{t}</li>)}</ul>
        <div className="flex justify-center gap-2" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          {MOMENTS.map(([, t], i) => (
            <button key={t} onClick={() => setN(i)} aria-label={`Show moment ${i + 1}: ${t}`} aria-current={i === n} className="py-3">
              <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === n ? "w-12 bg-[#ffc9a3]" : "w-5 bg-white/25"}`} />
            </button>
          ))}
        </div>
        <p className="mx-auto mt-2 max-w-2xl text-white/75">These are not just moments in healthcare. They are <strong className="text-white">moments in a family&rsquo;s life.</strong></p>
      </div>
    </section>
  );
}

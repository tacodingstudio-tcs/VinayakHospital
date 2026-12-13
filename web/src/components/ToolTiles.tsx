"use client";
import Link from "next/link";
import { useState } from "react";
import { tools } from "@/content/site";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ICON: Record<string, React.ReactNode> = {
  "/resources/pregnancy-calculator": <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  "/resources/pregnancy": <><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z" /><path d="M9 9h6M9 13h6" /></>,
  "/resources/hospital-bag-checklist": <><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M9 8V6a3 3 0 016 0v2M9 13l2 2 4-4" /></>,
  "/resources/vaccination-tracker": <path d="M15 3l6 6M17 5l-9 9-3 3v3h3l3-3 9-9M12 8l4 4M8 12l4 4" />,
  "/resources/baby-growth-tracker": <><path d="M4 20V4M4 20h16" /><path d="M7 15l4-4 3 3 5-6" /></>,
  "/resources/baby-milestones": <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  "/resources/womens-health": <path d="M12 21s-7-4.4-9-9.2C1.6 8 4 5 7 5c2 0 3.4 1 5 3 1.6-2 3-3 5-3 3 0 5.4 3 4 6.8-2 4.8-9 9.2-9 9.2z" />,
};
const STAGES = [
  { name: "Pregnancy", grad: "from-[#ff9a76] to-[#e8504a]", text: "text-[#c23b36]" },
  { name: "Child Health", grad: "from-[#8b7bff] to-[#4a3fc0]", text: "text-[#4a3fc0]" },
  { name: "Women's Health", grad: "from-[#2fb59a] to-[#176553]", text: "text-[#176553]" },
];

// Each journey borrows its chapter of the homepage story: number, name, sky and a deeper shade for icons.
const CHAPTERS: Record<string, { at: number[]; name: string; sky: string; deep: string; hill: string; night?: boolean }> = {
  expecting: { at: [0, 1], name: "Chapters 1–2 · Pregnancy & Birth", sky: "linear-gradient(120deg,#14123f,#34307a)", deep: "#34307a", hill: "#d4627a", night: true },
  baby: { at: [2], name: "Chapter 3 · Newborn", sky: "linear-gradient(120deg,#8ec5ff,#ffe9cf)", deep: "#2b5c9e", hill: "#5fbf92" },
  child: { at: [3], name: "Chapter 4 · Childhood", sky: "linear-gradient(120deg,#59b6ff,#d6f1ff)", deep: "#1f6e48", hill: "#43b17b" },
  women: { at: [4], name: "Chapter 5 · Women’s health", sky: "linear-gradient(120deg,#ffb27a,#ffe7c2)", deep: "#9c4a14", hill: "#6fb261" },
};

// A visitor can say where they are: the matching tools light up and the right doctor is shown. Nothing is sent or saved.
const BABY_TOOLS = ["/resources/vaccination-tracker", "/resources/baby-growth-tracker", "/resources/baby-milestones"];
const PEDI = "Dr Pradhyuman Jadav", GYNA = "Dr Hetal Jadav";
const JOURNEYS = [
  { id: "expecting", icon: "🤰", label: "I’m expecting", bg: "bg-[#ffe4d8]", on: "from-[#ff9a76] to-[#e8504a]",
    tools: ["/resources/pregnancy-calculator", "/resources/pregnancy", "/resources/hospital-bag-checklist"],
    care: "Pregnancy check-ups, high-risk pregnancy care and delivery.", doctors: [{ name: GYNA, who: "your gynaecologist" }] },
  { id: "baby", icon: "👶", label: "My baby is here", bg: "bg-[#ece8ff]", on: "from-[#8b7bff] to-[#4a3fc0]", tools: BABY_TOOLS,
    care: "Newborn care and vaccination for your baby, postnatal care for you.", doctors: [{ name: PEDI, who: "for your baby" }, { name: GYNA, who: "for you" }] },
  { id: "child", icon: "🧒", label: "My child needs care", bg: "bg-[#dcf1ec]", on: "from-[#2fb59a] to-[#176553]", tools: BABY_TOOLS,
    care: "Childhood illnesses, regular check-ups and nutrition advice.", doctors: [{ name: PEDI, who: "your pediatrician" }] },
  { id: "women", icon: "👩", label: "Women’s health", bg: "bg-[#fff0cc]", on: "from-[#2fb59a] to-[#176553]", tools: ["/resources/womens-health"],
    care: "Periods, wellness, menopause and other women’s health concerns.", doctors: [{ name: GYNA, who: "your gynaecologist" }] },
];

// One journey path: every tool is a stop, coloured by life stage. A vertical path on small screens.
export default function ToolTiles() {
  const [pick, setPick] = useState<string | null>(null);
  const journey = JOURNEYS.find((j) => j.id === pick);
  const ch = journey && CHAPTERS[journey.id];
  const stops = STAGES.flatMap((s) => tools.filter((t) => t.group === s.name).map((t, i) => ({ ...t, stage: s, first: i === 0 })));
  return (
    <div id="free-tools">
    <div role="radiogroup" aria-labelledby="journey-q" className="mb-4 flex flex-wrap items-center gap-2 max-sm:mb-2 max-sm:grid max-sm:grid-cols-2 max-sm:gap-1.5">
      <div className="mr-1 flex items-center gap-3 max-sm:col-span-2 max-sm:justify-between">
        <p id="journey-q" className="font-bold">Where are you right now?</p>
        {/* the story's six progress dots; the chosen journey lights its chapters */}
        <span aria-hidden className="flex items-center gap-1 rounded-full bg-ink px-2.5 py-1.5">
          {[0, 1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2 rounded-full transition-all duration-500 ${ch?.at.includes(n) ? "w-5 bg-pulse" : "w-2 bg-white/40"}`} />)}
        </span>
      </div>
      {JOURNEYS.map((j) => (
        // Native radios give one-of-many semantics and arrow keys; choosing the selected one again clears it.
        <label key={j.id} style={pick === j.id ? { background: CHAPTERS[j.id].sky } : undefined} className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-bold max-sm:flex max-sm:min-h-[38px] max-sm:flex-col max-sm:items-center max-sm:justify-center max-sm:px-2 max-sm:text-center max-sm:text-[13px] max-sm:leading-tight transition-all hover:-translate-y-0.5 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${pick !== j.id ? `${j.bg} text-ink` : `shadow-lg ring-2 ring-ink ${CHAPTERS[j.id].night ? "text-white" : "text-ink"}`}`}>
          <input type="radio" name="journey" value={j.id} checked={pick === j.id} className="sr-only"
            onChange={() => setPick(j.id)} onClick={() => { if (pick === j.id) setPick(null); }} />
          <span className="block leading-tight"><span aria-hidden>{j.icon} </span>{j.label}</span>
          <span className="block text-[10px] font-extrabold uppercase tracking-wider opacity-80 max-sm:sr-only">{CHAPTERS[j.id].at.length > 1 ? "Chapters 1–2" : `Chapter ${CHAPTERS[j.id].at[0] + 1}`}</span>
        </label>
      ))}
    </div>
    <div aria-live="polite" className="mb-4 max-sm:mb-2">
      {journey && ch && (
        <div style={{ background: ch.sky }} className={`relative flex flex-col gap-3 overflow-hidden rounded-[2rem] ${ch.night ? "text-white" : "text-ink"} px-6 pb-4 pt-3 max-sm:pb-3.5 max-sm:gap-1.5 max-sm:rounded-[2rem] max-sm:px-3 max-sm:pt-2 sm:flex-row sm:items-center sm:justify-between`}>
          {/* the story's rolling hills */}
          <svg aria-hidden viewBox="0 0 400 20" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3 w-full"><path d="M0 14Q50 0 110 10T230 9T340 12T400 6V20H0Z" fill={ch.hill} /></svg>
          <p className="relative text-sm leading-snug max-sm:text-[11px]"><span className="mr-2 text-[11px] font-extrabold uppercase tracking-wider opacity-80 max-sm:block">{ch.name}</span><span className="max-sm:sr-only">{journey.care}</span></p>
          <div className="relative flex flex-wrap items-center gap-3 max-sm:flex-nowrap max-sm:items-stretch max-sm:gap-1.5">
            {journey.doctors.map((d) => <Link key={d.name} href={`/contact?doctor=${encodeURIComponent(d.name)}`} className="btn btn-clay !px-5 !py-2 !text-sm max-sm:!min-h-[40px] max-sm:flex-1 max-sm:!px-2 max-sm:text-center max-sm:!text-[12px] max-sm:leading-tight">Appointments with {d.name}</Link>)}
          </div>
        </div>
      )}
    </div>
    <ol className="relative grid gap-5 max-sm:grid-cols-2 max-sm:gap-2 lg:grid-cols-7 lg:gap-2">
      <span aria-hidden className="tpath absolute max-sm:hidden left-8 top-2 bottom-2 w-1 lg:bottom-auto lg:left-[7%] lg:right-[7%] lg:top-[3.75rem] lg:h-1 lg:w-auto" />
      {stops.map((t, i) => {
        // Only the icon changes: labels keep full contrast so no tool looks unavailable.
        const match = journey?.tools.includes(t.href);
        const circle = !journey ? `border-cream bg-gradient-to-br ${t.stage.grad} text-white shadow-lg` : match ? "border-cream text-white shadow-lg ring-4 ring-ink" : "border-[#8a8598] bg-white text-ink";
        return (
        <li key={t.href} className={`relative max-sm:rounded-2xl max-sm:bg-white max-sm:p-2.5 max-sm:shadow-sm max-sm:last:col-span-2 transition-transform duration-500 ${match ? "lg:scale-105" : ""}`}>
          <p className={`mb-2 h-5 max-sm:hidden text-center text-xs font-bold uppercase tracking-wider ${t.stage.text} ${t.first ? "max-lg:text-left" : "max-lg:hidden"}`}>{t.first ? t.stage.name : ""}</p>
          <Link href={t.href} className="group flex items-center gap-4 rounded-2xl transition-all hover:bg-white hover:shadow-md focus-visible:bg-white focus-visible:shadow-md focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-ink max-sm:gap-2.5 lg:h-full lg:justify-start lg:py-1 lg:flex-col lg:gap-0 lg:text-center">
            <span className="tbob shrink-0" style={{ animationDelay: `${i * 0.25}s` }}>
              <span className={`grid h-16 w-16 max-sm:h-11 max-sm:w-11 max-sm:border-2 place-items-center rounded-full border-4 transition-transform duration-300 group-hover:scale-125 ${circle}`} style={match && ch ? { background: ch.deep } : undefined}>
                <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden {...P}>{ICON[t.href]}</svg>
              </span>
            </span>
            <span className="min-w-0 lg:mt-3">
              <span className="display block text-base leading-tight max-sm:text-[13px] group-hover:text-clay group-hover:underline group-focus-visible:underline">{t.title}</span>
              <span className="mt-1 block text-xs leading-snug text-ink-soft max-sm:hidden">{t.desc}</span>
            </span>
          </Link>
        </li>
        );
      })}
    </ol>
    </div>
  );
}

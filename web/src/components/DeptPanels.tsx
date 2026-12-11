"use client";
import Link from "next/link";
import { useState } from "react";
import { DeptIcon } from "@/components/DeptIcons";
import { departments } from "@/content/site";

const tone = [
  { bg: "bg-[#ffe4d8]", text: "text-[#b3362f]", chip: "from-[#ff9a76] to-[#e8504a]" },
  { bg: "bg-[#ece8ff]", text: "text-[#4a3fc0]", chip: "from-[#8b7bff] to-[#4a3fc0]" },
  { bg: "bg-[#dcf1ec]", text: "text-[#176553]", chip: "from-[#2fb59a] to-[#176553]" },
];

// Three soft-tinted panels: the open one widens and lists its services. On phones all three are open.
export default function DeptPanels() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="mt-6 flex flex-col gap-3 lg:h-[325px] lg:flex-row">
      {departments.map((d, i) => {
        const on = i === open;
        return (
          <li key={d.slug} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} onClick={() => setOpen(i)}
            className={`relative min-w-0 overflow-hidden rounded-[2rem] ${tone[i].bg} transition-[flex-grow] duration-500 lg:basis-0 ${on ? "lg:grow-[2.8]" : "lg:grow"}`}>
            <span aria-hidden className={`pointer-events-none absolute bottom-4 right-4 grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br ${tone[i].chip} p-3 transition-transform duration-500 ${on ? "scale-110" : "scale-75 origin-bottom-right"}`}><DeptIcon slug={d.slug} /></span>
            <div className="relative flex h-full flex-col p-6">
              <p className={`display text-4xl leading-none ${tone[i].text}`}>0{i + 1}</p>
              <h3 className="display mt-3 text-2xl leading-tight">{d.name}</h3>
              <p className={`text-sm font-bold ${tone[i].text}`}>{d.items.length} services</p>
              <ul className={`mt-4 grid max-w-xl gap-2 pr-24 text-[15px] sm:grid-cols-2 sm:pr-32 lg:w-[34rem] ${on ? "" : "lg:hidden"}`}>
                {d.items.slice(0, 6).map((it) => <li key={it.title} className="flex gap-2"><span aria-hidden className={tone[i].text}>✦</span>{it.title}</li>)}
              </ul>
              <Link href={`/departments/${d.slug}`} className="mt-4 self-start rounded-full bg-white px-5 py-2 text-sm font-bold text-ink shadow-sm transition-transform hover:translate-x-1 lg:mt-auto">
                Explore <span className="sr-only">{d.name}</span> →
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

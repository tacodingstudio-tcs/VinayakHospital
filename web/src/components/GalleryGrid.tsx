"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Item = { src: string; alt: string; cat: string };

// Staggered photo wall with a keyboard-accessible full-screen viewer.
export default function GalleryGrid({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const touched = useRef(0);

  // Phones show a slider: it advances by itself, and waits a while after the visitor touches it.
  useEffect(() => {
    if (open !== null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      const u = list.current;
      if (!u || window.innerWidth >= 768 || Date.now() - touched.current < 6000) return;
      const slides = Array.from(u.children) as HTMLElement[];
      const centre = (el: HTMLElement) => el.offsetLeft - slides[0].offsetLeft - (u.clientWidth - el.offsetWidth) / 2;
      const atEnd = u.scrollLeft >= u.scrollWidth - u.clientWidth - 5;
      const next = slides.find((el) => centre(el) > u.scrollLeft + 5);
      u.scrollTo({ left: atEnd || !next ? 0 : centre(next), behavior: "smooth" });
    }, 3000);
    return () => window.clearInterval(t);
  }, [open]);

  useEffect(() => {
    const d = dlg.current; if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, items.length]);

  return (
    <>
      <ul ref={list} onTouchStart={() => { touched.current = Date.now(); }} onTouchEnd={() => { touched.current = Date.now(); }} className="wrap flex snap-x snap-mandatory items-start gap-4 overflow-x-auto pb-8 pt-3 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pt-0">
        {items.map((it, i) => (
          <li key={it.src} className={`${i < 3 ? "" : "reveal"} w-[82%] shrink-0 snap-center md:w-auto ${i % 3 === 1 ? "md:mt-6" : i % 3 === 2 ? "md:mt-5" : ""}`}>
            <button onClick={() => setOpen(i)} className="group block w-full text-left">
              <div className={`gphoto relative overflow-hidden bg-cream-2 ${i % 2 ? "aspect-[4/5]" : "aspect-[3/4]"}`} style={{ "--d": `${(i % 3) * 0.18}s`, "--tilt": `${i % 2 ? 3 : -3}deg` } as React.CSSProperties}>
                <Image src={it.src} alt={it.alt} fill sizes="(max-width:768px) 82vw, 33vw" priority={i < 3} quality={60} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <span className="folio mt-3 flex justify-between text-ink-soft"><span>{String(i + 1).padStart(2, "0")}</span><span>{it.cat}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dlg} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dlg.current) setOpen(null); }} className="m-0 h-full max-h-none w-full max-w-none bg-ink/95 p-0 backdrop:bg-ink" aria-label="Photo viewer">
        {open !== null && (
          <div className="relative flex h-full w-full items-center justify-center p-6 md:p-14">
            <div className="relative h-full w-full"><Image src={items[open].src} alt={items[open].alt} fill sizes="100vw" className="object-contain" /></div>
            <p className="folio absolute bottom-5 left-6 !text-cream">{items[open].cat} · {items[open].alt}</p>
            <button onClick={() => setOpen(null)} className="folio absolute right-5 top-5 border border-cream/60 px-4 py-2 !text-cream">Close</button>
            <button onClick={() => setOpen((open - 1 + items.length) % items.length)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-cream/60 text-cream">←</button>
            <button onClick={() => setOpen((open + 1) % items.length)} aria-label="Next photo" className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-cream/60 text-cream">→</button>
          </div>
        )}
      </dialog>
    </>
  );
}

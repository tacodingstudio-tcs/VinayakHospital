"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const Phone = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" /></svg>;

// Emergency call and booking, always within thumb reach on phones; a floating call button on the home page on larger screens.
export default function ActionBar() {
  const path = usePathname();
  // The floating call button shows only at the top of the page; once scrolled, the header carries the emergency link.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 120);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);
  if (path.startsWith("/admin")) return null;
  const call = `Emergency, call ${site.phone}`;
  return (
    <>
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-ink/10 bg-white px-3 pb-[max(0.35rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-10px_30px_-15px_rgba(34,32,74,.4)] sm:hidden">
        <a href={`tel:${site.tel}`} aria-label={call} className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#c4161c] text-[15px] font-extrabold text-white"><Phone />Emergency call</a>
        {path !== "/contact" && <Link href="/contact" className="flex h-10 flex-1 items-center justify-center rounded-full bg-ink text-[15px] font-extrabold text-white">Book now</Link>}
      </nav>
      {path === "/" && !scrolled && (
        <a href={`tel:${site.tel}`} aria-label={call} className="fixed bottom-[124px] right-6 z-30 hidden items-center gap-3 rounded-full bg-[#c4161c] py-2 pl-2 pr-5 text-white shadow-2xl ring-4 ring-white/70 transition-transform hover:scale-105 sm:flex">
          <span className="ecall grid h-11 w-11 place-items-center rounded-full bg-white text-[#c4161c]"><Phone /></span>
          <span className="leading-tight"><span className="block text-xs font-bold uppercase tracking-wider">Emergency? Call 24/7</span><span className="display block text-lg">{site.phone}</span></span>
        </a>
      )}
    </>
  );
}

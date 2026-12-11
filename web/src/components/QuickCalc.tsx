"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const cls = "flex items-center gap-2 rounded-full bg-[#1f7a68] px-4 py-3 text-sm font-bold text-white shadow-xl transition-transform hover:scale-105";
const svg = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

// Floating shortcuts to two popular tools (not on phones, where they would cover the call buttons). Each hides on its own page and in the admin, and on the homepage
// they appear only after the opening story has scrolled out of view.
export default function QuickCalc() {
  const path = usePathname();
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => {
      // Stay out of the way while the free tools (and their booking card) are on screen.
      const t = document.getElementById("free-tools")?.getBoundingClientRect();
      const overTools = !!t && t.top < window.innerHeight && t.bottom > 0;
      setPast(path !== "/" || (window.scrollY > window.innerHeight * 0.8 && !overTools));
    };
    on(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [path]);
  if (!past || path.startsWith("/admin") || path === "/contact" || path === "/emergency" || path === "/about" || path.startsWith("/doctors") || path === "/resources/hospital-bag-checklist" || path === "/resources/baby-growth-tracker" || path === "/resources/baby-milestones" || path.startsWith("/resources/womens-health") || path.startsWith("/resources/pregnancy/")) return null; // keep the appointment form and week buttons unobstructed
  const onCalc = path.startsWith("/resources/pregnancy-calculator");
  const onVacc = path.startsWith("/resources/vaccination-tracker");
  return (
    <div className={`fixed bottom-4 left-3 z-30 flex-col items-start gap-2 md:left-6 ${path === "/" ? "hidden lg:flex" : "hidden sm:flex"}`}>
      {!onVacc && (
        <Link href="/resources/vaccination-tracker" className={cls} aria-label="Child vaccination tracker, free tool">
          <svg {...svg}><path d="M15 3l6 6M17 5l-9 9-3 3v3h3l3-3 9-9M12 8l4 4M8 12l4 4" /></svg>
          Vaccination tracker
        </Link>
      )}
      {!onCalc && (
        <Link href="/resources/pregnancy-calculator" className={cls} aria-label="Pregnancy due date calculator, free tool">
          <svg {...svg}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
          Due date calculator
        </Link>
      )}
    </div>
  );
}

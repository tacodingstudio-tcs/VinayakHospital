import Image from "next/image";
import Link from "next/link";
import DeptPanels from "@/components/DeptPanels";
import Reviews from "@/components/Reviews";
import ToolTiles from "@/components/ToolTiles";
import Story from "@/components/Story";
import { doctors } from "@/content/site";

const why = [
  ["Modern equipment", "Diagnostic and treatment technology for accurate diagnosis and effective care."],
  ["Affordable treatment", "Transparent pricing so quality healthcare stays accessible to every family."],
  ["Emergency support", "Round-the-clock emergency care when your family needs it most."],
  ["Trusted healthcare", "Families across Kodinar trust Vinayak for their most important health decisions."],
];
const steps = ["Choose a department", "Call for an appointment", "Visit the hospital", "Receive compassionate care"];

const H2 = "display h-sec";

export default function Home() {
  return (
    <>
      <Story />

      {/* Free tools: shown prominently right after the story so visitors do not have to hunt in a menu */}
      <section className="wrap py-8" aria-labelledby="tools-h">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="eyebrow">Free for every parent &amp; patient</p><h2 id="tools-h" className={`${H2} mt-2`}>7 free tools to <em className="text-clay">guide your journey.</em></h2></div>
          <Link href="/resources" className="inline-block py-1.5 text-sm font-bold text-clay underline underline-offset-4">See all resources →</Link>
        </div>
        <div className="mt-6"><ToolTiles /></div>
      </section>

      {/* Departments with their real services */}
      <section className="wrap pb-8" aria-labelledby="care-h">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="eyebrow">Our departments</p><h2 id="care-h" className={`${H2} mt-2`}>Care for mothers <em className="text-clay">and children.</em></h2></div>
          <Link href="/services" className="inline-block py-1.5 text-sm font-bold text-clay underline underline-offset-4">All 19 services →</Link>
        </div>
        <DeptPanels />
      </section>

      {/* Doctors */}
      <section className="pb-8" aria-labelledby="doc-h">
        <div className="thread" aria-hidden><span>♥</span></div>
        <div className="wrap text-center">
          <p className="eyebrow">Our doctors</p>
          <h2 id="doc-h" className={`${H2} mt-2`}>Specialists who <em className="text-clay">listen.</em></h2>
          <div className="mt-6 grid gap-8 text-left md:grid-cols-2">
            {doctors.map((d, i) => (
              <article key={d.slug} className={`group flex min-w-0 items-center gap-5 rounded-full p-3 pr-8 max-sm:gap-3 max-sm:rounded-[2rem] max-sm:pr-3 ${i ? "bg-[#ece8ff]" : "bg-[#ffe4d8]"}`}>
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-lg sm:h-44 sm:w-44">
                  <Image src={d.photo} alt={d.name} fill sizes="176px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="min-w-0 pb-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-clay">{d.specialty} · {d.experience}</p>
                  <h3 className="display mt-1 text-2xl leading-tight sm:text-3xl">{d.name}</h3>
                  <p className="mt-1 text-sm font-bold text-ink-soft">{d.qualifications.map((q) => q.degree).join(" · ")}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{d.bio}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <Link href={`/contact?doctor=${encodeURIComponent(d.name)}`} className="btn btn-clay !px-5 !py-2 !text-sm max-sm:!whitespace-normal max-sm:text-center">Appointments with {d.name}</Link>
                    <Link href={`/doctors/${d.slug}`} className="inline-block py-1 text-sm font-bold text-clay underline underline-offset-4">View profile →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Vinayak + how a visit works */}
      <div className="thread" aria-hidden><span>♥</span></div>
      <section className="wrap pb-8 text-center" aria-labelledby="why-h">
        <p className="eyebrow">Why Vinayak</p>
        <h2 id="why-h" className={`${H2} mt-2`}>Trusted by families <em className="text-clay">across Kodinar.</em></h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(([t, d], i) => (
            <li key={t} className="group">
              <span aria-hidden className={`mx-auto grid h-20 w-20 place-items-center rounded-full text-4xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 ${["bg-[#ffe4d8]", "bg-[#ece8ff]", "bg-[#dcf1ec]", "bg-[#fff0cc]"][i]}`}>{["🩺", "🤝", "🚑", "💛"][i]}</span>
              <span className="display mt-3 block text-lg leading-tight">{t}</span>
              <span className="mx-auto mt-1 block max-w-[16rem] text-sm text-ink-soft">{d}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-[2rem] bg-white px-5 py-4 shadow-sm lg:rounded-full">
          <h3 className="sr-only">Your visit, simplified</h3>
          <ol className="flex flex-col items-start gap-3 text-left lg:flex-row lg:items-center lg:justify-between">
            {steps.map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                <span className="display grid h-8 w-8 shrink-0 place-items-center rounded-full bg-clay text-sm text-white">{i + 1}</span>
                <span className="font-bold">{t}</span>
                {i < steps.length - 1 && <span aria-hidden className="ml-4 text-clay/50 max-lg:hidden">→</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reviews />
    </>
  );
}

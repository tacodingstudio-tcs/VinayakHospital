import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { doctors } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Doctors",
  description: "Meet Dr Pradhyuman Jadav (Pediatrician) and Dr Hetal Jadav (Gynaecologist) at Vinayak Children & Maternity Hospital, Kodinar.",
  alternates: { canonical: "/doctors" },
};

// One compact profile per doctor, alternating sides, each with its own accent colour.
export default function Doctors() {
  return (
    <>
      <PageHero image="/img/child-checkup-2.jpeg" eyebrow="The people behind the care" title={<>Every family deserves a doctor <em>who listens.</em></>} />
      {doctors.map((d, i) => (
        <section key={d.slug} aria-labelledby={`d-${d.slug}`} className="py-8 md:py-10" style={{ "--c": i % 2 ? "#c2346b" : "#1f7a68", background: "linear-gradient(180deg, transparent, color-mix(in srgb, var(--c) 8%, transparent))" } as React.CSSProperties}>
          <div className={`wrap grid items-center gap-8 md:gap-14 ${i % 2 ? "md:grid-cols-[1.2fr_0.8fr]" : "md:grid-cols-[0.8fr_1.2fr]"}`}>
            <div className={`reveal group relative mx-auto w-full max-w-md ${i % 2 ? "md:order-2" : ""}`}>
              <span className="dblob absolute -inset-5 bg-[var(--c)] opacity-20" aria-hidden />
              {(i % 2 ? ["🤰", "💗", "🌸"] : ["🧸", "🧒"]).map((e, k) => (
                <span key={e} className={`bob card absolute z-10 grid h-14 w-14 place-items-center !rounded-full text-2xl ${["-right-5 top-8", "-left-6 top-1/3", "-right-6 bottom-20"][k]}`} style={{ animationDelay: `${k * 0.8}s` }} aria-hidden>{e}</span>
              ))}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-xl">
                <Image src={d.photo} alt={d.name} fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-105" priority={i === 0} />
              </div>
              <p className="card bob absolute -bottom-4 left-4 !rounded-2xl px-5 py-3 text-sm">
                <b className="display block text-2xl leading-tight text-[var(--c)]">{d.experience}</b>of experience
              </p>
            </div>
            <div className="reveal dstage">
              <span className="inline-block w-fit rounded-full bg-[var(--c)] px-4 py-1.5 text-sm font-bold text-white">{d.specialty}</span>
              <h2 id={`d-${d.slug}`} className="display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] leading-tight">{d.name}</h2>
              <p className="text-ink-soft">{d.role}</p>
              <p className="dwords mt-4 text-lg leading-relaxed">
                {d.bio.split(" ").map((w, k) => <Fragment key={k}><span style={{ animationDelay: `${0.35 + k * 0.045}s` }}>{w}</span>{" "}</Fragment>)}
              </p>
              <h3 className="eyebrow mt-6">Areas of care</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {d.care.map((c, k) => <li key={c} className="dchip" style={{ animationDelay: `${0.5 + k * 0.12}s` }}>{c}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/contact?doctor=${encodeURIComponent(d.name)}`} className="btn btn-clay dshine">Book with {d.name}</Link>
                <Link href={`/doctors/${d.slug}`} className="btn btn-ghost">Full profile</Link>
              </div>
              <div className="mt-6"><Link href={d.resource.href} className="hrow group flex items-center justify-between gap-3 rounded-r-2xl py-3 pl-5 pr-3">
                <span><span className="eyebrow block">{d.resource.label}</span><span className="display block text-xl">{d.resource.title}</span></span>
                <span aria-hidden className="hrow-go">→</span>
              </Link></div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

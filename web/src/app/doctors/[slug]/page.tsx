import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { departments, doctors } from "@/content/site";

const clip = (s: string, n = 155) => (s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "") + "…");
export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const d = doctors.find((x) => x.slug === params.slug);
  if (!d) return {};
  return { title: `${d.name} · ${d.specialty}`, description: clip(d.bio), alternates: { canonical: `/doctors/${d.slug}` }, openGraph: { images: [d.photo] } };
}

export default function DoctorPage({ params }: { params: { slug: string } }) {
  const d = doctors.find((x) => x.slug === params.slug);
  if (!d) notFound();
  const dept = departments.find((x) => x.doctor === d.slug);
  const ld = { "@context": "https://schema.org", "@type": "Physician", name: d.name, medicalSpecialty: d.specialty, image: d.photo, description: d.bio, alumniOf: d.qualifications.map((q) => q.from) };

  const woman = d.specialty.startsWith("Gyn"); // same colours and icons as the doctors list
  const colour = woman ? "#c2346b" : "#1f7a68";
  const icons = woman ? ["🤰", "💗", "🌸"] : ["🧸", "🧒"];

  return (
    <article style={{ "--c": colour } as React.CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="overflow-hidden pb-12 pt-[120px]" style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--c) 18%, white), color-mix(in srgb, var(--c) 5%, #fff6ee))" }}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="reveal dstage">
            <Link href="/doctors" className="eyebrow block">← All doctors</Link>
            <span className="mt-4 inline-block w-fit rounded-full bg-[var(--c)] px-4 py-1.5 text-sm font-bold text-white">{d.specialty}</span>
            <h1 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)] leading-tight">{d.name}</h1>
            <p className="text-lg text-ink-soft">{d.role}</p>
            <p className="mt-1 font-bold text-[var(--c)]">{d.qualifications.map((q) => q.degree).join(" · ")}</p>
            <p className="dwords mt-4 max-w-xl text-lg leading-relaxed">
              {d.bio.split(" ").map((w, k) => <Fragment key={k}><span style={{ animationDelay: `${0.35 + k * 0.045}s` }}>{w}</span>{" "}</Fragment>)}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/contact?doctor=${encodeURIComponent(d.name)}`} className="btn btn-clay dshine">Book with {d.name}</Link>
              {dept && <Link href={`/departments/${dept.slug}`} className="btn btn-ghost">{dept.name}</Link>}
            </div>
          </div>
          <div className="reveal group relative mx-auto w-full max-w-md">
            <span className="dblob absolute -inset-5 bg-[var(--c)] opacity-20" aria-hidden />
            {icons.map((e, k) => (
              <span key={e} className={`bob card absolute z-10 grid h-14 w-14 place-items-center !rounded-full text-2xl ${["-right-5 top-8", "-left-6 top-1/3", "-right-6 bottom-20"][k]}`} style={{ animationDelay: `${k * 0.8}s` }} aria-hidden>{e}</span>
            ))}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-xl">
              <Image src={d.photo} alt={d.name} fill priority sizes="(max-width:1024px) 90vw, 35vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <p className="card bob absolute -bottom-4 left-4 !rounded-2xl px-5 py-3 text-sm"><b className="display block text-2xl leading-tight text-[var(--c)]">{d.experience}</b>of experience</p>
          </div>
        </div>
      </section>

      <section className="wrap pt-10" aria-labelledby="qual-h">
        <h2 id="qual-h" className="display reveal h-sec text-center">Qualifications</h2>
        <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3">
          {d.qualifications.map((q) => (
            <li key={q.degree} className="card reveal w-full p-5 sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]"><p className="display text-3xl text-[var(--c)]">{q.degree}</p><p className="mt-1 text-ink-soft">{q.from}</p></li>
          ))}
        </ul>
      </section>

      <section className="wrap py-10" aria-labelledby="care-h">
        <h2 id="care-h" className="display reveal text-center text-3xl md:text-4xl">Areas of care</h2>
        <ul className="mx-auto mt-6 grid max-w-4xl gap-2 md:grid-cols-2">
          {d.care.map((c, i) => (
            <li key={c} className="reveal last:odd:md:col-span-2" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
              <div className="hrow flex items-center gap-4 rounded-r-2xl py-3 pl-5 pr-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--c)] font-bold text-white">{i + 1}</span>
                <span className="display text-xl">{c}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-10">
        <Link href={d.resource.href} className="reveal group flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-[var(--c)] px-7 py-6 text-white shadow-xl">
          <span><span className="block text-sm font-bold uppercase tracking-widest text-white/80">{d.resource.label}</span><span className="display block text-2xl md:text-3xl">{d.resource.title}</span></span>
          <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-white text-2xl text-[var(--c)] transition-transform group-hover:translate-x-2">→</span>
        </Link>
      </section>
    </article>
  );
}

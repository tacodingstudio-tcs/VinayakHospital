import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FamilyMoments from "@/components/FamilyMoments";
import PageHero from "@/components/PageHero";
import { doctors, journey, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Since 2023, Vinayak Children & Maternity Hospital has cared for families in Kodinar, from pregnancy and childbirth to newborn care and childhood.",
  alternates: { canonical: "/about" },
};

const facts = [
  [String(site.since), "Trusted care since"],
  ["2", "Specialist doctors"],
  ["13", "Years of pediatric experience"],
  ["24/7", "Emergency support"],
];
// illustrations used on this page in place of the shared journey pictures
const ART: Record<string, string> = { "01": "/img/care-1.png", "02": "/img/care-2.png", "03": "/img/care-3.png", "04": "/img/care-4.png", "05": "/img/care-5.png" };
const H2 = "display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05]";

export default function About() {
  return (
    <>
      <PageHero eyebrow={`About Vinayak Hospital · Since ${site.since}`} title={<>Where <em>new beginnings</em> meet lifelong care.</>} intro="Since 2023, we've cared for families in Kodinar, from pregnancy and childbirth to newborn care and childhood." />

      {/* Story + facts */}
      <section className="wrap grid items-center gap-8 pb-8 pt-3 md:grid-cols-[0.85fr_1.15fr] md:gap-12" aria-labelledby="story-h">
        <div className="reveal group relative">
          <span className="dblob absolute -inset-4 bg-[#1f7a68] opacity-20" aria-hidden />
          <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-xl"><Image src="/img/reception.jpeg" alt="Reception at Vinayak Children & Maternity Hospital" fill priority sizes="(max-width:768px) 100vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>
          <p className="card bob absolute -bottom-5 right-4 flex items-center gap-3 !rounded-2xl px-4 py-3 text-sm font-bold"><span className="text-3xl" aria-hidden>👶</span><span>Caring for families<br />since {site.since}</span></p>
        </div>
        <div className="reveal">
          <p className="eyebrow">Our story</p>
          <h2 id="story-h" className={`${H2} mt-2`}>Built around families, <em className="text-clay">one story at a time.</em></h2>
          <p className="mt-4 text-lg text-ink-soft">From pregnancy consultations and childbirth to newborn care, childhood illnesses and vaccinations, our journey has been built around the moments that matter most to families.</p>
          <p className="mt-3 text-ink-soft">We understand that when a child is unwell, a parent&rsquo;s heart is never calm. And pregnancy can bring questions alongside happiness.</p>
          <blockquote className="relative mt-4 rounded-2xl rounded-tl-none bg-[#e3f1ee] py-3 pl-14 pr-5">
            <span className="display absolute left-4 top-1 text-6xl leading-none text-[#1f7a68]" aria-hidden>&ldquo;</span>
            <span className="display block text-xl leading-snug text-[#174455]">Sometimes what a family needs most isn&rsquo;t just medicine. It is reassurance, patience and someone who listens.</span>
          </blockquote>
        </div>
      </section>

      <section className="wrap" aria-label="The hospital in numbers">
        <ul className="grid grid-cols-2 gap-y-5 md:grid-cols-4 md:divide-x md:divide-ink/10">
          {facts.map(([v, l], i) => (
            <li key={l} className="reveal group flex items-center justify-center gap-3" style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#e3f1ee] text-2xl transition-transform group-hover:-translate-y-1 group-hover:scale-110" aria-hidden>{["🏥", "🩺", "🧸", "🚑"][i]}</span>
              <div className="flex flex-col-reverse"><p className="mt-1 text-sm font-semibold text-ink-soft">{l}</p>
              <p className="display text-3xl leading-none text-[#1b5264] md:text-4xl">{v}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <div className="thread" aria-hidden><span>♥</span></div>
      <FamilyMoments />
      <div className="thread" aria-hidden><span>♥</span></div>
      {/* Care that grows with your family */}
      <section className="wrap" aria-labelledby="grow-h">
        <p className="eyebrow text-center">Our care</p>
        <h2 id="grow-h" className={`${H2} mt-2 text-center`}>Care that grows <em className="text-clay">with your family.</em></h2>
        {/* tall picture panels; the one under the pointer opens up */}
        <ol className="cj mt-6 flex flex-col gap-2 lg:h-[380px] lg:flex-row">
          {journey.map((c) => (
            <li key={c.n} className="reveal cj-item relative min-h-[300px] overflow-hidden rounded-[2rem] shadow-lg lg:min-h-0">
              <Link href={`/departments/${c.dept}`} className="group absolute inset-0 text-white">
                <Image src={ART[c.n] ?? c.image} alt={ART[c.n] ? `Illustration for ${c.title.toLowerCase()} care` : `${c.title} care at Vinayak Hospital`} fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: c.n === "03" ? "25% 50%" : c.n === "04" ? "32% 50%" : c.n === "01" ? "50% 20%" : "50% 50%" }} />
                <span className="absolute inset-0 bg-gradient-to-t from-[#2a0820] via-[#2a0820]/40 to-transparent" aria-hidden />
                <span className="display absolute left-5 top-3 text-5xl text-white/90 drop-shadow-lg" aria-hidden>{c.n}</span>
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block text-xs font-bold uppercase tracking-widest text-[#FFB3D1]">{c.eyebrow}</span>
                  <span className="display mt-1 block text-2xl leading-tight">{c.title}</span>
                  <span className="cj-more block">
                    <span className="mt-2 block italic">&ldquo;{c.line}&rdquo;</span>
                    <span className="mt-1 block text-sm text-white/85">{c.desc}</span>
                    <span className="mt-3 inline-block rounded-full bg-white px-4 py-2 text-sm font-bold text-[#7A1550]">Explore this care →</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="display mt-3 text-center text-xl md:text-2xl">Because your family&rsquo;s health isn&rsquo;t a single moment. <em className="text-clay">It&rsquo;s a lifetime of care.</em></p>
      </section>

      <div className="thread" aria-hidden><span>♥</span></div>
      {/* Doctors */}
      <section aria-labelledby="team-h">
        <div className="wrap">
          <div className="text-center"><p className="eyebrow">The people behind the care</p><h2 id="team-h" className={`${H2} mt-2`}>Doctors who <em className="text-clay">listen.</em></h2></div>
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {doctors.map((d, i) => (
              <Link key={d.slug} href={`/doctors/${d.slug}`} className="group grid h-[210px] grid-cols-[40%_1fr] overflow-hidden rounded-[2rem] text-white shadow-lg" style={{ background: i ? "linear-gradient(135deg,#7A1550,#4A0B32)" : "linear-gradient(135deg,#1f7a68,#0d3b33)" }}>
                <span className="relative overflow-hidden"><Image src={d.photo} alt={d.name} fill sizes="(max-width:1024px) 40vw, 20vw" className="object-cover transition-transform duration-700 group-hover:scale-110" style={{ objectPosition: "50% 30%" }} /></span>
                <span className="flex flex-col justify-center p-5">
                  <span className="block text-xs font-bold uppercase tracking-widest text-white/75">{d.specialty} · {d.experience}</span>
                  <span className="display mt-1 block text-2xl leading-tight">{d.name}</span>
                  <span className="mt-2 line-clamp-3 text-sm text-white/85">{d.bio}</span>
                  <span className="mt-3 inline-block text-sm font-bold transition-transform group-hover:translate-x-2">View profile →</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="thread" aria-hidden><span>♥</span></div>
      {/* Promise, mission and vision, in the same light style as the sections above */}
      <section className="wrap pb-8 text-center" aria-labelledby="promise-h">
        <p className="eyebrow">Our promise</p>
        <h2 id="promise-h" className="display mx-auto mt-2 max-w-4xl text-balance text-[clamp(1.5rem,2.8vw,2.4rem)] leading-snug">From the first <em className="text-clay">heartbeat</em> to the first <em className="text-clay">smile</em>, from childhood to <em className="text-clay">motherhood</em>, we are here to care, support and walk beside you.</h2>
        <div className="mt-6 grid gap-6 border-y border-ink/10 py-6 md:grid-cols-2 md:divide-x md:divide-ink/10">
          {[
            ["Our mission", "Care comes first.", "Our mission is to provide compassionate, accessible and responsible healthcare for women and children, while treating every patient with dignity, patience and respect.", "People first. Always."],
            ["Our vision", "Growing with our community.", "We want families in Kodinar and surrounding communities to have access to trusted, compassionate healthcare close to home.", "For Kodinar. For families. For generations."],
          ].map(([k, h, p, e]) => (
            <article key={k} className="reveal md:px-8">
              <p className="eyebrow">{k}</p>
              <h3 className="display mt-1 text-2xl">{h}</h3>
              <p className="mx-auto mt-2 max-w-md text-ink-soft">{p}</p>
              <p className="display mt-2 text-lg italic text-clay">{e}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

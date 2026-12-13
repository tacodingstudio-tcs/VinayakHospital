import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import WeekArt from "@/components/WeekArt";
import { getContent, type Week } from "@/lib/content";

const num = (s: string) => (/^week-(\d{1,2})$/.test(s) ? parseInt(s.slice(5), 10) : 0);

export async function generateMetadata({ params }: { params: { week: string } }): Promise<Metadata> {
  const n = num(params.week);
  return { title: `${n} Weeks Pregnant`, description: `Learn about week ${n} of pregnancy: general changes, care considerations and questions to discuss with your healthcare provider.`, alternates: { canonical: `/resources/pregnancy/week-${n}` } };
}

const card = "reveal card wkc p-5 md:p-7";
const chip = "wkc-icon grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl";
const tint = { background: "color-mix(in srgb, var(--c) 14%, #fff)" };

const Head = ({ icon, title }: { icon: string; title: string }) => (
  <div className="flex items-center gap-3"><span className={chip} style={tint} aria-hidden>{icon}</span><h2 className="display h-card">{title}</h2></div>
);

const List = ({ icon, title, items }: { icon: string; title: string; items: string[] }) => (
  <div className={card}>
    <Head icon={icon} title={title} />
    <ul className="mt-4 space-y-2">{items.map((i) => <li key={i} className="wkc-row flex gap-3"><span className="text-[color:var(--c)]" aria-hidden>♥</span>{i}</li>)}</ul>
  </div>
);

export default async function WeekPage({ params }: { params: { week: string } }) {
  const n = num(params.week);
  if (n < 1 || n > 40) notFound();
  const w = await getContent<Week>(`pregnancy/${n}`);
  // A valid week with no data means the content service is down, not that the page is missing.
  if (!w) return (
    <section className="wrap pt-[130px] pb-8">
      <p role="alert" className="text-lg">Week {n} is temporarily unavailable. Please try again shortly.</p>
      <Link href="/resources/pregnancy" className="btn btn-ghost mt-5">← All weeks</Link>
    </section>
  );
  const colour = ["#c2346b", "#c2562b", "#1f7a68"][n <= 13 ? 0 : n <= 27 ? 1 : 2];
  return (
    <article style={{ "--c": colour } as React.CSSProperties}>
      <section className="pt-[110px] pb-8" style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--c) 20%, #fff), transparent)" }}>
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Link href="/resources/pregnancy" className="eyebrow">← All weeks</Link>
            <p className="mt-4"><span className="inline-block rounded-full bg-[color:var(--c)] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">{w.trimester} · {w.trimesterRange}</span></p>
            <h1 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">Week <span className="text-[color:var(--c)]">{w.week}</span></h1>
            <p className="display mt-3 text-xl text-ink-soft md:text-2xl">&ldquo;{w.emotionalLine}&rdquo;</p>
            <div className="card mt-5 flex items-center gap-4 p-4">
              <span className="bob text-5xl" aria-hidden>{w.sizeEmoji}</span>
              <p>Your baby is about the size of<br /><strong className="display text-xl">{w.sizeComparison}</strong></p>
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] shadow-xl"><WeekArt week={w.week} trimester={w.trimester} size={w.sizeComparison} emoji={w.sizeEmoji} /></div>
        </div>
      </section>
      <section className="wrap grid gap-5 md:grid-cols-2">
        <div className={card}><Head icon="👶" title="Baby’s development" /><p className="mt-4 text-lg leading-relaxed">{w.babyDevelopment}</p></div>
        <div className={card}><Head icon="🤰" title="Your body" /><p className="mt-4 text-lg leading-relaxed">{w.maternalChanges}</p></div>
        <List icon="🌿" title="Wellbeing" items={w.wellbeingTopics} />
        <List icon="🩺" title="Care considerations" items={w.careTopics} />
        <List icon="💬" title="Questions for your doctor" items={w.questionsForDoctor} />
        <div className={card}>
          <Head icon="✅" title="This week’s checklist" />
          <ul className="mt-4 space-y-2">
            {w.checklist.map((i) => (
              <li key={`${n}-${i}`}><label className="wkc-row flex cursor-pointer gap-3"><input type="checkbox" className="peer mt-1 h-5 w-5 shrink-0 accent-[color:var(--c)]" /><span className="peer-checked:line-through peer-checked:opacity-60">{i}</span></label></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {n > 1 ? <Link href={`/resources/pregnancy/week-${n - 1}`} className="btn btn-ghost">← Week {n - 1}</Link> : <span />}
          <Link href="/contact" className="btn btn-clay">Appointments</Link>
          {n < 40 ? <Link href={`/resources/pregnancy/week-${n + 1}`} className="btn btn-ghost">Week {n + 1} →</Link> : <span />}
        </div>
        <p className="mt-5 max-w-2xl text-sm text-ink-soft">General information only. It is not a diagnosis or medical advice. Please talk to your doctor about your own pregnancy.</p>
      </section>
    </article>
  );
}

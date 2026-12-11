import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getContent, type WhCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Women's Health Library",
  description: "Women's health resources covering periods, reproductive health, pregnancy, postpartum care, wellness and menopause.",
  alternates: { canonical: "/resources/womens-health" },
};

const COLOURS = ["#c2346b", "#6b4a9c", "#c2562b", "#1f7a68"];

export default async function Page() {
  const data = await getContent<{ categories: WhCategory[] }>("womens-health");
  const cats = data?.categories ?? [];
  return (
    <>
      <PageHero image="/img/womens-health-journey.jpg" eyebrow="Women's health" title={<>A library for <em className="text-clay">every age.</em></>} intro="Plain-language guides. General information only, so please talk to your gynecologist about your own health." />
      <div className="wrap pb-8">
        {cats.length === 0 && <p role="alert">Content is temporarily unavailable.</p>}
        <nav aria-label="Topics" className="flex flex-wrap justify-center gap-2 border-b border-ink/10 pb-4 pt-2">
          {cats.map((c, i) => (
            <a key={c.id} href={`#t-${c.id}`} className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5" style={{ background: `color-mix(in srgb, ${COLOURS[i % COLOURS.length]} 12%, white)`, color: COLOURS[i % COLOURS.length] }}>
              <span aria-hidden>{c.icon}</span>{c.title}
            </a>
          ))}
        </nav>
        {cats.map((c, i) => {
          const links = c.isBridge
            ? c.bridgeLinks.map((l) => ({ href: l.url, title: l.label, text: "" }))
            : c.articles.map((a) => ({ href: `/resources/womens-health/${a.slug}`, title: a.title, text: a.excerpt }));
          return (
            <section key={c.id} id={`t-${c.id}`} aria-labelledby={`c-${c.id}`} className="grid gap-4 border-b border-ink/10 py-7 last:border-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12" style={{ "--c": COLOURS[i % COLOURS.length] } as React.CSSProperties}>
              <div className="reveal flex items-start gap-4">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full text-3xl" style={{ background: "color-mix(in srgb, var(--c) 14%, white)" }} aria-hidden>{c.icon}</span>
                <div>
                  <h2 id={`c-${c.id}`} className="display h-sec">{c.title}</h2>
                  <p className="mt-1 text-ink-soft">{c.description}</p>
                </div>
              </div>
              <ul className="space-y-1">
                {links.map((l) => (
                  <li key={l.href} className="reveal">
                    <Link href={l.href} className="hrow group flex items-center gap-4 rounded-r-2xl py-3 pl-5 pr-3">
                      <span className="flex-1">
                        <span className="display block text-xl group-hover:text-[var(--c)]">{l.title}</span>
                        {l.text && <span className="block text-[15px] text-ink-soft">{l.text}</span>}
                      </span>
                      <span aria-hidden className="hrow-go">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}

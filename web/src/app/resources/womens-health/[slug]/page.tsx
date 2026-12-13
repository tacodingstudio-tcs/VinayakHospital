import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, type Article, type WhCategory } from "@/lib/content";
import { seoTitle } from "@/lib/seo";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const a = await getContent<Article>(`womens-health/${params.slug}`);
  return a ? { title: seoTitle(a.title), description: a.excerpt, alternates: { canonical: `/resources/womens-health/${a.slug}` } } : {};
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const a = await getContent<Article>(`womens-health/${params.slug}`);
  if (!a) notFound();
  // topic colour, icon and the other articles to read next
  const cats = (await getContent<{ categories: WhCategory[] }>("womens-health"))?.categories ?? [];
  const i = Math.max(0, cats.findIndex((c) => c.id === a.category));
  const cat = cats[i];
  const all = cats.flatMap((c) => c.articles);
  const at = all.findIndex((x) => x.slug === a.slug);
  const next = [...all.slice(at + 1), ...all.slice(0, Math.max(at, 0))].slice(0, 3);
  const words = a.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return (
    <article style={{ "--c": ["#c2346b", "#6b4a9c", "#c2562b", "#1f7a68"][i % 4] } as React.CSSProperties}>
      <header className="pb-8 pt-[120px]" style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--c) 20%, white), color-mix(in srgb, var(--c) 6%, #fff6ee))" }}>
        <div className="wrap">
          <Link href="/resources/womens-health" className="eyebrow">← Women&rsquo;s health library</Link>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            {cat && <span className="rounded-full bg-[var(--c)] px-4 py-1.5 font-bold text-white"><span aria-hidden>{cat.icon} </span>{cat.title}</span>}
            <span className="text-ink-soft">{Math.max(1, Math.round(words / 200))} min read</span>
          </div>
          <h1 className="display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] leading-tight">{a.title}</h1>
          <p className="mt-2 max-w-3xl text-lg text-ink-soft">{a.excerpt}</p>
        </div>
      </header>
      <div className="wrap grid items-start gap-8 py-8 lg:grid-cols-[1.5fr_0.7fr]">
        <div>
          {/* Content is first-party text served by our own API, not user input. */}
          <div className="space-y-5 text-lg leading-relaxed [&>p:first-child]:border-l-4 [&>p:first-child]:border-[var(--c)] [&>p:first-child]:pl-5 [&>p:first-child]:text-xl [&_li]:ml-6 [&_li]:list-disc [&_h2]:display [&_h2]:mt-6 [&_h2]:text-3xl [&_h3]:mt-5 [&_h3]:text-xl [&_h3]:font-semibold" dangerouslySetInnerHTML={{ __html: a.content }} />
          <p className="mt-8 flex gap-3 border-t border-ink/10 pt-5 text-sm text-ink-soft"><span aria-hidden>ℹ️</span>General information only, not medical advice. Please speak to your gynecologist about your own health.</p>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-36">
          <div className="card hlift group p-6 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full text-3xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" style={{ background: "color-mix(in srgb, var(--c) 14%, white)" }} aria-hidden>👩‍⚕️</span>
            <p className="display mt-3 text-xl">Have a question?</p>
            <p className="mt-1 text-sm text-ink-soft">Talk it through with our gynecologist.</p>
            <Link href="/contact?doctor=Dr%20Hetal%20Jadav" className="btn btn-clay mt-4 w-full">Appointments with Dr Hetal Jadav</Link>
          </div>
          {next.length > 0 && (
            <nav aria-label="Read next">
              <p className="eyebrow">Read next</p>
              <ul className="mt-2 space-y-1">
                {next.map((x) => (
                  <li key={x.id}><Link href={`/resources/womens-health/${x.slug}`} className="hrow group flex items-center justify-between gap-3 rounded-r-2xl py-2 pl-5 pr-2 font-semibold">{x.title}<span aria-hidden className="hrow-go">→</span></Link></li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>
    </article>
  );
}

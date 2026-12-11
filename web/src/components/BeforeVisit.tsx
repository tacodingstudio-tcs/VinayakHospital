import { site } from "@/content/site";

// Practical answers shown where people decide to visit. Fees and call-back times are left out until the hospital confirms them.
export default function BeforeVisit({ child = false }: { child?: boolean }) {
  const qa: [string, string, React.ReactNode][] = [
    ["📅", "Is my appointment confirmed?", "Not until our team calls you to confirm it. Sending the form is a request."],
    ["🎒", "What should I bring?", `ID, your current medicines and past reports.${child ? " For a child, bring the vaccination card too." : " For a child, also bring the vaccination card."}`],
    ["₹", "What will it cost?", <>Please call <a href={`tel:${site.tel}`} className="font-bold underline underline-offset-2">{site.phone}</a> to ask before your visit.</>],
    ["🚑", "What if it’s an emergency?", <>Call <a href={`tel:${site.tel}`} className="font-bold text-[#c4161c] underline underline-offset-2">{site.phone}</a> straight away or come to the hospital. Don’t wait for a booking.</>],
  ];
  return (
    <section className="wrap pb-8 text-center" aria-labelledby="visit-q">
      <div className="thread" aria-hidden><span>♥</span></div>
      <p className="eyebrow">Before you visit</p>
      <h2 id="visit-q" className="display mt-2 h-sec">Good to <em className="text-clay">know.</em></h2>
      <div className="mx-auto mt-5 grid max-w-4xl items-start gap-3 text-left md:grid-cols-2">
        {qa.map(([icon, q, a]) => (
          <details key={q} className="group rounded-[2rem] bg-white px-5 py-3.5 shadow-sm">
            <summary className="flex cursor-pointer list-none items-center gap-3 font-bold">
              <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fff0cc]">{icon}</span>
              <span className="flex-1">{q}</span>
              <span aria-hidden className="text-xl text-clay transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2 pl-12 text-[15px] text-ink-soft">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

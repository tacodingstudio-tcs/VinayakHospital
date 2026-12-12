import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import VaccinationTracker from "@/components/VaccinationTracker";
import { vaccinationSchedule, optionalVaccines } from "@/content/vaccination";

export const metadata: Metadata = {
  title: "Child Vaccination Tracker",
  description: "Keep your child's vaccination information organized with the Vinayak Children & Maternity Hospital vaccination tracker.",
  alternates: { canonical: "/resources/vaccination-tracker" },
};

export default async function Page() {
  const schedule = vaccinationSchedule;
  return (
    <>
      <PageHero image="/img/child-checkup-2.jpeg" eyebrow="Child health" title={<>Every dose, <em className="text-clay">on record.</em></>} intro="Add your child's date of birth to see an approximate schedule and mark vaccines as given." />
      {schedule.length > 0 && <div className="wrap pb-5 sm:hidden"><a href="#tracker" className="btn btn-clay">Start tracking ↓</a></div>}
      <section className="wrap pb-8" aria-labelledby="vi-h">
        <h2 id="vi-h" className="display h-sec">Good to know about vaccination</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Why vaccinate", "Vaccines help protect your child from serious preventable illnesses, and following the schedule helps protect other children too."],
            ["Keep the vaccination card", "Ask for the card or record at every visit and bring it each time. It shows what was given and what is due next."],
            ["Before the visit", "Tell the doctor if your child is unwell, has had a reaction before, or has any allergies, so the doctor can advise on timing."],
            ["After the vaccine", "Mild soreness at the injection site, a low fever or fussiness for a day or two is common. Offer feeds and rest, and ask your doctor what is safe to give."],
            ["When to call the doctor", `Call us on ${"+91 90708 09010"} or come in if your child has a high fever, will not stop crying, is very sleepy or unusually weak, or you are worried for any reason.`],
            ["If a dose is missed", "Do not skip it. Talk to your pediatrician, who can tell you when to catch up. You usually do not need to restart the whole series."],
          ].map(([t, d]) => <div key={t} className="card p-4"><h3 className="display text-lg">{t}</h3><p className="mt-1 text-[15px] text-ink-soft">{d}</p></div>)}
        </div>
      </section>
      {schedule.length > 0 && (
        <section className="wrap pb-8" aria-labelledby="vg-h">
          <h2 id="vg-h" className="display h-sec">Important vaccines at a glance</h2>
          <p className="mt-1 max-w-2xl text-ink-soft">The schedule followed on the Vinayak Hospital vaccination card. Your doctor may adjust timing for your child, so always confirm at each visit.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {schedule.map((v) => (
              <div key={v.id} className="card p-4">
                <p className="folio text-clay">{v.timingLabel}</p>
                <ul className="mt-2 space-y-1.5">{(v.items ?? []).map((i) => <li key={i} className="flex gap-2 text-[15px]"><span className="text-clay" aria-hidden>&bull;</span><span className="font-bold">{i}</span></li>)}</ul>
              </div>
            ))}
            </div>
          <div className="card mt-3 p-4">
            <p className="folio text-clay">Optional vaccines</p>
            <ul className="mt-2 space-y-1.5">{optionalVaccines.map((o) => <li key={o.name} className="flex gap-2 text-[15px]"><span className="text-clay" aria-hidden>&bull;</span><span><span className="font-bold">{o.name}</span><span className="text-ink-soft"> &middot; {o.when}</span></span></li>)}</ul>
            <p className="mt-2 text-sm text-ink-soft">Ask the doctor whether these are right for your child.</p>
          </div>
        </section>
      )}
      {schedule.length ? <div id="tracker"><VaccinationTracker schedule={schedule} /></div> : <p className="wrap pb-8" role="alert">Schedule is temporarily unavailable.</p>}
    </>
  );
}

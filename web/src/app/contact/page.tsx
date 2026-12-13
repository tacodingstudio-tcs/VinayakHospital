import EmailLink from "@/components/EmailLink";
import type { Metadata } from "next";
import { Suspense } from "react";
import AppointmentForm from "@/components/AppointmentForm";
import BeforeVisit from "@/components/BeforeVisit";
import LazyMap from "@/components/LazyMap";
import PageHero from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Appointments & Contact",
  description: `Call to arrange a visit with our pediatrician or gynecologist in Kodinar: ${site.phone}. OPD ${site.opd}. Emergency 24/7.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      {/* First screen is the header and form only; the map starts below the fold. */}
      <div className="flex min-h-svh flex-col">
      <PageHero image="/img/reception.jpeg" eyebrow="Contact" title={<>Your family&rsquo;s care starts with <em className="text-clay">a conversation.</em></>} />
      <section className={`wrap grid flex-1 gap-5 pb-8 ${site.onlineBooking ? "lg:grid-cols-[1.3fr_0.7fr]" : "lg:items-start"}`}>
        {site.onlineBooking && (
          <div className="reveal card flex flex-col p-5 md:px-7 md:py-4 [@media(min-height:700px)]:md:py-7">
            <Suspense fallback={<div className="min-h-[320px]" aria-hidden />}><AppointmentForm /></Suspense>
          </div>
        )}
        <aside className="reveal card flex flex-col gap-4 p-5 md:px-7 md:py-4 [@media(min-height:700px)]:justify-evenly [@media(min-height:700px)]:md:py-7">
          <div>
            <p className="eyebrow">Call us</p>
            <a href={`tel:${site.tel}`} className="display mt-1 block text-3xl [@media(min-height:700px)]:text-4xl">{site.phone}</a>
            <a href={`tel:${site.tel}`} className="btn btn-clay mt-3">Call now</a>
          </div>
          <div><p className="eyebrow">Hours</p><p className="mt-2">OPD: {site.opd}</p><p>Emergency: {site.emergency}</p></div>
          <div><p className="eyebrow">Visit</p><address className="mt-2 not-italic">{site.address}</address></div>
          <div><p className="eyebrow">Email</p><EmailLink className="mt-2 block break-all underline underline-offset-4" /></div>
        </aside>
      </section>
      </div>
      <BeforeVisit />
      <section className="wrap pb-8">
        <div className="reveal card aspect-[16/9] overflow-hidden bg-cream-2 md:aspect-[21/7]">
          <LazyMap className="h-full w-full" />
        </div>
        <a href={site.map} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">Get directions <span aria-hidden>→</span></a>
      </section>
    </>
  );
}

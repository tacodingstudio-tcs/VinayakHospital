"use client";
import { useState } from "react";
import { site } from "@/content/site";

export default function ReviewForm() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [rating, setRating] = useState(0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!rating) return setState("error");
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      const res = await fetch(`${site.api}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: f.get("name"), city: f.get("city"), rating, reviewMessage: f.get("message"), website: f.get("website") }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done")
    return <p role="status" className="mx-auto mt-5 max-w-3xl rounded-[2rem] bg-[#dcf1ec] p-6 text-lg">Thank you. Your review has been received and will appear once our team has checked it.</p>;

  const box = "w-full border-0 border-b-2 border-dashed border-ink/20 bg-transparent px-1 py-2 text-ink transition-colors focus:border-solid focus:border-clay";

  return (
    <form onSubmit={submit} className="relative mx-auto mt-12 max-w-3xl rounded-[2rem] bg-white p-6 pt-12 text-left shadow-xl shadow-ink/5 md:px-10" aria-label="Share your experience">
      {/* the face reacts to the chosen stars */}
      <span key={rating} aria-hidden className="rface absolute -top-8 left-1/2 -ml-8 grid h-16 w-16 place-items-center rounded-full bg-[#fff0cc] text-4xl shadow-md">{["💬", "😟", "😕", "🙂", "😊", "🥰"][rating]}</span>
      <fieldset className="text-center">
        <legend className="sr-only">Rating</legend>
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} star${n > 1 ? "s" : ""}`} aria-pressed={rating === n} className={`text-4xl leading-none transition-transform hover:-translate-y-1 hover:rotate-12 ${n <= rating ? "text-[#f2a11d]" : "text-ink/15"}`}>★</button>
          ))}
        </div>
      </fieldset>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <input id="r-name" name="name" required maxLength={80} className={box} autoComplete="name" placeholder="Your name" aria-label="Your name" />
        <input id="r-city" name="city" maxLength={60} className={box} placeholder="City (optional)" aria-label="City (optional)" />
        <textarea id="r-msg" name="message" required rows={2} maxLength={800} className={`${box} resize-none sm:col-span-2`} placeholder="Tell us about your visit" aria-label="Your review" />
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="mt-4 flex flex-col items-center gap-2">
        <button className="btn btn-clay" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Submit review"}</button>
        {state === "error" && <p role="alert" className="text-sm text-clay-dark">{rating ? "Could not send. Please try again." : "Please choose a rating."}</p>}
      </div>
      <span aria-hidden className="absolute -bottom-3 left-14 h-6 w-6 rotate-45 rounded-sm bg-white" />
    </form>
  );
}

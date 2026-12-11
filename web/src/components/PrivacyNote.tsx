import Link from "next/link";
import EmailLink from "@/components/EmailLink";
import { site } from "@/content/site";

// Short notice beside a submit button. `children` says how that form's information is used; keep it true to what the API does.
export default function PrivacyNote({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-[13px] leading-relaxed text-ink-soft ${className}`}>
      <span aria-hidden>🔒 </span>{children} To ask about, correct or delete it, call <a href={`tel:${site.tel}`} className="whitespace-nowrap font-bold underline underline-offset-2">{site.phone}</a> or <EmailLink subject="Privacy request" className="font-bold underline underline-offset-2">email us</EmailLink>. <Link href="/privacy" className="font-bold underline underline-offset-2">Privacy policy</Link>
    </p>
  );
}

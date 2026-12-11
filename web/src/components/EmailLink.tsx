"use client";
import { site } from "@/content/site";

// Phones open their mail app via mailto. Desktops often have none configured, so open a Gmail draft there.
export default function EmailLink({ subject, className, children }: { subject?: string; className?: string; children?: React.ReactNode }) {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  function open(e: React.MouseEvent) {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    e.preventDefault();
    const su = subject ? `&su=${encodeURIComponent(subject)}` : "";
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}${su}`, "_blank", "noopener,noreferrer");
  }
  return <a href={`mailto:${site.email}${q}`} onClick={open} className={className}>{children ?? site.email}</a>;
}

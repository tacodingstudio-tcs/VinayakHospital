// The look each department borrows from its chapter of the home page story.
export const chapters: Record<string, { label: string; bg: string; text: string; art?: string; motif: string }> = {
  "pediatric-care": { label: "Childhood", bg: "bg-[#ffe4d8]", text: "text-[#a52f29]", art: "/img/care-4.png", motif: "🎈" },
  "gynecology-maternity-care": { label: "Pregnancy & birth", bg: "bg-[#ece8ff]", text: "text-[#4036a8]", art: "/img/care-1.png", motif: "🌸" },
  "diagnostics-emergency": { label: "Whenever you need us", bg: "bg-[#dcf1ec]", text: "text-[#14584a]", motif: "💚" },
};

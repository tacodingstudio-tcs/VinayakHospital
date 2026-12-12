import type { Vaccine } from "@/lib/content";

// Taken from the hospital's own vaccination card (photo supplied by the hospital, Dec 2026).
// One entry per visit. `items` lists what is due at that visit.
const v = (id: string, timingLabel: string, timingInDays: number, items: string[], note = ""): Vaccine => ({
  id, name: timingLabel, ageGroup: timingLabel, timingLabel, timingInDays, items, description: note,
});

export const vaccinationSchedule: Vaccine[] = [
  v("birth", "At birth", 0, ["BCG", "OPV", "Vitamin K + Hepatitis B (birth dose)"]),
  v("6w", "6 weeks", 42, ["DTwP 1 + OPV", "HIB 1 + Hepatitis B", "Rotavirus 1", "PCV 1", "IPV 1"]),
  v("10w", "10 weeks", 70, ["DTwP 2 + OPV 2", "HIB 2 + Hepatitis B 2", "Rotavirus 2", "PCV 2", "IPV 2"]),
  v("14w", "14 weeks", 98, ["DTwP 3 + OPV 3", "HIB 3 + Hepatitis B 3", "Rotavirus 3", "PCV 3", "IPV 3"]),
  v("6m", "6 months", 182, ["Influenza 1", "Typhoid conjugate vaccine"]),
  v("7m", "7 months", 213, ["Influenza 2 (then one dose every year)"]),
  v("9m", "9 months", 274, ["MMR 1 + Vitamin A + OPV"]),
  v("12m", "12 months", 365, ["Hepatitis A (dose 1)"]),
  v("15m", "15 months", 456, ["MMR 2", "Varicella (chickenpox) 1", "PCV booster"]),
  v("16-18m", "16 to 18 months", 487, ["DPT booster 1", "HIB booster 1", "IPV booster 1"]),
  v("18m", "18 months", 548, ["Hepatitis A (dose 2)"]),
  v("18-21m", "18 to 21 months", 577, ["Varicella (chickenpox) 2"]),
  v("2y", "2 years", 730, ["Typhoid conjugate booster"]),
  v("5y", "5 years", 1825, ["OPV", "DTwP / DTaP booster 2", "MMR 3"]),
  v("10y", "10 years", 3650, ["Tdap / Td booster", "HPV, 3 doses (cervical cancer protection, girls only)"]),
];

// Optional vaccines listed on the card.
export const optionalVaccines = [
  { name: "Japanese encephalitis", when: "2 doses: at 12 and 13 months" },
  { name: "Meningococcal", when: "2 doses: at 9 and 12 months" },
  { name: "Rabies (pre-exposure)", when: "3 doses: day 0, day 3 and day 21, from 2 years of age" },
];

import type { PoojaStep } from "@/types/pooja";

const defaultSteps: PoojaStep[] = [
  { title: "Sankalpam", description: "Stating the purpose of the pooja with the family's names, gotra and star." },
  { title: "Ganapathi Pooja", description: "Prayers to Lord Ganesha to remove obstacles." },
  { title: "Kalasa Sthapanam", description: "Installing and invoking the deity in the sacred kalasam." },
  { title: "Main Pooja / Homam", description: "The core ritual with mantras, offerings and oblations." },
  { title: "Aarti & Prasadam", description: "Aarti, blessings and distribution of prasadam." },
];

export const poojaSteps: Record<string, PoojaStep[]> = {
  "griha-pravesham": [
    { title: "Ganapathi Pooja & Punyahavachanam", description: "Purifying the house and removing obstacles." },
    { title: "Vastu Shanti", description: "Pacifying the Vastu Purusha and directional deities." },
    { title: "Navagraha Homam", description: "Offerings to the nine planets for harmony." },
    { title: "Gau Pooja & Entry", description: "Auspicious first entry, led by a cow where possible." },
    { title: "Milk Boiling", description: "Boiling milk till it overflows, symbolising abundance." },
    { title: "Aarti & Prasadam", description: "Final aarti and blessings for the family." },
  ],
  "satyanarayana-pooja": [
    { title: "Ganapathi Pooja", description: "Invocation of Lord Ganesha." },
    { title: "Navagraha & Kalasa Pooja", description: "Invoking planets and the sacred kalasam." },
    { title: "Satyanarayana Pooja", description: "Worship of Lord Satyanarayana with tulsi and flowers." },
    { title: "Katha Recitation", description: "Reading the five chapters of the Satyanarayana Katha." },
    { title: "Aarti & Prasadam", description: "Aarti and distribution of sheera prasadam." },
  ],
};

export const getPoojaSteps = (slug: string) => poojaSteps[slug] ?? defaultSteps;

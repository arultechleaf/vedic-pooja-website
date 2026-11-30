import type { PoojaCategory } from "@/types/pooja";

export const poojaCategories: PoojaCategory[] = [
  {
    slug: "birth-ceremonies",
    name: "Birth Ceremonies",
    description: "Welcome the newborn with blessings — Jatakarma, Namakarana and more.",
    image: "/assets/images/pexels-14855916.jpg",
  },
  {
    slug: "childhood-ceremonies",
    name: "Childhood Ceremonies",
    description: "Annaprashana, Ayush Homam, Aksharabhyasam and Upanayanam.",
    image: "/assets/images/pexels-34484946.jpg",
  },
  {
    slug: "marriage-ceremonies",
    name: "Marriage Ceremonies",
    description: "Nischayathartham, Vivaham and Shashtiabdapoorthi.",
    image: "/assets/images/pexels-37116934.jpg",
  },
  {
    slug: "home-poojas",
    name: "Home Poojas",
    description: "Griha Pravesham, Satyanarayana Pooja, Vastu Shanti and more.",
    image: "/assets/images/pexels-40971667.jpg",
  },
  {
    slug: "special-homams",
    name: "Special Homams",
    description: "Ganapathi, Navagraha, Sudarshana and Mrityunjaya Homams.",
    image: "/assets/images/pexels-33643802.jpg",
  },
  {
    slug: "death-ceremonies",
    name: "Death Ceremonies",
    description: "Antyeshti, 13th-day rites, Masikam and annual Shraddham.",
    image: "/assets/images/pexels-34069425.jpg",
  },
];

export const getCategory = (slug: string) => poojaCategories.find((c) => c.slug === slug);

import type { Pooja } from "@/types/pooja";

export const poojas: Pooja[] = [
  // Birth
  {
    slug: "namakarana",
    name: "Namakarana (Naming Ceremony)",
    categorySlug: "birth-ceremonies",
    shortDescription: "Formal naming of the newborn with Vedic blessings.",
    description:
      "Namakarana is performed on the 11th or 12th day after birth (or an auspicious later date). The child's name is whispered in the ear and the family seeks blessings for a long, healthy life.",
    duration: "1.5 – 2 hours",
    significance: ["Gives the child an auspicious identity", "Blessings for health and longevity", "Introduces the child to the family lineage"],
    image: "/assets/images/pexels-14855916.jpg",
    popular: true,
  },
  {
    slug: "punyahavachanam",
    name: "Punyahavachanam",
    categorySlug: "birth-ceremonies",
    shortDescription: "Purification ceremony for the home after childbirth.",
    description:
      "Punyahavachanam purifies the home and family after the birth of a child, invoking Varuna and sanctifying the space with mantras and holy water.",
    duration: "1 hour",
    significance: ["Purifies the home", "Removes ritual impurity (sutak)", "Prepares for further samskaras"],
    image: "/assets/images/pexels-36595224.jpg",
  },
  // Childhood
  {
    slug: "annaprashana",
    name: "Annaprashana (First Rice Feeding)",
    categorySlug: "childhood-ceremonies",
    shortDescription: "The baby's first solid food, offered with prayers.",
    description:
      "Annaprashana marks the child's first intake of solid food, usually in the 6th month. Prayers are offered for good digestion, nourishment and growth.",
    duration: "1.5 hours",
    significance: ["Blessing for healthy growth", "Marks an important milestone", "Gratitude to Annapurna Devi"],
    image: "/assets/images/pexels-40971269.jpg",
  },
  {
    slug: "ayush-homam",
    name: "Ayush Homam",
    categorySlug: "childhood-ceremonies",
    shortDescription: "Homam for longevity, performed on the first birthday.",
    description:
      "Ayush Homam invokes Ayur Devata for long life and good health. It is traditionally performed on the child's first birthday per the birth star.",
    duration: "2 – 3 hours",
    significance: ["Longevity and health", "Protection from illness", "Positive energy for the child"],
    image: "/assets/images/pexels-815580.jpg",
    popular: true,
  },
  {
    slug: "upanayanam",
    name: "Upanayanam (Sacred Thread)",
    categorySlug: "childhood-ceremonies",
    shortDescription: "Initiation into Vedic learning with the sacred thread.",
    description:
      "Upanayanam initiates the child into Vedic study. The yajnopavitam is worn and the Gayatri mantra is imparted by the father or guru.",
    duration: "Half day to full day",
    significance: ["Start of formal spiritual learning", "Initiation into Gayatri mantra", "Discipline and responsibility"],
    image: "/assets/images/pexels-17669464.jpg",
  },
  // Marriage
  {
    slug: "vivaham",
    name: "Vivaham (Vedic Wedding)",
    categorySlug: "marriage-ceremonies",
    shortDescription: "Complete traditional wedding rituals.",
    description:
      "A full Vedic wedding including Kashi Yatra, Kanyadanam, Mangalya Dharanam, Saptapadi and Homam, performed according to your family tradition.",
    duration: "Full day",
    significance: ["Sacred union of two families", "Seven vows of Saptapadi", "Blessings of Agni as witness"],
    image: "/assets/images/pexels-37116933.jpg",
    popular: true,
  },
  {
    slug: "shashtiabdapoorthi",
    name: "Shashtiabdapoorthi (60th Wedding)",
    categorySlug: "marriage-ceremonies",
    shortDescription: "Celebration of the husband's 60th birthday with homams.",
    description:
      "Performed when the husband completes 60 years, with Ugraratha Shanti homams and re-tying of the mangalyam, blessed by children and grandchildren.",
    duration: "Full day",
    significance: ["Gratitude for a full life cycle", "Health and longevity of the couple", "Family reunion and blessings"],
    image: "/assets/images/pexels-37116934.jpg",
  },
  // Home
  {
    slug: "griha-pravesham",
    name: "Griha Pravesham",
    categorySlug: "home-poojas",
    shortDescription: "Housewarming ceremony for a new home.",
    description:
      "Griha Pravesham includes Ganapathi Pooja, Vastu Shanti, Navagraha Homam and the auspicious first entry with milk boiling, bringing prosperity to the new home.",
    duration: "3 – 4 hours",
    significance: ["Removes vastu doshas", "Invites prosperity and peace", "Blessings for the family"],
    image: "/assets/images/pexels-40971667.jpg",
    popular: true,
  },
  {
    slug: "satyanarayana-pooja",
    name: "Satyanarayana Pooja",
    categorySlug: "home-poojas",
    shortDescription: "Pooja to Lord Vishnu for prosperity and wish fulfilment.",
    description:
      "Satyanarayana Pooja is performed on Purnima or any auspicious day with the recitation of the Satyanarayana Katha and offering of prasadam.",
    duration: "2 hours",
    significance: ["Fulfils wishes", "Brings peace and prosperity", "Thanksgiving for achievements"],
    image: "/assets/images/pexels-34484946.jpg",
    popular: true,
  },
  {
    slug: "vastu-shanti",
    name: "Vastu Shanti",
    categorySlug: "home-poojas",
    shortDescription: "Harmonise the energies of your home or office.",
    description:
      "Vastu Shanti pacifies the Vastu Purusha and directional deities to remove doshas from construction or layout.",
    duration: "2 – 3 hours",
    significance: ["Corrects vastu defects", "Positive energy flow", "Peace and health"],
    image: "/assets/images/pexels-39189948.jpg",
  },
  // Homams
  {
    slug: "ganapathi-homam",
    name: "Ganapathi Homam",
    categorySlug: "special-homams",
    shortDescription: "Remove obstacles before any new beginning.",
    description:
      "Ganapathi Homam invokes Lord Ganesha to remove obstacles and bring success before new ventures, business openings or important events.",
    duration: "1.5 – 2 hours",
    significance: ["Removes obstacles", "Success in new ventures", "Wisdom and clarity"],
    image: "/assets/images/pexels-28236465.jpg",
    popular: true,
  },
  {
    slug: "navagraha-homam",
    name: "Navagraha Homam",
    categorySlug: "special-homams",
    shortDescription: "Pacify the nine planets for harmony in life.",
    description:
      "Navagraha Homam offers oblations to the nine planetary deities to reduce malefic effects shown in the horoscope.",
    duration: "2 – 3 hours",
    significance: ["Reduces planetary doshas", "Health, wealth and harmony", "Career and family stability"],
    image: "/assets/images/pexels-815580.jpg",
  },
  {
    slug: "mrityunjaya-homam",
    name: "Maha Mrityunjaya Homam",
    categorySlug: "special-homams",
    shortDescription: "Homam to Lord Shiva for health and protection.",
    description:
      "Maha Mrityunjaya Homam is performed with the chanting of the Mrityunjaya mantra for recovery from illness, protection and longevity.",
    duration: "3 hours",
    significance: ["Healing and recovery", "Protection from danger", "Longevity"],
    image: "/assets/images/pexels-37701166.jpg",
  },
  // Death
  {
    slug: "antyeshti",
    name: "Antyeshti (Last Rites)",
    categorySlug: "death-ceremonies",
    shortDescription: "Final rites performed with dignity and care.",
    description:
      "We guide the family through the last rites and the following days' rituals according to your tradition, with compassion and clarity.",
    duration: "As required",
    significance: ["Peaceful journey of the departed soul", "Fulfils family dharma", "Support for the grieving family"],
    image: "/assets/images/pexels-34069425.jpg",
  },
  {
    slug: "shraddham",
    name: "Shraddham (Annual Ceremony)",
    categorySlug: "death-ceremonies",
    shortDescription: "Annual remembrance and offerings to ancestors.",
    description:
      "Shraddham is performed every year on the tithi of the ancestor's passing, offering pinda and tarpanam to the pitrus.",
    duration: "2 – 3 hours",
    significance: ["Honours ancestors", "Pitru blessings for the family", "Removes pitru dosha"],
    image: "/assets/images/pexels-36595224.jpg",
  },
];

export const getPooja = (slug: string) => poojas.find((p) => p.slug === slug);
export const getPoojasByCategory = (slug: string) => poojas.filter((p) => p.categorySlug === slug);
export const getPopularPoojas = () => poojas.filter((p) => p.popular);

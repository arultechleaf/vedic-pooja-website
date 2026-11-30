const commonMaterials = [
  "Turmeric powder & kumkum",
  "Sandalwood paste",
  "Flowers & garlands",
  "Betel leaves & betel nuts",
  "Bananas & seasonal fruits",
  "Coconuts (2–3)",
  "Camphor & agarbatti",
  "Ghee & sesame oil",
  "Brass lamp with wicks",
  "Raw rice (2 kg)",
];

const homamMaterials = [
  ...commonMaterials,
  "Homa kundam (priest can arrange)",
  "Samidhs (sacred twigs)",
  "Navadhanyam (nine grains)",
  "Cow ghee (1 kg)",
];

export const poojaMaterials: Record<string, string[]> = {
  "griha-pravesham": [...homamMaterials, "New vessel for milk boiling", "Milk (2 litres)", "Mango leaves"],
  "satyanarayana-pooja": [...commonMaterials, "Tulsi leaves", "Rava, sugar, ghee for sheera", "Panchamritam items"],
};

export const getPoojaMaterials = (slug: string, categorySlug: string) =>
  poojaMaterials[slug] ?? (categorySlug === "special-homams" ? homamMaterials : commonMaterials);

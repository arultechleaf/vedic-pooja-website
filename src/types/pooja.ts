export interface PoojaCategory {
  slug: string;
  name: string;
  description: string;
  image: string; // local path under /public
}

export interface Pooja {
  slug: string;
  name: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  duration: string;
  significance: string[];
  image: string; // local path under /public
  popular?: boolean;
}

export interface PoojaStep {
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  location: string;
  pooja: string;
  message: string;
}

export interface Priest {
  name: string;
  title: string;
  experienceYears: number;
  languages: string[];
  bio: string[];
  image: string;
}

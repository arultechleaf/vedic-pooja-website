// Edit these values with your friend's real details.
export const siteConfig = {
  name: "Sri Vedic Pooja Services",
  // Your live website address (used for the QR code). Leave "" to use the current browser address.
  siteUrl: "https://vedic-pooja-website.vercel.app",
  tagline: "Authentic Vedic rituals performed with devotion",
  description:
    "Traditional Vedic poojas, homams and samskaras performed by an experienced priest at your home or venue.",
  phone: "+91 8508637572",
  whatsappNumber: "918508637572", // country code + number, digits only
  email: "bookings@example.com",
  address: "Chennai, Tamil Nadu, India",
  // Exact place for Google Maps directions (full street address). Leave "" to use `address`.
  mapAddress: "",
  // Location used for daily sunrise / Rahu Kalam timings on the Calendar page (Chennai).
  timingsLocation: { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  serviceAreas: ["Chennai", "Kanchipuram", "Tiruvallur", "Chengalpattu"],
  workingHours: "Every day, 5:00 AM – 9:00 PM",
  logo: "/images/logo/logo.png",
  heroImage: "/assets/images/pexels-17669464.jpg",
  nav: [
    // `key` is the translation key in src/i18n/translations.ts
    { label: "Home", key: "home", href: "/" },
    { label: "Poojas", key: "poojas", href: "/poojas" },
    { label: "About", key: "about", href: "/about" },
    { label: "Calendar", key: "calendar", href: "/calendar" },
    { label: "Contact", key: "contact", href: "/contact" },
  ] as const,
};

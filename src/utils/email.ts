import { siteConfig } from "@/config/siteConfig";
import { getPooja } from "@/data/poojas";
import type { BookingDetails } from "@/types/booking";
import { buildBookingMessage } from "./whatsapp";

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function bookingMailtoLink(b: BookingDetails): string {
  const pooja = getPooja(b.poojaSlug)?.name ?? "Pooja";
  // Strip WhatsApp bold markers for email
  const body = buildBookingMessage(b).replace(/\*/g, "");
  return mailtoLink(`Booking Request: ${pooja} – ${b.name}`, body);
}

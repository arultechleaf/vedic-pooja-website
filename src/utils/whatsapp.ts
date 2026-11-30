import { siteConfig } from "@/config/siteConfig";
import { getPooja } from "@/data/poojas";
import type { BookingDetails } from "@/types/booking";
import { formatDate } from "./formatDate";

export function buildBookingMessage(b: BookingDetails): string {
  const pooja = getPooja(b.poojaSlug)?.name ?? b.poojaSlug;
  return [
    "🙏 *New Pooja Booking Request*",
    "",
    `*Pooja:* ${pooja}`,
    `*Date:* ${formatDate(b.date)}`,
    `*Preferred Time:* ${b.time || "Any auspicious time"}`,
    `*Name:* ${b.name}`,
    `*Phone:* ${b.phone}`,
    b.email ? `*Email:* ${b.email}` : "",
    `*Address:* ${b.address}`,
    b.notes ? `*Notes:* ${b.notes}` : "",
  ]
    .filter((line, i, arr) => line !== "" || arr[i - 1] !== "")
    .join("\n");
}

export function whatsappLink(text: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function bookingWhatsappLink(b: BookingDetails): string {
  return whatsappLink(buildBookingMessage(b));
}

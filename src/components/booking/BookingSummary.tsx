import type { BookingDetails } from "@/types/booking";
import { getPooja } from "@/data/poojas";
import { formatDate } from "@/utils/formatDate";

export default function BookingSummary({ booking }: { booking: BookingDetails }) {
  const pooja = getPooja(booking.poojaSlug);
  const rows: [string, string][] = [
    ["Pooja", pooja?.name ?? "—"],
    ["Duration", pooja?.duration ?? "—"],
    ["Date", booking.date ? formatDate(booking.date) : "—"],
    ["Time", booking.time || "Any auspicious time"],
    ["Name", booking.name || "—"],
    ["Phone", booking.phone || "—"],
    ["Address", booking.address || "—"],
  ];
  return (
    <aside className="card card-body summary">
      <h3>Booking Summary</h3>
      {!booking.poojaSlug && !booking.name && (
        <p className="muted">Fill in the form and your booking details will appear here.</p>
      )}
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="muted">Your request is sent directly to the priest via WhatsApp or email. You will receive a confirmation reply.</p>
    </aside>
  );
}

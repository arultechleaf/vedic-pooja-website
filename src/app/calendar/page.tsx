import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import MonthCalendar from "@/components/calendar/MonthCalendar";
import WhatsAppButton from "@/components/common/WhatsAppButton";

export const metadata: Metadata = { title: "Calendar" };

// Optional panchangam images in /public/calendar named like 2027-01-january.jpg (yyyy-mm at the start).
// Read at build time — no external links.
function getCalendarImages(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "calendar");
  if (!fs.existsSync(dir)) return {};
  const map: Record<string, string> = {};
  for (const f of fs.readdirSync(dir)) {
    const match = f.match(/^(\d{4})-(\d{2})/);
    if (match && /\.(jpe?g|png|webp|gif|avif)$/i.test(f)) map[`${match[1]}-${match[2]}`] = `/calendar/${f}`;
  }
  return map;
}

export default function CalendarPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Calendar</h1>
        <p className="section-sub">Use the arrows to move between months.</p>
        <MonthCalendar images={getCalendarImages()} />
        <div className="center mt">
          <p>Need a muhurtham date for your pooja?</p>
          <div className="btn-row center-row">
            <WhatsAppButton label="Ask for a Muhurtham" message="Namaste 🙏 Please suggest an auspicious date for my pooja." />
          </div>
        </div>
      </div>
    </section>
  );
}

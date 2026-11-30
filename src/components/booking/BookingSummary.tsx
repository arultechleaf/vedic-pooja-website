"use client";

import type { BookingDetails } from "@/types/booking";
import { getPooja } from "@/data/poojas";
import { useLang } from "@/i18n/LanguageProvider";
import type { UiKey } from "@/i18n/translations";

const TIME_KEYS: Record<string, UiKey> = {
  "Early Morning (5–8 AM)": "earlyMorning",
  "Morning (8–11 AM)": "morning",
  "Afternoon (12–3 PM)": "afternoon",
  "Evening (4–7 PM)": "evening",
};

export default function BookingSummary({ booking }: { booking: BookingDetails }) {
  const { t, tn, td, locale } = useLang();
  const pooja = getPooja(booking.poojaSlug);
  const date = booking.date
    ? new Date(booking.date + "T00:00:00").toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "—";
  const rows: [string, string][] = [
    [t("pooja"), pooja ? tn(pooja.slug, pooja.name) : "—"],
    [t("duration"), pooja ? td(pooja.duration) : "—"],
    [t("date"), date],
    [t("time"), booking.time ? t(TIME_KEYS[booking.time] ?? "anyTime") : t("anyTime")],
    [t("name"), booking.name || "—"],
    [t("phone"), booking.phone || "—"],
    [t("address"), booking.address || "—"],
  ];
  return (
    <aside className="card card-body summary">
      <h3>{t("summaryTitle")}</h3>
      {!booking.poojaSlug && !booking.name && <p className="muted">{t("summaryEmpty")}</p>}
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="muted">{t("summaryNote")}</p>
    </aside>
  );
}

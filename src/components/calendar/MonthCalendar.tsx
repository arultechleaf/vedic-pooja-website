"use client";

import { useEffect, useState } from "react";
import { getFestivalsForMonth, FESTIVAL_YEARS } from "@/data/festivals";
import LocalImage from "@/components/common/LocalImage";
import { getDayTimings } from "@/utils/panchang";
import { siteConfig } from "@/config/siteConfig";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface Props {
  // Optional panchangam images, keyed "yyyy-mm" (from files like public/calendar/2027-01-january.jpg)
  images: Record<string, string>;
}

export default function MonthCalendar({ images }: Props) {
  // Filled on the client so "today" is the visitor's real date, not the build date.
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const [selected, setSelected] = useState(1);

  useEffect(() => {
    const now = new Date();
    setToday(now);
    setView({ y: now.getFullYear(), m: now.getMonth() });
    setSelected(now.getDate());
  }, []);

  if (!view || !today) return <div className="cal-main"><div className="cal-box cal-loading" /></div>;

  const { y, m } = view;
  const first = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const isToday = (d: number) => d === today.getDate() && m === today.getMonth() && y === today.getFullYear();
  const move = (delta: number) => {
    const d = new Date(y, m + delta, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
    setSelected(d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear() ? today.getDate() : 1);
  };

  const monthFestivals = getFestivalsForMonth(y, m);
  const festivalOn = (d: number) => monthFestivals.find((f) => Number(f.date.slice(8)) === d);
  const image = images[`${y}-${String(m + 1).padStart(2, "0")}`];

  const loc = siteConfig.timingsLocation;
  const selDate = new Date(y, m, selected);
  const t = getDayTimings(selDate, loc.lat, loc.lng);
  const selFest = festivalOn(selected);

  return (
    <div className="cal-wrap">
      <div className="cal-main">
        <div className="cal-box">
          <div className="cal-head">
            <button className="cal-arrow" onClick={() => move(-1)} aria-label="Previous month">‹</button>
            <strong className="cal-title">{MONTHS[m]} {y}</strong>
            <button className="cal-arrow" onClick={() => move(1)} aria-label="Next month">›</button>
          </div>

          <div className="cal-grid">
            {DAYS.map((d) => <div key={d} className="cal-day-name">{d}</div>)}
            {cells.map((d, i) => {
              if (d === null) return <div key={`e${i}`} />;
              const fest = festivalOn(d);
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelected(d)}
                  className={`cal-cell ${fest ? "fest" : ""} ${isToday(d) ? "today" : ""} ${d === selected ? "selected" : ""}`}
                  aria-label={`${d} ${MONTHS[m]}${fest ? `, ${fest.name}` : ""}`}
                >
                  <span className="cal-num">{d}</span>
                  {fest && <span className="cal-fest-name">{fest.name.replace(/\s*\(.*\)/, "")}</span>}
                </button>
              );
            })}
          </div>
        </div>

        <aside className="day-panel">
          <div className="day-panel-head">
            <strong>{selDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</strong>
            <span>{selDate.toLocaleDateString("en-IN", { weekday: "long" })}{selFest ? ` · ${selFest.name}` : ""}</span>
          </div>
          <ul className="day-times">
            <li><span>Sunrise</span><b>{t.sunrise}</b></li>
            <li><span>Sunset</span><b>{t.sunset}</b></li>
            <li className="good"><span>Good Time</span><b>{t.abhijit ? `${t.abhijit.start} – ${t.abhijit.end}` : "Not on Wednesday"}</b></li>
            <li className="bad"><span>Rahu Kalam</span><b>{t.rahu.start} – {t.rahu.end}</b></li>
            <li className="bad"><span>Yamagandam</span><b>{t.yamagandam.start} – {t.yamagandam.end}</b></li>
            <li className="bad"><span>Kuligai</span><b>{t.kuligai.start} – {t.kuligai.end}</b></li>
          </ul>
          <p className="day-note">For exact muhurtham, please consult us.</p>
        </aside>
      </div>

      <div className="fest-section">
        <h3>Festivals in {MONTHS[m]} {y}</h3>
        {monthFestivals.length === 0 ? (
          <p className="muted">
            {FESTIVAL_YEARS.includes(y)
              ? "No major festivals listed this month."
              : `Festival dates are listed for ${FESTIVAL_YEARS[0]}–${FESTIVAL_YEARS[FESTIVAL_YEARS.length - 1]}. Contact us for ${y} dates.`}
          </p>
        ) : (
          <div className="fest-list">
            {monthFestivals.map((f) => {
              const date = new Date(f.date + "T00:00:00");
              return (
                <button key={f.date + f.name} type="button" className="fest-card" onClick={() => setSelected(date.getDate())}>
                  <LocalImage src={f.image} alt={f.name} className="fest-img" />
                  <span className="fest-text">
                  <span className="fest-date">
                    {date.toLocaleDateString("en-IN", { weekday: "long" })} {date.getDate()} {MONTHS[date.getMonth()].slice(0, 3)}
                  </span>
                  <strong>{f.name.replace(/\s*\(.*\)/, "")}</strong>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {image && (
        <a href={image} target="_blank" rel="noreferrer" className="cal-image-link">
          View {MONTHS[m]} {y} panchangam image
        </a>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { getFestivalsForMonth, FESTIVAL_YEARS, type Festival } from "@/data/festivals";
import LocalImage from "@/components/common/LocalImage";
import { getDayTimings } from "@/utils/panchang";
import { siteConfig } from "@/config/siteConfig";
import { useLang } from "@/i18n/LanguageProvider";
import { thoughtForDate } from "@/data/thoughts";

interface Props {
  // Optional panchangam images, keyed "yyyy-mm" (from files like public/calendar/2027-01-january.jpg)
  images: Record<string, string>;
}

export default function MonthCalendar({ images }: Props) {
  const { t, tn, locale, lang } = useLang();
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

  // Month / weekday names in the chosen language (1 Jan 2023 was a Sunday).
  const monthYear = new Date(y, m, 1).toLocaleDateString(locale, { month: "long", year: "numeric" });
  const dayNames = Array.from({ length: 7 }, (_, i) => new Date(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: "short" }));
  const festName = (f: Festival) => tn(f.name, f.name.replace(/\s*\(.*\)/, ""));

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
  const tm = getDayTimings(selDate, loc.lat, loc.lng);
  const selFest = festivalOn(selected);

  return (
    <div className="cal-wrap">
      <div className="thought">
        <span className="thought-om" aria-hidden="true">ॐ</span>
        <div>
          <span className="thought-label">
            {t("thoughtTitle")} · {selDate.toLocaleDateString(locale, { day: "numeric", month: "long" })}
          </span>
          <p className="thought-text">“{thoughtForDate(selDate)[lang]}”</p>
        </div>
      </div>

      <div className="cal-main">
        <div className="cal-box">
          <div className="cal-head">
            <button className="cal-arrow" onClick={() => move(-1)} aria-label="Previous month">‹</button>
            <strong className="cal-title">{monthYear}</strong>
            <button className="cal-arrow" onClick={() => move(1)} aria-label="Next month">›</button>
          </div>

          <div className="cal-grid">
            {dayNames.map((d) => <div key={d} className="cal-day-name">{d}</div>)}
            {cells.map((d, i) => {
              if (d === null) return <div key={`e${i}`} />;
              const fest = festivalOn(d);
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelected(d)}
                  className={`cal-cell ${fest ? "fest" : ""} ${isToday(d) ? "today" : ""} ${d === selected ? "selected" : ""}`}
                  aria-label={`${d}${fest ? `, ${festName(fest)}` : ""}`}
                >
                  <span className="cal-num">{d}</span>
                  {fest && (
                    <span className="cal-fest">
                      <LocalImage src={fest.image} alt={festName(fest)} className="cal-fest-img" />
                      <span className="cal-fest-name">{festName(fest)}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <aside className="day-panel">
          <div className="day-panel-head">
            <strong>{selDate.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}</strong>
            <span>{selDate.toLocaleDateString(locale, { weekday: "long" })}{selFest ? ` · ${festName(selFest)}` : ""}</span>
          </div>
          <ul className="day-times">
            <li><span>{t("sunrise")}</span><b>{tm.sunrise}</b></li>
            <li><span>{t("sunset")}</span><b>{tm.sunset}</b></li>
            <li className="good"><span>{t("goodTime")}</span><b>{tm.abhijit ? `${tm.abhijit.start} – ${tm.abhijit.end}` : t("notWed")}</b></li>
            <li className="bad"><span>{t("rahu")}</span><b>{tm.rahu.start} – {tm.rahu.end}</b></li>
            <li className="bad"><span>{t("yama")}</span><b>{tm.yamagandam.start} – {tm.yamagandam.end}</b></li>
            <li className="bad"><span>{t("kuligai")}</span><b>{tm.kuligai.start} – {tm.kuligai.end}</b></li>
          </ul>
          <p className="day-note">{t("consult")}</p>
        </aside>
      </div>

      <div className="fest-section">
        <h3>{t("festivalsIn", { month: monthYear })}</h3>
        {monthFestivals.length === 0 ? (
          <p className="muted">
            {FESTIVAL_YEARS.includes(y)
              ? t("noFest")
              : t("festRange", { from: FESTIVAL_YEARS[0], to: FESTIVAL_YEARS[FESTIVAL_YEARS.length - 1], year: y })}
          </p>
        ) : (
          <div className="fest-list">
            {monthFestivals.map((f) => {
              const date = new Date(f.date + "T00:00:00");
              return (
                <button key={f.date + f.name} type="button" className="fest-card" onClick={() => setSelected(date.getDate())}>
                  <LocalImage src={f.image} alt={festName(f)} className="fest-img" />
                  <span className="fest-text">
                    <span className="fest-date">{date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "short" })}</span>
                    <strong>{festName(f)}</strong>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {image && (
        <a href={image} target="_blank" rel="noreferrer" className="cal-image-link">
          {monthYear} — panchangam
        </a>
      )}
    </div>
  );
}

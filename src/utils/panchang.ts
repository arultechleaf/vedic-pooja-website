// Daily timings (Rahu Kalam, Yamagandam, Kuligai, Abhijit) calculated from local sunrise/sunset.
// Uses the standard method: daytime is split into 8 equal parts; the weekday decides which part.

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const norm = (v: number, max: number) => ((v % max) + max) % max;

/** Sunrise or sunset as hours in local time (e.g. 6.25 = 6:15). Almanac algorithm, accurate to ~1–2 min. */
function sunTime(date: Date, lat: number, lng: number, tz: number, rising: boolean): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const N = Math.floor((date.getTime() - start.getTime()) / 86400000);
  const lngHour = lng / 15;
  const t = N + ((rising ? 6 : 18) - lngHour) / 24;
  const M = 0.9856 * t - 3.289;
  const L = norm(M + 1.916 * Math.sin(rad(M)) + 0.02 * Math.sin(rad(2 * M)) + 282.634, 360);
  let RA = norm(deg(Math.atan(0.91764 * Math.tan(rad(L)))), 360);
  RA = (RA + (Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90)) / 15;
  const sinDec = 0.39782 * Math.sin(rad(L));
  const cosDec = Math.cos(Math.asin(sinDec));
  const cosH = (Math.cos(rad(90.833)) - sinDec * Math.sin(rad(lat))) / (cosDec * Math.cos(rad(lat)));
  const H = (rising ? 360 - deg(Math.acos(cosH)) : deg(Math.acos(cosH))) / 15;
  const T = H + RA - 0.06571 * t - 6.622;
  return norm(T - lngHour + tz, 24);
}

// 1-based part of the day (of 8) for each weekday, Sunday first.
const RAHU = [8, 2, 7, 5, 6, 4, 3];
const YAMA = [5, 4, 3, 2, 1, 7, 6];
const KULIGAI = [7, 6, 5, 4, 3, 2, 1];

export function fmtTime(h: number): string {
  const total = Math.round(h * 60);
  const hh = Math.floor(total / 60) % 24;
  const mm = total % 60;
  const ampm = hh >= 12 ? "PM" : "AM";
  return `${hh % 12 || 12}:${String(mm).padStart(2, "0")} ${ampm}`;
}

export interface TimeRange { start: string; end: string }

export interface DayTimings {
  sunrise: string;
  sunset: string;
  rahu: TimeRange;
  yamagandam: TimeRange;
  kuligai: TimeRange;
  abhijit: TimeRange | null; // not observed on Wednesdays
}

export function getDayTimings(date: Date, lat: number, lng: number, tz = 5.5): DayTimings {
  const rise = sunTime(date, lat, lng, tz, true);
  const set = sunTime(date, lat, lng, tz, false);
  const part = (set - rise) / 8;
  const range = (n: number): TimeRange => ({ start: fmtTime(rise + (n - 1) * part), end: fmtTime(rise + n * part) });
  const wd = date.getDay();
  const noon = (rise + set) / 2;
  const muhurta = (set - rise) / 15;
  return {
    sunrise: fmtTime(rise),
    sunset: fmtTime(set),
    rahu: range(RAHU[wd]),
    yamagandam: range(YAMA[wd]),
    kuligai: range(KULIGAI[wd]),
    abhijit: wd === 3 ? null : { start: fmtTime(noon - muhurta / 2), end: fmtTime(noon + muhurta / 2) },
  };
}

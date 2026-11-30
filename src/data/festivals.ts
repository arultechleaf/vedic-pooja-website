export interface Festival {
  date: string; // yyyy-mm-dd
  name: string;
  image: string; // local path under /public
}

const DIYA = "/assets/images/pexels-815580.jpg";
const DIYA_FLOWERS = "/assets/images/pexels-40971667.jpg";
const KALASAM = "/assets/images/pexels-17669464.jpg";
const CLAY_KALASAM = "/assets/images/pexels-34484946.jpg";
const GANESHA = "/assets/images/pexels-28236465.jpg";
const SHIVLING = "/assets/images/pexels-37701166.jpg";
const SARASWATI = "/assets/images/pexels-35878810.jpg";
const DURGA = "/assets/images/pexels-34040205.jpg";
const THALI = "/assets/images/pexels-14855916.jpg";
const OFFERINGS = "/assets/images/pexels-40971269.jpg";
const ALTAR = "/assets/images/pexels-37116934.jpg";
const LAMP = "/assets/images/pexels-34069425.jpg";

// Dates checked against thirukanitham.com, nammacalendar.com and calendar.tamildot.com (Nov 2026).
// Lines marked "check" differ by one day between almanacs (Drik vs Vakya) — confirm with your panchangam.
export const festivals: Festival[] = [
  // ---- 2026 ----
  { date: "2026-01-14", name: "Bhogi", image: OFFERINGS },
  { date: "2026-01-15", name: "Thai Pongal", image: KALASAM },
  { date: "2026-01-16", name: "Mattu Pongal", image: CLAY_KALASAM },
  { date: "2026-02-01", name: "Thaipusam", image: LAMP },
  { date: "2026-02-15", name: "Maha Shivaratri", image: SHIVLING },
  { date: "2026-03-27", name: "Ram Navami", image: ALTAR },
  { date: "2026-04-14", name: "Tamil New Year (Puthandu)", image: THALI },
  { date: "2026-04-20", name: "Akshaya Tritiya", image: OFFERINGS },
  { date: "2026-05-01", name: "Chitra Pournami", image: DIYA_FLOWERS },
  { date: "2026-05-30", name: "Vaikasi Visakam", image: LAMP },
  { date: "2026-08-03", name: "Aadi Perukku", image: CLAY_KALASAM },
  { date: "2026-08-21", name: "Varalakshmi Vratham", image: THALI },
  { date: "2026-08-27", name: "Avani Avittam", image: KALASAM },
  { date: "2026-09-04", name: "Krishna Jayanthi", image: ALTAR },
  { date: "2026-09-14", name: "Vinayagar Chaturthi", image: GANESHA },
  { date: "2026-10-10", name: "Mahalaya Amavasai", image: LAMP },
  { date: "2026-10-11", name: "Navaratri begins", image: DURGA },
  { date: "2026-10-19", name: "Saraswati / Ayudha Pooja", image: SARASWATI },
  { date: "2026-10-20", name: "Vijayadasami", image: DURGA },
  { date: "2026-11-08", name: "Deepavali", image: DIYA },
  { date: "2026-11-15", name: "Skanda Sashti (Soorasamharam)", image: LAMP },
  { date: "2026-11-24", name: "Karthigai Deepam", image: DIYA },
  { date: "2026-12-20", name: "Vaikunta Ekadasi", image: LAMP },
  { date: "2027-01-14", name: "Bhogi", image: OFFERINGS },
  { date: "2027-01-15", name: "Thai Pongal", image: KALASAM },
  { date: "2027-01-16", name: "Mattu Pongal", image: CLAY_KALASAM },
  { date: "2027-01-22", name: "Thaipusam", image: LAMP },
  { date: "2027-03-06", name: "Maha Shivaratri", image: SHIVLING },
  { date: "2027-04-14", name: "Tamil New Year (Puthandu)", image: THALI },
  { date: "2027-04-15", name: "Ram Navami", image: ALTAR },
  { date: "2027-04-20", name: "Chitra Pournami", image: DIYA_FLOWERS },
  { date: "2027-05-09", name: "Akshaya Tritiya", image: OFFERINGS },
  { date: "2027-05-20", name: "Vaikasi Visakam", image: LAMP },
  { date: "2027-08-03", name: "Aadi Perukku", image: CLAY_KALASAM },
  { date: "2027-08-13", name: "Varalakshmi Vratham", image: THALI },
  { date: "2027-08-17", name: "Avani Avittam", image: KALASAM }, // check: some almanacs 08-16
  { date: "2027-08-24", name: "Krishna Jayanthi", image: ALTAR }, // check: some almanacs 08-25
  { date: "2027-09-04", name: "Vinayagar Chaturthi", image: GANESHA },
  { date: "2027-09-29", name: "Mahalaya Amavasai", image: LAMP }, // check: some almanacs 09-30
  { date: "2027-09-30", name: "Navaratri begins", image: DURGA },
  { date: "2027-10-08", name: "Saraswati / Ayudha Pooja", image: SARASWATI },
  { date: "2027-10-09", name: "Vijayadasami", image: DURGA },
  { date: "2027-10-28", name: "Deepavali", image: DIYA },
  { date: "2027-11-04", name: "Skanda Sashti (Soorasamharam)", image: LAMP },
  { date: "2027-12-11", name: "Karthigai Deepam", image: DIYA }, // check: some almanacs 12-12
  // ---- 2028 ----
  { date: "2028-01-08", name: "Vaikunta Ekadasi", image: LAMP },
  { date: "2028-01-14", name: "Bhogi", image: OFFERINGS },
  { date: "2028-01-15", name: "Thai Pongal", image: KALASAM },
  { date: "2028-01-16", name: "Mattu Pongal", image: CLAY_KALASAM },
  { date: "2028-02-09", name: "Thaipusam", image: LAMP },
  { date: "2028-02-23", name: "Maha Shivaratri", image: SHIVLING },
  { date: "2028-04-03", name: "Ram Navami", image: ALTAR }, // check: some almanacs 04-04
  { date: "2028-04-14", name: "Tamil New Year (Puthandu)", image: THALI },
  { date: "2028-04-27", name: "Akshaya Tritiya", image: OFFERINGS },
  { date: "2028-05-08", name: "Chitra Pournami", image: DIYA_FLOWERS },
  { date: "2028-06-05", name: "Vaikasi Visakam", image: LAMP },
  { date: "2028-08-03", name: "Aadi Perukku", image: CLAY_KALASAM },
  { date: "2028-08-04", name: "Varalakshmi Vratham", image: THALI },
  { date: "2028-08-05", name: "Avani Avittam", image: KALASAM }, // check: one source only
  { date: "2028-08-13", name: "Krishna Jayanthi", image: ALTAR },
  { date: "2028-08-23", name: "Vinayagar Chaturthi", image: GANESHA },
  { date: "2028-09-18", name: "Mahalaya Amavasai", image: LAMP },
  { date: "2028-09-19", name: "Navaratri begins", image: DURGA },
  { date: "2028-09-27", name: "Saraswati / Ayudha Pooja", image: SARASWATI }, // check: some almanacs 09-26
  { date: "2028-09-28", name: "Vijayadasami", image: DURGA }, // check: some almanacs 09-27
  { date: "2028-10-17", name: "Deepavali", image: DIYA },
  { date: "2028-10-23", name: "Skanda Sashti (Soorasamharam)", image: LAMP },
  { date: "2028-12-01", name: "Karthigai Deepam", image: DIYA },
  { date: "2028-12-27", name: "Vaikunta Ekadasi", image: LAMP }, // check: one source only
];

// Years that have festival data — the calendar shows a note outside this range.
export const FESTIVAL_YEARS = [2026, 2027, 2028];

export const getFestivalsForMonth = (y: number, m: number) => {
  const prefix = `${y}-${String(m + 1).padStart(2, "0")}-`;
  return festivals.filter((f) => f.date.startsWith(prefix));
};

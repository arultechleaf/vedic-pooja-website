import Link from "next/link";
import { getPopularPoojas } from "@/data/poojas";
import LocalImage from "@/components/common/LocalImage";
import { T, TDuration, TName } from "@/i18n/LanguageProvider";

export default function PopularPoojas() {
  const items = getPopularPoojas();
  // The list is rendered twice so the scrolling row loops without a gap.
  const loop = [...items, ...items];

  return (
    <section className="section section-alt">
      <div className="container">
        <h2 className="section-title"><T k="popularTitle" /></h2>
        <p className="section-sub"><T k="popularSub" /></p>
      </div>

      <div className="ticker" aria-label="Popular poojas">
        <div className="ticker-track">
          {loop.map((p, i) => (
            <div key={`${p.slug}-${i}`} className="ticker-card" aria-hidden={i >= items.length ? true : undefined}>
              <div className="ticker-top">
                <LocalImage src={p.image} alt={p.name} className="ticker-img" />
                <div className="ticker-name">
                  <strong><TName id={p.slug} fallback={p.name} /></strong>
                  <span>⏱ <TDuration value={p.duration} /></span>
                </div>
              </div>
              <p className="ticker-desc">{p.shortDescription}</p>
              <div className="ticker-actions">
                <Link href={`/poojas/${p.slug}`} className="ticker-chip" tabIndex={i >= items.length ? -1 : undefined}>
                  <T k="details" />
                </Link>
                <Link href={`/booking?pooja=${p.slug}`} className="btn btn-primary btn-sm" tabIndex={i >= items.length ? -1 : undefined}>
                  <T k="book" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container center mt">
        <Link href="/poojas" className="btn btn-outline"><T k="viewAll" /></Link>
      </div>
    </section>
  );
}

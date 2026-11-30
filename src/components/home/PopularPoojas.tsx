import Link from "next/link";
import { getPopularPoojas } from "@/data/poojas";
import PoojaCard from "@/components/pooja/PoojaCard";
import { T } from "@/i18n/LanguageProvider";

export default function PopularPoojas() {
  return (
    <section className="section section-alt">
      <div className="container">
        <h2 className="section-title"><T k="popularTitle" /></h2>
        <p className="section-sub"><T k="popularSub" /></p>
        <div className="grid grid-3">
          {getPopularPoojas().map((p) => (
            <PoojaCard key={p.slug} pooja={p} />
          ))}
        </div>
        <div className="center mt">
          <Link href="/poojas" className="btn btn-outline"><T k="viewAll" /></Link>
        </div>
      </div>
    </section>
  );
}

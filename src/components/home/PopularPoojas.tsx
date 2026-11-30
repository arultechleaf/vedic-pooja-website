import Link from "next/link";
import { getPopularPoojas } from "@/data/poojas";
import PoojaCard from "@/components/pooja/PoojaCard";

export default function PopularPoojas() {
  return (
    <section className="section section-alt">
      <div className="container">
        <h2 className="section-title">Popular Poojas</h2>
        <p className="section-sub">Most requested by families</p>
        <div className="grid grid-3">
          {getPopularPoojas().map((p) => (
            <PoojaCard key={p.slug} pooja={p} />
          ))}
        </div>
        <div className="center mt">
          <Link href="/poojas" className="btn btn-outline">View All Poojas</Link>
        </div>
      </div>
    </section>
  );
}

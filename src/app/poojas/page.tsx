import type { Metadata } from "next";
import Link from "next/link";
import { poojaCategories } from "@/data/poojaCategories";
import { getPoojasByCategory } from "@/data/poojas";
import PoojaCard from "@/components/pooja/PoojaCard";

export const metadata: Metadata = { title: "All Poojas" };

export default function PoojasPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Our Poojas & Homams</h1>
        <div className="chip-row">
          {poojaCategories.map((c) => (
            <Link key={c.slug} href={`#${c.slug}`} className="tag">{c.name}</Link>
          ))}
        </div>
        {poojaCategories.map((c) => (
          <div key={c.slug} id={c.slug} className="category-block">
            <h2>{c.name}</h2>
            <p className="muted">{c.description}</p>
            <div className="grid grid-3">
              {getPoojasByCategory(c.slug).map((p) => <PoojaCard key={p.slug} pooja={p} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

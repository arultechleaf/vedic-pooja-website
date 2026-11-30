import Link from "next/link";
import { poojaCategories } from "@/data/poojaCategories";
import LocalImage from "@/components/common/LocalImage";
import { T, TName } from "@/i18n/LanguageProvider";

// Categories hidden from the home page cards. Remove a slug to show it again.
const HIDDEN_CATEGORIES = ["death-ceremonies"];

export default function PoojaCategories() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title"><T k="categoriesTitle" /></h2>
        <p className="section-sub"><T k="categoriesSub" /></p>
        <div className="grid grid-3">
          {poojaCategories
            .filter((c) => !HIDDEN_CATEGORIES.includes(c.slug))
            .map((c) => (
              <Link key={c.slug} href={`/poojas/category/${c.slug}`} className="card card-link">
                <LocalImage src={c.image} alt={c.name} className="card-img" />
                <div className="card-body">
                  <h3><TName id={c.slug} fallback={c.name} /></h3>
                  <p>{c.description}</p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}

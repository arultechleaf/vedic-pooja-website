import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategory, poojaCategories } from "@/data/poojaCategories";
import { getPoojasByCategory } from "@/data/poojas";
import PoojaCard from "@/components/pooja/PoojaCard";
import { TName } from "@/i18n/LanguageProvider";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return poojaCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return category ? { title: category.name, description: category.description } : {};
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const items = getPoojasByCategory(category.slug);

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title"><TName id={category.slug} fallback={category.name} /></h1>
        <p className="section-sub">{category.description}</p>
        <div className="grid grid-3">
          {items.map((p) => <PoojaCard key={p.slug} pooja={p} />)}
        </div>
      </div>
    </section>
  );
}

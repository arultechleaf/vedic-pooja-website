import Link from "next/link";
import type { Pooja } from "@/types/pooja";
import { getCategory } from "@/data/poojaCategories";
import LocalImage from "@/components/common/LocalImage";
import WhatsAppButton from "@/components/common/WhatsAppButton";

export default function PoojaDetails({ pooja }: { pooja: Pooja }) {
  const category = getCategory(pooja.categorySlug);
  return (
    <div className="details">
      <LocalImage src={pooja.image} alt={pooja.name} className="details-img" />
      <div>
        {category && (
          <Link href={`/poojas/category/${category.slug}`} className="tag">{category.name}</Link>
        )}
        <h1>{pooja.name}</h1>
        <p>{pooja.description}</p>
        <p><strong>Duration:</strong> {pooja.duration}</p>
        <h3>Significance</h3>
        <ul className="check-list">
          {pooja.significance.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <div className="btn-row">
          <Link href={`/booking?pooja=${pooja.slug}`} className="btn btn-primary">Book This Pooja</Link>
          <WhatsAppButton label="Ask on WhatsApp" message={`Namaste 🙏 I would like details about ${pooja.name}.`} />
        </div>
      </div>
    </div>
  );
}

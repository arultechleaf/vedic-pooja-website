import Link from "next/link";
import type { Pooja } from "@/types/pooja";
import LocalImage from "@/components/common/LocalImage";

export default function PoojaCard({ pooja }: { pooja: Pooja }) {
  return (
    <div className="card">
      <LocalImage src={pooja.image} alt={pooja.name} className="card-img" />
      <div className="card-body">
        <h3>{pooja.name}</h3>
        <p>{pooja.shortDescription}</p>
        <p className="muted">⏱ {pooja.duration}</p>
        <div className="btn-row">
          <Link href={`/poojas/${pooja.slug}`} className="btn btn-outline btn-sm">Details</Link>
          <Link href={`/booking?pooja=${pooja.slug}`} className="btn btn-primary btn-sm">Book</Link>
        </div>
      </div>
    </div>
  );
}

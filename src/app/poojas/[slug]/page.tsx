import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPooja, poojas } from "@/data/poojas";
import { getPoojaSteps } from "@/data/poojaSteps";
import { getPoojaMaterials } from "@/data/poojaMaterials";
import PoojaDetails from "@/components/pooja/PoojaDetails";
import PoojaSteps from "@/components/pooja/PoojaSteps";
import PoojaMaterials from "@/components/pooja/PoojaMaterials";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return poojas.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pooja = getPooja((await params).slug);
  return pooja ? { title: pooja.name, description: pooja.shortDescription } : {};
}

export default async function PoojaPage({ params }: Props) {
  const pooja = getPooja((await params).slug);
  if (!pooja) notFound();

  return (
    <section className="section">
      <div className="container">
        <PoojaDetails pooja={pooja} />
        <div className="grid grid-2 mt">
          <PoojaSteps steps={getPoojaSteps(pooja.slug)} />
          <PoojaMaterials materials={getPoojaMaterials(pooja.slug, pooja.categorySlug)} />
        </div>
      </div>
    </section>
  );
}

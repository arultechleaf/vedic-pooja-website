import { T } from "@/i18n/LanguageProvider";

export default function PoojaMaterials({ materials }: { materials: string[] }) {
  return (
    <div className="card card-body">
      <h2><T k="materials" /></h2>
      <ul className="check-list two-col">
        {materials.map((m) => <li key={m}>{m}</li>)}
      </ul>
      <p className="muted"><T k="materialsNote" /></p>
    </div>
  );
}

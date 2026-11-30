export default function PoojaMaterials({ materials }: { materials: string[] }) {
  return (
    <div className="card card-body">
      <h2>Pooja Samagri (Materials)</h2>
      <ul className="check-list two-col">
        {materials.map((m) => <li key={m}>{m}</li>)}
      </ul>
      <p className="muted">The complete list will be shared on WhatsApp after booking. Samagri can also be arranged on request.</p>
    </div>
  );
}

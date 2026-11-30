import type { PoojaStep } from "@/types/pooja";

export default function PoojaSteps({ steps }: { steps: PoojaStep[] }) {
  return (
    <div className="card card-body">
      <h2>Ritual Steps</h2>
      <ol className="steps">
        {steps.map((s) => (
          <li key={s.title}>
            <strong>{s.title}</strong>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

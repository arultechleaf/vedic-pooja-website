import type { PoojaStep } from "@/types/pooja";
import { T } from "@/i18n/LanguageProvider";

export default function PoojaSteps({ steps }: { steps: PoojaStep[] }) {
  return (
    <div className="card card-body">
      <h2><T k="ritualSteps" /></h2>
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

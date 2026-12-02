import { useState } from "react";

const steps = [
  {
    label: "Score offline",
    connection: "Offline",
    phone: "40–15",
    spectator: "30–15",
    description: "The scorer records a point for the first player. The phone updates to 40–15. Spectators still see the last synced score.",
  },
  {
    label: "Correct the point",
    connection: "Offline",
    phone: "30–30",
    spectator: "30–15",
    description: "The scorer undoes the last point and awards it to the second player. Replaying the corrected point history updates the phone to 30–30.",
  },
  {
    label: "Reconnect",
    connection: "Connected",
    phone: "30–30",
    spectator: "30–30",
    description: "The phone comes back online and syncs. The corrected score is now visible to spectators.",
  },
] as const;

export function ScoreReplay() {
  const [step, setStep] = useState<(typeof steps)[number]>(steps[0]);

  return (
    <section className="score-example" aria-labelledby="score-example-heading">
      <h2 id="score-example-heading">What happens to the score?</h2>
      <p>This example shows a correction during an offline tennis game.</p>
      <div className="score-steps" role="group" aria-label="Scoring scenario steps">
        {steps.map((item) => (
          <button key={item.label} type="button" aria-pressed={step === item} onClick={() => setStep(item)}>
            {item.label}
          </button>
        ))}
      </div>
      <div role="status">
        <dl className="score-readings">
          <div>
            <dt>On the phone · {step.connection}</dt>
            <dd>{step.phone}</dd>
          </div>
          <div>
            <dt>Spectator scorecard</dt>
            <dd>{step.spectator}</dd>
          </div>
        </dl>
        <p>{step.description}</p>
      </div>
    </section>
  );
}

/** A row of steps joined by arrows, used as a simple architecture diagram. */
export default function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol className="flow" aria-label={label} style={{ listStyle: "none", padding: 0 }}>
      {steps.map((s, i) => (
        <li key={s} style={{ display: "contents" }}>
          <span>{s}</span>
          {i < steps.length - 1 && <b aria-hidden="true">→</b>}
        </li>
      ))}
    </ol>
  );
}

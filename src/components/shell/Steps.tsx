const ACCENTS = ["text-accent-soft", "text-accent-2-soft", "text-fg-muted"] as const;

export default function Steps({
  eyebrow = "How it works",
  steps,
}: {
  eyebrow?: string;
  steps: readonly { title: string; description: string }[];
}) {
  return (
    <section className="mt-16">
      <h2 className="font-display mb-6 text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
        {eyebrow}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title} className="tt-card flex h-full flex-col gap-3 p-6">
            <span
              className={`font-display text-3xl font-black ${ACCENTS[i % ACCENTS.length]}`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-base font-bold text-fg">{step.title}</h3>
            <p className="text-sm leading-relaxed text-fg-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

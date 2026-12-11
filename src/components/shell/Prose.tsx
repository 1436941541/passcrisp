import type { ReactNode } from "react";

export default function Prose({
  eyebrow = "Deep dive",
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-16">
      <h2 className="font-display mb-6 text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
        {eyebrow}
      </h2>
      <div className="tt-card p-6 sm:p-10">
        <h3 className="font-display text-xl font-bold text-fg">{title}</h3>
        <div className="prose-shell mt-5 space-y-5 text-sm leading-relaxed text-fg-muted sm:text-base">
          {children}
        </div>
      </div>
    </section>
  );
}

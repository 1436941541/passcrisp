export default function CompareTable({
  eyebrow = "Comparison",
  featureLabel = "Feature",
  title,
  ourLabel,
  altLabel,
  rows,
}: {
  eyebrow?: string;
  featureLabel?: string;
  title: string;
  ourLabel: string;
  altLabel: string;
  rows: readonly { feature: string; ours: string; alt: string }[];
}) {
  return (
    <section className="mt-16">
      <h2 className="font-display mb-6 text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
        {eyebrow}
      </h2>
      <div className="tt-card overflow-hidden">
        <h3 className="px-6 pt-6 text-lg font-bold text-fg sm:px-8 sm:pt-8">{title}</h3>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[color:var(--border-hairline)] text-fg-muted">
                <th className="px-6 py-3 font-medium sm:px-8">{featureLabel}</th>
                <th className="px-4 py-3 font-medium text-accent-soft">{ourLabel}</th>
                <th className="px-4 py-3 pr-6 font-medium sm:pr-8">{altLabel}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature} className="border-b border-[color:var(--border-hairline)] last:border-0">
                  <td className="px-6 py-3 font-medium text-fg sm:px-8">{row.feature}</td>
                  <td className="px-4 py-3 text-fg-muted">{row.ours}</td>
                  <td className="px-4 py-3 pr-6 text-fg-muted sm:pr-8">{row.alt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

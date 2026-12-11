// FAQPage schema：字段必须和可见内容完全一致（seo-site-dev 规范）——
// 这里直接从渲染用的同一份 items 生成 JSON-LD，不会出现"schema 写一套、页面显示另一套"。
export default function Faq({
  eyebrow = "FAQ",
  items,
}: {
  eyebrow?: string;
  items: readonly { q: string; a: string }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" className="mt-16">
      <h2 className="font-display mb-6 text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
        {eyebrow}
      </h2>
      <div className="tt-card divide-y divide-[color:var(--border-hairline)] p-2 sm:p-4">
        {items.map((item) => (
          <details key={item.q} className="group px-4 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-fg marker:content-none">
              {item.q}
              <span className="shrink-0 text-accent-soft transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">{item.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

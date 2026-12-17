import Link from "next/link";
import { notFound } from "next/navigation";
import PracticeExamEngine from "@/components/exam/PracticeExamEngine";
import PageShell from "@/components/shell/PageShell";
import { NATIONAL_RE_QUESTIONS, REAL_ESTATE_STATES, STATE_EXAM_MAP } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return REAL_ESTATE_STATES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const st = STATE_EXAM_MAP[slug];
  if (!st) return {};
  return pageMeta({
    title: `${st.seoTitle} · ${SITE_NAME}`,
    description: st.seoDescription,
    path: `/real-estate/${st.slug}`,
    keywords: st.keywords,
  });
}

export default async function StateRealEstatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const st = STATE_EXAM_MAP[slug];
  if (!st) notFound();

  const fullQuestions = [...st.stateSpecificQuestions, ...NATIONAL_RE_QUESTIONS];
  const otherStates = REAL_ESTATE_STATES.filter((x) => x.slug !== st.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: st.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell
      eyebrow={`${st.stateName.toUpperCase()} LICENSE EXAM · REVIEWED ${st.reviewedDate.toUpperCase()}`}
      title={`Free ${st.stateName} Real Estate Exam Practice Test`}
      description={`Practice ${st.stateSpecificQuestions.length} ${st.stateName}-specific statute questions plus ${NATIONAL_RE_QUESTIONS.length} national scenario & math drills free with zero signup. Aligned to ${st.agency} (${st.testingVendor}) specifications.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Real Estate Exams", href: "/real-estate" },
        { label: `${st.stateName} Practice Test`, href: `/real-estate/${st.slug}` },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Official Spec Cards */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            [st.officialQuestions, "Official Questions"],
            [st.timeLimitLabel, "Exam Time Limit"],
            [st.passingScore, "Passing Score"],
            [st.examFee, "Official Exam Fee"],
          ].map(([val, label]) => (
            <div key={label} className="ex-card p-4">
              <p className="font-mono text-base font-extrabold text-[#0F172A] sm:text-lg">{val}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500">{label}</p>
            </div>
          ))}
        </section>

        {/* Interactive Exam Engine */}
        <PracticeExamEngine
          examId={st.slug}
          examTitle={`${st.stateName} Real Estate Exam`}
          questions={fullQuestions}
          passPercent={st.passPercentNum}
          defaultMinutes={35}
        />

        {/* State-Specific High-Fail Topics & Exam-Day Rules */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="ex-card p-6">
            <h2 className="font-display text-xl font-bold text-fg">
              Top {st.stateName} High-Fail Traps to Master
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {st.highFailTopics.map((tip) => (
                <li key={tip} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ex-card p-6">
            <h2 className="font-display text-xl font-bold text-fg">
              {`${st.stateName} Exam Structure & Test-Day Rules`}
            </h2>
            <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8]">
              {st.examFormat}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{st.examDayNote}</p>
            <p className="mt-3 text-xs text-slate-700">
              Want to isolate calculation formulas (prorations, LTV, commissions, cap rate)? Try our{" "}
              <Link
                href="/real-estate/math-practice-test"
                className="font-bold text-[#1D4ED8] hover:underline"
              >
                Real Estate Math Practice Test
              </Link>{" "}
              with step-by-step T-chart hints and printable worksheets.
            </p>
            <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
              Independent study tool — PassCrisp is not affiliated with {st.agency} or {st.testingVendor}. Always confirm current fees and ID rules in your official candidate handbook before exam day.
            </p>
          </div>
        </section>

        {/* Topic Weights */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            Official {st.stateName} Blueprint Topic Weights
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Regulator: {st.agency} · Testing vendor: {st.testingVendor}
          </p>
          <div className="mt-5 space-y-3">
            {st.topicWeights.map((tw) => (
              <div key={tw.topic}>
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{tw.topic}</span>
                  <span className="font-mono">{tw.percent}%</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#1D4ED8]"
                    style={{ width: `${Math.min(100, tw.percent)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Static HTML Sample Questions with Statute Explanations (SEO + GEO crawlable) */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            {`${st.stateName} State-Law Practice Questions & Statute Rationales`}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Every question below is included in the interactive simulator above and isolated specifically to {st.stateName} licensing statutes.
          </p>
          <div className="mt-5 space-y-5">
            {st.stateSpecificQuestions.map((q, i) => (
              <article key={q.id} className="border-b border-slate-100 pb-5 last:border-none last:pb-0">
                <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">{q.topic}</p>
                <h3 className="mt-1 text-sm font-bold text-fg">
                  {i + 1}. {q.question}
                </h3>
                <p className="mt-2 text-xs font-bold text-emerald-700">
                  Correct Answer: {q.options[q.correctIndex]}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{q.explanation}</p>
                {q.statuteRef && (
                  <p className="mt-1 font-mono text-[11px] font-semibold text-slate-400">
                    Reference: {q.statuteRef}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* State-Specific FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            {`${st.stateName} Real Estate Exam FAQ`}
          </h2>
          <div className="mt-5 space-y-5">
            {st.faq.map((item) => (
              <div key={item.q} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                <h3 className="text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Links to Other States */}
        <section className="ex-card p-6">
          <h2 className="font-display text-xl font-bold text-fg">
            Explore Other State Real Estate Practice Tests
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {otherStates.map((os) => (
              <Link
                key={os.slug}
                href={`/real-estate/${os.slug}`}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                {os.stateName} ({os.stateCode})
              </Link>
            ))}
            <Link
              href="/real-estate"
              className="rounded-lg border border-[#1D4ED8] bg-blue-50 px-3.5 py-2 text-xs font-bold text-[#1D4ED8]"
            >
              National Real Estate Hub →
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

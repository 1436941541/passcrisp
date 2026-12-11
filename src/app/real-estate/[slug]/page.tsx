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
  const otherStates = REAL_ESTATE_STATES.filter((x) => x.slug !== st.slug).slice(0, 6);

  return (
    <PageShell
      eyebrow={`${st.stateName.toUpperCase()} LICENSE EXAM · REVIEWED ${st.reviewedDate.toUpperCase()}`}
      title={`Free ${st.stateName} Real Estate Exam Practice Test`}
      description={`Practice ${st.stateName} state-specific law questions and national real estate principles free with zero signup. Aligned to ${st.agency} (${st.testingVendor}) specifications.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Real Estate Exams", href: "/real-estate" },
        { label: `${st.stateName} Practice Test`, href: `/real-estate/${st.slug}` },
      ]}
    >
      <div className="space-y-12">
        {/* Official Spec Cards (GEO / ChatGPT hard-fact block) */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            [String(st.officialQuestions), "Official Questions"],
            [st.timeLimitLabel, "Exam Time Limit"],
            [st.passingScore, "Passing Score"],
            [st.examFee, "Official Exam Fee"],
          ].map(([val, label]) => (
            <div key={label} className="ex-card p-4">
              <p className="font-mono text-lg font-extrabold text-[#0F172A] sm:text-xl">{val}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500">{label}</p>
            </div>
          ))}
        </section>

        {/* Interactive Exam Engine */}
        <PracticeExamEngine
          examId={st.slug}
          examTitle={`${st.stateName} Real Estate Exam`}
          questions={fullQuestions}
          passPercent={75}
          defaultMinutes={20}
        />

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

        {/* Static HTML Sample Questions with Statute Explanations (SEO + ChatGPT crawlable) */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            Sample {st.stateName} Real Estate Questions &amp; Statute Explanations
          </h2>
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
                <p className="mt-1 font-mono text-[11px] text-slate-500">Reference: {q.reference}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            {st.stateName} Real Estate Exam FAQ
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {st.faq.map((f) => (
              <div key={f.q}>
                <h3 className="text-sm font-extrabold text-fg">{f.q}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Other States Internal Links */}
        <section>
          <h2 className="mb-3 font-display text-xl font-bold text-fg">
            Other State Real Estate Practice Exams
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherStates.map((os) => (
              <Link
                key={os.slug}
                href={`/real-estate/${os.slug}`}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                {os.stateName} ({os.officialQuestions} Qs)
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

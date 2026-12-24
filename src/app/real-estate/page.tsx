import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PracticeExamEngine from "@/components/exam/PracticeExamEngine";
import PageShell from "@/components/shell/PageShell";
import { NATIONAL_RE_QUESTIONS, REAL_ESTATE_STATES } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free Real Estate Exam Practice Test (2026 National & State) · ${SITE_NAME}`,
  description:
    "Take a free 20-question national real estate license practice exam with instant statutory explanations and zero signup, or pick your state (FL, TX, CA, NY, GA, NC) for state-law drills.",
  path: "/real-estate",
  keywords: [
    "real estate exam practice test",
    "free real estate practice exam",
    "real estate license test prep",
    "pearson vue psi real estate practice test",
  ],
});

const HUB_FAQS = [
  {
    q: "Why do candidates scoring 85%+ on free quizzes still fail the real exam at 68–69%?",
    a: "Most free quizzes test isolated vocabulary definitions and let lucky guesses inflate your score. Real Pearson VUE (2025) and PSI (2026) exams bury rules inside multi-sentence transaction scenarios and EXCEPT/MUST wording traps—aim for 80–85% on timed, unfamiliar scenario questions before booking.",
  },
  {
    q: "Does every state use the '80 national + state' two-part exam format?",
    a: "No. While two-part states like Texas, North Carolina, and Georgia score national and state portions separately, Florida, California, and New York administer single integrated state exams—meaning national-only practice tests miss state-specific mechanics and waste time on untested concepts.",
  },
  {
    q: "How much real estate math is actually on the exam, and is a calculator provided?",
    a: "Math accounts for roughly 7–10% of scored questions (7 questions on Pearson VUE's national outline; 7% on PSI's outline). Testing centers provide a basic 4-function on-screen calculator, but you must memorize conversion constants like 43,560 sq ft/acre and 5,280 ft/mile.",
  },
  {
    q: "Why avoid generic AI quizzes or single-use paid tests with no explanations?",
    a: "General AI tools frequently hallucinate state statutes, and some official paid practice tests return only 'correct/incorrect' without explaining why distractors fail. Every PassCrisp question includes a statutory rationale and strict state isolation for $0.",
  },
];

const MATH_CONSTANTS = [
  { label: "1 Acre", value: "43,560 sq ft", note: "Divide total sq ft by 43,560 to get acreage" },
  { label: "1 Section", value: "640 acres", note: "Divide 640 by each legal-description denominator" },
  { label: "1 Mile", value: "5,280 linear ft", note: "Used for perimeter & road-frontage problems" },
  { label: "Cap Rate (IRV)", value: "NOI ÷ Value", note: "Income = Rate × Value" },
  { label: "GRM", value: "Sale Price ÷ Monthly Rent", note: "Used for 1–4 unit residential rentals" },
  { label: "Seller Net-to-Gross", value: "Target Net ÷ (1 − Comm%)", note: "Never multiply net by (1 + Comm%)" },
  { label: "Discount Points", value: "1% of Loan Amount", note: "Always calculated on LTV loan, never sale price" },
  { label: "Prorations", value: "360- or 365-Day Year", note: "Follow each state's/question's stated day count" },
];

export default function RealEstateHubPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HUB_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell
      eyebrow="REAL ESTATE LICENSE PREP · 2026 BLUEPRINT"
      title="Free Real Estate Exam Practice Test"
      description="Drill 20 scenario-based national real estate principles and math questions free with zero signup, or jump straight to your state licensing board's isolated state-law practice exam."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Real Estate Exams", href: "/real-estate" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Quick Jump by State (registry-driven compact bar above simulator) */}
        <section
          aria-label="Jump to your state real estate practice exam"
          className="rounded-xl border border-slate-200 bg-white px-4 py-3.5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
              Jump to State ({REAL_ESTATE_STATES.length}):
            </span>
            {REAL_ESTATE_STATES.map((st) => (
              <Link
                key={st.slug}
                href={`/real-estate/${st.slug}`}
                title={`${st.stateName} Real Estate Exam Practice Test`}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-800 transition-colors hover:border-[#1D4ED8] hover:bg-blue-50 hover:text-[#1D4ED8]"
              >
                <span className="font-mono text-[11px] text-[#1D4ED8]">{st.stateCode}</span>
                <span>{st.stateName}</span>
              </Link>
            ))}
            <Link
              href="/real-estate/math-practice-test"
              className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-blue-100"
            >
              Math (40 Qs)
            </Link>
            <Link
              href="/real-estate/vocabulary-quiz"
              className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-[#EA580C] transition-colors hover:bg-amber-100"
            >
              Vocab (200 Terms)
            </Link>
          </div>
        </section>

        <PracticeExamEngine
          examId="national-real-estate"
          examTitle="National Real Estate Principles & Math"
          questions={NATIONAL_RE_QUESTIONS}
          passPercent={75}
          defaultMinutes={25}
        />

        {/* 6-State Official Comparison Table */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-2xl font-bold text-fg">
              State Real Estate Exam Requirements &amp; Free Practice Tests
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Single integrated exams (FL, CA, NY) vs. independently scored two-part exams (TX, GA, NC).
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">State</th>
                  <th className="px-5 py-3">Agency / Vendor</th>
                  <th className="px-5 py-3">Questions</th>
                  <th className="px-5 py-3">Time</th>
                  <th className="px-5 py-3">Passing Score</th>
                  <th className="px-5 py-3">Fee</th>
                  <th className="px-5 py-3">Practice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {REAL_ESTATE_STATES.map((st) => (
                  <tr key={st.slug} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-bold text-fg">{st.stateName}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">
                      {st.agency} · <span className="font-semibold">{st.testingVendor}</span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-bold">{st.officialQuestions}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">{st.timeLimitLabel}</td>
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-700">
                      {st.passingScore}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700">{st.examFee}</td>
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/real-estate/${st.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C] hover:underline"
                      >
                        Start Test <ArrowRight size={13} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Real Estate Math Constants Cheat Sheet */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            Must-Memorize Real Estate Math Formulas &amp; Constants
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pearson VUE and PSI provide a basic on-screen calculator, but they do <strong>not</strong> give you conversion constants. Memorize these 8 formulas before exam day.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MATH_CONSTANTS.map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">{item.label}</p>
                <p className="mt-1 font-mono text-base font-extrabold text-[#0F172A]">{item.value}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4">
            <div>
              <p className="text-sm font-extrabold text-fg">
                Need dedicated math drills, trap breakdowns &amp; printable worksheets?
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Practice 40 verified problems across 7 formula families with a built-in basic calculator and 360/365-day proration sandbox.
              </p>
            </div>
            <Link href="/real-estate/math-practice-test" className="ex-btn-primary text-xs">
              Take the 40-Question Real Estate Math Practice Test <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div>
              <p className="text-sm font-extrabold text-fg">
                Struggling with legal terminology &amp; confusing look-alike terms?
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Drill 200 national terms across 8 Pearson VUE domains with 50 Exam Scenario trap questions, Reverse Flashcards, Timed Match, and Type Spelling.
              </p>
            </div>
            <Link href="/real-estate/vocabulary-quiz" className="ex-btn-secondary text-xs">
              Open 200-Term Real Estate Vocabulary Quiz <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            Real Estate Licensing Exam FAQ
          </h2>
          <div className="mt-5 space-y-5">
            {HUB_FAQS.map((item) => (
              <div key={item.q} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                <h3 className="text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

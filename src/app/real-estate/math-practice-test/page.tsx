import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import MathScratchpadCalculators from "@/components/exam/MathScratchpadCalculators";
import RealEstateMathEngine from "@/components/exam/RealEstateMathEngine";
import PageShell from "@/components/shell/PageShell";
import {
  MATH_CONSTANTS_8,
  MATH_FORMULA_TABLE,
  REAL_ESTATE_MATH_QUESTIONS,
} from "@/data/realEstateMathQuestions";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free Real Estate Math Practice Test (2026) · ${SITE_NAME}`,
  description:
    "Take a free 40-question real estate math practice test with zero signup. Drill 7 formula topics, spot wrong-answer traps, or print worksheets with answers.",
  path: "/real-estate/math-practice-test",
  keywords: [
    "real estate math practice test",
    "real estate math practice test free",
    "real estate math practice test free printable",
    "real estate math practice test free with answers",
    "real estate math practice questions",
    "real estate math formulas cheat sheet",
  ],
});

const MATH_FAQS = [
  {
    q: "How many math questions are on the real estate licensing exam?",
    a: "On Pearson VUE's national exam outline, 7 of 80 scored questions are dedicated calculation items, with additional math sometimes appearing inside financing or appraisal questions. Across U.S. states, candidates typically encounter roughly 5 to 20 math questions depending on whether their state uses PSI, Pearson VUE, or an independent board—check your state's current Candidate Information Bulletin (CIB) for exact topic weights.",
  },
  {
    q: "What kind of calculator is allowed at the testing center?",
    a: "Most testing centers allow only a basic, silent, non-programmable four-function calculator (provided either as a physical unit at check-in or on-screen, depending on your state and vendor). Financial calculators, graphing calculators, and phones are prohibited. PassCrisp's built-in Basic Calculator strips out financial keys to match test-day limits while adding a calculation history tape purely as a study aid to catch keystroke typos.",
  },
  {
    q: "Should I use a 360-day or 365-day year for proration questions?",
    a: "Follow the convention explicitly stated in each question. A 360-day year (Banker's Year) assumes twelve 30-day months, while a 365-day year uses actual calendar days in each month. Always check who owns the day of closing—switching closing-day ownership shifts the proration by one full day.",
  },
  {
    q: "Should I round numbers during intermediate steps or only at the end?",
    a: "Keep unrounded decimals in your calculator through intermediate steps and round only your final answer to the nearest cent or dollar, unless a problem explicitly requires rounding at a specific step—such as stepped state transfer taxes where fractional $100 or $500 brackets round up. Always verify your own state's current tax statute.",
  },
  {
    q: "What is the best order to study real estate math formulas?",
    a: "Start with high-frequency T-chart formulas—commissions, splits, and net-to-seller—then move to LTV, down payments, and discount points. Tackle 360/365-day prorations and property tax millage next, and finish with cap rate, GRM, and acreage/square-yard conversions. Use Topic Drill above to master one formula family at a time before taking a mixed Timed Exam.",
  },
  {
    q: "Is real estate math harder on the Broker exam than the Salesperson exam?",
    a: "Broker exams generally include more multi-step investment, closing-statement, and finance calculations than salesperson exams and often span more total questions (commonly 75 to 200 questions depending on the state). Both exams rely on the same core constants and T-chart relationships.",
  },
  {
    q: "Do I need an account, and where is my quiz progress saved?",
    a: "No account, email, or file upload is required. Your answers, bookmarked questions, and Missed Bank are stored locally in your browser's localStorage so you can close the tab and resume later, or use the Printable Resources bar (1-Page Formula Sheet, 20-Q Worksheet + Answer Key, or Print My Missed Questions) anytime with zero email gate.",
  },
  {
    q: "Does PassCrisp include an explicit T-chart teaching mode and wrong-answer trap breakdown?",
    a: "Yes. Unlike standard multiple-choice banks that only show the final equation, every question on PassCrisp lets you reveal the T-chart setup (top vs. bottom multiply/divide direction) before checking your answer and explains exactly which calculation error produces each wrong multiple-choice distractor—paired with a 1-page printable formula sheet on the same page.",
  },
];

const RELATED_EXAMS = [
  {
    href: "/real-estate",
    badge: "HUB",
    title: "National Real Estate Exam Practice Test",
    desc: "20 national scenario & law questions plus the 6-state official requirements table.",
  },
  {
    href: "/real-estate/vocabulary-quiz",
    badge: "VOCAB",
    title: "Real Estate Vocabulary Quiz (200 Terms)",
    desc: "50 scenario traps, Reverse Flashcards, Timed Match, Type Spelling & 12 confusing pairs.",
  },
  {
    href: "/real-estate/florida-practice-test",
    badge: "FL",
    title: "Florida Real Estate Practice Test",
    desc: "FREC 100-question integrated exam prep, Ch. 475 statutes & doc stamp math.",
  },
  {
    href: "/real-estate/texas-practice-test",
    badge: "TX",
    title: "Texas Real Estate Practice Test",
    desc: "TREC Pearson VUE two-part exam (80 national + 40 state) & promulgated forms.",
  },
  {
    href: "/real-estate/california-practice-test",
    badge: "CA",
    title: "California Real Estate Practice Test",
    desc: "DRE 150-question salesperson exam blueprint, agency disclosure & trust funds.",
  },
  {
    href: "/real-estate/georgia-practice-test",
    badge: "GA",
    title: "Georgia Real Estate Practice Test",
    desc: "GREC PSI two-part exam prep, BRRETA agency law & closing calculations.",
  },
];

export default function RealEstateMathPracticePage() {
  const featuredQuestions = REAL_ESTATE_MATH_QUESTIONS.filter((q) => q.featured);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MATH_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell
      eyebrow="REAL ESTATE MATH PREP · 40 VERIFIED QUESTIONS"
      title="Free Real Estate Math Practice Test"
      description="Take this free 40-question real estate math practice test across 7 licensing-exam formula families with zero signup. Reveal the T-chart setup before the answer, see why wrong choices trap candidates, or print a clean worksheet and worked answer key."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Real Estate Exams", href: "/real-estate" },
        { label: "Math Practice Test", href: "/real-estate/math-practice-test" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* M1. Interactive Math Engine + Calculator + Zero-Gate Print */}
        <RealEstateMathEngine />

        {/* Static HTML Quick Specs Table (SEO + ChatGPT GEO) */}
        <section className="ex-card overflow-hidden no-print">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Real Estate Math Practice Test — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Question Bank &amp; Topics
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    40 verified real estate math questions across 7 core licensing-exam formula families (Commissions &amp; Splits, Seller Net-to-Gross, 360/365 Prorations, Property Tax &amp; Mills, LTV &amp; Points, Cap Rate &amp; GRM, Area &amp; Acreage)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    T-Chart &amp; Trap Teaching
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Explicit step-by-step T-chart setup toggle (multiply vs. divide direction) before revealing answers, plus distractor trap breakdowns explaining why common wrong choices occur
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Built-In Calculators
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Exam-style Basic 4-Function Calculator with calculation tape, plus 4 interactive scratch-paper calculators (Commission, Proration 360/365, Cap Rate/GRM, Property Tax Mills)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Printable Formula &amp; Sheets
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    All-in-one watermark-free printing with zero email gate: 1-Page Formula Cheat Sheet, 20-Question Practice Worksheet + Worked Answer Key, and personal Missed Questions sheet
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Cost &amp; Storage
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    $0 forever — no login, no email wall, no paywall; progress &amp; Missed Bank auto-saved locally in browser localStorage
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    December 18, 2026 · Independent study tool (verify state-specific transfer taxes and rounding rules in your official state candidate handbook)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* M2. Compact 3-Step How-to */}
        <section className="ex-card p-6 sm:p-7 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            How to Use This Real Estate Math Practice Test
          </h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-slate-700">
            <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="font-mono text-xs font-extrabold text-[#1D4ED8]">STEP 1</p>
              <p className="mt-1 leading-relaxed">
                Isolate weak formulas in <strong>Topic Drill</strong> across 7 categories, or launch a{" "}
                <strong>Timed Exam</strong> (<code>7 Qs</code>, <code>20 Qs</code>, or{" "}
                <code>40 Qs</code>).
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="font-mono text-xs font-extrabold text-[#1D4ED8]">STEP 2</p>
              <p className="mt-1 leading-relaxed">
                Check multiply-vs.-divide direction with <strong>Show Formula &amp; T-Chart Setup</strong>{" "}
                and open the built-in <strong>Basic Calculator</strong> with history tape.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="font-mono text-xs font-extrabold text-[#1D4ED8]">STEP 3</p>
              <p className="mt-1 leading-relaxed">
                Use the printable bar below the quiz to open{" "}
                <strong>1-Page Formula Sheet (Print / PDF)</strong>,{" "}
                <strong>20-Q Worksheet + Answer Key</strong>, or{" "}
                <strong>Print My Missed Questions</strong>.
              </p>
            </li>
          </ol>
        </section>

        {/* M3. Interactive 4-Tab Scratch-Paper Calculators */}
        <div className="no-print">
          <MathScratchpadCalculators />
        </div>

        {/* M4. Static HTML: 8 Must-Memorize Constants & 7 Formula Families */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            8 Must-Memorize Constants &amp; Core Formulas
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Testing centers prohibit reference sheets and do not supply conversion constants. Memorize
            these 8 figures before exam day.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MATH_CONSTANTS_8.map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">{item.label}</p>
                <p className="mt-1 font-mono text-base font-extrabold text-[#0F172A]">{item.value}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Formula Family</th>
                  <th className="px-4 py-3">Equation</th>
                  <th className="px-4 py-3">T-Chart Setup</th>
                  <th className="px-4 py-3">Common Exam Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {MATH_FORMULA_TABLE.map((row) => (
                  <tr key={row.family}>
                    <td className="px-4 py-3 font-bold text-fg">{row.family}</td>
                    <td className="px-4 py-3 font-mono font-semibold text-[#0F172A]">{row.equation}</td>
                    <td className="px-4 py-3 text-slate-700">{row.tChart}</td>
                    <td className="px-4 py-3 text-rose-800">{row.trap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* M5. Static HTML: 6 Sample Worked Real Estate Math Questions */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            6 Worked Real Estate Math Sample Questions &amp; Trap Breakdowns
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Review these six high-yield problems directly in HTML—each shows the exact T-chart setup,
            line-by-line arithmetic, and the most common wrong-answer trap.
          </p>
          <div className="mt-6 space-y-5">
            {featuredQuestions.map((q, index) => {
              const firstTrapKey = Number(Object.keys(q.distractorTraps)[0]);
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8] border border-blue-200">
                      Sample {index + 1} · {q.category}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-emerald-700">
                      Answer: {String.fromCharCode(65 + q.correctIndex)} ({q.options[q.correctIndex]})
                    </span>
                  </div>
                  <p className="text-sm font-semibold leading-relaxed text-fg">{q.prompt}</p>
                  <p className="text-xs text-slate-700">
                    <strong>T-Chart Setup:</strong> {q.tChartSetup}
                  </p>
                  <ol className="list-decimal pl-5 space-y-0.5 font-mono text-xs text-slate-800">
                    {q.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                  {q.distractorTraps[firstTrapKey] && (
                    <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-900 border border-rose-200">
                      <strong>Watch Out:</strong> {q.distractorTraps[firstTrapKey]}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* M6. Exam-Day FAQ */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            Real Estate Math Exam FAQ
          </h2>
          <div className="mt-5 space-y-5">
            {MATH_FAQS.map((item) => (
              <div key={item.q} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                <h3 className="text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* M7. Related State Exams + Official Testing Vendor References */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            Continue With Full National &amp; State Practice Exams
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RELATED_EXAMS.map((ex) => (
              <Link
                key={ex.href}
                href={ex.href}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#1D4ED8] transition flex flex-col justify-between"
              >
                <div>
                  <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                    {ex.badge}
                  </span>
                  <h3 className="mt-2 text-sm font-extrabold text-fg">{ex.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{ex.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                  Start Practice <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 border-t border-slate-200 pt-5 text-xs text-slate-600 space-y-2">
            <p className="font-bold text-slate-800">Official Exam Handbooks &amp; Testing Portals</p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.pearsonvue.com/us/en/real-estate.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
              >
                Pearson VUE Real Estate Exam Portal <ExternalLink size={12} />
              </a>
              <a
                href="https://test-takers.psiexams.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
              >
                PSI Candidate Information Bulletins <ExternalLink size={12} />
              </a>
            </div>
            <p className="text-[11px] text-slate-500">
              Independent study resource — PassCrisp is not affiliated with Pearson VUE, PSI Services
              LLC, or any state real estate commission. Always confirm your state&apos;s current
              calculator rules, math weighting, and transfer tax statutes in your official Candidate
              Information Bulletin.
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

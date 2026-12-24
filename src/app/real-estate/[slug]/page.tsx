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

const STATE_WEIGHT_SOURCE: Record<string, string> = {
  "florida-practice-test": "DBPR / FREC Candidate Information Booklet (19 official exam areas)",
  "texas-practice-test": "TREC / Pearson VUE Candidate Handbook (80 National + 40 State scored separately)",
  "california-practice-test": "CA DRE RE 425 Salesperson Exam Content (approximate official percentages)",
  "new-york-practice-test": "Estimated from NY DOS 77-hour pre-licensing curriculum (NY DOS does not publish official exam percentage weights or numeric pass cutoff)",
  "georgia-practice-test": "GREC / PSI Georgia Real Estate Candidate Information Bulletin (National + GA State)",
  "north-carolina-practice-test": "NCREC / Pearson VUE Broker Examination Handbook (80 National + 60 State scored separately)",
  "pennsylvania-practice-test": "PA State Real Estate Commission / Pearson VUE Content Outline 093901 (State outline 03/2026, 40 scored items across 5 domains)",
  "ohio-practice-test": "ODRE / PSI Ohio Real Estate Salesperson Examination Content Outline (40 scored state items across 4 domains)",
  "washington-practice-test": "WA DOL / PSI Broker State Examination Content Areas (30 scored state items; approximate weights—confirm latest percentages in your PSI CIB)",
  "illinois-practice-test": "IDFPR / PSI Illinois Real Estate Candidate Information Booklet (June 24, 2026; 40 scored state items across 4 domains)",
  "massachusetts-practice-test": "MA Board of Registration of Real Estate Brokers & Salespersons / PSI Salesperson State Outline (40 scored state items across 9 domains—confirm exact live weights in your current PSI CIB)",
  "arizona-practice-test": "ADRE / Pearson VUE 2026 Arizona Salesperson State Content Outline (effective Jan 1, 2026; 60 scored state items across 11 domains)",
  "michigan-practice-test": "MI LARA / PSI Michigan Real Estate Salesperson Examination Content Outline (35 scored state items across 5 domains)",
};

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
  const statuteList = Array.from(
    new Set(st.stateSpecificQuestions.map((q) => q.statuteRef).filter(Boolean)),
  ).join("; ");
  const weightSource =
    STATE_WEIGHT_SOURCE[st.slug] || `${st.agency} (${st.testingVendor}) published examination outline`;

  const allFaqs = [
    ...st.faq,
    {
      q: `Can I drill ${st.stateName} state-law questions separately without creating an account?`,
      a: `Yes. Click "${st.stateCode} State-Law Only (${st.stateSpecificQuestions.length})" in the toolbar above to isolate ${st.stateName}-specific statute questions, or switch between Study Mode, Timed Exam, Missed Bank, and watermark-free printing with $0 cost, no login, and no email wall.`,
    },
    {
      q: `Are PassCrisp's ${st.stateName} explanations tied to real state statutes and official rules?`,
      a: `Yes. Every ${st.stateName}-specific question cites its governing statute or commission rule (${statuteList || st.agency}). Because state licensing statutes and fees can change, always verify final exam-day rules in the official ${st.agency} / ${st.testingVendor} candidate handbook.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((item) => ({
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
          stateOnlyCount={st.stateSpecificQuestions.length}
          stateOnlyLabel={`${st.stateCode} State-Law Only`}
          printLabel={`Print ${st.stateCode} Sheet`}
          enableDomainFilter={st.enableDomainFilter}
        />

        {/* Static HTML Quick Specs Table (SEO + ChatGPT GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              {`${st.stateName} Real Estate Practice Exam — Quick Specs`}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Regulator &amp; Vendor
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    {st.agency} · Testing vendor: {st.testingVendor}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official Exam Structure
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    {st.officialQuestions} · {st.timeLimitLabel} · Passing: {st.passingScore} · {st.examFormat}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Free Bank &amp; Modes
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    {fullQuestions.length} free questions ({st.stateSpecificQuestions.length} {st.stateName} state-law +{" "}
                    {NATIONAL_RE_QUESTIONS.length} national drills) · Study Mode, Timed Exam, {st.stateCode} State-Law Only,
                    auto-saved Missed Bank, Large Text (A+), and watermark-free Print Sheet
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Statute &amp; Rule Citations
                  </th>
                  <td className="px-5 py-3 font-mono text-[11px] text-slate-700">
                    {statuteList || st.agency}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Blueprint Weight Source
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">{weightSource}</td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Cost &amp; Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    $0 forever — no login, no email wall, no credit card, all explanations unlocked (progress saved locally
                    in browser) · Last verified {st.slug === "michigan-practice-test" || st.slug === "arizona-practice-test" ? "December 24, 2026" : st.slug === "massachusetts-practice-test" ? "December 23, 2026" : st.slug === "illinois-practice-test" ? "December 22, 2026" : st.slug === "washington-practice-test" ? "December 21, 2026" : st.slug === "ohio-practice-test" ? "December 20, 2026" : st.slug === "pennsylvania-practice-test" ? "December 19, 2026" : "December 18, 2026"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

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
              {(st.slug === "pennsylvania-practice-test" || st.slug === "ohio-practice-test" || st.slug === "washington-practice-test" || st.slug === "illinois-practice-test" || st.slug === "massachusetts-practice-test" || st.slug === "arizona-practice-test" || st.slug === "michigan-practice-test") && (
                <>
                  {" "}
                  Drilling legal terms? Open our{" "}
                  <Link
                    href="/real-estate/vocabulary-quiz"
                    className="font-bold text-[#1D4ED8] hover:underline"
                  >
                    200-Term Real Estate Vocabulary Quiz
                  </Link>
                  .
                </>
              )}
            </p>
            {st.officialLinks && st.officialLinks.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-3 text-xs">
                {st.officialLinks.map((ol) => (
                  <a
                    key={ol.href}
                    href={ol.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#1D4ED8] hover:underline"
                  >
                    Official Source: {ol.label} ↗
                  </a>
                ))}
              </div>
            )}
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

        {/* Optional State Hard-Number Statutory Cheat Sheet */}
        {st.hardNumbers && st.hardNumbers.length > 0 && (
          <section className="ex-card overflow-hidden">
            <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
              <h2 className="font-display text-xl font-bold text-fg">
                {`${st.stateName} Real Estate Law Hard-Number Cheat Sheet`}
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Statute-verified thresholds and deadlines to memorize before exam day (sourced from official statutes and candidate handbooks, not unverified crowd decks).
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-white text-xs font-extrabold uppercase text-slate-500">
                  <tr>
                    <th className="w-48 px-5 py-3">Key Figure</th>
                    <th className="px-5 py-3">Statutory Rule / Threshold</th>
                    <th className="w-56 px-5 py-3">Source Citation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {st.hardNumbers.map((hn) => (
                    <tr key={hn.number} className="hover:bg-slate-50">
                      <td className="px-5 py-3 font-mono text-xs font-extrabold text-[#0F172A]">
                        {hn.number}
                      </td>
                      <td className="px-5 py-3 text-xs leading-relaxed text-slate-700">
                        {hn.rule}
                      </td>
                      <td className="px-5 py-3 font-mono text-[11px] text-slate-500">
                        {hn.statute}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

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

        {/* Optional Recent Practice Updates */}
        {st.recentUpdates && st.recentUpdates.length > 0 && (
          <section className="ex-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-fg">
              {st.slug === "michigan-practice-test"
                ? "2024–2026 Michigan Licensing, CE & Practice Updates"
                : st.slug === "arizona-practice-test"
                ? "2026 Arizona Exam Format & Statutory Updates"
                : st.slug === "massachusetts-practice-test"
                ? "2024–2026 Massachusetts Statutory & Regulatory Updates"
                : st.slug === "illinois-practice-test"
                ? "2025–2026 Illinois Licensing, Fee & PSI Rule Updates"
                : st.slug === "washington-practice-test"
                ? "SB 5191 Agency Law (2024) & 2027 Washington REET Threshold Updates"
                : st.slug === "ohio-practice-test"
                ? "HB 238 (Effective April 9, 2025) & Recent Ohio Licensing Updates"
                : `Beyond the 03/2026 Exam Outline — Recent ${st.stateName} Practice Updates`}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {st.slug === "michigan-practice-test"
                ? "Key Michigan licensing, CE, and practice updates verified against 2023 PA 246 (MCL 339.2504a), LARA General Rules (eff. June 4, 2025), MCL 339.2517, and Michigan Treasury guidance. Always verify live exam-day rules in your current PSI Candidate Information Bulletin."
                : st.slug === "arizona-practice-test"
                ? "Key 2026 Arizona exam-structure and statutory updates verified against the February 2026 Pearson VUE Candidate Handbook, azre.gov, and A.R.S. Title 32 & Title 33."
                : st.slug === "massachusetts-practice-test"
                ? "Active Massachusetts statutory and regulatory changes verified against Mass.gov (M.G.L. c. 112 § 87DDD½, 760 CMR 74.00, and M.G.L. c. 188). PSI exam-bank updates can lag behind new enactments—always verify current testable scope in the official PSI Candidate Information Bulletin."
                : st.slug === "illinois-practice-test"
                ? "Key Illinois statutory, fee, and exam-process updates verified against 68 Ill. Adm. Code 1450.130, IDFPR DRE guidance, and the June 24, 2026 PSI Candidate Information Booklet."
                : st.slug === "washington-practice-test"
                ? "Key Washington statutory and tax updates verified against RCW Chapter 18.86 (SB 5191) and WA Department of Revenue (REET) guidance. Always confirm exact live exam-form cutovers in your PSI Candidate Information Bulletin."
                : st.slug === "ohio-practice-test"
                ? "Key Ohio statutory and exam-process updates verified against ORC Chapter 4735 and ODRE guidance so you do not study outdated 120-hour rules."
                : "Recent statutory enactments for licensee awareness. Pearson VUE has not publicly confirmed whether late-2026 enactments are yet tested on live exam forms."}
            </p>
            <div className="mt-4 space-y-3">
              {st.recentUpdates.map((upd) => (
                <div
                  key={upd.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <h3 className="text-xs font-extrabold text-fg">{upd.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{upd.summary}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* State-Specific FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            {`${st.stateName} Real Estate Exam FAQ`}
          </h2>
          <div className="mt-5 space-y-5">
            {allFaqs.map((item) => (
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

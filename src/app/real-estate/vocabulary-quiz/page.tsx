import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import RealEstateVocabEngine from "@/components/exam/RealEstateVocabEngine";
import PageShell from "@/components/shell/PageShell";
import {
  CONFUSING_PAIRS,
  REAL_ESTATE_VOCAB_TERMS,
  VOCAB_DOMAINS,
} from "@/data/realEstateVocab";
import { VOCAB_SCENARIO_QUESTIONS } from "@/data/realEstateVocabScenarios";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free Real Estate Vocabulary Quiz (200 Terms) · ${SITE_NAME}`,
  description:
    "Take a free 200-term real estate vocabulary quiz with zero signup. Practice Recall, 50 Exam Scenarios, Flashcards, Match & Type across 8 national domains.",
  path: "/real-estate/vocabulary-quiz",
  keywords: [
    "real estate vocabulary quiz",
    "real estate vocabulary quiz free",
    "real estate terms quizlet",
    "real estate terms quiz",
    "real estate vocabulary test",
    "real estate exam vocabulary flashcards",
  ],
});

const VOCAB_SPECS = [
  {
    label: "Term Bank Size",
    value: "200 verified national real estate terms + 50 original Exam Scenario trap questions",
  },
  {
    label: "Interactive Modes",
    value: "Quiz (Recall & Exam Scenario), Flashcards (with Reverse Mode), Timed Match, Type Spelling",
  },
  {
    label: "Exam Alignment",
    value: "8 Pearson VUE National Content Domains (cross-applicable to PSI national topics)",
  },
  {
    label: "Account & Paywall",
    value: "$0 — no login, no email gate, no verification codes, all 5 workspace modes unlocked",
  },
  {
    label: "Progress & Printing",
    value: "Auto-saved locally in browser localStorage (Missed Bank & Mastery); watermark-free print sheets",
  },
  {
    label: "Last Verified",
    value: "December 18, 2026 (includes 3 clearly labeled post-August 2024 industry practice notes)",
  },
];

const VOCAB_FAQS = [
  {
    q: "Why do candidates memorize flashcards and still score 50–60% on the real estate exam?",
    a: "Licensing exams rarely ask for one-sentence textbook definitions. They embed terms inside multi-sentence client scenarios with two plausible choices. Switch from Recall mode to the 50-question Exam Scenario mode above to practice spotting why the runner-up choice fails.",
  },
  {
    q: "How many real estate vocabulary terms do I actually need to know for the national exam?",
    a: "Most national exam candidates find that mastering roughly 200 core terms covers the vast majority of terminology tested across Pearson VUE's 8 national domains and PSI's national outline. State-specific statutes and agency disclosures should then be drilled on your state's dedicated practice exam.",
  },
  {
    q: "How is this different from Quizlet real estate terms sets?",
    a: "Quizlet locks Test and Learn modes behind paid subscriptions and relies on unvetted user-uploaded decks that can contain typos or outdated rules. Here, Quiz (Recall), Flashcards + Reverse, Match (Timed), and Type Spelling are 100% free with no login, vetted for U.S. licensing definitions, and paired with 50 scenario trap questions.",
  },
  {
    q: "Are the 2024 NAR settlement buyer-agreement changes tested on the national real estate exam?",
    a: "Testing vendors update exam item banks on their own state-approved schedules, so we tag the 3 post-August 2024 terms (Written Buyer Agreement, MLS Compensation Field Removal, and Not-Set-By-Law Commission Disclosure) explicitly as Industry Note (Post-Aug 2024) rather than guaranteed national exam items. Always check your state's current Candidate Information Bulletin.",
  },
  {
    q: "What is the fastest way to stop mixing up similar legal terms like Steering, Blockbusting, and Redlining?",
    a: "Study confusing terms in side-by-side pairs instead of alphabetical order. Focus on who acts and who is targeted (agent directing buyers = Steering; agent scaring sellers = Blockbusting; lender refusing an area = Redlining), then drill them in Match (Timed) mode until recognition takes under 2 seconds.",
  },
  {
    q: "Can I print a real estate vocabulary PDF or cheat sheet without entering my email?",
    a: "Yes. Use the Printable Study Sheets (No Watermark) bar directly below the quiz to print or save as PDF a watermark-free 12 Confusing Pairs Sheet, Active Domain Glossary, or My Missed Terms list with zero email gate.",
  },
  {
    q: "Does this vocabulary quiz cover my state-specific real estate laws?",
    a: "No. This 200-term bank targets the U.S. national portion common across states. Once you consistently clear 85% here, switch to PassCrisp's isolated state practice tests (Florida, Texas, California, New York, Georgia, or North Carolina) for state-only statutes, recovery funds, and agency rules.",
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
    href: "/real-estate/math-practice-test",
    badge: "MATH",
    title: "Real Estate Math Practice Test (40 Qs)",
    desc: "7 formula families, T-chart setup hints, trap autopsy, and scratchpad calculators.",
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

export default function RealEstateVocabularyQuizPage() {
  const featuredScenarios = VOCAB_SCENARIO_QUESTIONS.filter((q) => q.featured);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: VOCAB_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell
      eyebrow="REAL ESTATE VOCABULARY PREP · 200 TERMS + 50 SCENARIOS"
      title="Free Real Estate Vocabulary Quiz"
      description="Drill 200 high-yield national licensing terms across all 8 Pearson VUE content domains with zero login or paywall. Switch from fast Recall quizzes to 50 wordy Exam Scenario trap questions, Reverse Flashcards, timed Match, or active Type spelling."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Real Estate Exams", href: "/real-estate" },
        { label: "Vocabulary Quiz", href: "/real-estate/vocabulary-quiz" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* M1. Interactive 5-Mode Vocabulary Workspace */}
        <RealEstateVocabEngine />

        {/* M2. Compact 3-Step How-to */}
        <section className="ex-card p-6 sm:p-7 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            How to Use This Real Estate Vocabulary Quiz
          </h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-slate-700">
            <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="font-mono text-xs font-extrabold text-[#1D4ED8]">STEP 1</p>
              <p className="mt-1 leading-relaxed">
                Filter by any of the 8 national exam domains, then pick{" "}
                <strong>Quiz (Recall)</strong>, <strong>Exam Scenario (50 Qs)</strong>,{" "}
                <strong>Flashcards + Reverse</strong>, <strong>Match (Timed)</strong>, or{" "}
                <strong>Type Spelling</strong>.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="font-mono text-xs font-extrabold text-[#1D4ED8]">STEP 2</p>
              <p className="mt-1 leading-relaxed">
                Toggle <strong>Reverse Mode</strong> on flashcards to name terms from definitions, or
                turn on the countdown timer for <code>10</code>, <code>20</code>, or <code>40</code>{" "}
                terms.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="font-mono text-xs font-extrabold text-[#1D4ED8]">STEP 3</p>
              <p className="mt-1 leading-relaxed">
                Review your local <strong>Missed Bank</strong> (or clear anytime via{" "}
                <strong>Reset Local Progress</strong>), and use{" "}
                <strong>Printable Study Sheets (No Watermark)</strong> for instant PDFs.
              </p>
            </li>
          </ol>
        </section>

        {/* M3. Static HTML Specifications Table (GEO Specs Table) */}
        <section className="ex-card overflow-hidden no-print">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h2 className="font-display text-2xl font-bold text-fg">
              Vocabulary Bank Specifications &amp; Blueprint Alignment
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                {VOCAB_SPECS.map((row) => (
                  <tr key={row.label}>
                    <th className="w-48 bg-slate-50/60 px-6 py-3.5 text-xs font-extrabold uppercase text-slate-600">
                      {row.label}
                    </th>
                    <td className="px-6 py-3.5 text-sm text-slate-800">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* M4. Static HTML: 12 High-Trap Confusing Term Pairs */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            12 High-Trap Confusing Real Estate Term Pairs
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Licensing exams frequently put look-alike terms in the same answer set. Review these 12
            side-by-side distinctions before taking a full timed simulation.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Confusing Term Pair</th>
                  <th className="px-4 py-3">Core Legal Distinction</th>
                  <th className="px-4 py-3">Quick Exam Cue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {CONFUSING_PAIRS.map((item) => (
                  <tr key={item.pair}>
                    <td className="px-4 py-3.5 font-bold text-fg whitespace-nowrap">{item.pair}</td>
                    <td className="px-4 py-3.5 leading-relaxed text-slate-700">{item.distinction}</td>
                    <td className="px-4 py-3.5 font-semibold text-[#1D4ED8]">{item.examCue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* M5. Static HTML: 5 Sample Exam Scenario Trap Questions */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            5 Sample Real Estate Vocabulary Scenario Questions &amp; Trap Breakdowns
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            See how the licensing exam disguises vocabulary inside realistic transaction stories—and
            why the runner-up distractors fail.
          </p>
          <div className="mt-6 space-y-5">
            {featuredScenarios.map((q, index) => {
              const firstTrapKey = Number(Object.keys(q.distractorTraps)[0]);
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8] border border-blue-200">
                      Sample {index + 1} · {q.domain}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-emerald-700">
                      Answer: {String.fromCharCode(65 + q.correctIndex)} ({q.options[q.correctIndex]})
                    </span>
                  </div>
                  <p className="text-sm font-semibold leading-relaxed text-fg">{q.prompt}</p>
                  <p className="text-xs leading-relaxed text-slate-700">
                    <strong>Rationale:</strong> {q.rationale}
                  </p>
                  {q.distractorTraps[firstTrapKey] && (
                    <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-900 border border-rose-200">
                      <strong>Common Trap ({String.fromCharCode(65 + firstTrapKey)}):</strong>{" "}
                      {q.distractorTraps[firstTrapKey]}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* M6. Static HTML: Full 200-Term Collapsible Glossary by 8 National Domains */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            Complete 200-Term Real Estate Exam Glossary (By 8 National Domains)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Expand any Pearson VUE national domain below to scan all 25 vetted terms, plain-English
            definitions, and exam tips. Post-August 2024 NAR buyer-agreement practice updates are
            tagged explicitly as <strong>Industry Note (Post-Aug 2024)</strong>.
          </p>
          <div className="mt-5 space-y-3">
            {VOCAB_DOMAINS.map((domain, idx) => {
              const terms = REAL_ESTATE_VOCAB_TERMS.filter((t) => t.domain === domain.id);
              return (
                <details
                  key={domain.id}
                  open={idx === 0}
                  className="rounded-xl border border-slate-200 bg-white open:bg-slate-50/40"
                >
                  <summary className="cursor-pointer px-5 py-3.5 text-sm font-extrabold text-fg flex items-center justify-between gap-3">
                    <span>
                      {idx + 1}. {domain.officialName}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-600">
                      {terms.length} terms
                    </span>
                  </summary>
                  <div className="border-t border-slate-200 px-5 py-4 divide-y divide-slate-100">
                    {terms.map((t) => (
                      <div key={t.id} className="py-2.5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-fg">{t.term}</h3>
                          {t.industryNotePostAug2024 && (
                            <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 border border-amber-200">
                              Industry Note (Post-Aug 2024)
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.definition}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          <strong>Exam Tip:</strong> {t.examTip}
                        </p>
                      </div>
                    ))}
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        {/* M7. Exam Vocabulary FAQ */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            Real Estate Vocabulary Quiz FAQ
          </h2>
          <div className="mt-5 space-y-5">
            {VOCAB_FAQS.map((item) => (
              <div key={item.q} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                <h3 className="text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* M8. Related State & National Practice Exams + Official References */}
        <section className="ex-card p-6 sm:p-8 no-print">
          <h2 className="font-display text-2xl font-bold text-fg">
            Continue With Full National, Math &amp; State Practice Exams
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
            <p className="font-bold text-slate-800">Official Exam Blueprints &amp; Testing Vendors</p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.pearsonvue.com/us/en/real-estate.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
              >
                Pearson VUE Real Estate Testing <ExternalLink size={12} />
              </a>
              <a
                href="https://www.psiexams.com/test-takers/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
              >
                PSI Licensing Examinations <ExternalLink size={12} />
              </a>
            </div>
            <p className="text-[11px] text-slate-500">
              Independent study resource: PassCrisp is not affiliated with Pearson VUE, PSI, NAR, or
              any state real estate commission. All definitions and scenario questions are original
              study materials aligned to public-domain national outlines.
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

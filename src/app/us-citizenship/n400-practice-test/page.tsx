import Link from "next/link";
import N400MockTestEngine from "@/components/exam/N400MockTestEngine";
import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free N-400 Practice Test (2026 Audio Mock) · ${SITE_NAME}`,
  description:
    "Take a free USCIS N-400 practice test with zero signup. Practice real application review, Yes/No scenarios, and embedded vocab checks in blind-audio mode.",
  path: "/us-citizenship/n400-practice-test",
  keywords: [
    "n400 practice test",
    "n400 practice test 2026",
    "n400 practice questions",
    "uscis n400 practice test",
    "n400 vocabulary test",
  ],
});

const SAMPLE_SCENARIOS = [
  {
    tag: "Warm-Up & Truth Oath",
    prompt: "Do you swear to tell the truth, the whole truth, and nothing but the truth?",
    rephrase: "Do you promise to answer every question honestly today?",
    answer: '"Yes, I do." (Raise your right hand.)',
  },
  {
    tag: "Continuous Residence Check",
    prompt: "I see a trip outside the U.S. lasting over 6 months—what was the purpose and did you keep your home and job here?",
    rephrase: "Why were you abroad for more than 6 months, and did you maintain ties to the U.S.?",
    answer: "Give exact dates, purpose, and be ready to show U.S. tax returns, lease/mortgage, or employment proof.",
  },
  {
    tag: "Yes/No Tax Follow-Up",
    prompt: "Have you ever failed to file a required federal, state, or local tax return since becoming a permanent resident?",
    rephrase: "Was there any year since getting your Green Card when you did not file taxes?",
    answer: '"No, I have filed every year" (or explain truthfully if below the IRS income threshold).',
  },
  {
    tag: "Embedded Vocabulary Check",
    prompt: "You answered No to being cited—in simple words, what does 'cited' mean?",
    rephrase: "What is a citation from a police officer?",
    answer: '"Getting an official written ticket or fine from the police, like a traffic ticket."',
  },
  {
    tag: "01/30/26 Digital Vetting",
    prompt: "Have any of your email addresses from the past 10 years or social media accounts from the past 5 years changed since you filed?",
    rephrase: "Do you have any new email addresses or social media handles to add to your form?",
    answer: "Confirm accuracy or give updated handles/emails calmly so the officer can update your form.",
  },
  {
    tag: "Oath Willingness",
    prompt: "If the law requires it, are you willing to perform work of national importance under civilian direction?",
    rephrase: "In a national emergency, would you help the country in a non-military job if required by law?",
    answer: '"Yes, I am willing."',
  },
];

const FAQS = [
  {
    q: "Why do most online N-400 practice tests only ask civics questions?",
    a: 'Many websites reuse the public 100- or 128-question civics list under an "N-400" title because multiple-choice history quizzes are easy to build. In reality, most of your interview time is spent reviewing Form N-400 personal details and Yes/No questions.',
  },
  {
    q: "Is the real USCIS N-400 interview multiple choice?",
    a: 'No. Everything except the tablet reading and writing sentences is an oral conversation. Turn on "Hide Question Text" and "Self-Check (Oral)" mode above to practice listening and speaking without visual hints.',
  },
  {
    q: "Can a strong accent cause me to fail the N-400 speaking portion?",
    a: 'No—under USCIS Test_Scoring_Guidelines.pdf, applicants are not failed for an accent. What actually causes trouble is guessing when you did not catch a word, so practice with "0.8× Slow" and "Rephrase" above until you can ask for clarification calmly.',
  },
  {
    q: "Why doesn't this simulator show a single combined percentage score?",
    a: "USCIS grades each portion separately as pass or fail rather than combining them into one percentage. A 4-domain Practice Readiness breakdown shows exactly which interview section needs work before your appointment.",
  },
  {
    q: "How does my October 20, 2025 or January 19, 2027 filing date change my test?",
    a: "Filing on or after October 20, 2025 assigns the 128-question civics bank; filing on or after January 19, 2027 requires the 01/30/26 Form N-400 edition (Part 11 Yes/No and 5-year social media fields). If you filed between Dec 17, 2026 and Jan 18, 2027, check the edition date printed at the bottom-left of your filed form.",
  },
  {
    q: "What should I study next if I miss N-400 questions or legal words in the mock?",
    a: "Browse every section with plain-English answer patterns in our N-400 Interview Questions Guide, or drill tricky legal words in our 54-word N-400 Definitions Flashcards.",
  },
];

export default function N400PracticeTestPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell
      eyebrow="USCIS NATURALIZATION · AUDIO-FIRST N-400 MOCK SIMULATOR"
      title="Free N-400 Practice Test (Oral & Yes/No Simulator)"
      description="Rehearse the real USCIS Form N-400 eligibility interview—personal background verification, Have You EVER Yes/No scenarios, embedded word-meaning checks, and the Oath of Allegiance—in free blind-audio mode with zero signup."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        { label: "N-400 Practice Test", href: "/us-citizenship/n400-practice-test" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Interactive Mock Simulator */}
        <N400MockTestEngine />

        {/* Static HTML Quick Specs Table (GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Free N-400 Practice Test — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    What This Test Covers
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    4 real Form N-400 interview domains: Personal &amp; 01/30/26 Digital Vetting, Have You EVER Yes/No Scenarios, Embedded N-400 Vocabulary Checks, and Oath of Allegiance
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Audio &amp; Oral Modes
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Browser Web Speech TTS with Hide Question Text (blind listening), 1.0× / 0.8× speed, Repeat, Rephrase in Simpler English, plus Oral Self-Check and Scenario Quiz modes
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Scoring Basis
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Aligned with{" "}
                    <a
                      href="https://www.uscis.gov/sites/default/files/document/guides/Test_Scoring_Guidelines.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1D4ED8] underline"
                    >
                      USCIS Test_Scoring_Guidelines.pdf (v.10_20_25)
                    </a>
                    : separate 4-domain Practice Readiness panels (no misleading blended percentage) plus M-477 reference checklists
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Civics Cutoff Router
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Built-in filing-date selector clarifying 2008 (100 Qs, 6/10) vs.{" "}
                    <a
                      href="https://www.uscis.gov/citizenship-resource-center/naturalization-test-and-study-resources/2025-civics-test"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1D4ED8] underline"
                    >
                      2025 Civics Test (128 Qs, 12/20)
                    </a>{" "}
                    and Form N-400 Edition 01/20/25 (Part 9) vs. 01/30/26 (Part 11)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Ads &amp; Cost
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    $0 forever — no login, no 5-test cap, no video ads blocking questions, unlimited randomized mocks
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    December 27, 2026 · Independent study tool (not affiliated with USCIS, not legal advice)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* N-400 vs Civics Comparison Table */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              N-400 Interview Practice vs. Civics Test: What Is Actually Graded?
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Component</th>
                  <th className="px-5 py-3">Form N-400 Review (This Page)</th>
                  <th className="px-5 py-3">USCIS Civics Test</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">What is tested</td>
                  <td className="px-5 py-3">Application accuracy, eligibility, Yes/No background &amp; English speaking/understanding</td>
                  <td className="px-5 py-3">U.S. history, government &amp; integrated civics (128 or 100 official bank)</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Real interview format</td>
                  <td className="px-5 py-3">Oral conversation reviewing your filed N-400 form (no answer choices)</td>
                  <td className="px-5 py-3">Oral Q&amp;A without multiple-choice options</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Official pass rule</td>
                  <td className="px-5 py-3">Continuous evaluation; officers must repeat/rephrase and cannot fail you for accent or dictionary definitions</td>
                  <td className="px-5 py-3">2025 test: 12/20 right (stops at 12 right / 9 wrong); 2008 test: 6/10 right (stops at 6 right / 5 wrong)</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">If you fail one part</td>
                  <td className="px-5 py-3">Rescheduled 60–90 days later; USCIS retests only the failed portion</td>
                  <td className="px-5 py-3">
                    Same 60–90 day retest rule — practice the{" "}
                    <Link
                      href="/us-citizenship/128-civics-questions-test"
                      className="font-bold text-[#1D4ED8] underline"
                    >
                      USCIS 128-Question Civics Test →
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Compact How-To (Sole Primary-Keyword H2) */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Use This Free N-400 Practice Test
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Pick your filing window in the <strong>Filing-Date Router</strong> to lock in your
              Form N-400 edition and civics rules.
            </li>
            <li>
              Turn on <strong>Hide Question Text</strong>, tap{" "}
              <strong>Play / Repeat Officer Audio</strong>, and use{" "}
              <strong>Rephrase in Simpler English</strong> if you need simpler wording before
              answering aloud.
            </li>
            <li>
              Review your <strong>4-Domain Practice Readiness Report</strong> and drill any flagged
              items in the full question library or glossary.
            </li>
          </ol>
        </section>

        {/* 6 Static Sample Scenarios (SSR) */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            6 Sample N-400 Practice Questions &amp; Officer Rephrases
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {SAMPLE_SCENARIOS.map((s) => (
              <article key={s.tag} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-[11px] font-extrabold uppercase text-[#1D4ED8]">{s.tag}</p>
                <h3 className="mt-1 text-sm font-bold text-fg">&ldquo;{s.prompt}&rdquo;</h3>
                <p className="mt-1.5 text-xs text-slate-500">
                  <strong>Rephrase:</strong> &ldquo;{s.rephrase}&rdquo;
                </p>
                <p className="mt-1.5 text-xs font-semibold text-emerald-800">
                  Passing pattern: {s.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            N-400 Practice Test FAQ
          </h2>
          <div className="mt-5 space-y-5">
            {FAQS.map((item) => (
              <div key={item.q} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                <h3 className="text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Links */}
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Need Full Explanations or Key Legal Definitions?
            </h2>
            <p className="text-xs text-slate-600">
              Browse every Form N-400 section or review 54 plain-English terms with 0.75× audio flashcards.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/n400-interview-questions"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              N-400 Interview Questions →
            </Link>
            <Link
              href="/us-citizenship/n400-definitions"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              N-400 Definitions →
            </Link>
            <Link
              href="/us-citizenship/reading-writing-practice-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              Reading &amp; Writing Test →
            </Link>
            <Link
              href="/us-citizenship"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              U.S. Citizenship Hub →
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

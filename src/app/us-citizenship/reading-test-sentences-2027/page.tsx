import Link from "next/link";
import ReadingSentencesEngine from "@/components/exam/ReadingSentencesEngine";
import PageShell from "@/components/shell/PageShell";
import {
  FORTY_FIVE_READING_SENTENCES,
  READING_PRONUNCIATION_TRAPS,
  READING_TOPICS,
} from "@/data/uscisReadingSentences";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `USCIS Reading Test Sentences (45 Free Drills) · ${SITE_NAME}`,
  description:
    "Practice 45 original USCIS reading test sentences built from all 64 official rev. 08/08 words. Free 0.75x audio, word tap, content highlights & PDF.",
  path: "/us-citizenship/reading-test-sentences-2027",
  keywords: [
    "uscis reading test sentences",
    "uscis reading test examples",
    "us citizenship reading test practice",
    "us citizenship reading test",
    "uscis reading test sentences pdf",
  ],
});

const FAQS = [
  {
    q: "Did USCIS change the reading test sentences for 2026 or 2027?",
    a: "No. The October 20, 2025 naturalization update (90 FR 45047) expanded only the Civics test to 128 questions for new filers. As of December 30, 2026, USCIS still uses the rev. 08/08 English Reading Vocabulary list and the 1-of-3 passing standard for 2026 and 2027 interviews.",
  },
  {
    q: "Are these the exact official sentences used at the USCIS interview?",
    a: "No website has a secret list of official sentences because USCIS publishes only the 64-entry Reading Vocabulary list, not a locked sentence bank. Every question on this page is an original drill built strictly from those 64 official entries (71 expanded forms)—with zero out-of-vocabulary words.",
  },
  {
    q: "Do I have to answer the question I read aloud on the reading test?",
    a: "No. On the English reading test, your only job is to read the sentence displayed on the tablet aloud clearly. Answering civics questions happens separately during the Civics portion of your interview.",
  },
  {
    q: 'Will a strong accent or skipping a small word like "the" fail my reading test?',
    a: "Not by itself. USCIS Scoring Guidelines state that applicants cannot be failed solely for an accent, and omitting a short function word (such as a or the) is allowed when the sentence meaning stays clear. Focus on saying every content word—names, places, holidays, and verbs—without long pauses.",
  },
  {
    q: "Can I get U.S. citizenship if I cannot read English?",
    a: "You may qualify for an English reading and writing exemption if, on the exact date you file Form N-400, you meet the 50/20 rule (age 50+ with 20+ years as a permanent resident), the 55/15 rule (age 55+ with 15+ years), or the 65/20 rule (age 65+ with 20+ years), or if USCIS approves a Form N-648 medical disability waiver. You still take the civics test in your native language unless also exempted.",
  },
  {
    q: "What happens if I miss all 3 reading sentences at my interview?",
    a: "Under 8 CFR 312.5(a), USCIS schedules one automatic retest 60 to 90 days after your initial interview. You retake only the failed portion—you do not repeat the Writing or Civics sections you already passed.",
  },
];

export default function ReadingTestSentencesPage() {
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
      eyebrow="USCIS READING TEST · 45 SENTENCES · 100% OFFICIAL REV. 08/08 VOCAB"
      title="USCIS Reading Test Sentences"
      description="Practice 45 original USCIS reading test sentences built strictly from all 64 entries (71 expanded forms) on the official rev. 08/08 Reading Vocabulary list—still current for 2026 and 2027 interviews, with zero out-of-vocabulary words and zero login. Listen at 1.0× or 0.75× slow speed, tap any single word to hear its pronunciation, highlight must-say content words, rehearse a 1-of-3 tablet self-check mock, or print a watermark-free 45-sentence PDF."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        {
          label: "USCIS Reading Test Sentences",
          href: "/us-citizenship/reading-test-sentences-2027",
        },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Interactive Reading Cards & Tablet Mock Studio */}
        <ReadingSentencesEngine />

        {/* Static HTML Quick Specs Table (GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              USCIS Reading Test Sentences — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official Vocabulary Basis
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    Official USCIS <code className="font-mono">rev. 08/08</code> Reading Vocabulary (
                    <code className="font-mono">reading_vocab.pdf</code>,{" "}
                    <strong>64 entries / 71 expanded forms</strong> across 8 categories). All 45
                    interrogative drills cover 100% of those 64 entries with{" "}
                    <strong>0 out-of-vocabulary words</strong>. Unchanged by the October 20, 2025
                    civics update (<code className="font-mono">90 FR 45047</code>).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Exam Pass &amp; Stopping Rule
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    The USCIS officer shows up to <strong>3 sentences</strong>; reading{" "}
                    <strong>1 of 3</strong> aloud clearly passes immediately and stops the reading
                    test (USCIS Policy Manual Vol. 12, Part E, Ch. 2). You do not need to answer
                    the question you read.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Audio &amp; Pronunciation Tools
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Browser Web Speech playback (<strong>1.0×</strong> normal /{" "}
                    <strong>0.75×</strong> slow + device voice selector; voice clarity depends on
                    your device OS), <strong>tap any individual word</strong> to hear it alone,{" "}
                    <strong>Hands-Free Loop</strong> (listen → 4s repeat pause → next), and a{" "}
                    <strong>12-word Pronunciation Traps</strong> reference table.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Content Highlight &amp; Tablet Mock
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Toggle <strong>Highlight Content Words</strong> to distinguish meaning-carrying
                    words from skippable short articles (<code className="font-mono">a</code>,{" "}
                    <code className="font-mono">the</code>, <code className="font-mono">of</code>),
                    switch on <strong>Large Text (A+)</strong>, and rehearse a{" "}
                    <strong>1-of-3 Tablet Mock</strong> (self-assessment drill modeled on the
                    real tablet layout; final grading always rests with the USCIS officer).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Cost &amp; PDF
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>$0 forever</strong> — no login, browser-local mastery tracking, and a
                    watermark-free <strong>Print / Save 45-Sentence PDF</strong> sheet with all 45
                    questions and all 64 official reading vocabulary entries.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    December 30, 2026 · Independent study tool (not affiliated with USCIS, not legal
                    advice).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Compact 3-Step How To (Sole Primary-Keyword H2) */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Practice USCIS Reading Test Sentences
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Pick <strong>Reading Cards (45)</strong> (filter by topic or{" "}
              <strong>Pronunciation Traps Only</strong>), <strong>Hands-Free Loop</strong>, or{" "}
              <strong>1-of-3 Tablet Mock</strong> to rehearse the real three-sentence cutoff.
            </li>
            <li>
              Turn on <strong>Highlight Content Words</strong>, tap any tricky word to hear it at{" "}
              <strong>0.75× Slow</strong>, and read each question aloud before marking{" "}
              <strong>Mastered</strong> or <strong>Needs Practice</strong>.
            </li>
            <li>
              Click <strong>Print / Save 45-Sentence PDF</strong> for a clean copy of all 45 drills
              and the 64-entry official vocabulary list.
            </li>
          </ol>
        </section>

        {/* Static HTML Full 45-Sentence Directory (SSR) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              All 45 USCIS Reading Test Examples (100% Official rev. 08/08 Words)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              USCIS publishes the official{" "}
              <a
                href="https://www.uscis.gov/sites/default/files/document/guides/reading_vocab.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                Reading Vocabulary List (rev. 08/08 PDF)
              </a>{" "}
              rather than a fixed bank of test sentences. Every question below is an original drill
              aligned with the interrogative style in USCIS Scoring Guidelines and verified to use
              only those 64 official entries (71 expanded forms).
            </p>
          </div>
          <div className="divide-y divide-slate-200">
            {READING_TOPICS.map((topic) => {
              const items = FORTY_FIVE_READING_SENTENCES.filter((s) => s.topic === topic);
              return (
                <div key={topic} className="p-5 sm:p-6">
                  <h3 className="font-display text-base font-bold text-[#1D4ED8]">
                    {topic} ({items.length} Sentences)
                  </h3>
                  <ol className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-fg"
                      >
                        <span className="mr-1.5 font-mono text-xs font-bold text-slate-500">
                          {item.number}.
                        </span>
                        <span className="font-semibold">{item.text}</span>
                        {item.trickyWords.length > 0 && (
                          <span className="ml-2 inline-block rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                            {item.trickyWords.join(", ")}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
        </section>

        {/* 12 High-Risk Pronunciation Traps */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              12 USCIS Reading Pronunciation Traps to Practice First
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Officers never fail you for an accent alone, but swapping a content word or dropping a
              key ending can change meaning. Filter by <strong>Pronunciation Traps Only</strong>{" "}
              above to drill these 12 words in context.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Official Word</th>
                  <th className="px-5 py-3">Common Slip</th>
                  <th className="px-5 py-3">Clear Reading Tip</th>
                  <th className="px-5 py-3">Example #</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {READING_PRONUNCIATION_TRAPS.map((trap) => {
                  const found = FORTY_FIVE_READING_SENTENCES.find((s) => s.id === trap.sampleId);
                  return (
                    <tr key={trap.word}>
                      <td className="px-5 py-3 font-bold text-fg">{trap.word}</td>
                      <td className="px-5 py-3 text-rose-700">{trap.commonSlip}</td>
                      <td className="px-5 py-3">{trap.tip}</td>
                      <td className="px-5 py-3 font-mono font-bold text-[#1D4ED8]">
                        {found ? `#${found.number}` : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Scoring Rules, Vocabulary Separation & Exemptions */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-fg">
            USCIS Reading Scoring Rules, Vocabulary Separation &amp; Exemptions
          </h2>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong>What passes vs. what fails:</strong> Under the{" "}
              <a
                href="https://www.uscis.gov/policy-manual/volume-12-part-e-chapter-2"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                USCIS Policy Manual (Vol. 12, Part E, Ch. 2)
              </a>{" "}
              and{" "}
              <a
                href="https://www.uscis.gov/sites/default/files/document/guides/Test_Scoring_Guidelines.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                USCIS Scoring Guidelines
              </a>
              , accents, minor intonation slips, or omitting a short function word (
              <code className="font-mono text-xs">a</code>,{" "}
              <code className="font-mono text-xs">the</code>) do not fail your sentence when the
              meaning stays clear. Omitting or substituting a content word, pausing for an extended
              stretch, or mispronouncing words so the officer cannot understand the meaning counts
              as a miss.
            </li>
            <li>
              <strong>Keep Reading and Writing word lists separate:</strong> USCIS Teacher Guide{" "}
              <code className="font-mono text-xs">M-1178</code> advises studying the 64-entry
              Reading list and 75-entry Writing list separately—Reading includes question words and{" "}
              <code className="font-mono text-xs">U.S.</code>, while Writing adds months, state
              names, and numbers. Pair this page with our{" "}
              <Link
                href="/us-citizenship/writing-test-sentences-2027"
                className="font-bold text-[#1D4ED8] underline"
              >
                USCIS Writing Test Sentences
              </Link>{" "}
              or the combined{" "}
              <Link
                href="/us-citizenship/reading-writing-practice-test"
                className="font-bold text-[#1D4ED8] underline"
              >
                US Citizenship Reading &amp; Writing Test
              </Link>
              .
            </li>
            <li>
              <strong>2025–2027 test rules:</strong> The October 20, 2025 naturalization update (
              <code className="font-mono text-xs">90 FR 45047</code>) changed only the Civics bank
              to 128 questions. As of December 30, 2026, USCIS has not changed the{" "}
              <code className="font-mono text-xs">rev. 08/08</code> Reading Vocabulary list or the
              1-of-3 reading standard for 2026 or 2027 interviews.
            </li>
            <li>
              <strong>Age &amp; medical exemptions (no 90-day early-filing grace period):</strong>{" "}
              Under USCIS Policy Manual Vol. 12, Part E, Ch. 2, English exemptions (50/20, 55/15,
              and 65/20) are measured strictly on the date you file Form N-400—do not assume the
              90-day early-filing rule applies to exemption age or green-card years. Applicants with
              qualifying disabilities may request a Form N-648 medical waiver.{" "}
              <span className="text-slate-500">(Informational summary only; not legal advice.)</span>
            </li>
          </ul>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            USCIS Reading Test Sentences FAQ
          </h2>
          <div className="mt-5 space-y-5">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="border-b border-slate-100 pb-4 last:border-none last:pb-0"
              >
                <h3 className="text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Citizenship Tracks */}
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Continue Your Naturalization Interview Prep
            </h2>
            <p className="text-xs text-slate-600">
              Pair your reading drills with Writing dictation, the 128-question civics bank, and
              senior 65/20 exemption prep.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/reading-writing-practice-test"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              Reading &amp; Writing Test →
            </Link>
            <Link
              href="/us-citizenship/writing-test-sentences-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              50 Writing Sentences →
            </Link>
            <Link
              href="/us-citizenship/reading-writing-vocabulary-list"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              Official Vocabulary Lists (98 Words) →
            </Link>
            <Link
              href="/us-citizenship/128-civics-questions-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              128 Civics Questions →
            </Link>
            <Link
              href="/us-citizenship/65-20-exemption-practice-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              65/20 Exemption Track →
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

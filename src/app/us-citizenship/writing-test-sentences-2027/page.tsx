import Link from "next/link";
import WritingSentencesEngine from "@/components/exam/WritingSentencesEngine";
import PageShell from "@/components/shell/PageShell";
import {
  FIFTY_WRITING_SENTENCES,
  WRITING_SPELLING_TRAPS,
  WRITING_TOPICS,
} from "@/data/uscisWritingSentences";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `USCIS Writing Test Sentences (50 Free Drills & PDF) · ${SITE_NAME}`,
  description:
    "Practice 50 original USCIS writing test sentences built strictly from all 75 official rev. 08/08 words. Free audio dictation, tablet pad & printable PDF.",
  path: "/us-citizenship/writing-test-sentences-2027",
  keywords: [
    "uscis writing test sentences",
    "uscis writing test sentences pdf",
    "uscis writing test examples",
    "us citizenship writing test practice",
    "us citizenship writing test 2026",
  ],
});

const FAQS = [
  {
    q: "Did USCIS change the writing test sentences for 2026 or 2027?",
    a: "No. The October 20, 2025 naturalization update (90 FR 45047) changed only the Civics test to 128 questions. As of December 29, 2026, USCIS has not announced any change to the rev. 08/08 English writing vocabulary list or the 1-of-3 passing standard for 2026 or 2027.",
  },
  {
    q: "Are these the exact official USCIS writing test sentences?",
    a: "No website has a secret list of official sentences because USCIS publishes only the 75-entry Writing Vocabulary list, not a fixed sentence bank. Every sentence on this page is an original drill restricted strictly to those 75 official words—with zero out-of-vocabulary terms.",
  },
  {
    q: 'Why does "U.S." fail the writing test when "Washington, D.C." passes?',
    a: 'USCIS Scoring Guidelines prohibit abbreviations on the writing test unless printed on the official Writing Vocabulary list. "Washington, D.C." appears verbatim on writing_vocab.pdf, whereas "U.S." appears only on the Reading list—so always write out "United States".',
  },
  {
    q: 'Can I write "50" instead of "fifty" or "100" instead of "one hundred"?',
    a: 'Yes. Both the official rev. 08/08 writing list ("fifty/50", "one hundred/100") and the USCIS Policy Manual confirm that numbers may be written as either spelled-out words or numerals.',
  },
  {
    q: "How should I prepare for writing on the USCIS digital tablet?",
    a: "USCIS field offices administer the writing test on a digital tablet using a stylus or your finger, and resting your palm on the glass can feel awkward if you only practiced on a keyboard. Switch to Draw on Tablet above on a phone or tablet to rehearse clear letter spacing, and ask the officer to clear the box if a stroke slips before submitting.",
  },
  {
    q: "What happens if I fail all 3 writing sentences at my interview?",
    a: "Under 8 CFR 312.5(a), USCIS gives you one automatic retest scheduled 60 to 90 days after your initial interview. You retake only the failed portion—you do not have to repeat the Reading or Civics parts you already passed.",
  },
];

export default function WritingTestSentencesPage() {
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
      eyebrow="USCIS WRITING TEST · 50 SENTENCES · 100% OFFICIAL REV. 08/08 VOCAB"
      title="USCIS Writing Test Sentences"
      description="Practice 50 original USCIS writing test sentences built strictly from all 75 entries on the official rev. 08/08 Writing Vocabulary list—zero out-of-vocabulary words, zero login, and zero paywall. Listen at normal or slow speed, check spelling with USCIS-style forgiving grading and illegal-abbreviation alerts, rehearse on the on-screen tablet handwriting pad, or print a watermark-free 50-sentence PDF worksheet."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        {
          label: "USCIS Writing Test Sentences",
          href: "/us-citizenship/writing-test-sentences-2027",
        },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Interactive Writing Dictation Studio */}
        <WritingSentencesEngine />

        {/* Static HTML Quick Specs Table (GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              USCIS Writing Test Sentences — Quick Specs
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
                    Official USCIS <code className="font-mono">rev. 08/08</code> Writing Vocabulary (
                    <code className="font-mono">writing_vocab.pdf</code>,{" "}
                    <strong>75 entries</strong> across 8 categories). All 50 sentences on this
                    page cover 100% of those 75 entries with <strong>0 out-of-vocabulary words</strong>.
                    Unchanged by the October 20, 2025 civics update (<code className="font-mono">90 FR 45047</code>).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Exam Pass Rule
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    The USCIS officer dictates up to <strong>3 sentences</strong> aloud; correctly
                    writing <strong>1 of 3</strong> passes immediately and ends the writing portion
                    (USCIS Policy Manual Vol. 12, Part E, Ch. 2).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Dual Grading Modes
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>USCIS-Style Forgiving Mode</strong> (ignores capitalization,
                    punctuation, one harmless article omission, and accepts{" "}
                    <code className="font-mono">50/fifty</code> or{" "}
                    <code className="font-mono">100/one hundred</code> while flagging illegal
                    abbreviations like <code className="font-mono">U.S.</code>,{" "}
                    <code className="font-mono">Pres.</code>, and{" "}
                    <code className="font-mono">Feb.</code>) + <strong>Strict Spelling Mode</strong>.
                    Final grading always rests with the USCIS officer.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Audio &amp; Tablet Practice
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Browser Web Speech dictation (<strong>1.0×</strong> normal /{" "}
                    <strong>0.8×</strong> slow + device voice selector when available),{" "}
                    <strong>Ask Officer to Repeat (No Penalty)</strong>,{" "}
                    <strong>1-of-3 Exam Mock</strong>, and an on-screen{" "}
                    <strong>Draw on Tablet</strong> stylus/finger canvas (self-check against the
                    model sentence; no handwriting OCR).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Cost &amp; PDF
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>$0 forever</strong> — no account, browser-local mastery tracking, and a
                    watermark-free <strong>Print / Save 50-Sentence PDF</strong> copy sheet
                    containing all 75 official words and 50 ruled writing lines.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    December 29, 2026 · Independent study tool (not affiliated with USCIS, not legal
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
            How to Practice USCIS Writing Test Sentences
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Choose <strong>Dictation Practice</strong> (filter by topic or{" "}
              <strong>Spelling Traps Only</strong>) or launch <strong>1-of-3 Exam Mock</strong> to
              mirror the real three-sentence cutoff.
            </li>
            <li>
              Keep <strong>No Peek</strong> on, listen at <strong>1.0×</strong> or{" "}
              <strong>0.8×</strong>, and type under <strong>USCIS-Style Forgiving</strong> grading
              or switch to <strong>Draw on Tablet</strong> to rehearse stylus or finger spacing.
            </li>
            <li>
              Click <strong>Print / Save 50-Sentence PDF</strong> to export all 50 copy lines and
              the 75-entry official word list.
            </li>
          </ol>
        </section>

        {/* Static HTML Full 50-Sentence Directory (SSR) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              All 50 USCIS Writing Test Examples (100% Official rev. 08/08 Words)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              USCIS publishes the official{" "}
              <a
                href="https://www.uscis.gov/sites/default/files/document/guides/writing_vocab.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                Writing Vocabulary List (rev. 08/08 PDF)
              </a>{" "}
              rather than a fixed sentence bank. Every sentence below is an original drill built
              exclusively from those 75 official entries.
            </p>
          </div>
          <div className="divide-y divide-slate-200">
            {WRITING_TOPICS.map((topic) => {
              const items = FIFTY_WRITING_SENTENCES.filter((s) => s.topic === topic);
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

        {/* 12 High-Risk Spelling Traps */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              12 Hardest USCIS Writing Spelling Traps to Drill First
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Most writing errors happen on a dozen multi-syllable months, holidays, and civics
              nouns. Use <strong>Spelling Traps Only</strong> in the dictation box above to isolate
              these sentences.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Official Word</th>
                  <th className="px-5 py-3">Common Mistake</th>
                  <th className="px-5 py-3">Memory Tip</th>
                  <th className="px-5 py-3">Example #</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {WRITING_SPELLING_TRAPS.map((trap) => {
                  const found = FIFTY_WRITING_SENTENCES.find((s) => s.id === trap.sampleId);
                  return (
                    <tr key={trap.word}>
                      <td className="px-5 py-3 font-bold text-fg">{trap.word}</td>
                      <td className="px-5 py-3 font-mono text-rose-700">{trap.commonMistake}</td>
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

        {/* Compact Scoring & Abbreviation Checklist */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-fg">
            USCIS Writing Scoring Rules &amp; Abbreviation Warning
          </h2>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong>Meaning beats perfection:</strong> Under the{" "}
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
              , minor spelling, capitalization, or punctuation slips do not fail your sentence as
              long as the officer can read its meaning clearly.
            </li>
            <li>
              <strong>Never abbreviate dictated words:</strong> Writing{" "}
              <code className="font-mono text-xs">U.S.</code>,{" "}
              <code className="font-mono text-xs">Pres.</code>,{" "}
              <code className="font-mono text-xs">Feb.</code>,{" "}
              <code className="font-mono text-xs">Sept.</code>, or{" "}
              <code className="font-mono text-xs">NYC</code> fails the writing test. Spell out{" "}
              <em>United States</em>—the only abbreviation printed on the official writing list is{" "}
              <em>Washington, D.C.</em>
            </li>
            <li>
              <strong>Numbers work either way:</strong> Writing{" "}
              <code className="font-mono text-xs">50</code> or <em>fifty</em> and{" "}
              <code className="font-mono text-xs">100</code> or <em>one hundred</em> are both
              accepted. Need the full 6-scenario Pass vs. Fail grading table or Reading test
              practice? Open our{" "}
              <Link
                href="/us-citizenship/reading-writing-practice-test"
                className="font-bold text-[#1D4ED8] underline"
              >
                US Citizenship Reading &amp; Writing Test →
              </Link>
            </li>
          </ul>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            USCIS Writing Test Sentences FAQ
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
              Pair your writing drills with Reading practice, the 128-question civics bank, and
              Form N-400 oral interview review.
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
              href="/us-citizenship/reading-test-sentences-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              45 Reading Sentences →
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
              href="/us-citizenship/n400-practice-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              N-400 Audio Mock →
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

import Link from "next/link";
import ReadingWritingEngine from "@/components/exam/ReadingWritingEngine";
import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `US Citizenship Reading and Writing Test (Free 2026 Drill) · ${SITE_NAME}`,
  description:
    "Practice the US citizenship reading and writing test free with no login. Official rev. 08/08 vocab, USCIS-style forgiving grading, tablet pad & PDF sheet.",
  path: "/us-citizenship/reading-writing-practice-test",
  keywords: [
    "us citizenship reading and writing test",
    "us citizenship reading and writing test pdf 2026",
    "us citizenship reading and writing test 2026",
    "us citizenship reading and writing test pdf",
    "us citizenship reading and writing test 2025",
  ],
});

const SAMPLE_PAIRS = [
  {
    topic: "People & Civics",
    reading: "Who was the first President?",
    writing: "Washington was the first President.",
  },
  {
    topic: "Holidays",
    reading: "When is Independence Day?",
    writing: "Independence Day is in July.",
  },
  {
    topic: "Government",
    reading: "Where does Congress meet?",
    writing: "Congress meets in Washington, D.C.",
  },
  {
    topic: "Symbols",
    reading: "What are the colors of the American flag?",
    writing: "The flag is red, white, and blue.",
  },
  {
    topic: "Places & Numbers",
    reading: "How many states does the United States have?",
    writing: "The United States has fifty states. (or 50)",
  },
  {
    topic: "Voting",
    reading: "When do we vote for President?",
    writing: "We vote for President in November.",
  },
];

const FAQS = [
  {
    q: "Did the October 2025 or 2026 USCIS update change the English reading and writing vocabulary list?",
    a: "No. Federal Register 90 FR 45047 (effective October 20, 2025) expanded only the Civics test to 128 official questions for applications filed on or after that date. As of December 29, 2026, USCIS still uses the rev. 08/08 English reading and writing vocabulary lists.",
  },
  {
    q: "Does USCIS publish an official list of reading and writing test sentences?",
    a: "No. USCIS publishes only the official Reading (64 entries) and Writing (75 entries) vocabulary lists, plus classroom copy sheets. Field officers generate test sentences from those words, so every practice sentence on this page is an original drill strictly restricted to official rev. 08/08 vocabulary.",
  },
  {
    q: "What if the USCIS digital tablet stylus stops working during my writing test?",
    a: "You can write with your finger on the tablet screen or ask the officer to reset the writing field before submitting. Use the Draw on Tablet mode above on your phone or tablet to get comfortable spacing letters cleanly with either a stylus or a finger.",
  },
  {
    q: "Can I ask the USCIS officer to repeat a writing sentence without losing points?",
    a: "Yes. Asking the officer to repeat a dictated sentence carries zero penalty, and you can also fix a word on the tablet before tapping submit. However, long extended pauses while reading a sentence aloud can count against you.",
  },
  {
    q: 'Why does writing "U.S." fail when "U.S." is on the USCIS Reading list?',
    a: '"U.S." appears only on the official Reading vocabulary list, not the Writing list (which lists "United States"). Because USCIS Scoring Guidelines disallow abbreviations on the writing test—except "Washington, D.C.", which is explicitly printed on the Writing list—always spell out "United States".',
  },
  {
    q: "How hard is the USCIS reading and writing test to pass?",
    a: "In the latest USCIS Naturalization Test Performance breakdown (FY 2022, excluding Form N-648 filers), 97% of applicants passed the reading portion (USCIS did not publish a separate standalone writing-only pass rate in that release). Most writing failures happen on tricky spellings like February, Independence Day, Thanksgiving, and Delaware, which you can isolate with the Tricky 9 Words filter above.",
  },
];

export default function ReadingWritingPracticeTestPage() {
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
      eyebrow="USCIS ENGLISH TEST · OFFICIAL REV. 08/08 VOCABULARY"
      title="US Citizenship Reading and Writing Test"
      description="Practice the English reading and writing portion of the naturalization interview free with zero signup. Built strictly from the official USCIS rev. 08/08 vocabulary lists (unchanged by the October 20, 2025 civics overhaul), with blind-audio dictation, USCIS-style forgiving grading, an on-screen tablet handwriting pad, and a watermark-free Print / Save as PDF study sheet."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        {
          label: "Reading & Writing Test",
          href: "/us-citizenship/reading-writing-practice-test",
        },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Interactive Reading & Writing Studio */}
        <ReadingWritingEngine />

        {/* Static HTML Quick Specs Table (GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              US Citizenship Reading and Writing Test — Quick Specs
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
                    <strong>64 entries</strong> / 71 expanded terms) and Writing Vocabulary (
                    <strong>75 entries</strong> / 81 unique expanded terms). Unchanged by the
                    October 20, 2025 civics test update (<code className="font-mono">90 FR 45047</code>).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Pass Rule &amp; Exam Format
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Up to <strong>3 reading sentences</strong> (questions) and{" "}
                    <strong>3 writing sentences</strong> (statements) on a USCIS digital tablet.
                    Correctly reading <strong>1 of 3</strong> and writing <strong>1 of 3</strong>{" "}
                    passes each part immediately.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Grading Modes
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>USCIS-Style Forgiving Mode</strong> (ignores capitalization,
                    punctuation, one harmless article omission, and accepts{" "}
                    <code className="font-mono">50/fifty</code> or{" "}
                    <code className="font-mono">100/one hundred</code> while flagging illegal
                    abbreviations) + <strong>Strict Spelling Mode</strong>. Final grading at the
                    interview always rests with the USCIS officer.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Audio &amp; Tablet Practice
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Browser Web Speech audio (1.0× normal / 0.8× slow + device voice selector when
                    supported), Ask Officer to Repeat (No Penalty), plus an on-screen{" "}
                    <strong>Draw on Tablet</strong> stylus/finger practice pad (self-check against
                    the model sentence; no handwriting OCR).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Cost &amp; PDF
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>$0 forever</strong> — zero login, browser-local progress, watermark-free{" "}
                    <strong>Print / Save as PDF</strong> study sheet (both full lists + 30 practice
                    sentences), plus direct links to official USCIS PDFs.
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

        {/* Compact How-To (Sole Primary-Keyword H2) */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Use This US Citizenship Reading and Writing Test
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Pick <strong>Exam Simulation (1 of 3)</strong> for a realistic mock, or drill{" "}
              <strong>Reading Drill</strong>, <strong>Writing Dictation</strong>, and{" "}
              <strong>Paired Q→A</strong> separately per USCIS M-1178 guidance.
            </li>
            <li>
              In Writing mode, keep <strong>No Peek</strong> on, listen at <strong>1.0×</strong> or{" "}
              <strong>0.8×</strong>, and type under <strong>USCIS-Style Forgiving Mode</strong> or
              switch to <strong>Draw on Tablet</strong> to rehearse stylus/finger handwriting.
            </li>
            <li>
              Click <strong>Print / Save as PDF</strong> anytime to save both official{" "}
              <code className="font-mono text-xs">rev. 08/08</code> vocabulary lists and 30 practice
              sentences.
            </li>
          </ol>
        </section>

        {/* USCIS Forgiving vs Auto-Fail Grading Matrix */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              What Passes vs. What Fails on the USCIS Writing Test
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Under the official{" "}
              <a
                href="https://www.uscis.gov/sites/default/files/document/guides/Test_Scoring_Guidelines.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                USCIS Scoring Guidelines
              </a>
              , officers grade whether your written sentence conveys clear meaning rather than
              demanding spotless grammar.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Scenario</th>
                  <th className="px-5 py-3">Sample Written Input</th>
                  <th className="px-5 py-3">Typical Outcome</th>
                  <th className="px-5 py-3">Rule Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Missing capitalization or period</td>
                  <td className="px-5 py-3 font-mono">lincoln was president during the civil war</td>
                  <td className="px-5 py-3 font-extrabold text-emerald-700">Pass</td>
                  <td className="px-5 py-3">Capitalization and punctuation errors alone do not fail a readable sentence.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Digits vs. spelled numbers</td>
                  <td className="px-5 py-3 font-mono">The United States has 50 states.</td>
                  <td className="px-5 py-3 font-extrabold text-emerald-700">Pass</td>
                  <td className="px-5 py-3">Official writing vocabulary lists fifty/50 and one hundred/100 as equivalents.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Harmless short-word omission</td>
                  <td className="px-5 py-3 font-mono">Washington was first president</td>
                  <td className="px-5 py-3 font-extrabold text-emerald-700">Pass</td>
                  <td className="px-5 py-3">Omitting a short article (the/a) is accepted when sentence meaning stays intact.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Minor spelling slip on longer word</td>
                  <td className="px-5 py-3 font-mono">Presidents Day is in Febuary.</td>
                  <td className="px-5 py-3 font-extrabold text-emerald-700">Pass (Officer discretion)</td>
                  <td className="px-5 py-3">Minor spelling errors that preserve meaning are allowed; short-word swaps that change meaning fail.</td>
                </tr>
                <tr className="bg-rose-50/40">
                  <td className="px-5 py-3 font-bold text-fg">Unapproved abbreviations</td>
                  <td className="px-5 py-3 font-mono">Pres. Lincoln / Feb. / U.S.</td>
                  <td className="px-5 py-3 font-extrabold text-rose-700">Fail</td>
                  <td className="px-5 py-3">Abbreviations fail the writing test. Washington, D.C. is on the Writing list; U.S. is Reading-only—spell out United States.</td>
                </tr>
                <tr className="bg-rose-50/40">
                  <td className="px-5 py-3 font-bold text-fg">1–2 isolated words or illegible strokes</td>
                  <td className="px-5 py-3 font-mono">Lincoln war</td>
                  <td className="px-5 py-3 font-extrabold text-rose-700">Fail</td>
                  <td className="px-5 py-3">Writing isolated words, writing a different sentence, or illegible handwriting fails the attempt.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Official rev. 08/08 Vocabulary Comparison + 6 Sample Pairs */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Official USCIS Reading (64) vs. Writing (75) Vocabulary Lists
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              USCIS Teacher Guide M-1178 advises studying the{" "}
              <a
                href="https://www.uscis.gov/sites/default/files/document/guides/reading_vocab.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                official Reading PDF (rev. 08/08)
              </a>{" "}
              and{" "}
              <a
                href="https://www.uscis.gov/sites/default/files/document/guides/writing_vocab.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                official Writing PDF (rev. 08/08)
              </a>{" "}
              separately because Reading tests question words and full names, while Writing adds
              months, states, and numbers.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Reading (rev. 08/08)</th>
                  <th className="px-5 py-3">Writing (rev. 08/08)</th>
                  <th className="px-5 py-3">Key Differences to Watch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">People</td>
                  <td className="px-5 py-3 font-mono">2 entries</td>
                  <td className="px-5 py-3 font-mono">3 entries</td>
                  <td className="px-5 py-3">Reading uses full names (Abraham Lincoln, George Washington); Writing uses last names (Adams, Lincoln, Washington).</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Civics</td>
                  <td className="px-5 py-3 font-mono">14 entries</td>
                  <td className="px-5 py-3 font-mono">14 entries</td>
                  <td className="px-5 py-3">Writing adds American Indians, Civil War, flag, free, freedom of speech; Reading adds American flag, Bill of Rights, city, country, government.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Places</td>
                  <td className="px-5 py-3 font-mono">3 entries</td>
                  <td className="px-5 py-3 font-mono">9 entries</td>
                  <td className="px-5 py-3">Reading has America, United States, U.S.; Writing adds Alaska, California, Canada, Delaware, Mexico, New York City, Washington, Washington, D.C.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Months</td>
                  <td className="px-5 py-3 font-mono">0 entries</td>
                  <td className="px-5 py-3 font-mono">7 entries</td>
                  <td className="px-5 py-3">Writing only: February, May, June, July, September, October, November.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Holidays</td>
                  <td className="px-5 py-3 font-mono">7 entries</td>
                  <td className="px-5 py-3 font-mono">7 entries</td>
                  <td className="px-5 py-3">Identical across both lists (Presidents&apos; Day through Thanksgiving).</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Question Words</td>
                  <td className="px-5 py-3 font-mono">6 entries</td>
                  <td className="px-5 py-3 font-mono">0 entries</td>
                  <td className="px-5 py-3">Reading only: How, What, When, Where, Who, Why.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Verbs</td>
                  <td className="px-5 py-3 font-mono">12 entries</td>
                  <td className="px-5 py-3 font-mono">10 entries</td>
                  <td className="px-5 py-3">Reading includes do/does, elects, meet, name; Writing uses elect, meets.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Function &amp; Content</td>
                  <td className="px-5 py-3 font-mono">9 + 11 entries</td>
                  <td className="px-5 py-3 font-mono">10 + 15 entries</td>
                  <td className="px-5 py-3">Writing adds and, during, blue, red, white, taxes, fifty/50, one hundred/100.</td>
                </tr>
                <tr className="bg-slate-50/70 font-bold text-fg">
                  <td className="px-5 py-3">Total (Official Sheet)</td>
                  <td className="px-5 py-3 font-mono">64 entries (71 expanded)</td>
                  <td className="px-5 py-3 font-mono">75 entries (81 unique)</td>
                  <td className="px-5 py-3 font-normal text-slate-600">Washington appears in both People and Places on the Writing sheet; 46 expanded terms overlap.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-200 p-6">
            <h3 className="font-display text-lg font-bold text-fg">
              6 Original Sample Reading &amp; Writing Sentence Pairs
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              USCIS publishes vocabulary lists, not an official sentence bank. Every sample below is
              an original drill built strictly from the official rev. 08/08 lists.
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {SAMPLE_PAIRS.map((item) => (
                <article
                  key={item.reading}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <p className="text-[11px] font-extrabold uppercase text-[#1D4ED8]">
                    {item.topic}
                  </p>
                  <p className="mt-1 text-sm font-bold text-fg">
                    Read: &ldquo;{item.reading}&rdquo;
                  </p>
                  <p className="mt-1 text-xs font-semibold text-emerald-800">
                    Write: &ldquo;{item.writing}&rdquo;
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Retest & Exemptions Quick Reference */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Retest Rule &amp; Who Is Exempt From the English Test
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Rule / Exemption</th>
                  <th className="px-5 py-3">Requirement</th>
                  <th className="px-5 py-3">What Changes on Interview Day</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">One Automatic Retest</td>
                  <td className="px-5 py-3">Fail Reading, Writing, or Civics on your first interview</td>
                  <td className="px-5 py-3">USCIS reschedules a second interview <strong>60 to 90 days</strong> later; you retake only the failed portion.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">50/20 &amp; 55/15 Rules</td>
                  <td className="px-5 py-3">Age 50+ with 20+ years LPR, or age 55+ with 15+ years LPR at filing</td>
                  <td className="px-5 py-3">Exempt from English reading, writing, and speaking; you take Civics in your native language with an interpreter.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">65/20 Special Consideration</td>
                  <td className="px-5 py-3">Age 65+ with 20+ years LPR at filing</td>
                  <td className="px-5 py-3">
                    Exempt from English and study only the 20 starred civics questions — practice on our{" "}
                    <Link
                      href="/us-citizenship/65-20-exemption-practice-test"
                      className="font-bold text-[#1D4ED8] underline"
                    >
                      65/20 Exemption Practice Test →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Form N-648 Medical Exception</td>
                  <td className="px-5 py-3">Physical, developmental, or mental impairment preventing English/Civics learning</td>
                  <td className="px-5 py-3">
                    Certified by a licensed MD, DO, or clinical psychologist within 180 days before filing N-400 (per{" "}
                    <a
                      href="https://www.uscis.gov/policy-manual/volume-12-part-e-chapter-2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1D4ED8] underline"
                    >
                      USCIS Policy Manual Vol. 12, Part E, Ch. 2
                    </a>
                    ).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            US Citizenship Reading and Writing Test FAQ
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
              Prepare for the Rest of Your USCIS Interview
            </h2>
            <p className="text-xs text-slate-600">
              Practice the 2025/2026 128-question civics bank and oral Form N-400 eligibility review.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/128-civics-questions-test"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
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
              href="/us-citizenship/writing-test-sentences-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              50 Writing Test Sentences →
            </Link>
            <Link
              href="/us-citizenship/reading-test-sentences-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              45 Reading Test Sentences →
            </Link>
            <Link
              href="/us-citizenship/reading-writing-vocabulary-list"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              Official Vocabulary Lists (98 Words) →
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

import Link from "next/link";
import VocabListEngine from "@/components/exam/VocabListEngine";
import PageShell from "@/components/shell/PageShell";
import {
  LANGUAGE_SPELLING_TRAPS,
  OFFICIAL_CATEGORIES,
  USCIS_VOCAB_ITEMS,
} from "@/data/uscisVocabList";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `USCIS Reading and Writing Vocabulary Lists · ${SITE_NAME}`,
  description:
    "Study all 64 USCIS Reading and 75 Writing vocabulary entries (rev. 08/08) free with no login. Audio pronunciation, mastery tracker, filters & printable PDF.",
  path: "/us-citizenship/reading-writing-vocabulary-list",
  keywords: [
    "uscis reading and writing vocabulary lists",
    "uscis reading test vocabulary list",
    "uscis writing test vocabulary list",
    "official uscis writing vocabulary list",
    "uscis reading vocabulary list",
  ],
});

const FAQS = [
  {
    q: "Did USCIS change the reading and writing vocabulary lists for 2025 or 2026?",
    a: "No. The October 20, 2025 naturalization update (90 FR 45047) changed only the Civics bank to 128 questions for new filers. As of December 31, 2026, USCIS still uses the rev. 08/08 Reading (64 entries) and Writing (75 PDF entries) vocabulary lists.",
  },
  {
    q: "Why does the official USCIS Writing list have 75 entries but 74 unique words?",
    a: "Washington is printed twice on the official writing_vocab.pdf—once under People (President George Washington) and once under Places (the state of Washington). Our mastery tracker counts 74 unique writing entries so checking off every word reaches 100% cleanly.",
  },
  {
    q: 'Why is "U.S." on the Reading list but not allowed on the Writing test?',
    a: 'USCIS Scoring Guidelines prohibit abbreviating dictated words on the writing test unless the abbreviation itself appears on the Writing list. "U.S." appears only on reading_vocab.pdf, whereas writing_vocab.pdf prints "United States" and "Washington, D.C.".',
  },
  {
    q: "Can I print in all capital letters on the USCIS tablet, or ask for paper?",
    a: "Yes—USCIS grades legibility and meaning rather than cursive style or capitalization, so clean block letters or all-caps printing is acceptable if every word is easy to read. USCIS also retains paper test sheets on a case-by-case basis if you have trouble using the digital stylus.",
  },
  {
    q: "Do I have to answer the question I read on the English reading test?",
    a: "No. On the reading portion you only read the displayed question aloud clearly. Civics questions and answers are tested separately during the oral Civics portion of your interview.",
  },
  {
    q: "Can I print only the vocabulary words I still miss?",
    a: "Yes. Check off words you already know in the interactive list above, choose Print: Unmastered Only in the layout selector, and click Print / Save PDF to export a clean, watermark-free review sheet of just your remaining words.",
  },
];

export default function ReadingWritingVocabularyListPage() {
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
      eyebrow="USCIS ENGLISH VOCABULARY · OFFICIAL REV. 08/08 · 98 UNIQUE ENTRIES"
      title="USCIS Reading and Writing Vocabulary Lists"
      description="Study every word on the official USCIS Reading (64 entries) and Writing (75 PDF entries / 74 unique words) vocabulary lists free with zero login. Filter shared vs. list-only words, tap any word for 1.0× or 0.75× slow audio, check off words you know, test spelling on a quick dictation & tablet pad, or print 4 watermark-free PDF layouts—including an Unmastered Only review sheet."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        {
          label: "Reading & Writing Vocabulary Lists",
          href: "/us-citizenship/reading-writing-vocabulary-list",
        },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Interactive 98-Word Vocabulary Studio */}
        <VocabListEngine />

        {/* Static HTML Quick Specs Table (GEO) */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              USCIS Reading and Writing Vocabulary — Quick Specs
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
                    Official USCIS <code className="font-mono">rev. 08/08</code> Reading Vocabulary
                    (<code className="font-mono">reading_vocab.pdf</code>,{" "}
                    <strong>64 entries / 71 expanded forms</strong>) and Writing Vocabulary (
                    <code className="font-mono">writing_vocab.pdf</code>,{" "}
                    <strong>75 PDF entries / 74 unique / 82 expanded / 81 unique expanded</strong>).{" "}
                    <em>Washington</em> appears twice on the Writing sheet (under both People and
                    Places).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    List Overlap (Exact Entries)
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>98 combined unique entries</strong>: <strong>40 shared</strong> across
                    both lists, <strong>24 Reading-only</strong> (including all 6 Question Words and{" "}
                    <code className="font-mono">U.S.</code>), and <strong>34 Writing-only</strong>{" "}
                    (including all 7 Months, 6 U.S. places including{" "}
                    <code className="font-mono">Washington, D.C.</code>, plus Canada and Mexico,{" "}
                    <code className="font-mono">fifty/50</code>, and{" "}
                    <code className="font-mono">one hundred/100</code>). Entries like{" "}
                    <code className="font-mono">is/are/was/be</code> vs.{" "}
                    <code className="font-mono">is/was/be</code> and{" "}
                    <code className="font-mono">citizen</code> vs.{" "}
                    <code className="font-mono">citizens</code> are matched by exact official entry
                    text.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    2025 / 2026 Policy Status
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Unchanged by the October 20, 2025 civics test expansion (
                    <code className="font-mono">90 FR 45047</code>). As of December 31, 2026, USCIS
                    continues to administer the <code className="font-mono">rev. 08/08</code>{" "}
                    English vocabulary lists with the <strong>1-of-3</strong> pass rule.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Audio, Mastery &amp; Practice
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Browser Web Speech pronunciation (<strong>1.0×</strong> normal /{" "}
                    <strong>0.75×</strong> slow + device voice selector), browser-local mastery
                    checkboxes (<strong>Reading X/64</strong>, <strong>Writing Y/74</strong>), smart
                    trap filters (<strong>Spelling Traps</strong>, <strong>Slash Variants</strong>,{" "}
                    <strong>No-Abbrev Alerts</strong>, <strong>Proper Nouns</strong>), plus a
                    collapsible <strong>Quick Word Dictation &amp; Tablet Pad</strong> drawer.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Print Layouts &amp; Cost
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>$0 forever</strong> — zero signup, 4 watermark-free printable layouts (
                    <strong>Complete Dual List</strong>, <strong>Unmastered Only</strong>,{" "}
                    <strong>Cut-Out Flashcards</strong>, and <strong>Ruled Dictation Sheet</strong>
                    ), plus direct links to official USCIS PDFs.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    December 31, 2026 · Independent study tool (not affiliated with USCIS, not legal
                    advice).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Compact 3-Step How To (Sole Primary-Keyword H2) */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Study the USCIS Reading and Writing Vocabulary Lists
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Switch between <strong>All 98 Unique</strong>, <strong>Reading Only (24)</strong>,{" "}
              <strong>Writing Only (34)</strong>, or <strong>Spelling Traps</strong> to separate
              reading recognition from writing recall.
            </li>
            <li>
              Tap any word to hear <strong>1.0×</strong> or <strong>0.75× Slow</strong>{" "}
              pronunciation, check off known words to track <strong>Reading X/64</strong> and{" "}
              <strong>Writing Y/74</strong>, and open{" "}
              <strong>Quick Word Dictation &amp; Tablet Pad</strong> for tricky spellings.
            </li>
            <li>
              Filter by <strong>Unmastered Only</strong> (which selects{" "}
              <strong>Print: Unmastered Only</strong>) and click <strong>Print / Save PDF</strong>{" "}
              to export a custom sheet or cut-out flashcards.
            </li>
          </ol>
        </section>

        {/* Complete Static HTML 98-Word Directory (SSR) */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Complete Official USCIS Reading (64) &amp; Writing (75) Vocabulary Lists
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Every entry below is sourced directly from the official{" "}
              <a
                href="https://www.uscis.gov/sites/default/files/document/guides/reading_vocab.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                USCIS Reading Vocabulary PDF (rev. 08/08)
              </a>{" "}
              and{" "}
              <a
                href="https://www.uscis.gov/sites/default/files/document/guides/writing_vocab.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                USCIS Writing Vocabulary PDF (rev. 08/08)
              </a>
              . Following USCIS Teacher Guide <code className="font-mono">M-1178</code>, study
              Reading and Writing separately so Reading-only abbreviations like{" "}
              <code className="font-mono">U.S.</code> do not slip into your writing test. On the
              official Writing sheet, <code className="font-mono">taxes</code> is classified under{" "}
              <strong>Other (Content)</strong> and <em>Washington</em> appears in both{" "}
              <strong>People</strong> and <strong>Places</strong>.
            </p>
          </div>
          <div className="divide-y divide-slate-200">
            {OFFICIAL_CATEGORIES.map((cat) => {
              const items = USCIS_VOCAB_ITEMS.filter((i) => i.primaryCategory === cat);
              if (items.length === 0) return null;
              return (
                <div key={cat} className="p-5 sm:p-6">
                  <h3 className="font-display text-base font-bold text-[#1D4ED8]">
                    {cat} ({items.length} Entries)
                  </h3>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-xs">
                      <thead className="border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-500">
                        <tr>
                          <th className="py-2 pr-4">Official Entry</th>
                          <th className="py-2 pr-4">List Scope</th>
                          <th className="py-2">Study &amp; Exam Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {items.map((item) => (
                          <tr key={item.id}>
                            <td className="py-2 pr-4 font-bold text-fg">{item.term}</td>
                            <td className="py-2 pr-4 font-mono text-[11px] font-bold">
                              {item.scope === "both" ? (
                                <span className="text-emerald-700">Reading + Writing</span>
                              ) : item.scope === "reading-only" ? (
                                <span className="text-[#1D4ED8]">Reading Only</span>
                              ) : (
                                <span className="text-[#EA580C]">Writing Only</span>
                              )}
                            </td>
                            <td className="py-2 text-slate-600">{item.note ?? "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Three-Column Scope Clarifier */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Reading &amp; Writing Vocabulary vs. Civics Answers vs. N-400 Definitions
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Interview Part</th>
                  <th className="px-5 py-3">What USCIS Tests</th>
                  <th className="px-5 py-3">Official Scope</th>
                  <th className="px-5 py-3">PassCrisp Study Tool</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">English Reading &amp; Writing</td>
                  <td className="px-5 py-3">
                    Reading <strong>1 of 3</strong> questions aloud and writing{" "}
                    <strong>1 of 3</strong> dictated sentences on a tablet or paper.
                  </td>
                  <td className="px-5 py-3">
                    <strong>64 Reading entries</strong> &amp; <strong>75 Writing PDF entries</strong>{" "}
                    (<code className="font-mono">rev. 08/08</code>) on this page.
                  </td>
                  <td className="px-5 py-3">
                    <Link
                      href="/us-citizenship/reading-writing-practice-test"
                      className="font-bold text-[#1D4ED8] underline"
                    >
                      Reading &amp; Writing Practice Test →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Civics Test (Oral Q&amp;A)</td>
                  <td className="px-5 py-3">
                    Answering U.S. history and government questions aloud (no multiple choice).
                  </td>
                  <td className="px-5 py-3">
                    <strong>128 questions</strong> (Form M-1778, filed Oct 20, 2025+) or 100
                    questions (filed earlier).
                  </td>
                  <td className="px-5 py-3">
                    <Link
                      href="/us-citizenship/128-civics-questions-test"
                      className="font-bold text-[#1D4ED8] underline"
                    >
                      128-Question Civics Test →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Form N-400 Review (Speaking)</td>
                  <td className="px-5 py-3">
                    Confirming your application history and explaining legal terms if asked.
                  </td>
                  <td className="px-5 py-3">
                    Part 11 / Part 9 Yes/No legal terms (<em>persecute</em>, <em>noncombatant</em>,{" "}
                    <em>oath</em>), <strong>not</strong> the reading/writing list.
                  </td>
                  <td className="px-5 py-3">
                    <Link
                      href="/us-citizenship/n400-definitions"
                      className="font-bold text-[#1D4ED8] underline"
                    >
                      N-400 Vocabulary Definitions →
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Spelling Traps by First Language + Concise Scoring Rules */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Common Writing Spelling Traps by First Language &amp; Official Scoring Rules
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">First Language</th>
                  <th className="px-5 py-3">High-Risk Official Words</th>
                  <th className="px-5 py-3">What Trips Up Applicants</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {LANGUAGE_SPELLING_TRAPS.map((row) => (
                  <tr key={row.language}>
                    <td className="px-5 py-3 font-bold text-fg">{row.language}</td>
                    <td className="px-5 py-3 font-mono text-[#1D4ED8]">{row.words.join(", ")}</td>
                    <td className="px-5 py-3">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-200 p-6">
            <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700">
              <li>
                <strong>Meaning over perfection:</strong> Under the{" "}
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
                , minor spelling, capitalization, or punctuation slips do not fail a writing
                sentence when the meaning stays clear. Numbers may be written as words or digits (
                <code className="font-mono text-xs">fifty</code> or{" "}
                <code className="font-mono text-xs">50</code>).
              </li>
              <li>
                <strong>Zero unapproved abbreviations:</strong> Never write{" "}
                <code className="font-mono text-xs">U.S.</code>,{" "}
                <code className="font-mono text-xs">Pres.</code>,{" "}
                <code className="font-mono text-xs">Feb.</code>,{" "}
                <code className="font-mono text-xs">Sept.</code>, or{" "}
                <code className="font-mono text-xs">NYC</code> on the writing test. Spell out{" "}
                <em>United States</em>—the only abbreviation printed on the official Writing
                Vocabulary list is <em>Washington, D.C.</em> See the full 6-scenario Pass vs. Fail
                table on our{" "}
                <Link
                  href="/us-citizenship/reading-writing-practice-test"
                  className="font-bold text-[#1D4ED8] underline"
                >
                  US Citizenship Reading &amp; Writing Test →
                </Link>
              </li>
              <li>
                <strong>Tablet &amp; stylus legibility:</strong> Most USCIS field offices use a
                digital tablet with a stylus (or finger) for reading and writing, while retaining
                paper procedures on a case-by-case basis. Print letters clearly with visible word
                spacing—clean block printing or all-caps printing is fine as long as the officer can
                read every word.
              </li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-2xl font-bold text-fg">
            USCIS Reading and Writing Vocabulary Lists FAQ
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

        {/* Related Citizenship Prep */}
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6 print:hidden">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Turn Your Vocabulary Into Full Sentence &amp; Interview Practice
            </h2>
            <p className="text-xs text-slate-600">
              Once your word list is green, drill complete reading questions, dictated writing
              sentences, and the 128-question civics bank.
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
              href="/us-citizenship/writing-test-sentences-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              50 Writing Sentences →
            </Link>
            <Link
              href="/us-citizenship/128-civics-questions-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              128 Civics Questions →
            </Link>
            <Link
              href="/us-citizenship/n400-definitions"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              N-400 Definitions →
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

import Link from "next/link";
import N400DefinitionsTool from "@/components/exam/N400DefinitionsTool";
import PageShell from "@/components/shell/PageShell";
import { N400_CONFUSING_LADDERS } from "@/data/n400Definitions";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `N-400 Definitions & Vocabulary Flashcards (2026) · ${SITE_NAME}`,
  description:
    "Study 54 high-frequency USCIS N-400 vocabulary definitions in plain English with 0.75x audio flashcards, confusing-term tables, and printable PDF view.",
  path: "/us-citizenship/n400-definitions",
  keywords: [
    "n400 definitions",
    "n400 vocabulary definitions",
    "n400 part 12 vocabulary",
    "n400 word definitions",
    "n400 vocabulary words",
  ],
});

const FAQS = [
  {
    q: "Can I get a printable PDF of these N-400 definitions?",
    a: 'Yes. Click "Print / Save PDF" in the toolbar above and choose "Save as PDF" in your browser to export all 54 plain-English definitions and triggering questions with no email signup or watermark.',
  },
  {
    q: "What should I do if I blank out on a word's meaning during the interview?",
    a: 'Do not guess or try to recite a textbook sentence. Politely say "Could you please rephrase the question?" or give a quick real-life example (such as "like a speeding ticket" for cited).',
  },
  {
    q: "How simple can my spoken definition be during the interview?",
    a: 'Short everyday English works best. Saying "someone who regularly drinks too much alcohol" for habitual drunkard or "an official ticket or written fine" for cited clearly shows comprehension.',
  },
  {
    q: 'Why do some study guides say "N-400 Part 12 vocabulary" while newer ones say Part 9 or Part 11?',
    a: "USCIS renumbered the background Yes/No section across editions: Part 12 in pre-2024 forms, Part 9 in the 04/01/24 and 01/20/25 editions, and Part 11 in the 01/30/26 edition (mandatory January 19, 2027). The core legal vocabulary remains largely the same.",
  },
  {
    q: "What if the officer flips the wording of a question I practiced?",
    a: 'Officers sometimes reverse phrasing—for instance, asking "Are you up to date on your taxes?" instead of "Do you owe overdue taxes?". Knowing root words like owe, overdue, and fail lets you answer accurately regardless of phrasing.',
  },
  {
    q: "How should I practice these definitions inside full interview questions?",
    a: "Once you know the 54 core terms, review how they appear in full prompts on our N-400 Interview Questions Guide, then test your listening in our Free N-400 Practice Test.",
  },
];

export default function N400DefinitionsPage() {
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
      eyebrow="USCIS FORM N-400 · 54 HIGH-FREQUENCY TERMS (PART 11 / PART 9 / PART 12)"
      title="N-400 Vocabulary Definitions & Audio Flashcards"
      description="Learn 54 high-frequency USCIS Form N-400 vocabulary definitions in short, plain English—mapped across Edition 01/30/26 (Part 11), 01/20/25 (Part 9), and legacy Part 12. Search the glossary, practice with 0.75× audio flashcards, or print a clean PDF sheet free."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        { label: "N-400 Definitions", href: "/us-citizenship/n400-definitions" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Official USCIS Rule Callout (A-Level Core Differentiator) */}
        <section className="ex-card border-l-4 border-l-emerald-600 bg-emerald-50/40 p-5 sm:p-6">
          <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-800">
            Official USCIS Scoring Rule (v.10_20_25)
          </p>
          <h2 className="mt-1 font-display text-lg font-bold text-fg">
            You Do Not Need to Memorize Legal Dictionary Definitions
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
            According to{" "}
            <a
              href="https://www.uscis.gov/sites/default/files/document/guides/Test_Scoring_Guidelines.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1D4ED8] underline"
            >
              USCIS Test_Scoring_Guidelines.pdf
            </a>
            , <em>&ldquo;The ability to understand English will not be based on being asked to provide a definition of a word or phrase found in the Form N-400.&rdquo;</em>{" "}
            Officers only ask <em>&ldquo;What does X mean?&rdquo;</em> informally when an applicant
            hesitates, to confirm you understand the question you are answering under oath. A 5-to-10-word
            everyday answer is enough.
          </p>
        </section>

        {/* Interactive 54-Term Glossary & Audio Flashcards */}
        <N400DefinitionsTool />

        {/* 3 Confusing-Term Ladders (A-Level Core Differentiator) */}
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-fg">
              3 High-Confusion N-400 Word Ladders (Side-by-Side)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Plain-English vocabulary comparison only—not legal advice. Do not use a vocabulary
              chart to decide whether a specific past event requires a &ldquo;Yes&rdquo; answer on
              Form N-400.
            </p>
          </div>
          <div className="space-y-4">
            {N400_CONFUSING_LADDERS.map((ladder) => (
              <div key={ladder.id} className="ex-card p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-fg">{ladder.title}</h3>
                <p className="mt-1 text-xs text-slate-500">{ladder.subtitle}</p>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {ladder.items.map((it) => (
                    <div
                      key={it.term}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#1D4ED8]">
                        {it.badge}
                      </span>
                      <p className="mt-2 font-display text-base font-bold text-fg">{it.term}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {it.plainMeaning}
                      </p>
                      <p className="mt-2 text-[11px] italic text-slate-500">
                        Spoken: {it.interviewExample}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Static HTML Quick Specs Table (GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              N-400 Vocabulary Definitions — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Vocabulary Bank
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    54 verified high-frequency Form N-400 terms grouped across 6 official background, conduct, security, and Oath themes
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Form Edition Mapping
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Covers legacy Part 12 (09/17/19), Part 9 (04/01/24 &amp; 01/20/25), and Part 11 (01/30/26, mandatory Jan 19, 2027), covering the core Yes/No and Oath vocabulary carried into the 01/30/26 edition
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Audio &amp; Study Modes
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Searchable static glossary, 1.0× / 0.75× browser Web Speech flashcards with &ldquo;I know it&rdquo; / &ldquo;Review again&rdquo; spaced queue, and clean Print / Save PDF layout
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official References
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Cites USCIS Test_Scoring_Guidelines.pdf and pairs with{" "}
                    <a
                      href="https://www.uscis.gov/interactives/citizenship/self-tests/self-test-2.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1D4ED8] underline"
                    >
                      USCIS Vocabulary Self-Test 2 ↗
                    </a>
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Ads &amp; Cost
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    $0 forever — no login, no email wall, no app download; progress saves locally in browser localStorage
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    December 27, 2026 · Independent study resource (not affiliated with USCIS, not legal advice)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Compact How-To (Sole Primary-Keyword H2) */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Study N-400 Definitions Without Memorizing a Dictionary
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Use the <strong>6 topic filters</strong> or search box in{" "}
              <strong>Searchable Glossary</strong> to review all 54 plain-English meanings alongside
              their triggering questions.
            </li>
            <li>
              Switch to <strong>Audio Flashcards</strong>, tap <strong>0.75× Slow</strong>, say a
              1-sentence meaning aloud, and mark <strong>Review again</strong> to recycle tough
              terms.
            </li>
            <li>
              Click <strong>Print / Save PDF</strong> anytime for a clean offline study sheet.
            </li>
          </ol>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-2xl font-bold text-fg">
            N-400 Vocabulary Definitions FAQ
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

        {/* Related Citizenship Cluster Links */}
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6 print:hidden">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Ready to Use These Words Inside Full Interview Prompts?
            </h2>
            <p className="text-xs text-slate-600">
              Step from single-term definitions into full Form N-400 questions and blind-audio mock testing.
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
              href="/us-citizenship/n400-practice-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              N-400 Practice Test →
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

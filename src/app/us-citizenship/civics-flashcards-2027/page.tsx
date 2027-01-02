import Link from "next/link";
import { ExternalLink } from "lucide-react";
import CivicsFlashcardsEngine from "@/components/exam/CivicsFlashcardsEngine";
import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `US Citizenship Test Flashcards (128 Printable) · ${SITE_NAME}`,
  description:
    "Study all 128 USCIS civics test flashcards (Form M-1778) free with no login. Audio read-aloud, flag missed cards, 65/20 filter & double-sided PDF print.",
  path: "/us-citizenship/civics-flashcards-2027",
  keywords: [
    "us citizenship test flashcards",
    "us citizenship test flashcards printable",
    "us citizenship questions flashcards",
    "us civics test flashcards",
    "us citizenship test flashcards quizlet",
  ],
});

const DYNAMIC_OFFICIALS = [
  {
    q: "Q23",
    question: "Who is one of your state's U.S. senators now?",
    status:
      "Varies by state (D.C. & territories have no U.S. senators). Verify after 120th Congress convenes Jan 3, 2027.",
    sourceLabel: "senate.gov",
    sourceUrl: "https://www.senate.gov/senators/senators-contact.htm",
  },
  {
    q: "Q29",
    question: "Name your U.S. representative.",
    status:
      "Varies by congressional district. Newly elected 120th Congress members take office Jan 3, 2027.",
    sourceLabel: "house.gov",
    sourceUrl: "https://www.house.gov/representatives/find-your-representative",
  },
  {
    q: "Q30*",
    question: "What is the name of the Speaker of the House of Representatives now?",
    status:
      "Mike Johnson (as of Jan 1, 2027) — confirm Speaker election when the 120th Congress convenes Jan 3, 2027.",
    sourceLabel: "uscis.gov/citizenship/testupdates",
    sourceUrl: "https://www.uscis.gov/citizenship/testupdates",
  },
  {
    q: "Q38*",
    question: "What is the name of the President of the United States now?",
    status: "Donald J. Trump (always confirm current officeholder on interview day).",
    sourceLabel: "uscis.gov/citizenship/testupdates",
    sourceUrl: "https://www.uscis.gov/citizenship/testupdates",
  },
  {
    q: "Q39*",
    question: "What is the name of the Vice President of the United States now?",
    status: "JD Vance (always confirm current officeholder on interview day).",
    sourceLabel: "uscis.gov/citizenship/testupdates",
    sourceUrl: "https://www.uscis.gov/citizenship/testupdates",
  },
  {
    q: "Q57",
    question: "Who is the Chief Justice of the United States now?",
    status: "John Roberts (John G. Roberts, Jr.).",
    sourceLabel: "uscis.gov/citizenship/testupdates",
    sourceUrl: "https://www.uscis.gov/citizenship/testupdates",
  },
  {
    q: "Q61*",
    question: "Who is the governor of your state now?",
    status:
      "Varies by state (D.C. has no governor). Check newly inaugurated governors in January 2027.",
    sourceLabel: "usa.gov/state-governor",
    sourceUrl: "https://www.usa.gov/state-governor",
  },
];

const CURATED_ORAL_CARDS = [
  {
    badge: "Q81 · Colonial Period",
    q: "There were 13 original states. Name five.",
    a: "New York, New Jersey, Virginia, Georgia, Maryland (any 5 of the 13 original states).",
    note: "Form M-1778 asks for FIVE original states—up from three on the 2008 test.",
  },
  {
    badge: "Q121* · 65/20 Starred",
    q: "Why does the flag have 13 stripes?",
    a: "(Because there were) 13 original colonies.",
    note: 'Include the word "original" when answering aloud so officers do not treat it as incomplete.',
  },
  {
    badge: "Q126* · 65/20 Starred",
    q: "Name three national U.S. holidays.",
    a: "Independence Day, Thanksgiving Day, Juneteenth (any 3 of the 11 official federal holidays).",
    note: "Requires THREE holidays; the 2025 list includes Juneteenth.",
  },
  {
    badge: "Q127 · Symbols & Holidays",
    q: "What is Memorial Day?",
    a: "A holiday to honor soldiers who died in military service.",
    note: "Common confusion: Memorial Day honors fallen soldiers; Veterans Day (Q128) honors all who served.",
  },
  {
    badge: "Q128 · Symbols & Holidays",
    q: "What is Veterans Day?",
    a: "A holiday to honor people in the (U.S.) military / people who have served.",
    note: "Observed November 11 for all living and deceased U.S. service members.",
  },
  {
    badge: "Q16* · 65/20 Starred",
    q: "Name the three branches of government.",
    a: "Legislative, executive, and judicial (or Congress, President, and the courts).",
    note: "Either official triad is accepted during the oral interview.",
  },
  {
    badge: "Q65 · Rights & Responsibilities",
    q: "What are three rights of everyone living in the United States?",
    a: "Freedom of speech, freedom of religion, freedom of assembly (also expression, petition, bear arms).",
    note: 'Do not say "vote"—voting in federal elections is a U.S. citizen right (Q64*).',
  },
  {
    badge: "Q98 · 1800s U.S. History",
    q: "When did all men get the right to vote?",
    a: "After the Civil War / During Reconstruction / 15th Amendment / 1870.",
    note: "Distinct from women's suffrage in 1920 via the 19th Amendment (Q102).",
  },
];

const FAQS = [
  {
    q: "Is there a new 2027 USCIS civics flashcard bank different from the 2025 128-question test?",
    a: "No. USCIS has not released a separate 2027 question bank. Applicants interviewing in 2027 who filed Form N-400 on or after October 20, 2025 take the 2025 Form M-1778 128-question test (up to 20 oral questions asked, 12 correct to pass, stopping early at 12 right or 9 wrong).",
  },
  {
    q: "How do I print only the flashcards I missed instead of all 128 cards?",
    a: "Press 1 or click Need Practice on any card you miss while studying. Your flagged queue saves automatically in your browser. Then open Print Flashcards, select Flagged Need Practice Only, choose Double-Sided Mirrored or Single-Sided Fold & Cut, and click Print / Save PDF.",
  },
  {
    q: "Why use these flashcards instead of Quizlet or the official USCIS flashcard PDFs?",
    a: "Quizlet places Learn and Test modes behind paid subscriptions, while official USCIS cut-out flashcard PDFs still reference the 2008 (M-623) or 2020 (M-1779) decks. PassCrisp gives you the 2025 128-question bank with zero signup, slow audio read-aloud, missed-card tracking, and aligned double-sided printing on one free page.",
  },
  {
    q: "Why do double-sided flashcards often print upside down or mismatched?",
    a: "Misalignment happens when printers use Flip on short edge instead of Flip on long edge on portrait US Letter sheets, or when back pages are not mirrored left-to-right. Our print engine pads partial pages and swaps columns row by row—just print at 100% scale with Headers and footers off, or pick Single-Sided Fold & Cut.",
  },
  {
    q: "Do 50/20 or 55/15 applicants study the 20-card 65/20 deck or all 128 cards?",
    a: "Applicants qualifying for 50/20 or 55/15 are exempt from the English test and may bring an interpreter, but must still study all 128 civics questions. Only applicants meeting the 65/20 rule (age 65+ and 20+ years as a permanent resident at filing) study the 20 starred (*) cards (10 asked, 6 correct to pass).",
  },
  {
    q: "How should I move from flashcards to an actual oral interview mock test?",
    a: "Once your Need Practice queue drops near zero, switch to our 128-Question Civics Practice Test for randomized 20-question early-stop sessions (12 right / 9 wrong), and rehearse Form N-400 application review on our N-400 Interview Questions page.",
  },
];

export default function CivicsFlashcards2027Page() {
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
      eyebrow="USCIS FORM M-1778 · 128 CIVICS FLASHCARDS · PRINTABLE PDF"
      title="US Citizenship Test Flashcards (128 Official Questions)"
      description="Flip all 128 official USCIS Form M-1778 civics questions free with zero signup or Quizlet paywall. Practice aloud with 1.0× or 0.75× slow audio, flag cards you miss, filter the 20 starred 65/20 or 7 dynamic officeholder cards, and print mirrored double-sided or fold-and-cut PDFs—including a deck of only your flagged cards."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        {
          label: "Civics Flashcards (128 Qs)",
          href: "/us-citizenship/civics-flashcards-2027",
        },
      ]}
    >
      <div className="space-y-10 print:space-y-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* 1-Line N-400 Filing-Date Router Strip */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-xs leading-relaxed text-slate-800 print:hidden">
          <strong className="text-[#1D4ED8]">Filing Date Check:</strong> Filed Form N-400 on or
          after <strong>October 20, 2025</strong>? This 128-question 2025 civics bank applies to
          2027 interviews. Filed before October 20, 2025? Check 2008 100-question rules on the{" "}
          <Link href="/us-citizenship" className="font-bold text-[#1D4ED8] underline">
            U.S. Citizenship Hub
          </Link>
          .
        </div>

        {/* Interactive Flashcard Studio + Mirrored Print Engine */}
        <CivicsFlashcardsEngine />

        {/* Static HTML Quick Specs Table (SEO + ChatGPT GEO) */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              US Citizenship Test Flashcards — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official Question Bank
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    All <strong>128 official USCIS Form M-1778 (2025)</strong> civics questions
                    across 3 sections / 7 topic groups (American Government: 72, American History:
                    46, Symbols &amp; Holidays: 10). Applies to 2027 interviews for Form N-400
                    filed on or after October 20, 2025.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Built-In Deck Filters
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Instant tabs for <strong>All 128</strong>, <strong>Need Practice</strong>{" "}
                    (auto-saved flagged queue), <strong>65/20 Starred (20)</strong>, and{" "}
                    <strong>Dynamic Officials (7)</strong>, plus 3-section / 7-topic clustering and{" "}
                    <strong>Shuffle</strong> toggle.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Oral Audio &amp; Shortcuts
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Browser Web Speech <strong>Read Aloud</strong> (<strong>1.0×</strong> normal and{" "}
                    <strong>0.75× Slow</strong> with availability fallback),{" "}
                    <strong>Auto-Read</strong>, <strong>A+ Large Text</strong>, and keyboard
                    shortcuts (<code className="font-mono">Space</code> flip,{" "}
                    <code className="font-mono">1</code> Need Practice,{" "}
                    <code className="font-mono">2</code> Know It,{" "}
                    <code className="font-mono">←/→</code> move).
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Printable PDF Templates
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Watermark-free US Letter layouts in two modes:{" "}
                    <strong>Double-Sided Mirrored (Flip Long Edge · 6/page)</strong> with padded
                    row-mirroring and <strong>Single-Sided Fold &amp; Cut (4/page)</strong>. Print{" "}
                    <strong>All 128</strong>, <strong>Current Filtered Deck</strong>,{" "}
                    <strong>65/20 Starred (20)</strong>,{" "}
                    <strong>Flagged Need Practice Only</strong>, or a{" "}
                    <strong>2-Page Alignment Test Sheet</strong>.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Ads &amp; Privacy
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>$0 forever</strong> — zero login, zero Quizlet paywall, zero email gate.
                    Progress saves locally in browser <code className="font-mono">localStorage</code>
                    ; nothing is uploaded.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    January 1, 2027 · Independent educational tool (not affiliated with USCIS or
                    DHS).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Compact 3-Step How To (Sole Primary-Keyword H2, <= 70 words) */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Study With These US Citizenship Test Flashcards
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Pick a deck—<strong>All 128</strong>, <strong>65/20 Starred (20)</strong>,{" "}
              <strong>Dynamic Officials (7)</strong>, or a topic group—and turn on{" "}
              <strong>Shuffle</strong> after your first pass.
            </li>
            <li>
              Click <strong>Read Aloud</strong> (<strong>1.0×</strong> or{" "}
              <strong>0.75× Slow</strong>), speak your answer aloud, then press{" "}
              <strong>Space</strong> to flip and press <strong>1</strong> (
              <strong>Need Practice</strong>) or <strong>2</strong> (<strong>Know It</strong>).
            </li>
            <li>
              Open <strong>Print Flashcards</strong>, select{" "}
              <strong>Flagged Need Practice Only</strong> with{" "}
              <strong>Double-Sided Mirrored</strong> or{" "}
              <strong>Single-Sided Fold &amp; Cut</strong>, and click{" "}
              <strong>Print / Save PDF</strong>.
            </li>
          </ol>
        </section>

        {/* 4-Step Double-Sided Print Calibration Checklist */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Print Double-Sided Flashcards Without Misalignment
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Standard PDFs often print answers upside down or mirrored onto the wrong card. PassCrisp
            paginates 6 fixed-height cards per US Letter sheet and mirrors each back row
            automatically—use these four printer settings, or pick{" "}
            <strong>Single-Sided Fold &amp; Cut</strong> for zero duplex alignment risk:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              [
                "1. Run the 2-Page Alignment Test Sheet",
                "Select 2-Page Alignment Test Sheet in the Print Flashcards panel first to confirm front/back alignment on two sheets before printing all 128 cards.",
              ],
              [
                "2. Set Scale to 100% (Actual Size)",
                "Disable Fit to printable area or Shrink to fit in your browser print dialog so dashed cut guides stay identical on front and back.",
              ],
              [
                "3. Turn Off Browser Headers & Footers",
                "Uncheck Headers and footers so printed URLs and timestamps do not shift top/bottom page margins.",
              ],
              [
                "4. Select Two-Sided: Flip on Long Edge",
                "For US Letter Portrait sheets, choose Flip on long edge (not short edge). No duplex printer? Switch to Single-Sided Fold & Cut (4 cards/page).",
              ],
            ].map(([heading, body]) => (
              <div
                key={heading}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <h3 className="text-sm font-bold text-fg">{heading}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7 Dynamic Officeholders Verification Table (2027 Update) */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              7 Dynamic Officeholder Cards to Verify Before Your 2027 Interview
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              USCIS requires the name of whoever holds office on your interview day. Because the{" "}
              <strong>120th U.S. Congress convenes on January 3, 2027</strong> and newly elected
              governors take office in January 2027, keep these 7 cards isolated in the{" "}
              <strong>Dynamic Officials (7)</strong> filter and re-check before your appointment.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white text-[11px] font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Card</th>
                  <th className="px-5 py-3">Official Question</th>
                  <th className="px-5 py-3">2027-01-01 Status &amp; Note</th>
                  <th className="px-5 py-3">Official Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DYNAMIC_OFFICIALS.map((row) => (
                  <tr key={row.q}>
                    <td className="px-5 py-3 font-mono font-extrabold text-fg">{row.q}</td>
                    <td className="px-5 py-3 font-semibold text-slate-800">{row.question}</td>
                    <td className="px-5 py-3 text-slate-600">{row.status}</td>
                    <td className="px-5 py-3">
                      <a
                        href={row.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#1D4ED8] underline"
                      >
                        {row.sourceLabel}
                        <ExternalLink size={11} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-2.5 text-xs text-slate-600">
            <strong>State Capital Note:</strong> Q62 (<em>What is the capital of your state?</em>)
            also varies by residence. Printed flashcards for Q23, Q29, Q61, and Q62 include blank
            write-in lines so you can fill in your local answers before cutting.
          </div>
        </section>

        {/* 8 Curated High-Miss Oral Flashcards (Static HTML Preview, avoids duplicating full 128 list) */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-xl font-bold text-fg">
            8 High-Miss Civics Flashcards to Practice Aloud First
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            These eight Form M-1778 cards frequently trip up applicants who studied the older 2008
            list or memorized shortened phrasing.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {CURATED_ORAL_CARDS.map((card) => (
              <article
                key={card.badge}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <span className="text-[11px] font-extrabold uppercase text-[#1D4ED8]">
                  {card.badge}
                </span>
                <h3 className="mt-1 text-sm font-bold text-fg">{card.q}</h3>
                <p className="mt-1.5 text-xs font-bold text-emerald-800">Answer: {card.a}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{card.note}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-2xl font-bold text-fg">
            US Citizenship Test Flashcards FAQ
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

        {/* Related Citizenship Tools (Internal Links) */}
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6 print:hidden">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Ready for a Timed Oral Mock or English &amp; N-400 Prep?
            </h2>
            <p className="text-xs text-slate-600">
              Combine flashcards with our 20-question early-stop civics exam, 65/20 senior track,
              reading/writing drills, and N-400 interview practice.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/128-civics-questions-test"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              128-Question Early-Stop Mock →
            </Link>
            <Link
              href="/us-citizenship/audio-practice-test-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              128 Civics Audio Practice →
            </Link>
            <Link
              href="/us-citizenship/65-20-exemption-practice-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              65/20 Senior Exemption →
            </Link>
            <Link
              href="/us-citizenship/reading-writing-practice-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              Reading &amp; Writing Test →
            </Link>
            <Link
              href="/us-citizenship/n400-interview-questions"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              N-400 Interview Questions →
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

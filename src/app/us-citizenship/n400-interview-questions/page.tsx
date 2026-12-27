import Link from "next/link";
import N400QuestionLibrary from "@/components/exam/N400QuestionLibrary";
import PageShell from "@/components/shell/PageShell";
import { N400_EDITION_MAP } from "@/data/n400Definitions";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `N-400 Interview Questions & Yes/No Guide (2026) · ${SITE_NAME}`,
  description:
    "Browse free Form N-400 interview questions and 37 Part 11/9 Yes/No & Oath drills mapped to 01/30/26 and 01/20/25, with audio & M-477 prep notes.",
  path: "/us-citizenship/n400-interview-questions",
  keywords: [
    "n400 interview questions",
    "n400 yes no questions",
    "n400 have you ever questions",
    "n400 interview questions 2026",
    "n400 37 yes no questions",
  ],
});

const SAMPLE_TRAPS = [
  {
    tag: "Have You EVER · Citations",
    q: "Have you EVER been arrested, cited, or detained by any law enforcement officer?",
    pattern:
      "Answer truthfully. Traffic tickets count as citations—never hide a speeding ticket. Reference records (per Form M-477): certified court disposition or proof of fine payment if applicable.",
  },
  {
    tag: "Have You EVER · Overdue Taxes & Direct Answers",
    q: "Do you owe any overdue federal, state, or local taxes?",
    pattern:
      'Start with a direct "No" or "Yes" before explaining—officers often cut off long stories until they ask for details. Reference records: IRS tax transcripts and payment proof.',
  },
  {
    tag: "Have You EVER · Selective Service",
    q: "Are you a male who lived in the United States at any time between your 18th and 26th birthdays?",
    pattern:
      "State your registration date or confirm lawful nonimmigrant status (such as F-1 or H-1B) during those years. Reference records: Selective Service confirmation or Status Information Letter.",
  },
  {
    tag: "Travel History · Continuous Residence",
    q: "Have you taken any trip outside the United States lasting 6 months or longer since becoming a permanent resident?",
    pattern:
      "State exact dates and purpose; a single absence over 6 months can raise a continuous-residence review separate from the physical presence requirement (30 months under the 5-year rule, or 18 months under the 3-year spouse rule).",
  },
  {
    tag: "Oath of Allegiance · Polarity Trap",
    q: "Are you unable to take the Oath of Allegiance to the United States?",
    pattern:
      'Polarity warning: saying "Yes" means you CANNOT take the oath. Safe full sentence: "No, I am able and willing to take the Oath of Allegiance."',
  },
  {
    tag: "01/30/26 Edition · Digital Vetting",
    q: "Have you listed all social media accounts used during the past 5 years and email addresses from the past 10 years?",
    pattern:
      "Confirm accuracy or provide any handles/emails added since filing. Certified officers only review publicly available content under the Dec 17, 2026 USCIS alert.",
  },
];

const FAQS = [
  {
    q: "What is the hardest question in a USCIS N-400 citizenship interview?",
    a: 'Most applicants stumble on "Have you EVER" items involving traffic citations, overdue taxes, Selective Service, or inverted negative wording such as "Are you unable to take the Oath of Allegiance?", as well as explaining legal terms in plain English.',
  },
  {
    q: "What should you not say during a Form N-400 interview?",
    a: 'Never guess, invent dates, or give automatic "No" answers that contradict your filed form or records. If you miss a word, politely ask "Could you please repeat or rephrase that?"—USCIS scoring guidelines require officers to repeat and rephrase.',
  },
  {
    q: "Does USCIS check your phone or social media during an N-400 interview?",
    a: "Officers do not inspect private phone messages during a standard interview. Under the December 17, 2026 Form N-400 (01/30/26) update, applicants list 5-year social media identifiers and certified officers may only view publicly available content.",
  },
  {
    q: 'Do minor speeding tickets count under "arrested, cited, or detained"?',
    a: "Yes—traffic tickets are citations. Disclosing a minor ticket is far safer than omitting it, which can raise misrepresentation concerns. Review USCIS Form M-477 instructions or consult an immigration attorney if any ticket involved DUI, arrest, or license suspension.",
  },
  {
    q: "How should I answer the tax question if I filed an extension and paid before the interview?",
    a: 'Start with a direct "No" (if no overdue balance remains) or "Yes" (if a balance is still unpaid), then wait for the officer to ask for details. Bringing IRS tax transcripts and payment receipts helps if proof is requested.',
  },
  {
    q: 'Can I memorize "No" for every Have You EVER question?',
    a: 'No. Several final Oath questions require "Yes" (such as supporting the Constitution and willingness to take the Oath), and any truthful "Yes" on background items must match your real record.',
  },
  {
    q: "How is this page different from the 128-question civics test and the N-400 practice test?",
    a: "This page is a browsable question library for your Form N-400 application review. For the oral history exam, use our USCIS 128-Question Civics Practice Test; for randomized blind-audio N-400 drills, switch to our Free N-400 Practice Test.",
  },
];

export default function N400InterviewQuestionsPage() {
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
      eyebrow="USCIS FORM N-400 · 01/30/26 (PART 11) & 01/20/25 (PART 9)"
      title="Free N-400 Interview Questions & Yes/No Guide"
      description="Review real USCIS Form N-400 interview questions across all 6 naturalization interview sections—including all 37 Yes/No and Oath of Allegiance items plus the December 17, 2026 digital-vetting updates—free with no login."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        { label: "N-400 Interview Questions", href: "/us-citizenship/n400-interview-questions" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Quick Cross-Link Bar */}
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 bg-blue-50/40 px-5 py-3.5 text-xs text-slate-700">
          <p>
            Prefer a randomized blind-audio mock instead of browsing the full bank?{" "}
            <Link
              href="/us-citizenship/n400-practice-test"
              className="font-bold text-[#1D4ED8] underline"
            >
              Take the Free N-400 Practice Test
            </Link>{" "}
            or review plain-English terms in our{" "}
            <Link
              href="/us-citizenship/n400-definitions"
              className="font-bold text-[#1D4ED8] underline"
            >
              54-Word N-400 Definitions Glossary
            </Link>
            .
          </p>
        </section>

        {/* Interactive Question Library */}
        <N400QuestionLibrary />

        {/* Static HTML Quick Specs Table (GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Form N-400 Interview Questions Library — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Form Editions Mapped
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    Edition 01/30/26 (published Dec 17, 2026; mandatory Jan 19, 2027 — Yes/No in Part 11) &amp; Edition 01/20/25 (Yes/No in Part 9; legacy pre-2024 Part 12)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Interview Coverage
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    6 sections: Warm-Up &amp; Truth Oath, Identity &amp; 01/30/26 Digital Vetting (5-yr social media, 5-yr phone, 10-yr email), Residence &amp; Travel, Family &amp; Work, Have You EVER Yes/No topics, and Oath of Allegiance
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Audio &amp; Follow-Ups
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Browser Web Speech Read Aloud (1.0× / 0.8× slow), plain-English rephrasing, Polarity Trap warnings, and non-punitive Yes follow-up prompts with USCIS Form M-477 reference checklists
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Ads &amp; Cost
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    $0 forever — no login, no email gate, no app download, and no paywall (bookmarks save locally in browser localStorage)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official Sources
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Based on public-domain{" "}
                    <a
                      href="https://www.uscis.gov/n-400"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1D4ED8] underline"
                    >
                      USCIS Form N-400
                    </a>{" "}
                    alerts and{" "}
                    <a
                      href="https://www.uscis.gov/citizenship/learn-about-citizenship/the-naturalization-interview-and-test"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1D4ED8] underline"
                    >
                      USCIS Naturalization Interview Guide
                    </a>
                    . Independent study resource—not affiliated with USCIS and not legal advice.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">December 27, 2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Edition Map Table */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Form N-400 Edition Map: Part 12 vs. Part 9 vs. Part 11
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              USCIS published Edition 01/30/26 on December 17, 2026 (mandatory starting January 19, 2027).{" "}
              <a
                href="https://www.uscis.gov/newsroom/alerts/uscis-updates-naturalization-application-to-collect-additional-vetting-information"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] underline"
              >
                Read the official USCIS vetting alert ↗
              </a>
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Form Edition</th>
                  <th className="px-5 py-3">Effective Window</th>
                  <th className="px-5 py-3">Length</th>
                  <th className="px-5 py-3">Yes/No &amp; Oath Location</th>
                  <th className="px-5 py-3">Key Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {N400_EDITION_MAP.map((row) => (
                  <tr key={row.edition}>
                    <td className="px-5 py-3 font-bold text-fg">{row.edition}</td>
                    <td className="px-5 py-3 text-slate-600">{row.timeline}</td>
                    <td className="px-5 py-3 font-mono text-slate-700">{row.length}</td>
                    <td className="px-5 py-3 font-mono font-bold text-[#1D4ED8]">{row.yesNoPart}</td>
                    <td className="px-5 py-3 text-slate-600">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Compact How-To (Sole Primary-Keyword H2) */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Practice N-400 Interview Questions Effectively
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Select your filing edition with the <strong>01/30/26 (Part 11)</strong> or{" "}
              <strong>01/20/25 (Part 9)</strong> toggle above the question deck.
            </li>
            <li>
              Filter any of the 6 interview sections, tap <strong>Play Audio</strong> (1.0× or
              0.8×), and answer aloud with Yes/No first plus one clear sentence.
            </li>
            <li>
              Open <strong>Reveal Yes Follow-Up &amp; M-477 Docs</strong> on sensitive items to
              review common officer follow-up wording and supporting reference records.
            </li>
          </ol>
        </section>

        {/* 6 Static High-Trap Sample Questions (SSR) */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            6 High-Frequency N-400 Interview Traps &amp; Spoken Answer Patterns
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {SAMPLE_TRAPS.map((s) => (
              <article key={s.tag} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-[11px] font-extrabold uppercase text-[#1D4ED8]">{s.tag}</p>
                <h3 className="mt-1 text-sm font-bold text-fg">&ldquo;{s.q}&rdquo;</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{s.pattern}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            Form N-400 Interview Questions FAQ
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
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Continue Your U.S. Citizenship Interview Prep
            </h2>
            <p className="text-xs text-slate-600">
              Pair this N-400 question library with blind-audio mock testing, 54 key definitions, and the 128-question civics bank.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/n400-practice-test"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              N-400 Practice Test →
            </Link>
            <Link
              href="/us-citizenship/n400-definitions"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              N-400 Definitions →
            </Link>
            <Link
              href="/us-citizenship/128-civics-questions-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              128 Civics Questions →
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

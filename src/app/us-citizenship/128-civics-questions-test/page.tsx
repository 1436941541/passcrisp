import Link from "next/link";
import PracticeExamEngine from "@/components/exam/PracticeExamEngine";
import PageShell from "@/components/shell/PageShell";
import { USCIS_CIVICS_QUESTIONS } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free USCIS 128-Question Civics Practice Test (Form M-1778) · ${SITE_NAME}`,
  description:
    "Practice all 128 official USCIS naturalization civics questions (Form M-1778) free online with zero signup. Covers the 12/20 passing score, early-stop rule (12 right / 9 wrong), and official explanations.",
  path: "/us-citizenship/128-civics-questions-test",
  keywords: [
    "us citizenship test 128 questions",
    "uscis 128 civics questions practice test",
    "2026 us citizenship test 128 questions",
    "form m-1778 civics practice test",
  ],
});

const FAQS = [
  {
    q: "How does the 20-question limit and early-stop rule work on the 128-question test?",
    a: "Under Policy Alert PA-2025-24, the USCIS officer randomly asks up to 20 questions orally from the 128-question bank (Form M-1778). The test stops immediately once you reach 12 correct answers (pass) or 9 incorrect/unanswered questions (fail).",
  },
  {
    q: "Is there a separate '2026 civics test' different from the 2025 128-question test?",
    a: "No. USCIS has not created a new 2026 bank. Applicants with interviews in 2026 or later who filed Form N-400 on or after October 20, 2025 take the 2025 128-question test.",
  },
  {
    q: "How close must my spoken answers be to the official USCIS wording?",
    a: "USCIS accepts accurate alternative phrasing, not strictly word-for-word memorization, but officers can mark incomplete answers wrong (such as omitting 'original' in '13 original colonies'). Memorizing the shortest official phrasing protects you.",
  },
  {
    q: "Do 50/20 or 55/15 applicants get a shorter list than 128 questions?",
    a: "No. Qualifying for 50/20 (age 50+, 20+ years LPR) or 55/15 (age 55+, 15+ years LPR) waives the English test and allows an interpreter, but you must still study all 128 questions (20 asked, 12 correct to pass).",
  },
  {
    q: "Are the 128 questions just the old 100 questions with 28 added?",
    a: "Not quite. While most core civics concepts overlap, Form M-1778 reworded, split, renumbered, and replaced multiple items from the 2008 list and updated which 20 questions carry the 65/20 asterisk (*).",
  },
  {
    q: "Does PassCrisp simulate both spoken audio questions and the 12-right / 9-wrong early stop?",
    a: "Yes. Click '20-Q Early-Stop Exam' to draw 20 randomized questions from all 128 official items—the test stops immediately at 12 correct (pass) or 9 incorrect (fail), matching Policy Alert PA-2025-24. Use 'Read Aloud' (1.0x or 0.85x slow) to practice listening like the real oral interview with $0 cost and no login.",
  },
];

export default function Civics128Page() {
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
      eyebrow="USCIS FORM M-1778 · 128-QUESTION BLUEPRINT"
      title="USCIS 128-Question Civics Practice Test"
      description="Built for Form N-400 applicants filing on or after October 20, 2025. Officers ask up to 20 questions orally from the 128-question bank and stop once you reach 12 right (pass) or 9 wrong (fail)."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        { label: "128-Question Civics Test", href: "/us-citizenship/128-civics-questions-test" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Key Spec Strip */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["128 Qs", "Official Form M-1778 Bank"],
            ["Up to 20", "Questions Asked Orally"],
            ["12 / 20 (60%)", "Passing Score"],
            ["12 Right / 9 Wrong", "Early-Stop Cutoff"],
          ].map(([val, label]) => (
            <div key={label} className="ex-card p-4">
              <p className="font-mono text-base font-extrabold text-[#0F172A] sm:text-lg">{val}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500">{label}</p>
            </div>
          ))}
        </section>

        <PracticeExamEngine
          examId="uscis-128"
          examTitle="USCIS 128-Question Civics Exam (All 128 Official Questions)"
          questions={USCIS_CIVICS_QUESTIONS}
          passPercent={60}
          defaultMinutes={20}
          enableAudio
          oralInterview={{ drawCount: 20, passAt: 12, failAt: 9, label: "20-Q Early-Stop Exam" }}
          printLabel="Print Study Sheet"
        />

        {/* Static HTML Quick Specs Table (SEO + ChatGPT GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              USCIS 128-Question Civics Practice Test — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official Blueprint
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    All 128 official USCIS Form M-1778 (2025) civics questions under Policy Alert PA-2025-24 (for Form N-400 filed on or after Oct 20, 2025)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Early-Stop Simulation
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Built-in 20-question randomized mock exam that stops immediately at 12 correct (PASS) or 9 incorrect (FAIL), plus full 128-question Study Mode and auto-saved Missed Bank
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Oral Audio &amp; Accessibility
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    One-click browser Web Speech Read Aloud (1.0× normal &amp; 0.85× slow speeds) for oral interview listening practice, Large Text (A+) toggle, and watermark-free Print Sheet
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Dynamic Officeholders
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Flags the 7 changing-answer items (President, Vice President, Speaker of the House, Chief Justice, Governor, U.S. Senators, U.S. Representative) to verify at uscis.gov before interview day
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, Ads &amp; Cost
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    $0 forever — no login, no email wall, no app download, and no pop-up ads (progress auto-saves locally in browser localStorage)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    December 18, 2026 · Independent study tool (not affiliated with USCIS or DHS)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* What Changed in Form M-1778 */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            What Changed Under Policy Alert PA-2025-24 (Form M-1778)
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-sm font-bold text-fg">1. Early-Stop Restored</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Unlike the temporary 2020 test (which forced officers to ask all 20 questions), the current 2025 test stops immediately once you hit 12 correct or 9 incorrect answers.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-sm font-bold text-fg">2. Filing Date Controls</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Even if your interview takes place in 2026, filing Form N-400 before October 20, 2025 keeps you on the 2008 100-question bank; filing on or after October 20, 2025 assigns the 128-question bank.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="text-sm font-bold text-fg">3. 7 Dynamic Officeholders</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                President, Vice President, House Speaker, Chief Justice, Governor, U.S. Senators, and U.S. Representative must reflect whoever holds office on your interview day.
              </p>
            </div>
          </div>
        </section>

        {/* Static Sample Questions for Crawlers & Quick Study */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            Sample Form M-1778 Civics Questions &amp; Official Answers
          </h2>
          <div className="mt-5 space-y-5">
            {USCIS_CIVICS_QUESTIONS.slice(0, 12).map((q, i) => (
              <article key={q.id} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">{q.topic}</p>
                <h3 className="mt-1 text-sm font-bold text-fg">
                  {i + 1}. {q.question}
                </h3>
                <p className="mt-1.5 text-xs font-bold text-emerald-700">
                  Official Answer: {q.options[q.correctIndex]}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{q.explanation}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            USCIS 128-Question Civics Test FAQ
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

        {/* Related Citizenship Links */}
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Qualify for the 65/20 Senior Exemption?
            </h2>
            <p className="text-xs text-slate-600">
              Applicants age 65+ with 20+ years as a permanent resident only study the 20 starred (*) questions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/65-20-exemption-practice-test"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              Go to 65/20 Practice Test →
            </Link>
            <Link
              href="/us-citizenship/n400-interview-questions"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              N-400 Interview Questions →
            </Link>
            <Link
              href="/us-citizenship/civics-flashcards-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              128 Civics Flashcards &amp; Print PDF →
            </Link>
            <Link
              href="/us-citizenship/audio-practice-test-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              128 Civics Audio Practice →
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

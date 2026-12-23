import Link from "next/link";
import PracticeExamEngine from "@/components/exam/PracticeExamEngine";
import PageShell from "@/components/shell/PageShell";
import { USCIS_65_20_QUESTIONS } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free USCIS 65/20 Exemption Citizenship Practice Test (20 Questions) · ${SITE_NAME}`,
  description:
    "Practice all 20 starred (*) USCIS 65/20 special consideration civics questions free with zero login. Includes 65/20 vs 50/20 vs 55/15 comparison, interpreter rules, and Form N-648 guidance.",
  path: "/us-citizenship/65-20-exemption-practice-test",
  keywords: [
    "us citizenship 65 20 exemption practice test",
    "65 20 citizenship test questions",
    "senior citizenship practice test",
    "uscis 65 20 20 questions",
  ],
});

const FAQS = [
  {
    q: "What if I turn 65 or hit 20 years as a green card holder while waiting for my interview?",
    a: "You do not qualify. USCIS requires that you be BOTH age 65+ and a lawful permanent resident for at least 20 years on the exact date USCIS receives your Form N-400. Filing even a few days early locks you into the full 128-question test.",
  },
  {
    q: "Are the 20 starred (*) questions the same for 2008 and 2025 65/20 applicants?",
    a: "No. Both versions ask 10 of 20 starred questions with 6 correct to pass, but the 2025 Form M-1778 starred list replaced several 2008 items and includes dynamic officeholder questions (President, Vice President, House Speaker, and Governor).",
  },
  {
    q: "Can my adult child translate for me at the 65/20 naturalization interview?",
    a: "Usually yes, provided they are fluent in English and your native language, bring valid government ID, and sign the interpreter oath. However, your attorney cannot interpret, and family interpreters must translate verbatim—coaching or hinting can disqualify them.",
  },
  {
    q: "How do I claim 65/20 if the current Form N-400 no longer has a 65/20 checkbox?",
    a: "USCIS calculates 65/20 eligibility automatically from your birth date and LPR date on Form N-400, though officers occasionally overlook it. Politely remind the officer at the start of your interview that you qualify for 65/20 special consideration.",
  },
  {
    q: "Does age-related memory loss automatically waive the 65/20 civics test?",
    a: "No. Normal aging or forgetfulness alone does not waive the 10-question civics test. A full civics waiver requires Form N-648 certified by an MD, DO, or clinical psychologist for a qualifying medical or cognitive disability lasting 12+ months.",
  },
  {
    q: "Does PassCrisp provide a large-print 2025 65/20 study sheet and slow audio without login?",
    a: "Yes. Unlike USCIS's legacy large-print PDF (which only covers the older 2008 test), PassCrisp enables Large Text (A+) by default, includes 0.85x slow browser Read Aloud for all 20 starred Form M-1778 questions, and offers a watermark-free Print Large-Print 2025 Sheet button with write-in lines for your Governor and state officials.",
  },
];

export default function Civics6520Page() {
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
      eyebrow="65/20 SPECIAL CONSIDERATION · 20 STARRED QUESTIONS"
      title="USCIS 65/20 Exemption Practice Test"
      description="Complete 20-question starred (*) practice set for applicants who are age 65 or older and have held lawful permanent resident (green card) status for at least 20 years on the Form N-400 filing date."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        { label: "65/20 Exemption Test", href: "/us-citizenship/65-20-exemption-practice-test" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Spec Cards */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Age 65+ & 20 Yrs", "Must Meet at N-400 Filing"],
            ["20 Starred (*) Qs", "Reduced Study Pool"],
            ["6 / 10 (60%)", "Passing Score"],
            ["Native Language", "English Test Waived"],
          ].map(([val, label]) => (
            <div key={label} className="ex-card p-4">
              <p className="font-mono text-base font-extrabold text-[#0F172A] sm:text-lg">{val}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500">{label}</p>
            </div>
          ))}
        </section>

        <PracticeExamEngine
          examId="uscis-65-20"
          examTitle="USCIS 65/20 Exemption Civics Test (20 Questions)"
          questions={USCIS_65_20_QUESTIONS}
          passPercent={60}
          defaultMinutes={15}
          enableAudio
          defaultLargeText
          oralInterview={{ drawCount: 10, passAt: 6, failAt: 5, label: "10-Q Early-Stop Exam" }}
          printLabel="Print Large-Print 2025 Sheet"
        />

        {/* Static HTML Quick Specs Table (SEO + ChatGPT GEO) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              USCIS 65/20 Senior Exemption Practice Test — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official 2025 List
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    All 20 starred (*) questions from the 2025 USCIS Form M-1778 civics bank (for N-400 filed on or after Oct 20, 2025)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Senior Accessibility
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Large Text (A+) enabled by default, built-in 0.85× slow &amp; 1.0× browser Read Aloud audio for every question and answer, and zero-login local progress saving
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    2025 Large-Print Sheet
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Free watermark-free Print Large-Print 2025 Sheet with write-in lines for your state Governor &amp; current officeholders (fills the gap where USCIS&apos;s legacy large-print PDF is still the 2008 version)
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official Cutoff Mode
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    10-question randomized exam that stops at 6 correct (PASS) or 5 incorrect (FAIL), matching the USCIS 65/20 oral test rule
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Account, App &amp; Cost
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    $0 forever — no account, no email gate, no app download required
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

        {/* 65/20 vs 50/20 vs 55/15 vs N-648 Table */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-2xl font-bold text-fg">
              USCIS Age &amp; Disability Exemptions Compared (65/20 vs. 50/20 vs. 55/15 vs. N-648)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Exemption</th>
                  <th className="px-5 py-3">Eligibility at N-400 Filing</th>
                  <th className="px-5 py-3">English Test</th>
                  <th className="px-5 py-3">Civics Test Requirement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="bg-emerald-50/50">
                  <td className="px-5 py-3.5 font-bold text-emerald-800">65/20 Rule</td>
                  <td className="px-5 py-3.5 text-xs text-slate-700">Age 65+ AND 20+ years LPR</td>
                  <td className="px-5 py-3.5 text-xs font-bold text-emerald-700">Waived (interpreter allowed)</td>
                  <td className="px-5 py-3.5 text-xs font-bold text-fg">20 starred (*) Qs only · 6/10 to pass</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-bold text-fg">50/20 Rule</td>
                  <td className="px-5 py-3.5 text-xs text-slate-700">Age 50+ AND 20+ years LPR</td>
                  <td className="px-5 py-3.5 text-xs font-bold text-emerald-700">Waived (interpreter allowed)</td>
                  <td className="px-5 py-3.5 text-xs text-slate-700">Full 128-question bank (12/20 to pass)</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-bold text-fg">55/15 Rule</td>
                  <td className="px-5 py-3.5 text-xs text-slate-700">Age 55+ AND 15+ years LPR</td>
                  <td className="px-5 py-3.5 text-xs font-bold text-emerald-700">Waived (interpreter allowed)</td>
                  <td className="px-5 py-3.5 text-xs text-slate-700">Full 128-question bank (12/20 to pass)</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-bold text-fg">Form N-648</td>
                  <td className="px-5 py-3.5 text-xs text-slate-700">Medical/cognitive disability ≥ 12 mo (MD/DO/Psychologist)</td>
                  <td className="px-5 py-3.5 text-xs font-semibold text-slate-700">May be waived</td>
                  <td className="px-5 py-3.5 text-xs text-slate-700">May be waived if approved by USCIS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Interpreter Compliance Checklist */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            Bringing an Interpreter to a 65/20 Interview (USCIS Compliance Rules)
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong>Valid ID &amp; Oath:</strong> Your interpreter must bring a valid government-issued photo ID and sign the USCIS interpreter oath and privacy release.
            </li>
            <li>
              <strong>Strictly Verbatim Translation:</strong> Family members may interpret, but they must translate word-for-word without giving hints, rephrasing answers, or coaching—interfering can result in disqualification.
            </li>
            <li>
              <strong>No Attorneys as Interpreters:</strong> Your immigration attorney or accredited representative cannot act as your interpreter.
            </li>
          </ul>
        </section>

        {/* Static 20-Question Study Sheet */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            All 20 Starred (*) 65/20 Practice Questions &amp; Answers (2025 Large-Print Sheet)
          </h2>
          <div className="mt-4 grid gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs text-slate-700 sm:grid-cols-2">
            <div>
              <p className="font-bold text-slate-900">Write-In Before Interview (Verify at uscis.gov):</p>
              <p className="mt-1">My State&apos;s Governor: ___________________________</p>
            </div>
            <div>
              <p className="font-bold text-slate-900">Federal Officeholders (Verify on Interview Day):</p>
              <p className="mt-1">President / VP / House Speaker: ___________________</p>
            </div>
          </div>
          <div className="mt-5 space-y-4">
            {USCIS_65_20_QUESTIONS.map((q, i) => (
              <article key={q.id} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                <h3 className="text-sm font-bold text-fg">
                  {i + 1}. {q.question}
                </h3>
                <p className="mt-1 text-xs font-bold text-emerald-700">
                  Answer: {q.options[q.correctIndex]}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{q.explanation}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            USCIS 65/20 Exemption FAQ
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

        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Need the Full 128-Question Naturalization Bank?
            </h2>
            <p className="text-xs text-slate-600">
              Applicants under 65 (including 50/20 and 55/15) study the complete Form M-1778 bank.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/128-civics-questions-test"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              Go to 128-Question Test →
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

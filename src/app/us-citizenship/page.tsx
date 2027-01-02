import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PracticeExamEngine from "@/components/exam/PracticeExamEngine";
import PageShell from "@/components/shell/PageShell";
import { USCIS_CIVICS_QUESTIONS } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free U.S. Citizenship Practice Test (2025/2026 128 Questions) · ${SITE_NAME}`,
  description:
    "Prepare for the USCIS naturalization civics test free online with zero signup. Practice all 128 official Form M-1778 questions, Oct 20, 2025 filing-date router, dynamic officeholders, and 65/20 exemption prep.",
  path: "/us-citizenship",
  keywords: [
    "us citizenship practice test",
    "uscis civics practice test",
    "us citizenship test 128 questions",
    "free citizenship test practice",
  ],
});

const HUB_FAQS = [
  {
    q: "Do I take the 2008 (100-question) or 2025 (128-question) test in 2026?",
    a: "Your Form N-400 filing date—not your interview date—decides. Applications filed before October 20, 2025 use the 2008 100-question test (6/10 to pass); applications filed on or after October 20, 2025 use the 2025 128-question test (Form M-1778, 12/20 to pass).",
  },
  {
    q: "Is the real USCIS civics test multiple-choice?",
    a: "No. The actual naturalization test is an oral interview where a USCIS officer asks questions aloud without answer choices. Use PassCrisp's Study Mode to practice saying the shortest official answer aloud before looking at the options.",
  },
  {
    q: "Did the 2025 update add 35 new English questions or an essay?",
    a: "No. The English requirement remains unchanged: speaking is assessed during your Form N-400 review, plus reading 1 of 3 sentences and writing 1 of 3 sentences correctly using official USCIS vocabulary.",
  },
  {
    q: "What happens if I fail the civics or English portion at my interview?",
    a: "Under 8 CFR 312.5(a), you receive one automatic retest 60 to 90 days after your initial interview covering only the failed portion, using the same test version tied to your original N-400 filing date.",
  },
  {
    q: "Which answers change based on where I live or current elections?",
    a: "Seven questions depend on current officeholders or your location: the U.S. President, Vice President, Speaker of the House, Chief Justice, your state's Governor, your state's U.S. Senators, and your U.S. Representative. Always answer with who holds office on your interview day.",
  },
];

export default function UsCitizenshipHubPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HUB_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell
      eyebrow="USCIS NATURALIZATION PREP · POLICY ALERT PA-2025-24"
      title="Free U.S. Citizenship Civics Practice Test"
      description="Practice all 128 official public-domain USCIS Form M-1778 civics questions free with instant explanations and zero paywall. Covers the 2025/2026 naturalization blueprint plus 65/20 senior exemption rules."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
      ]}
    >
      <div className="space-y-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* 2008 vs 2025 vs 65/20 Filing-Date Router Table */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <h2 className="font-display text-xl font-bold text-fg">
              Which USCIS Civics Test Applies to You? (2008 vs. 2025/2026)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Locked by your <strong>Form N-400 filing date</strong>—there is no separate &ldquo;2026 test.&rdquo;
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Form N-400 Filing Date</th>
                  <th className="px-5 py-3">Test Version</th>
                  <th className="px-5 py-3">Official Bank</th>
                  <th className="px-5 py-3">Asked / Pass / Early-Stop</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-fg">Before October 20, 2025</td>
                  <td className="px-5 py-3.5 text-slate-600">2008 Civics Test</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold">100 Questions</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-700">
                    Up to 10 asked · 6 right to pass (stops at 6 right / 5 wrong)
                  </td>
                </tr>
                <tr className="bg-blue-50/40">
                  <td className="px-5 py-3.5 font-bold text-fg">October 20, 2025 or Later</td>
                  <td className="px-5 py-3.5 font-bold text-[#1D4ED8]">2025 Civics Test (Form M-1778)</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold">128 Questions</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-700">
                    Up to 20 asked · 12 right to pass (stops at 12 right / 9 wrong)
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-fg">Age 65+ &amp; 20+ Yrs LPR at Filing</td>
                  <td className="px-5 py-3.5 text-emerald-700 font-semibold">65/20 Special Consideration</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold">20 Starred (*) Qs</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-700">
                    10 asked in native language · 6 right to pass
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <PracticeExamEngine
          examId="us-citizenship-hub"
          examTitle="USCIS Civics Practice Test (All 128 Questions)"
          questions={USCIS_CIVICS_QUESTIONS}
          passPercent={60}
          defaultMinutes={20}
        />

        {/* Specialized Tracks */}
        <section className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/us-citizenship/128-civics-questions-test"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#1D4ED8]">FORM M-1778 BLUEPRINT</span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                USCIS 128-Question Civics Practice Test
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Dedicated practice for Form N-400 filers on or after October 20, 2025—covers the 12/20 passing rule, early-stop cutoff, and dynamic officeholders.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Launch 128-Question Track <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/65-20-exemption-practice-test"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-emerald-700">SENIOR EXEMPTION</span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                65/20 Exemption Civics Practice Test
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Complete 20-question starred (*) practice set for applicants aged 65+ with 20+ years as a permanent resident, plus 50/20, 55/15, and interpreter rules.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Launch 65/20 Track <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/n400-interview-questions"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                FORM N-400 · 01/30/26 &amp; 01/20/25
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                N-400 Interview Questions &amp; Yes/No Guide
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Browse all 6 interview sections and 37 Yes/No &amp; Oath topics mapped to Part 11 (01/30/26) and Part 9 (01/20/25), with audio playback and USCIS M-477 reference notes.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Browse N-400 Questions <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/n400-practice-test"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#EA580C]">
                AUDIO MOCK SIMULATOR
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                N-400 Practice Test (Audio Mock)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Rehearse real N-400 application review, Yes/No scenarios, and embedded vocab checks in blind-audio mode with Repeat/Rephrase and a 4-domain readiness report.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Launch N-400 Mock Test <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/n400-definitions"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-emerald-700">
                54 CORE N-400 TERMS
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                N-400 Vocabulary Definitions &amp; Flashcards
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Study 54 plain-English Form N-400 definitions with 0.75× slow audio flashcards, 3 high-confusion word ladders, official scoring rules, and clean PDF printing.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Study 54 Definitions <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/reading-writing-practice-test"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                OFFICIAL REV. 08/08 VOCAB · TABLET PAD
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                US Citizenship Reading &amp; Writing Test
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Practice the official 64-entry Reading and 75-entry Writing lists with blind-audio dictation, USCIS-style forgiving grading, an on-screen tablet handwriting pad, and 1-of-3 exam simulation.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Practice Reading &amp; Writing <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/writing-test-sentences-2027"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#EA580C]">
                50 SENTENCES · 100% REV. 08/08 VOCAB
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                USCIS Writing Test Sentences &amp; PDF
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Drill 50 original dictation sentences covering all 75 official writing words (0 out-of-vocab words), 12 spelling traps, 1-of-3 writing mock, tablet pad, and a printable 50-sentence PDF sheet.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Practice 50 Writing Sentences <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/reading-test-sentences-2027"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                45 SENTENCES · 100% REV. 08/08 VOCAB
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                USCIS Reading Test Sentences &amp; Audio Cards
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Practice 45 original reading questions covering all 64 official reading words with 0.75× slow audio, tap-any-word pronunciation, content-word highlighting, 1-of-3 tablet mock, and printable PDF.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Practice 45 Reading Sentences <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/reading-writing-vocabulary-list"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-emerald-700">
                98 UNIQUE WORDS · OFFICIAL REV. 08/08
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                USCIS Reading &amp; Writing Vocabulary Lists
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Study all 64 Reading and 75 Writing entries with shared vs. list-only filters, 0.75× word audio, browser-local mastery checkboxes, a quick word dictation &amp; tablet pad, and 4 printable PDF layouts.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Study All 98 Vocabulary Words <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/civics-flashcards-2027"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#EA580C]">
                128 FLASHCARDS · PRINTABLE PDF
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                US Citizenship Test Flashcards (128 Qs)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Flip all 128 official Form M-1778 civics questions free with 0.75× slow audio, Need Practice flagging, 65/20 &amp; Dynamic Officials filters, and mirrored double-sided or fold-and-cut printable PDFs.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Study &amp; Print 128 Flashcards <ArrowRight size={13} />
            </span>
          </Link>

          <Link
            href="/us-citizenship/audio-practice-test-2027"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                128 AUDIO · HANDS-FREE LOOP
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                US Citizenship Test Audio Practice (128 Qs)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Listen to all 128 official Form M-1778 questions free with customizable 0–15s answer pauses, Short Official answers, 0.75× slow speech, Repeat 2×, Blind Audio, and Missed Loop replay.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Start Hands-Free Audio <ArrowRight size={13} />
            </span>
          </Link>
        </section>

        {/* Dynamic Officeholders & Interview Prep */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="ex-card p-6">
            <h2 className="font-display text-xl font-bold text-fg">
              Current Federal Officeholders (Verify on Interview Day)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Always double-check uscis.gov/citizenship/testupdates right before your interview.
            </p>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="font-semibold text-slate-600">President (Q38*)</dt>
                <dd className="font-bold text-fg">Donald J. Trump</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="font-semibold text-slate-600">Vice President (Q39*)</dt>
                <dd className="font-bold text-fg">JD Vance</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="font-semibold text-slate-600">Speaker of the House (Q30*)</dt>
                <dd className="font-bold text-fg">Mike Johnson</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="font-semibold text-slate-600">Chief Justice (Q57)</dt>
                <dd className="font-bold text-fg">John Roberts</dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-semibold text-slate-600">Governor / Senators / Rep.</dt>
                <dd className="font-semibold text-[#1D4ED8]">Varies by your state &amp; ZIP</dd>
              </div>
            </dl>
          </div>

          <div className="ex-card p-6">
            <h2 className="font-display text-xl font-bold text-fg">
              How to Prepare for the Oral Interview Format
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
              <li>
                <strong>Speak before you click:</strong> Because the real USCIS exam has zero answer choices, cover the options and say your answer aloud first.
              </li>
              <li>
                <strong>Keep mandatory keywords exact:</strong> Say <em>&ldquo;13 original colonies&rdquo;</em> rather than just &ldquo;13 states&rdquo; to avoid officer follow-up or strict grading.
              </li>
              <li>
                <strong>Expect N-400 speaking checks:</strong> Officers evaluate your English speaking continuously while reviewing your Form N-400 application history.
              </li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-fg">
            U.S. Citizenship Civics Test FAQ
          </h2>
          <div className="mt-5 space-y-5">
            {HUB_FAQS.map((item) => (
              <div key={item.q} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                <h3 className="text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

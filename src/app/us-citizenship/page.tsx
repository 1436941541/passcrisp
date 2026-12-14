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
    "Prepare for the USCIS naturalization civics test free online with zero signup. Includes the Oct 20, 2025 128-question vs 2008 filing-date router, 40-question mock exam, dynamic officeholders, and 65/20 exemption prep.",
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
      description="Practice 40 official public-domain USCIS civics questions free with instant explanations and zero paywall. Covers the 2025 128-question naturalization blueprint (Form M-1778) plus 65/20 senior exemption rules."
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
          examTitle="USCIS Civics Practice Test (40 Questions)"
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

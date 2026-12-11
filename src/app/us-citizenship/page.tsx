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
    "Prepare for the 2025/2026 USCIS naturalization civics test free online with no signup. Includes 2025 128-question blueprint vs 2008 comparison, timed mock interview, and 65/20 exemption prep.",
  path: "/us-citizenship",
  keywords: [
    "us citizenship practice test",
    "2025 uscis civics test 128 questions",
    "free citizenship test practice",
  ],
});

export default function UsCitizenshipHubPage() {
  return (
    <PageShell
      eyebrow="USCIS NATURALIZATION PREP · UPDATED 2025/2026"
      title="Free U.S. Citizenship Civics Practice Test"
      description="Practice official public-domain USCIS civics questions with instant explanations and zero registration. Covers the 2025 128-question naturalization blueprint (for Form N-400 filers on or after Oct 20, 2025)."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
      ]}
    >
      <div className="space-y-12">
        {/* 2008 vs 2025 Comparison Table (ChatGPT GEO high-citation table) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <h2 className="font-display text-xl font-bold text-fg">
              Which USCIS Civics Test Applies to You? (2008 vs 2025/2026)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Form N-400 Filing Date</th>
                  <th className="px-5 py-3">Test Version</th>
                  <th className="px-5 py-3">Question Bank</th>
                  <th className="px-5 py-3">Asked / Passing Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-fg">Before October 20, 2025</td>
                  <td className="px-5 py-3.5 text-slate-600">2008 Civics Test</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold">100 Questions</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-700">
                    10 asked · 6 correct (60%)
                  </td>
                </tr>
                <tr className="bg-blue-50/40">
                  <td className="px-5 py-3.5 font-bold text-fg">October 20, 2025 or Later</td>
                  <td className="px-5 py-3.5 font-bold text-[#1D4ED8]">2025 Civics Test</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold">128 Questions</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-700">
                    20 asked · 12 correct (60%)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <PracticeExamEngine
          examId="us-citizenship-hub"
          examTitle="USCIS Civics Practice Test"
          questions={USCIS_CIVICS_QUESTIONS}
          passPercent={60}
          defaultMinutes={12}
        />

        {/* Specialized Tracks */}
        <section className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/us-citizenship/2025-128-questions-test"
            className="ex-card ex-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-[#1D4ED8]">NEW BLUEPRINT</span>
              <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                2025/2026 128-Question Mock Exam
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Focused practice for applicants filing Form N-400 on or after October 20, 2025 (12
                correct out of 20 to pass).
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Launch 128-Q Track <ArrowRight size={13} />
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
                Dedicated practice set for applicants aged 65+ who have been permanent residents for
                at least 20 years.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C]">
              Launch 65/20 Track <ArrowRight size={13} />
            </span>
          </Link>
        </section>
      </div>
    </PageShell>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PracticeExamEngine from "@/components/exam/PracticeExamEngine";
import PageShell from "@/components/shell/PageShell";
import { NATIONAL_RE_QUESTIONS, REAL_ESTATE_STATES } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free Real Estate Exam Practice Test (2026 National & State) · ${SITE_NAME}`,
  description:
    "Take a free national real estate license practice exam with instant explanations, or select your state (FL, TX, CA, NY, GA, NC, IL, PA, OH, AZ) for state-specific law tests.",
  path: "/real-estate",
  keywords: [
    "real estate exam practice test",
    "free real estate practice exam",
    "real estate license test prep",
  ],
});

export default function RealEstateHubPage() {
  return (
    <PageShell
      eyebrow="REAL ESTATE LICENSE PREP · 2026 BLUEPRINT"
      title="Free Real Estate Exam Practice Test"
      description="Start with our national real estate principles and math practice test below, or jump directly to your state's licensing board exam."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Real Estate Exams", href: "/real-estate" },
      ]}
    >
      <div className="space-y-12">
        <PracticeExamEngine
          examId="national-real-estate"
          examTitle="National Real Estate Principles & Math"
          questions={NATIONAL_RE_QUESTIONS}
          passPercent={75}
          defaultMinutes={15}
        />

        {/* State Comparison Table (high GEO & SEO citation value) */}
        <section className="ex-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-2xl font-bold text-fg">
              State Real Estate Exam Requirements &amp; Free Practice Tests
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">State</th>
                  <th className="px-5 py-3">Regulator</th>
                  <th className="px-5 py-3">Questions</th>
                  <th className="px-5 py-3">Time Limit</th>
                  <th className="px-5 py-3">Passing Score</th>
                  <th className="px-5 py-3">Practice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {REAL_ESTATE_STATES.map((st) => (
                  <tr key={st.slug} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-bold text-fg">{st.stateName}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">{st.agency}</td>
                    <td className="px-5 py-3.5 font-mono text-xs font-bold">{st.officialQuestions}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">{st.timeLimitLabel}</td>
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-700">
                      {st.passingScore}
                    </td>
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/real-estate/${st.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-[#EA580C] hover:underline"
                      >
                        Start Test <ArrowRight size={13} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

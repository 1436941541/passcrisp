import PracticeExamEngine from "@/components/exam/PracticeExamEngine";
import PageShell from "@/components/shell/PageShell";
import { USCIS_CIVICS_QUESTIONS } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `2025/2026 USCIS 128-Question Citizenship Practice Test · ${SITE_NAME}`,
  description:
    "Practice for the updated 2025 USCIS 128-question naturalization civics test free online. Instant explanations, 60% passing benchmark (12/20), and zero signup.",
  path: "/us-citizenship/2025-128-questions-test",
  keywords: ["2025 uscis 128 questions practice test", "new citizenship test 2026", "uscis civics mock exam"],
});

export default function Civics128Page() {
  return (
    <PageShell
      eyebrow="2025/2026 NATURALIZATION EXAM"
      title="2025/2026 USCIS 128-Question Practice Test"
      description="Built for Form N-400 applicants filing on or after October 20, 2025. Officers ask up to 20 questions from the 128-question bank; answer 12 correctly to pass."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        { label: "2025/2026 128-Question Test", href: "/us-citizenship/2025-128-questions-test" },
      ]}
    >
      <PracticeExamEngine
        examId="uscis-128"
        examTitle="2025/2026 USCIS 128-Question Civics Exam"
        questions={USCIS_CIVICS_QUESTIONS}
        passPercent={60}
        defaultMinutes={15}
      />
    </PageShell>
  );
}

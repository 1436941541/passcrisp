import PracticeExamEngine from "@/components/exam/PracticeExamEngine";
import PageShell from "@/components/shell/PageShell";
import { USCIS_65_20_QUESTIONS } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Free USCIS 65/20 Exemption Citizenship Practice Test · ${SITE_NAME}`,
  description:
    "Practice the special 65/20 USCIS civics test questions for naturalization applicants aged 65+ with 20+ years as a permanent resident. Free, no login required.",
  path: "/us-citizenship/65-20-exemption-practice-test",
  keywords: ["uscis 65 20 practice test", "senior citizenship test questions", "65 20 exemption civics"],
});

export default function Civics6520Page() {
  return (
    <PageShell
      eyebrow="65/20 SPECIAL CONSIDERATION"
      title="USCIS 65/20 Exemption Practice Test"
      description="For applicants who are age 65 or older and have lived in the United States as a lawful permanent resident for at least 20 years. Study the specially designated civics subset."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        { label: "65/20 Exemption Test", href: "/us-citizenship/65-20-exemption-practice-test" },
      ]}
    >
      <PracticeExamEngine
        examId="uscis-65-20"
        examTitle="USCIS 65/20 Exemption Civics Test"
        questions={USCIS_65_20_QUESTIONS}
        passPercent={60}
        defaultMinutes={10}
      />
    </PageShell>
  );
}

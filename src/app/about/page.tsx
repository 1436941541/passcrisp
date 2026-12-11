import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `About ${SITE_NAME} — Free U.S. License Exam Prep`,
  description:
    "How PassCrisp builds free, no-signup U.S. real estate license and USCIS citizenship practice exams from official public-domain blueprints.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="ABOUT PASSCRISP"
      title={`About ${SITE_NAME}`}
      description="Clear, statute-backed practice tests for U.S. licensing and civics exams—completely free with zero signup walls."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="ex-card p-6">
          <h2 className="font-display text-xl font-bold text-fg">Blueprint Sourcing &amp; Accuracy</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Every exam specification—question counts, time limits, passing scores, and topic weights—is
            compiled from publicly available regulator Candidate Information Booklets (FREC, TREC, DRE,
            NY DOS, GREC, NCREC, IDFPR, PA SREC, Ohio DRE, ADRE) and official USCIS civics study materials.
          </p>
        </div>
        <div className="ex-card p-6">
          <h2 className="font-display text-xl font-bold text-fg">Independent Study Resource</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {SITE_NAME} is an independent educational website. All scenario questions and explanations
            are original works referencing public statutes. Always verify current fees and rules on
            your official state board or USCIS website before exam day.
          </p>
        </div>
      </div>
    </PageShell>
  );
}

import Link from "next/link";
import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { CANONICAL_ORIGIN, CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `About ${SITE_NAME} — Free U.S. License & Citizenship Exam Prep`,
  description:
    "How PassCrisp builds free, no-signup U.S. real estate license and USCIS citizenship practice exams from official public-domain blueprints and state statutes.",
  path: "/about",
});

const REGULATOR_SOURCES = [
  "Florida Real Estate Commission (FREC)",
  "Texas Real Estate Commission (TREC)",
  "California Department of Real Estate (DRE)",
  "New York Department of State (NY DOS)",
  "Georgia Real Estate Commission (GREC)",
  "North Carolina Real Estate Commission (NCREC)",
  "Pennsylvania State Real Estate Commission (PA SREC)",
  "Ohio Division of Real Estate & Professional Licensing (ODRE)",
  "Washington State Department of Licensing (WA DOL)",
  "U.S. Citizenship and Immigration Services (USCIS Form M-1778)",
];

function AboutStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE_NAME}`,
    url: `${CANONICAL_ORIGIN}/about`,
    mainEntity: {
      "@type": "Organization",
      name: SITE_NAME,
      url: CANONICAL_ORIGIN,
      email: CONTACT_EMAIL,
      description:
        "Independent free online practice exam platform for U.S. state real estate licensing exams and the USCIS naturalization civics test.",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="ABOUT PASSCRISP"
      title={`About ${SITE_NAME}`}
      description="Free, statute-backed practice exams for U.S. licensing and citizenship tests—built from official public blueprints with zero signup walls."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
      ]}
    >
      <AboutStructuredData />

      <div className="space-y-6">
        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-fg">
            Why {SITE_NAME} Exists
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Most licensing exam prep sites lock basic practice questions behind email gates,
            recurring subscriptions, or generic national banks that ignore state-specific law.{" "}
            {SITE_NAME} provides direct, browser-based practice tests—supporting both timed{" "}
            <strong className="font-medium text-slate-800">Exam Mode</strong> and instant-feedback{" "}
            <strong className="font-medium text-slate-800">Study Mode</strong>—so candidates can
            drill real exam formats immediately without creating an account.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="ex-card p-6">
            <h2 className="font-display text-xl font-bold text-fg">
              Blueprint Sourcing &amp; Editorial Standards
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Every exam specification—question count, time limit, passing score, and domain
              weight—is compiled directly from publicly available regulator Candidate Information
              Booklets (CIBs), state statutes, and official federal study materials. All scenario
              questions and rationales are written as original educational works grounded in public
              law; we never copy proprietary commercial test banks.
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
              {REGULATOR_SOURCES.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </section>

          <div className="space-y-6">
            <section className="ex-card p-6">
              <h2 className="font-display text-xl font-bold text-fg">
                Update Cadence &amp; Corrections
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Licensing statutes, tax brackets, continuing-education rules, and USCIS civic
                officeholders change over time. We track regulator updates and publish all exam
                revisions and new state launches on our public{" "}
                <Link href="/changelog" className="font-medium text-primary underline underline-offset-2">
                  Changelog
                </Link>
                .
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Spotted an outdated statute reference or a typo in an explanation? Email us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-primary underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                with the exam page URL and question text—verified corrections are prioritized.
              </p>
            </section>

            <section className="ex-card p-6">
              <h2 className="font-display text-xl font-bold text-fg">
                Independent Non-Official Disclaimer
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {SITE_NAME} is an independent educational study resource. It is not affiliated with,
                endorsed by, or sponsored by any state real estate commission, testing vendor (such
                as Pearson VUE or PSI), or U.S. Citizenship and Immigration Services (USCIS). Always
                verify current exam fees, identification requirements, and official rules with your
                licensing board or USCIS prior to test day.
              </p>
            </section>
          </div>
        </div>

        <section className="ex-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-fg">
            Contact &amp; Quick Links
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Questions, content corrections, or privacy inquiries:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-primary underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <Link href="/real-estate" className="font-medium text-primary hover:underline">
              Real Estate Practice Exams →
            </Link>
            <Link href="/us-citizenship" className="font-medium text-primary hover:underline">
              USCIS Citizenship Test →
            </Link>
            <Link href="/privacy" className="font-medium text-slate-600 hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="font-medium text-slate-600 hover:underline">
              Terms of Service
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

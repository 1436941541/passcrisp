import Link from "next/link";
import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Terms of Service · ${SITE_NAME}`,
  description: `Terms of use, independent educational disclaimers, and intellectual property rules for ${SITE_NAME}.`,
  path: "/terms",
  index: false,
});

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="LEGAL"
      title="Terms of Service"
      description={`Terms governing free educational use of ${SITE_NAME}.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Terms of Service", href: "/terms" },
      ]}
    >
      <article className="ex-card space-y-6 p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Effective Date: December 14, 2026 · Last Updated: December 21, 2026
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            1. Acceptance &amp; Educational Use
          </h2>
          <p>
            By accessing or using {SITE_NAME}, you agree to these Terms of Service. All practice
            exams, study guides, flashcards, and explanations are provided solely for personal,
            non-commercial educational preparation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            2. Independent Non-Official Status
          </h2>
          <p>
            {SITE_NAME} is an independent study website. It is not affiliated with, endorsed by, or
            operating on behalf of any U.S. state real estate commission, licensing board, exam
            administrator (such as Pearson VUE or PSI), or U.S. Citizenship and Immigration Services
            (USCIS).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            3. No Legal Advice &amp; No Guarantee of Passing
          </h2>
          <p>
            Content on {SITE_NAME} is for general study purposes only and does not constitute legal,
            immigration, brokerage, or professional licensing advice. While we compile exam specs
            from official Candidate Information Booklets and statutes, laws and exam outlines change
            frequently. We do not guarantee exam results; always confirm current statutes, fees, and
            procedures directly with your official regulator or USCIS.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            4. Intellectual Property &amp; Acceptable Use
          </h2>
          <p>
            Official U.S. federal publications (including USCIS Form M-1778 civics questions) and
            public statutes remain in the public domain. Original scenario questions, explanations,
            site design, and source code on {SITE_NAME} are owned by {SITE_NAME}. You may use the
            site freely for individual study, but you may not scrape, bulk-republish, or resell our
            question banks or interface without prior written permission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            5. Third-Party Links &amp; Availability
          </h2>
          <p>
            {SITE_NAME} links to official government portals and testing providers for convenience.
            We are not responsible for the availability, accuracy, or policies of external websites.
            We may modify, pause, or update any exam module at any time without notice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            6. Disclaimer of Warranties &amp; Limitation of Liability
          </h2>
          <p>
            {SITE_NAME} is provided on an &quot;as is&quot; and &quot;as available&quot; basis
            without warranties of any kind, express or implied. To the fullest extent permitted by
            law, {SITE_NAME} shall not be liable for any indirect, incidental, or consequential
            damages arising from your use of the site or reliance on study materials.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            7. Changes &amp; Contact
          </h2>
          <p>
            We may revise these Terms from time to time by updating the revision date above. For
            questions, copyright notices, or error reports, contact{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-primary underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            and see our{" "}
            <Link href="/privacy" className="font-medium text-primary underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </article>
    </PageShell>
  );
}

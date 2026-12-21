import Link from "next/link";
import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Privacy Policy · ${SITE_NAME}`,
  description: `How ${SITE_NAME} handles local browser storage, aggregated analytics, third-party advertising cookies, and user privacy requests.`,
  path: "/privacy",
  index: false,
});

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="LEGAL"
      title="Privacy Policy"
      description={`${SITE_NAME} does not require user accounts, email addresses, or payment details to practice.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Privacy Policy", href: "/privacy" },
      ]}
    >
      <article className="ex-card space-y-6 p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Effective Date: December 14, 2026 · Last Updated: December 21, 2026
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            1. Information We Do Not Collect
          </h2>
          <p>
            {SITE_NAME} is designed to work without registration. We do not ask for your name,
            email address, phone number, government ID, or payment card to use any practice test.
            Practice sessions, answer selections, and scores run directly inside your web browser
            without creating a server-side user profile.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            2. Local Browser Storage
          </h2>
          <p>
            Some study features may store preferences or in-progress quiz state in your browser&apos;s
            local storage so your session persists across refreshes. This data stays on your device
            and is never sold or shared; you can clear it anytime through your browser&apos;s site
            data settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            3. Aggregated Analytics &amp; Hosting Logs
          </h2>
          <p>
            We use lightweight, privacy-focused analytics (PVUV) and Cloudflare edge infrastructure
            to measure aggregate page views, Core Web Vitals, exam completion rates, and security
            events (such as bot filtering). We do not transmit your individual question answers or
            personally identifiable information to analytics endpoints.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            4. Advertising &amp; Third-Party Cookies
          </h2>
          <p>
            To keep {SITE_NAME} free, we may display third-party advertisements (including Google
            AdSense). Third-party vendors, including Google, may use cookies or similar technologies
            to serve ads based on your prior visits to this site or other websites.
          </p>
          <p>
            You can opt out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-2"
            >
              Google Ads Settings
            </a>{" "}
            or the{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-2"
            >
              Digital Advertising Alliance opt-out page
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            5. External Official Links
          </h2>
          <p>
            Our pages link to official state licensing agencies, testing vendors, and USCIS
            resources for verification. Once you leave {SITE_NAME}, those external websites are
            governed by their own privacy policies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            6. Children&apos;s Privacy &amp; Your Rights
          </h2>
          <p>
            {SITE_NAME} is intended for adult licensing and naturalization candidates and does not
            knowingly collect personal information from children under 13. If you contact us by
            email, we use your message solely to respond to your inquiry and will delete it upon
            request in accordance with applicable privacy laws (including GDPR and CCPA/CPRA).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-fg">
            7. Contact &amp; Policy Updates
          </h2>
          <p>
            We may update this Privacy Policy as features or compliance requirements evolve; changes
            take effect when posted on this page with an updated revision date. For privacy
            questions or data requests, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-primary underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or review our{" "}
            <Link href="/terms" className="font-medium text-primary underline underline-offset-2">
              Terms of Service
            </Link>
            .
          </p>
        </section>
      </article>
    </PageShell>
  );
}

import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Privacy Policy · ${SITE_NAME}`,
  description: `Privacy details for ${SITE_NAME}.`,
  path: "/privacy",
  index: false,
});

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="LEGAL"
      title="Privacy Policy"
      description={`${SITE_NAME} does not require user accounts, emails, or payment details to practice.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Privacy Policy", href: "/privacy" },
      ]}
    >
      <div className="ex-card space-y-4 p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
        <p>
          Practice answers and scores run directly in your browser without creating a user profile.
          We use lightweight, aggregated traffic analytics to monitor page speed and study demand.
        </p>
      </div>
    </PageShell>
  );
}

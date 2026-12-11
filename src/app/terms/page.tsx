import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `Terms of Service · ${SITE_NAME}`,
  description: `Terms of service for ${SITE_NAME}.`,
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
      <div className="ex-card space-y-4 p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
        <p>
          {SITE_NAME} provides independent study materials for informational purposes only and is not
          legal advice or an official licensing agency. Always confirm final exam rules and statutes
          with your state licensing commission or USCIS.
        </p>
      </div>
    </PageShell>
  );
}

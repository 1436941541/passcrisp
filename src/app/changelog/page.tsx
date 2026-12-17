import Link from "next/link";
import PageShell from "@/components/shell/PageShell";
import { CHANGELOG } from "@/lib/changelog";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `${SITE_NAME} Changelog — Exam Releases & Blueprint Updates`,
  description: "Track newly added state license exams and blueprint updates on PassCrisp.",
  path: "/changelog",
});

export default function ChangelogPage() {
  return (
    <PageShell
      eyebrow="UPDATES"
      title={`${SITE_NAME} Changelog`}
      description="New state practice exams, official blueprint revisions, and study engine upgrades."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Changelog", href: "/changelog" },
      ]}
    >
      <div className="space-y-6">
        {CHANGELOG.map((entry) => (
          <article key={entry.title} className="ex-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <time className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-amber-300">
                {entry.date}
              </time>
              {entry.version && (
                <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-[#1D4ED8]">
                  {entry.version}
                </span>
              )}
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-fg">{entry.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{entry.summary}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {entry.changes.map((c) => (
                <li key={c} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            {entry.href && (
              <p className="mt-4">
                <Link
                  href={entry.href}
                  className="text-xs font-extrabold text-[#1D4ED8] hover:underline"
                >
                  {entry.linkLabel ?? entry.href}
                </Link>
              </p>
            )}
          </article>
        ))}
      </div>
    </PageShell>
  );
}

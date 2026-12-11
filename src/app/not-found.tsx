import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/shell/PageShell";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageShell eyebrow="404" title="Page not found" description="This page doesn't exist — the link may be broken or mistyped.">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_var(--glow-accent)] transition-transform hover:-translate-y-0.5"
      >
        Back to home
      </Link>
    </PageShell>
  );
}

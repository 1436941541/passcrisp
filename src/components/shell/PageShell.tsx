import type { ReactNode } from "react";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/shell/Breadcrumbs";
import Footer from "@/components/shell/Footer";
import Header from "@/components/shell/Header";

export default function PageShell({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
        {title && (
          <div className="mb-10 max-w-3xl">
            {eyebrow && (
              <p className="mb-2 text-xs font-extrabold tracking-[0.18em] text-[#1D4ED8] uppercase">
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-3 text-base leading-relaxed text-fg-muted sm:text-lg">
                {description}
              </p>
            )}
            <div className="tt-divider mt-6" />
          </div>
        )}
        {children}
      </main>
      <Footer />
    </>
  );
}

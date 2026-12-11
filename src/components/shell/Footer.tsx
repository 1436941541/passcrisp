import Link from "next/link";
import { FOOTER_LINKS, SITE_NAME } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const links = FOOTER_LINKS.en;

  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <p className="text-lg font-extrabold text-white">{SITE_NAME}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Independent exam practice platform built from public-domain U.S. government blueprints
              and state licensing statutes. PassCrisp is not affiliated with USCIS, FREC, TREC, DRE,
              Pearson VUE, or PSI.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-300">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-white hover:underline">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-5 text-xs text-slate-500">
          © {year} {SITE_NAME}. Free practice tests & statute-backed explanations—no login required.
        </div>
      </div>
    </footer>
  );
}

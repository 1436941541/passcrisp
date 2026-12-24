import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Layers, ShieldCheck } from "lucide-react";
import Footer from "@/components/shell/Footer";
import Header from "@/components/shell/Header";
import {
  EXAM_CATEGORIES,
  EXAM_REGISTRY,
  getCategoryExamCount,
  getLatestExams,
} from "@/data/catalog";
import { REAL_ESTATE_STATES } from "@/data/exams";
import { pageMeta } from "@/lib/meta";
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `${SITE_NAME} — Free Real Estate & U.S. Citizenship Practice Exams (No Signup)`,
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: SITE_KEYWORDS,
});

const POPULAR_STATE_SLUGS = [
  "florida-practice-test",
  "texas-practice-test",
  "california-practice-test",
  "new-york-practice-test",
  "georgia-practice-test",
  "north-carolina-practice-test",
];

export default function HomePage() {
  const popularStates = POPULAR_STATE_SLUGS.map((slug) =>
    REAL_ESTATE_STATES.find((st) => st.slug === slug),
  ).filter((st): st is NonNullable<typeof st> => Boolean(st));
  const latestExams = getLatestExams(6);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        {/* Hero Stage (CivicsPrep clarity + Pass Florida authoritative spec cards) */}
        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-[#1D4ED8] border border-blue-200">
              <ShieldCheck size={14} /> Official Blueprints · Always Free · No Login
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-5xl">
              Pass your real estate &amp; citizenship exam with confidence.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Practice state-specific Real Estate licensing exams and the updated 2025/2026
              128-question USCIS Citizenship test. Instant statute-backed explanations, timed
              simulations, and zero paywalls.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/real-estate/florida-practice-test" className="ex-btn-primary">
                Start Florida Real Estate Exam <ArrowRight size={16} />
              </Link>
              <Link href="/us-citizenship" className="ex-btn-secondary">
                2025/2026 U.S. Citizenship Test
              </Link>
            </div>
          </div>

          {/* Visual Blueprint Preview Card (replaces generic empty space) */}
          <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="text-[11px] font-bold tracking-widest text-amber-400 uppercase">
                  FEATURED EXAM BLUEPRINT
                </p>
                <p className="mt-1 font-display text-xl font-bold">
                  Florida Real Estate (FREC)
                </p>
              </div>
              <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300 border border-emerald-500/30">
                2026 Verified
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                ["100 Qs", "Official Length"],
                ["3.5 hrs", "Time Limit"],
                ["75%", "Passing Score"],
                ["$0", "No Signup Wall"],
              ].map(([val, label]) => (
                <div key={label} className="rounded-xl bg-slate-800/80 p-3.5 border border-slate-700/60">
                  <p className="font-mono text-xl font-bold text-white">{val}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Florida Statutes Ch. 475 &amp; FREC Rule 61J2 citations
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Study Mode + Timed Exam Mode + Missed-Question Retry
              </p>
            </div>
          </div>
        </section>

        {/* All Exam Categories (registry-driven top-level directory for all exam tracks) */}
        <section className="mt-14" aria-labelledby="all-exam-categories-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] text-[#1D4ED8] uppercase">
                <Layers size={13} /> ALL CERTIFICATION TRACKS
              </p>
              <h2
                id="all-exam-categories-heading"
                className="mt-1 font-display text-3xl font-bold text-fg"
              >
                Browse Free Practice Exams by Category
              </h2>
            </div>
            <span className="font-mono text-xs font-bold text-slate-500">
              {EXAM_CATEGORIES.length} Tracks · {EXAM_REGISTRY.length} Free Exams
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {EXAM_CATEGORIES.map((cat) => {
              const count = getCategoryExamCount(cat.id);
              return (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="ex-card ex-card-hover flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-md bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                        {cat.badge}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#1D4ED8]">
                        {count} {count === 1 ? "Exam" : "Exams"}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-fg">{cat.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{cat.summary}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#EA580C]">
                    {cat.ctaLabel} <ArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Latest Practice Exams (fixed 6-card 2x3 grid across all categories) */}
        <section className="mt-16" data-latest-strip>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-[#EA580C] uppercase">
                RECENTLY ADDED
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-fg">
                Latest Practice Exams
              </h2>
            </div>
            <Link href="/changelog" className="text-xs font-bold text-[#1D4ED8] hover:underline">
              Full Launch Log ({EXAM_REGISTRY.length} Exams) →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latestExams.map((exam, idx) => (
              <Link
                key={exam.href}
                href={exam.href}
                className="ex-card ex-card-hover flex flex-col justify-between p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-amber-300">
                      {exam.badge}
                    </span>
                    {idx === 0 ? (
                      <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-extrabold text-[#EA580C]">
                        NEW
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] font-semibold text-slate-500">
                        {exam.meta}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-extrabold text-fg">{exam.title}</h3>
                  <p className="mt-0.5 text-xs text-fg-muted">{exam.subtitle}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                  {exam.cta} <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Real Estate States (featured core 6 states + core drills) */}
        <section className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-[#1D4ED8] uppercase">
                POPULAR REAL ESTATE STATES
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-fg">
                Top State Real Estate Practice Exams
              </h2>
            </div>
            <Link href="/real-estate" className="text-sm font-bold text-[#1D4ED8] hover:underline">
              View All {REAL_ESTATE_STATES.length} States &amp; Comparison Table →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularStates.map((st) => (
              <Link
                key={st.slug}
                href={`/real-estate/${st.slug}`}
                className="ex-card ex-card-hover flex flex-col justify-between p-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-amber-300">
                      {st.stateCode}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-500">
                      {st.officialQuestions}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-extrabold text-fg">{st.stateName}</h3>
                  <p className="mt-0.5 text-xs text-fg-muted">Pass: {st.passingScore}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                  Practice Free <ArrowRight size={13} />
                </span>
              </Link>
            ))}
            <Link
              href="/real-estate/math-practice-test"
              className="ex-card ex-card-hover flex flex-col justify-between border-blue-200 bg-blue-50/40 p-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#1D4ED8] px-2 py-0.5 font-mono text-xs font-bold text-white">
                    MATH
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-slate-500">
                    40 Qs · 7 Topics
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-extrabold text-fg">
                  Real Estate Math Practice Test
                </h3>
                <p className="mt-0.5 text-xs text-fg-muted">
                  T-chart hints, trap autopsy, calculators &amp; printable PDF
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                Drill Math Free <ArrowRight size={13} />
              </span>
            </Link>
            <Link
              href="/real-estate/vocabulary-quiz"
              className="ex-card ex-card-hover flex flex-col justify-between border-amber-200 bg-amber-50/40 p-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#EA580C] px-2 py-0.5 font-mono text-xs font-bold text-white">
                    VOCAB
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-slate-500">
                    200 Terms · 5 Modes
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-extrabold text-fg">
                  Real Estate Vocabulary Quiz
                </h3>
                <p className="mt-0.5 text-xs text-fg-muted">
                  50 scenario traps, Reverse Flashcards, Match, Type &amp; clean print
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                Drill Terms Free <ArrowRight size={13} />
              </span>
            </Link>
          </div>
        </section>

        {/* U.S. Citizenship Section */}
        <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-800 border border-amber-200">
                UPDATED FOR OCT 20, 2025+ FILERS
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-fg">
                U.S. Citizenship Civics Practice Test (128 Questions)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                Filing Form N-400 on or after October 20, 2025? Prepare for the updated 20-question
                naturalization interview drawn from the official 128-question USCIS civics bank (12
                correct to pass), plus the 65/20 exemption track.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/us-citizenship/128-civics-questions-test" className="ex-btn-primary">
                128-Question Civics Test
              </Link>
              <Link href="/us-citizenship/65-20-exemption-practice-test" className="ex-btn-secondary">
                65/20 Exemption Test
              </Link>
            </div>
          </div>
        </section>

        {/* Value Props */}
        <section className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: "Built from Official Blueprints",
              desc: "Every state exam mirrors published regulator outlines (FREC, TREC, DRE, NY DOS, USCIS) with statute references.",
            },
            {
              icon: Clock,
              title: "Study Mode + Timed Simulation",
              desc: "Learn with instant explanations per question or test your pacing under a real countdown timer and topic breakdown.",
            },
            {
              icon: ShieldCheck,
              title: "Zero Login or Paywall",
              desc: "No email gates, no credit card trials, and no locked answer explanations. Open any exam and start practicing immediately.",
            },
          ].map((item) => (
            <div key={item.title} className="ex-card p-6">
              <item.icon size={22} className="text-[#1D4ED8]" />
              <h2 className="mt-3 text-base font-extrabold text-fg">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{item.desc}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

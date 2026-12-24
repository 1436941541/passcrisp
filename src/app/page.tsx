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
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

const HOME_TITLE = `${SITE_NAME} — Free U.S. License & Certification Practice Exams (No Signup)`;
const HOME_DESCRIPTION =
  "Free, no-signup U.S. licensing and certification practice exams built from official public blueprints, with statute-backed answer explanations and timed simulations.";

export const metadata = pageMeta({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: [
    "PassCrisp",
    "free certification practice exams",
    "free license exam practice test",
    "online professional exam prep",
  ],
});

const PLATFORM_FAQS = [
  {
    q: "Is PassCrisp really 100% free with no login or email wall?",
    a: "Yes. Every practice exam, answer explanation, statute citation, timed simulation, and printable study sheet on PassCrisp is $0 with zero account registration, no email gates, and no credit card trials.",
  },
  {
    q: "Where do PassCrisp's practice questions and exam specifications come from?",
    a: "All questions are written originally against official public-domain U.S. government exam blueprints, candidate information bulletins (such as Pearson VUE, PSI, and USCIS Form M-1778), and governing state statutes. PassCrisp is an independent study platform and is not affiliated with any licensing board or testing vendor.",
  },
  {
    q: "Where are my quiz scores and Missed Bank saved if there is no account?",
    a: "Your practice progress, flagged items, and Missed Bank are stored locally inside your own browser (localStorage). PassCrisp does not collect personal profiles, emails, or account credentials.",
  },
  {
    q: "Can I print practice sheets without watermarks or paywalls?",
    a: "Yes. Each exam page includes a clean print layout so you can print statute cheat sheets or study questions directly from your browser without watermarks or paid PDF upsells.",
  },
  {
    q: "Which certification tracks are available now, and what is coming next?",
    a: "PassCrisp currently covers U.S. Real Estate licensing exams across priority states (plus dedicated Math and Vocabulary drills) and the updated 2025/2026 USCIS Citizenship civics test. Additional U.S. licensing tracks—including Notary Public, Insurance, and food safety certifications—are added regularly on our Changelog.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Pick Your Official Exam Track",
    desc: "Choose your certification category and state. Every exam mirrors published regulator outlines, question counts, passing thresholds, and statute citations.",
  },
  {
    step: "02",
    title: "Switch Between Study & Timed Mode",
    desc: "Learn with instant statute-backed explanations in Study Mode, or test your pacing under a real countdown timer with domain-by-domain score breakdowns.",
  },
  {
    step: "03",
    title: "Retry Missed Questions & Print Clean",
    desc: "Missed questions automatically collect in your local Missed Bank for targeted retakes, and you can print watermark-free study sheets whenever you prefer paper review.",
  },
];

const COMPARISON_ROWS = [
  {
    dim: "Price & Signup Wall",
    passcrisp: "$0 forever — no login, no email gate, all rationales unlocked",
    typical: "Often limits free samples to 10 Qs and locks explanations behind paywalls or emails",
  },
  {
    dim: "Blueprint & Statute Citations",
    passcrisp: "Written to current public regulator outlines with state statute citations",
    typical: "Crowd-uploaded flashcards frequently mix outdated rules with no legal source",
  },
  {
    dim: "Practice & Simulation Modes",
    passcrisp: "Study Mode + Timed Exam + local Missed-Question Retry + topic filters",
    typical: "Static PDFs or single-mode multiple choice without domain breakdown",
  },
  {
    dim: "Printable Study Sheets",
    passcrisp: "One-click watermark-free print view built into every exam",
    typical: "Watermarked sheets or paid PDF downloads",
  },
  {
    dim: "Privacy & Data Storage",
    passcrisp: "Progress stays 100% in your local browser (no account tracking)",
    typical: "Requires account creation and marketing email opt-ins",
  },
];

export default function HomePage() {
  const latestExams = getLatestExams(6);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PLATFORM_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        {/* Brand Hero Stage */}
        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-[#1D4ED8]">
              <ShieldCheck size={14} /> Official Blueprints · Always Free · No Login
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-5xl">
              Pass your licensing &amp; certification exam with confidence.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {SITE_NAME} is a free U.S. exam practice platform built directly from official
              regulator blueprints and statutes. Drill by topic, run timed simulations, and review
              every answer rationale with zero signup walls.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#categories" className="ex-btn-primary">
                Browse All Exam Tracks <ArrowRight size={16} />
              </a>
              <a href="#latest" className="ex-btn-secondary">
                Latest Practice Exams
              </a>
            </div>
          </div>

          {/* Live Platform Summary Card (registry-driven) */}
          <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="text-[11px] font-bold tracking-widest text-amber-400 uppercase">
                  OPEN EXAM PLATFORM
                </p>
                <p className="mt-1 font-display text-xl font-bold">
                  {SITE_NAME} Practice Library
                </p>
              </div>
              <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300">
                2026 Blueprints
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                [`${EXAM_CATEGORIES.length} Tracks`, "Certification Hubs"],
                [`${EXAM_REGISTRY.length} Exams`, "Interactive Drills"],
                ["100%", "Statute Citations"],
                ["$0", "No Signup Wall"],
              ].map(([val, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-700/60 bg-slate-800/80 p-3.5"
                >
                  <p className="font-mono text-xl font-bold text-white">{val}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Built from public-domain U.S. government outlines &amp; statutes
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Study Mode + Timed Exam Mode + Missed-Question Retry
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Watermark-free printable study sheets with zero email gates
              </p>
            </div>
          </div>
        </section>

        {/* All Exam Categories (registry-driven brand directory) */}
        <section
          id="categories"
          className="mt-16 scroll-mt-24"
          aria-labelledby="all-exam-categories-heading"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] text-[#1D4ED8] uppercase">
                <Layers size={13} /> ALL EXAM TRACKS
              </p>
              <h2
                id="all-exam-categories-heading"
                className="mt-1 font-display text-3xl font-bold text-fg"
              >
                Choose Your Certification Exam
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
        <section id="latest" className="mt-16 scroll-mt-24" data-latest-strip>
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

        {/* Brand Value Props */}
        <section className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: "Built from Official Blueprints",
              desc: "Every exam mirrors published regulator outlines and governing statutes, with source citations on state-law rationales.",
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

        {/* How PassCrisp Works (3-step methodology) */}
        <section className="mt-16" aria-labelledby="how-it-works-heading">
          <div className="mb-6">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#1D4ED8] uppercase">
              HOW IT WORKS
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-1 font-display text-2xl font-bold text-fg sm:text-3xl"
            >
              Three Steps from Blueprint to Exam Day
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="ex-card p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-extrabold text-amber-300">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-fg">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="mt-16 ex-card overflow-hidden" aria-labelledby="compare-heading">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
            <h2 id="compare-heading" className="font-display text-xl font-bold text-fg sm:text-2xl">
              PassCrisp vs. Typical Prep Sites &amp; Crowd Decks
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              How our open blueprint-aligned simulator compares to paywalled prep bundles and unverified crowd flashcards.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="w-48 px-5 py-3">Feature</th>
                  <th className="px-5 py-3 text-[#1D4ED8]">PassCrisp ($0)</th>
                  <th className="px-5 py-3">Paid Prep / Crowd Decks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dim} className="hover:bg-slate-50/70">
                    <th className="px-5 py-3.5 text-xs font-extrabold text-fg">{row.dim}</th>
                    <td className="px-5 py-3.5 text-xs font-medium leading-relaxed text-slate-800">
                      {row.passcrisp}
                    </td>
                    <td className="px-5 py-3.5 text-xs leading-relaxed text-slate-500">
                      {row.typical}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Platform FAQ */}
        <section className="mt-16 ex-card p-6 sm:p-8" aria-labelledby="platform-faq-heading">
          <h2 id="platform-faq-heading" className="font-display text-2xl font-bold text-fg">
            PassCrisp Platform FAQ
          </h2>
          <div className="mt-5 divide-y divide-slate-100">
            {PLATFORM_FAQS.map((item) => (
              <details key={item.q} className="group py-4 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-fg">
                  <span>{item.q}</span>
                  <span className="shrink-0 font-mono text-base text-[#1D4ED8] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

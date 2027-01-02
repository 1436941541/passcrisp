import Link from "next/link";
import { ExternalLink } from "lucide-react";
import CivicsAudioEngine from "@/components/exam/CivicsAudioEngine";
import PageShell from "@/components/shell/PageShell";
import { pageMeta } from "@/lib/meta";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: `US Citizenship Test Audio (128 Questions Free) · ${SITE_NAME}`,
  description:
    "Listen to all 128 USCIS civics test audio questions (Form M-1778) free with no login. Custom 0–15s pause, slow speed, Repeat 2× & missed-question loop.",
  path: "/us-citizenship/audio-practice-test-2027",
  keywords: [
    "us citizenship test audio",
    "us citizenship test audio 2026",
    "us citizenship test audio 2025",
    "us citizenship test audio free download",
    "us citizenship test audio 2025 with answers",
  ],
});

const DYNAMIC_OFFICIALS = [
  {
    q: "Q23",
    question: "Who is one of your state's U.S. senators now?",
    status:
      "Varies by state (D.C. & territories have no U.S. senators). Verify after the 120th Congress convenes Jan 3, 2027.",
    sourceLabel: "senate.gov",
    sourceUrl: "https://www.senate.gov/senators/senators-contact.htm",
  },
  {
    q: "Q29",
    question: "Name your U.S. representative.",
    status:
      "Varies by congressional district. Confirm your district representative after the 120th Congress convenes Jan 3, 2027.",
    sourceLabel: "house.gov",
    sourceUrl: "https://www.house.gov/representatives/find-your-representative",
  },
  {
    q: "Q30*",
    question: "What is the name of the Speaker of the House of Representatives now?",
    status:
      "Mike Johnson (verified Jan 2, 2027) — confirm Speaker election when the 120th Congress convenes Jan 3, 2027.",
    sourceLabel: "uscis.gov/citizenship/testupdates",
    sourceUrl: "https://www.uscis.gov/citizenship/testupdates",
  },
  {
    q: "Q38*",
    question: "What is the name of the President of the United States now?",
    status: "Donald J. Trump (always confirm current officeholder on interview day).",
    sourceLabel: "uscis.gov/citizenship/testupdates",
    sourceUrl: "https://www.uscis.gov/citizenship/testupdates",
  },
  {
    q: "Q39*",
    question: "What is the name of the Vice President of the United States now?",
    status: "JD Vance (always confirm current officeholder on interview day).",
    sourceLabel: "uscis.gov/citizenship/testupdates",
    sourceUrl: "https://www.uscis.gov/citizenship/testupdates",
  },
  {
    q: "Q57",
    question: "Who is the Chief Justice of the United States now?",
    status: "John Roberts (John G. Roberts, Jr.).",
    sourceLabel: "uscis.gov/citizenship/testupdates",
    sourceUrl: "https://www.uscis.gov/citizenship/testupdates",
  },
  {
    q: "Q61*",
    question: "Who is the governor of your state now?",
    status:
      "Varies by state (D.C. has no governor). Confirm newly inaugurated governors in January 2027.",
    sourceLabel: "usa.gov/state-governor",
    sourceUrl: "https://www.usa.gov/state-governor",
  },
];

const HIGH_MISS_AUDIO_ITEMS = [
  {
    badge: "Q81 · Colonial Period",
    q: "There were 13 original states. Name five.",
    a: "New York, New Jersey, Virginia, Georgia, and Maryland.",
    note: "Form M-1778 requires FIVE original states—up from three on the 2008 test.",
  },
  {
    badge: "Q126* · 65/20 Starred",
    q: "Name three national U.S. holidays.",
    a: "Independence Day, Thanksgiving Day, and Juneteenth.",
    note: "Requires THREE holidays; the 2025 bank adds Juneteenth to the official list.",
  },
  {
    badge: "Q65 · Rights & Responsibilities",
    q: "What are three rights of everyone living in the United States?",
    a: "Freedom of speech, freedom of religion, and freedom of assembly.",
    note: 'Do not say "vote"—federal voting is reserved for U.S. citizens (Q64*).',
  },
  {
    badge: "Q121* · 65/20 Starred",
    q: "Why does the flag have 13 stripes?",
    a: "Because there were 13 original colonies.",
    note: 'Keep the word "original" when answering aloud so officers do not mark it incomplete.',
  },
  {
    badge: "Q10 · Principles of Government",
    q: "Name two important ideas from the Declaration of Independence and the U.S. Constitution.",
    a: "Equality and liberty.",
    note: "Requires TWO ideas (also accepts social contract, natural rights, limited government, self-government).",
  },
  {
    badge: "Q48 · System of Government",
    q: "What are two Cabinet-level positions?",
    a: "Secretary of State and Secretary of Defense.",
    note: "Requires TWO positions (any two of the 15 executive department heads or Vice President).",
  },
  {
    badge: "Q127 · Symbols & Holidays",
    q: "What is Memorial Day?",
    a: "A holiday to honor soldiers who died in military service.",
    note: "Distinct from Veterans Day (Q128), which honors all people who have served.",
  },
  {
    badge: "Q128 · Symbols & Holidays",
    q: "What is Veterans Day?",
    a: "A holiday to honor people who have served in the U.S. military.",
    note: "Observed November 11 for all living and deceased U.S. service members.",
  },
];

const FAQS = [
  {
    q: "Is there a separate 2027 USCIS civics audio bank different from the 2025 128-question test?",
    a: "No. USCIS has not released a separate 2027 civics bank. Applicants interviewing in 2027 who filed Form N-400 on or after October 20, 2025 take the 2025 Form M-1778 128-question oral test (up to 20 questions asked, 12 correct to pass, stopping early at 12 right or 9 wrong).",
  },
  {
    q: "Will this audio player keep playing if I lock my iPhone or Android screen while driving?",
    a: "Browser Web Speech audio can pause when you lock your phone or switch apps—especially on iOS Safari. Turn on Keep Screen Awake (Screen Wake Lock) to stop automatic screen sleep while this tab stays open in the foreground, start playback before driving, and only tap controls when parked or as a passenger.",
  },
  {
    q: "How does Short Official mode handle questions that ask for two, three, or five answers?",
    a: "Short Official mode never cuts a multi-item answer below the USCIS minimum. For example, it speaks five original states for Q81, three rights for Q65, three holidays for Q126*, and two items for Q10, Q48, Q67, and Q69, while trimming extra alternatives on single-answer questions so you can memorize one clean phrase.",
  },
  {
    q: "Can I download an MP3 file of all 128 questions from this page?",
    a: "No. PassCrisp does not host downloadable MP3 files, and USCIS currently lists official MP3 downloads only for the older 2008 100-question test. You can stream all 128 questions free in any mobile or desktop browser here, or click Print Audio Script PDF to save a clean text sheet of all 128 items or only your missed questions.",
  },
  {
    q: "Why use Repeat 2× and Hide Text (Blind Audio) instead of passive YouTube videos?",
    a: "The real USCIS civics test is purely oral with no screen or answer choices. Turning on Hide Text with a 5-second Answer Pause forces you to recall and speak the answer before hearing confirmation, Repeat 2× reinforces tough wording automatically, and Missed Loop replays only the questions you flagged.",
  },
  {
    q: "Do 50/20 or 55/15 applicants listen to the 20-question 65/20 pool or all 128 questions?",
    a: "Applicants under the 50/20 or 55/15 English exemptions may take the civics test in their native language with an interpreter, but must still study all 128 questions. Only applicants who meet the 65/20 rule (age 65+ and 20+ years as a permanent resident at filing) use the 65/20 Starred (20) pool (10 asked, 6 correct to pass).",
  },
];

export default function AudioPracticeTest2027Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell
      eyebrow="USCIS FORM M-1778 · 128 CIVICS AUDIO · HANDS-FREE PLAYER"
      title="US Citizenship Test Audio Practice (128 Official Questions)"
      description="Listen to all 128 official USCIS Form M-1778 civics questions free in your browser with zero signup and zero audio ads. Set a custom 0–15 second answer pause, switch between Short Official and All Accepted answers, slow speech to 0.75×, loop missed questions, and keep your screen awake while studying hands-free."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "U.S. Citizenship Test", href: "/us-citizenship" },
        {
          label: "Civics Audio Practice (128 Qs)",
          href: "/us-citizenship/audio-practice-test-2027",
        },
      ]}
    >
      <div className="space-y-10 print:space-y-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* 1-Line N-400 Filing-Date Check Strip */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-xs leading-relaxed text-slate-800 print:hidden">
          <strong className="text-[#1D4ED8]">Filing Date Check:</strong> Filed Form N-400 on or
          after <strong>October 20, 2025</strong>? This 128-question 2025 civics bank applies to
          2027 interviews (up to 20 asked orally, 12 correct to pass). Filed before October 20,
          2025? Check 2008 100-question rules on the{" "}
          <Link href="/us-citizenship" className="font-bold text-[#1D4ED8] underline">
            U.S. Citizenship Hub
          </Link>
          .
        </div>

        {/* Interactive Hands-Free Audio Player */}
        <CivicsAudioEngine />

        {/* Static HTML Quick Specs Table (SEO + ChatGPT GEO) */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              US Citizenship Test Audio — Quick Specs
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th className="w-52 bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Official Question Bank
                  </th>
                  <td className="px-5 py-3 text-xs font-semibold text-slate-800">
                    All <strong>128 official USCIS Form M-1778 (2025)</strong> civics questions
                    across 3 sections / 7 topic groups (American Government: 72, American History:
                    46, Symbols &amp; Holidays: 10). Applies to 2027 interviews for Form N-400
                    filed on or after October 20, 2025.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Playback &amp; Pause Controls
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Auto-play Q → Countdown Pause → A loop with customizable{" "}
                    <strong>Answer Pause</strong> (<strong>0s, 3s, 5s, 7s, 10s, 15s</strong> +{" "}
                    <strong>Skip Pause</strong>), <strong>5 speed presets</strong> (
                    <strong>0.75×, 0.9×, 1.0×, 1.15×, 1.25×</strong>),{" "}
                    <strong>Repeat 2×</strong>, <strong>Shuffle</strong>, and English voice picker.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Answer Modes &amp; Missed Loop
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    3-way <strong>Answer Audio</strong> switch (<strong>Short Official</strong>{" "}
                    honoring exact required counts, <strong>All Accepted</strong>, or{" "}
                    <strong>Q Only</strong>), <strong>Hide Text (Blind Audio)</strong>,{" "}
                    <strong>A+ Large Text</strong>, and auto-saved <strong>Missed Loop</strong> (
                    <strong>Missed — Replay Later</strong> / <strong>Got It</strong>) plus{" "}
                    <strong>65/20 Starred (20)</strong> and <strong>Dynamic Officials (7)</strong>.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Screen-On &amp; Browser Audio
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    Runs locally via browser <strong>Web Speech API</strong> with an optional{" "}
                    <strong>Keep Screen Awake</strong> (Screen Wake Lock) toggle while the tab stays
                    open in the foreground. Mobile browsers (especially iOS Safari) may pause Web
                    Speech when locked or backgrounded.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Pricing, Ads &amp; Privacy
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    <strong>$0 forever</strong> — zero login, zero paywall,{" "}
                    <strong>zero audio ads or mid-session popup interruptions</strong>. Position and
                    missed questions save locally in{" "}
                    <code className="font-mono">localStorage</code>; nothing is uploaded.
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Last Verified
                  </th>
                  <td className="px-5 py-3 text-xs text-slate-700">
                    January 2, 2027 · Independent educational tool (not affiliated with USCIS or
                    DHS).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Compact 3-Step How To (Sole Primary-Keyword H2, <= 70 words) */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-xl font-bold text-fg">
            How to Practice With This US Citizenship Test Audio Player
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Choose a pool—<strong>All 128</strong>, <strong>65/20 Starred (20)</strong>,{" "}
              <strong>Dynamic Officials (7)</strong>, or a topic group—and pick{" "}
              <strong>Short Official</strong> or <strong>All Accepted</strong> answers.
            </li>
            <li>
              Set <strong>Answer Pause</strong> (<strong>0s–15s</strong>, default{" "}
              <strong>5s</strong>) and speed (<strong>0.75×–1.25×</strong>), then press{" "}
              <strong>Play Audio</strong> and speak aloud during the countdown.
            </li>
            <li>
              Tap <strong>Missed — Replay Later</strong> on hesitant items, then open{" "}
              <strong>Missed Loop</strong> (or <strong>Print Audio Script PDF</strong>) to drill
              only weak spots.
            </li>
          </ol>
        </section>

        {/* Official USCIS MP3 Downloads: 2008 vs 2025 Status (GEO & Honest Free Download Disclosure) */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              Does USCIS Offer Free MP3 Audio Downloads for the 2025 128-Question Test?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              As of <strong>January 2, 2027</strong>, USCIS publishes free official MP3 audio only
              for the old <strong>2008 100-question test</strong>—not the 2025 128-question bank.
              PassCrisp does <strong>not</strong> distribute MP3 audio files; instead, this page
              streams free live browser speech for all 128 questions and exports watermark-free full
              or missed-question text scripts as PDF.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white text-[11px] font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Official USCIS Resource</th>
                  <th className="px-5 py-3">2008 Test (100 Qs · Filed Before Oct 20, 2025)</th>
                  <th className="px-5 py-3">2025 Test (128 Qs · Filed Oct 20, 2025+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Official Q&amp;A PDF</td>
                  <td className="px-5 py-3 text-slate-700">Available (100 questions)</td>
                  <td className="px-5 py-3 font-semibold text-emerald-800">
                    Available (Form M-1778, 128 questions)
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Official USCIS MP3 Download</td>
                  <td className="px-5 py-3 text-slate-700">
                    Available (English &amp; Spanish MP3s on uscis.gov)
                  </td>
                  <td className="px-5 py-3 font-bold text-amber-800">
                    Not listed on USCIS Study for the Test
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">65/20 Special Consideration</td>
                  <td className="px-5 py-3 text-slate-700">20 starred questions (6/10 pass)</td>
                  <td className="px-5 py-3 text-slate-700">
                    20 updated starred (*) questions (6/10 pass)
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-bold text-fg">Official Government Page</td>
                  <td className="px-5 py-3">
                    <a
                      href="https://www.uscis.gov/citizenship/find-study-materials-and-resources/study-for-the-test"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#1D4ED8] underline"
                    >
                      USCIS Study for the Test
                      <ExternalLink size={11} />
                    </a>
                  </td>
                  <td className="px-5 py-3">
                    <a
                      href="https://www.uscis.gov/citizenship-resource-center/naturalization-test-and-study-resources/2025-civics-test"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#1D4ED8] underline"
                    >
                      USCIS 2025 Civics Test
                      <ExternalLink size={11} />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 7 Dynamic Officeholders Verification Table (2027 Update) */}
        <section className="ex-card overflow-hidden print:hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <h2 className="font-display text-xl font-bold text-fg">
              7 Dynamic Officeholder Questions to Verify Before Your 2027 Interview
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              USCIS requires the name of whoever holds office on your interview day. With the{" "}
              <strong>120th U.S. Congress convening on January 3, 2027</strong> and newly elected
              governors taking office in January 2027, isolate these 7 items in the{" "}
              <strong>Dynamic Officials (7)</strong> audio filter and verify before your
              appointment.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-white text-[11px] font-extrabold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Item</th>
                  <th className="px-5 py-3">Official Question</th>
                  <th className="px-5 py-3">2027-01-02 Status &amp; Note</th>
                  <th className="px-5 py-3">Official Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DYNAMIC_OFFICIALS.map((row) => (
                  <tr key={row.q}>
                    <td className="px-5 py-3 font-mono font-extrabold text-fg">{row.q}</td>
                    <td className="px-5 py-3 font-semibold text-slate-800">{row.question}</td>
                    <td className="px-5 py-3 text-slate-600">{row.status}</td>
                    <td className="px-5 py-3">
                      <a
                        href={row.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#1D4ED8] underline"
                      >
                        {row.sourceLabel}
                        <ExternalLink size={11} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-2.5 text-xs text-slate-600">
            <strong>State Capital Note:</strong> Q62 (<em>What is the capital of your state?</em>)
            also varies by residence. Spoken audio for dynamic items gives a brief verification
            reminder instead of reading web URLs aloud.
          </div>
        </section>

        {/* 8 High-Miss Oral Questions Preview (Static HTML) */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-xl font-bold text-fg">
            8 High-Miss Civics Questions to Drill by Ear First
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            In <strong>Short Official</strong> mode, PassCrisp speaks the full minimum required
            count on multi-answer questions so you do not lose credit at your oral interview.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {HIGH_MISS_AUDIO_ITEMS.map((item) => (
              <article
                key={item.badge}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <span className="text-[11px] font-extrabold uppercase text-[#1D4ED8]">
                  {item.badge}
                </span>
                <h3 className="mt-1 text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-xs font-bold text-emerald-800">
                  Short Official Spoken Answer: {item.a}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="ex-card p-6 sm:p-8 print:hidden">
          <h2 className="font-display text-2xl font-bold text-fg">
            US Citizenship Test Audio FAQ
          </h2>
          <div className="mt-5 space-y-5">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="border-b border-slate-100 pb-4 last:border-none last:pb-0"
              >
                <h3 className="text-sm font-bold text-fg">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Citizenship Tools (Internal Links) */}
        <section className="ex-card flex flex-wrap items-center justify-between gap-3 p-6 print:hidden">
          <div>
            <h2 className="font-display text-lg font-bold text-fg">
              Next Steps: Timed Mock, Flashcards &amp; English Prep
            </h2>
            <p className="text-xs text-slate-600">
              Pair hands-free audio practice with our 20-question early-stop civics exam, printable
              flashcards, 65/20 senior track, reading/writing drills, and N-400 Q&amp;A.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/128-civics-questions-test"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              128-Question Early-Stop Mock →
            </Link>
            <Link
              href="/us-citizenship/civics-flashcards-2027"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              128 Printable Flashcards →
            </Link>
            <Link
              href="/us-citizenship/65-20-exemption-practice-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              65/20 Senior Exemption →
            </Link>
            <Link
              href="/us-citizenship/reading-writing-practice-test"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              Reading &amp; Writing Test →
            </Link>
            <Link
              href="/us-citizenship/n400-interview-questions"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              N-400 Interview Questions →
            </Link>
            <Link
              href="/us-citizenship"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              U.S. Citizenship Hub →
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

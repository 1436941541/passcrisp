"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { trackPvuvEvent } from "@/components/shell/UxProbe";
import {
  N400_INTERVIEW_ITEMS,
  type N400InterviewItem,
  type N400MockDomainId,
} from "@/data/n400Catalog";

type FilingWindow = "before-oct-2025" | "oct-2025-to-jan-2027" | "jan-2027-plus";
type DrillMode = "oral-self-check" | "scenario-quiz";
type MockLength = 10 | 20;

interface DomainStat {
  id: N400MockDomainId;
  label: string;
  total: number;
  confident: number;
}

const DOMAIN_LABELS: Record<N400MockDomainId, string> = {
  "personal-vetting": "Personal & 01/30/26 Vetting",
  "have-you-ever": "Have You EVER Scenarios",
  "vocab-check": "Vocabulary Comprehension",
  "oath-allegiance": "Oath of Allegiance",
};

const FILING_GUIDANCE: Record<
  FilingWindow,
  { label: string; civics: string; n400: string }
> = {
  "before-oct-2025": {
    label: "Before Oct 20, 2025",
    civics: "2008 Civics Test (100 Qs · 6/10 to pass)",
    n400: "Form N-400 Edition 04/01/24 or 01/20/25 (Yes/No in Part 9)",
  },
  "oct-2025-to-jan-2027": {
    label: "Oct 20, 2025 – Jan 18, 2027",
    civics: "2025 Civics Test (128 Qs · 12/20 to pass)",
    n400: "Edition 01/20/25 (Part 9) or 01/30/26 (Part 11, if filed on/after Dec 17, 2026 — check bottom-left of your filed form)",
  },
  "jan-2027-plus": {
    label: "Jan 19, 2027 or Later",
    civics: "2025 Civics Test (128 Qs · 12/20 to pass)",
    n400: "Form N-400 Edition 01/30/26 Mandatory (Yes/No in Part 11 + 5-yr social media)",
  },
};

function buildDeck(length: MockLength, mode: DrillMode): N400InterviewItem[] {
  const pool =
    mode === "scenario-quiz"
      ? N400_INTERVIEW_ITEMS.filter((i) => Array.isArray(i.quizOptions) && i.quizOptions.length > 0)
      : [...N400_INTERVIEW_ITEMS];
  return pool.slice(0, Math.min(length, pool.length));
}

export default function N400MockTestEngine() {
  const [filingWindow, setFilingWindow] = useState<FilingWindow>("oct-2025-to-jan-2027");
  const [mode, setMode] = useState<DrillMode>("oral-self-check");
  const [mockLength, setMockLength] = useState<MockLength>(10);
  const [deck, setDeck] = useState<N400InterviewItem[]>(() => buildDeck(10, "oral-self-check"));
  const [idx, setIdx] = useState(0);
  const [hideText, setHideText] = useState(false);
  const [speechRate, setSpeechRate] = useState<1 | 0.8>(1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showRephrase, setShowRephrase] = useState(false);
  const [showAnswerGuide, setShowAnswerGuide] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [results, setResults] = useState<Record<string, "confident" | "review">>({});
  const [finished, setFinished] = useState(false);

  const firedInputRef = useRef(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const markInput = () => {
    if (!firedInputRef.current) {
      firedInputRef.current = true;
      trackPvuvEvent("tool_input", { tool: "n400-practice-test" });
    }
  };

  const current = deck[idx] ?? deck[0];

  const speakText = (text: string) => {
    markInput();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = speechRate;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const startFresh = (nextLength: MockLength, nextMode: DrillMode, shuffle = false) => {
    markInput();
    stopSpeech();
    const base = buildDeck(nextLength, nextMode);
    const items = shuffle ? [...base].sort(() => Math.random() - 0.5) : base;
    setMockLength(nextLength);
    setMode(nextMode);
    setDeck(items);
    setIdx(0);
    setShowRephrase(false);
    setShowAnswerGuide(false);
    setSelectedChoice(null);
    setResults({});
    setFinished(false);
  };

  const recordAndAdvance = (status: "confident" | "review") => {
    markInput();
    stopSpeech();
    const nextResults = { ...results, [current.id]: status };
    setResults(nextResults);
    setShowRephrase(false);
    setShowAnswerGuide(false);
    setSelectedChoice(null);
    if (idx + 1 >= deck.length) {
      setFinished(true);
      trackPvuvEvent("tool_success", { tool: "n400-practice-test" });
    } else {
      setIdx(idx + 1);
    }
  };

  const domainStats: DomainStat[] = useMemo(() => {
    const order: N400MockDomainId[] = [
      "personal-vetting",
      "have-you-ever",
      "vocab-check",
      "oath-allegiance",
    ];
    return order
      .map((id) => {
        const items = deck.filter((d) => d.mockDomain === id);
        const confident = items.filter((d) => results[d.id] === "confident").length;
        return { id, label: DOMAIN_LABELS[id], total: items.length, confident };
      })
      .filter((s) => s.total > 0);
  }, [deck, results]);

  const reviewItems = useMemo(
    () => deck.filter((d) => results[d.id] === "review"),
    [deck, results],
  );

  const m477Docs = useMemo(() => {
    const docs = new Set<string>();
    deck.forEach((d) => {
      if (d.m477Reference && results[d.id] === "review") docs.add(d.m477Reference);
    });
    if (docs.size === 0) {
      docs.add(
        "Permanent Resident Card (Green Card), state ID, all passports (current and expired), and IRS tax transcripts for the past 5 years (or 3 years under the marriage rule) per USCIS Form M-477.",
      );
    }
    return Array.from(docs);
  }, [deck, results]);

  const filingInfo = FILING_GUIDANCE[filingWindow];

  return (
    <section className="ex-card overflow-hidden" data-ux-allow-rapid>
      {/* 2-Second Filing-Date Router */}
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
            Step 1 · Filing-Date Router (Locks Your Civics &amp; Form N-400 Edition)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(FILING_GUIDANCE) as FilingWindow[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  markInput();
                  setFilingWindow(key);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  filingWindow === key
                    ? "bg-[#0F172A] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-[#1D4ED8]"
                }`}
              >
                {FILING_GUIDANCE[key].label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-700">
          <span>
            <strong className="text-[#1D4ED8]">Civics Track:</strong> {filingInfo.civics}
          </span>
          <span>
            <strong className="text-emerald-700">Form N-400:</strong> {filingInfo.n400}
          </span>
        </div>
      </div>

      {/* Mode & Audio Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => startFresh(mockLength, "oral-self-check", true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mode === "oral-self-check"
                ? "bg-[#1D4ED8] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Self-Check (Oral)
          </button>
          <button
            type="button"
            onClick={() => startFresh(mockLength, "scenario-quiz", true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mode === "scenario-quiz"
                ? "bg-[#1D4ED8] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Scenario Quiz
          </button>
          <button
            type="button"
            onClick={() => startFresh(mockLength === 10 ? 20 : 10, mode, true)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8]"
          >
            Length: {deck.length} Qs
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              markInput();
              setHideText((v) => !v);
            }}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
              hideText
                ? "border-[#EA580C] bg-orange-50 text-[#EA580C]"
                : "border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]"
            }`}
          >
            {hideText ? <Eye size={13} /> : <EyeOff size={13} />}
            {hideText ? "Show Question Text" : "Hide Question Text"}
          </button>
          <button
            type="button"
            onClick={() => {
              markInput();
              setSpeechRate((r) => (r === 1 ? 0.8 : 1));
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8]"
          >
            <Volume2 size={13} /> {speechRate === 1 ? "1.0×" : "0.8× Slow"}
          </button>
          <button
            type="button"
            onClick={() => startFresh(mockLength, mode, true)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:text-fg"
          >
            <RotateCcw size={13} /> Shuffle
          </button>
        </div>
      </div>

      {/* Main Simulator Body */}
      {!finished ? (
        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-bold text-slate-500">
              Question {idx + 1} of {deck.length} · {DOMAIN_LABELS[current.mockDomain]}
            </span>
            <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-[#1D4ED8]">
              {filingWindow === "jan-2027-plus"
                ? current.edition013026Ref
                : current.edition012025Ref}
            </span>
          </div>

          {/* Officer Audio Controls */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                isSpeaking ? stopSpeech() : speakText(current.officerPrompt)
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              {isSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
              {isSpeaking ? "Stop Audio" : "Play / Repeat Officer Audio"}
            </button>
            <button
              type="button"
              onClick={() => {
                markInput();
                setShowRephrase(true);
                speakText(current.rephrasePrompt);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <HelpCircle size={14} />
              Rephrase in Simpler English
            </button>
          </div>

          {/* Prompt Box */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            {hideText ? (
              <div className="py-3 text-center">
                <p className="text-sm font-bold text-slate-700">
                  Blind Audio Mode Active — Listen to the Officer &amp; Answer Aloud
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Tap &ldquo;Play / Repeat Officer Audio&rdquo; or &ldquo;Rephrase in Simpler
                  English&rdquo; above, or click &ldquo;Show Question Text&rdquo; anytime.
                </p>
              </div>
            ) : (
              <p className="text-lg font-bold leading-snug text-fg">
                &ldquo;{current.officerPrompt}&rdquo;
              </p>
            )}

            {showRephrase && (
              <p className="mt-3 rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs text-slate-800">
                <strong className="text-[#1D4ED8]">Officer Rephrase:</strong> &ldquo;
                {current.rephrasePrompt}&rdquo;
              </p>
            )}
          </div>

          {/* Oral Self-Check vs Scenario Quiz */}
          {mode === "oral-self-check" ? (
            <div className="mt-5 space-y-4">
              {!showAnswerGuide ? (
                <button
                  type="button"
                  onClick={() => {
                    markInput();
                    setShowAnswerGuide(true);
                  }}
                  className="rounded-lg border border-[#1D4ED8] bg-blue-50 px-4 py-2 text-xs font-bold text-[#1D4ED8] hover:bg-blue-100"
                >
                  Reveal Spoken Answer Guide &amp; Traps
                </button>
              ) : (
                <div className="space-y-2.5 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs leading-relaxed text-slate-800">
                  <p>
                    <strong className="text-emerald-800">Passing Spoken Pattern:</strong>{" "}
                    {current.plainAnswerPattern}
                  </p>
                  {current.polarityTrap && (
                    <p className="font-semibold text-rose-800">
                      Polarity Warning: {current.polarityTrap}
                    </p>
                  )}
                  {current.yesFollowUp && (
                    <p className="text-slate-700">
                      <strong>If your truthful answer is Yes:</strong> {current.yesFollowUp}
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => recordAndAdvance("confident")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  <CheckCircle2 size={14} /> I Answered Confidently
                </button>
                <button
                  type="button"
                  onClick={() => recordAndAdvance("review")}
                  className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
                >
                  Flag for Review Before Interview
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-2.5">
              {(current.quizOptions ?? []).map((opt, oIdx) => {
                const isPicked = selectedChoice === oIdx;
                const isCorrect = oIdx === current.quizCorrectIndex;
                let cls =
                  "border-slate-200 bg-white text-slate-800 hover:border-[#1D4ED8]";
                if (selectedChoice !== null) {
                  if (isCorrect) cls = "border-emerald-500 bg-emerald-50 text-emerald-950";
                  else if (isPicked) cls = "border-rose-400 bg-rose-50 text-rose-950";
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selectedChoice !== null}
                    onClick={() => {
                      markInput();
                      setSelectedChoice(oIdx);
                    }}
                    className={`block w-full rounded-xl border px-4 py-3 text-left text-xs font-semibold leading-relaxed transition ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}

              {selectedChoice !== null && (
                <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                  <p>{current.quizExplanation}</p>
                  <button
                    type="button"
                    onClick={() =>
                      recordAndAdvance(
                        selectedChoice === current.quizCorrectIndex ? "confident" : "review",
                      )
                    }
                    className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                  >
                    {idx + 1 >= deck.length ? "View Practice Readiness Report →" : "Next Question →"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* 4-Domain Practice Readiness Report */
        <div className="space-y-6 p-5 sm:p-7" data-ux-ignore-dead>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold uppercase text-amber-900">
                Practice Readiness — Not an Official USCIS Score
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-fg">
                4-Domain N-400 Interview Readiness Summary
              </h3>
            </div>
            <button
              type="button"
              onClick={() => startFresh(mockLength, mode, true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              <RotateCcw size={13} /> Run New Random Mock
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {domainStats.map((st) => (
              <div key={st.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold text-slate-600">{st.label}</p>
                <p className="mt-1 font-mono text-xl font-extrabold text-fg">
                  {st.confident} / {st.total}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {st.confident === st.total ? "Ready" : `${st.total - st.confident} flagged to review`}
                </p>
              </div>
            ))}
          </div>

          {reviewItems.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <h4 className="text-xs font-extrabold uppercase text-amber-900">
                Review These Before Interview Day ({reviewItems.length})
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-800">
                {reviewItems.map((item) => (
                  <li key={item.id}>
                    <strong>{item.topicTag}:</strong> &ldquo;{item.officerPrompt}&rdquo;
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-700">
            <h4 className="font-extrabold uppercase text-fg">
              Commonly Requested Supporting Documents (per USCIS Form M-477)
            </h4>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {m477Docs.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
            <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
              Educational simulation only—not legal advice and not an official USCIS score. Never
              memorize automatic &ldquo;No&rdquo; answers; always answer truthfully based on your
              own history and consult a qualified immigration attorney if you have legal concerns.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/us-citizenship/n400-interview-questions"
              className="rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F172A]"
            >
              Review Full N-400 Question Library →
            </Link>
            <Link
              href="/us-citizenship/n400-definitions"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              Drill 54 N-400 Vocabulary Definitions →
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

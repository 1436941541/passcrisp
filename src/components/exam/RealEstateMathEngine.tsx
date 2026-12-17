"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  Calculator,
  CheckCircle2,
  Clock,
  Lightbulb,
  Printer,
  RotateCcw,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import BasicExamCalculator from "@/components/exam/BasicExamCalculator";
import { trackPvuvEvent } from "@/components/shell/UxProbe";
import {
  MATH_CATEGORIES,
  MATH_CONSTANTS_8,
  MATH_FORMULA_TABLE,
  REAL_ESTATE_MATH_QUESTIONS,
  type MathCategory,
  type MathQuestion,
} from "@/data/realEstateMathQuestions";

type Mode = "drill" | "exam" | "missed" | "flagged";
type PrintSheet = null | "formulas" | "worksheet20" | "missed";

interface SavedMathState {
  answers: Record<string, number>;
  missedIds: string[];
  flaggedIds: string[];
}

const STORAGE_KEY = "passcrisp_v1_math_exam";

function loadSaved(): SavedMathState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedMathState>;
    return {
      answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds.map(String) : [],
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds.map(String) : [],
    };
  } catch {
    return null;
  }
}

function saveState(state: SavedMathState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export default function RealEstateMathEngine() {
  const [mode, setMode] = useState<Mode>("drill");
  const [selectedCategory, setSelectedCategory] = useState<MathCategory | "All">("All");
  const [examSize, setExamSize] = useState<7 | 20 | 40>(20);
  const [pool, setPool] = useState<MathQuestion[]>(REAL_ESTATE_MATH_QUESTIONS);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [showSetupHint, setShowSetupHint] = useState(false);
  const [showFullWork, setShowFullWork] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [hydrated, setHydrated] = useState(false);
  const [printSheet, setPrintSheet] = useState<PrintSheet>(null);

  const startedRef = useRef(false);
  const completedRef = useRef(false);

  useEffect(() => {
    const saved = loadSaved();
    if (saved) {
      const valid = new Set(REAL_ESTATE_MATH_QUESTIONS.map((q) => q.id));
      const cleanAnswers: Record<string, number> = {};
      for (const [k, v] of Object.entries(saved.answers)) {
        if (valid.has(k) && typeof v === "number") cleanAnswers[k] = v;
      }
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnswers(cleanAnswers);
      setMissedIds(saved.missedIds.filter((id) => valid.has(id)));
      setFlaggedIds(saved.flaggedIds.filter((id) => valid.has(id)));
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveState({ answers, missedIds, flaggedIds });
  }, [hydrated, answers, missedIds, flaggedIds]);

  useEffect(() => {
    if (mode !== "exam" || submitted) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [mode, submitted]);

  useEffect(() => {
    if (mode === "exam" && !submitted && secondsLeft === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSubmitted(true);
    }
  }, [mode, submitted, secondsLeft]);

  const current = pool[idx];
  const missedSet = useMemo(() => new Set(missedIds), [missedIds]);
  const flaggedSet = useMemo(() => new Set(flaggedIds), [flaggedIds]);
  const isStudyLike = mode === "drill" || mode === "missed" || mode === "flagged";

  const answeredCount = useMemo(
    () => pool.filter((q) => answers[q.id] !== undefined).length,
    [pool, answers],
  );

  const scoreStats = useMemo(() => {
    let correct = 0;
    const missed: MathQuestion[] = [];
    const byCategory: Record<string, { total: number; correct: number }> = {};
    for (const q of pool) {
      if (!byCategory[q.category]) byCategory[q.category] = { total: 0, correct: 0 };
      byCategory[q.category].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        byCategory[q.category].correct += 1;
      } else {
        missed.push(q);
      }
    }
    const pct = pool.length ? Math.round((correct / pool.length) * 100) : 0;
    return { correct, total: pool.length, pct, passed: pct >= 75, missed, byCategory };
  }, [answers, pool]);

  const selectCategory = (cat: MathCategory | "All") => {
    setSelectedCategory(cat);
    const nextPool =
      cat === "All"
        ? REAL_ESTATE_MATH_QUESTIONS
        : REAL_ESTATE_MATH_QUESTIONS.filter((q) => q.category === cat);
    setMode("drill");
    setPool(nextPool);
    setIdx(0);
    setShowSetupHint(false);
    setShowFullWork(false);
    setSubmitted(false);
    completedRef.current = false;
  };

  const startTimedExam = (size: 7 | 20 | 40) => {
    const mins = size === 7 ? 10 : size === 20 ? 25 : 50;
    // Balanced slice across all 7 categories
    const selected: MathQuestion[] = [];
    if (size === 40) {
      selected.push(...REAL_ESTATE_MATH_QUESTIONS);
    } else if (size === 7) {
      // 1 representative question from each of the 7 formula families
      for (const cat of MATH_CATEGORIES) {
        const first = REAL_ESTATE_MATH_QUESTIONS.find((q) => q.category === cat);
        if (first) selected.push(first);
      }
    } else {
      // 20 questions: round-robin across 7 categories
      const buckets = MATH_CATEGORIES.map((cat) =>
        REAL_ESTATE_MATH_QUESTIONS.filter((q) => q.category === cat),
      );
      let round = 0;
      while (selected.length < 20) {
        for (const b of buckets) {
          if (b[round] && selected.length < 20) selected.push(b[round]);
        }
        round += 1;
      }
    }

    setExamSize(size);
    setMode("exam");
    setPool(selected);
    setIdx(0);
    setAnswers((prev) => {
      const next = { ...prev };
      selected.forEach((q) => delete next[q.id]);
      return next;
    });
    setShowSetupHint(false);
    setShowFullWork(false);
    setSubmitted(false);
    setSecondsLeft(mins * 60);
    startedRef.current = false;
    completedRef.current = false;
  };

  const selectOption = (optIdx: number) => {
    if (!current || submitted) return;
    if (isStudyLike && answers[current.id] !== undefined) return;
    if (!startedRef.current) {
      startedRef.current = true;
      trackPvuvEvent("tool_input", { tool: "real-estate-math", mode });
    }
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }));
    if (optIdx !== current.correctIndex) {
      setMissedIds((prev) => (prev.includes(current.id) ? prev : [...prev, current.id]));
    } else if (isStudyLike) {
      setMissedIds((prev) => prev.filter((id) => id !== current.id));
    }
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId],
    );
  };

  const handleExamSubmit = () => {
    const newlyMissed = pool
      .filter((q) => answers[q.id] !== q.correctIndex)
      .map((q) => q.id);
    const newlyCorrect = new Set(
      pool.filter((q) => answers[q.id] === q.correctIndex).map((q) => q.id),
    );
    setMissedIds((prev) => {
      const merged = new Set(prev.filter((id) => !newlyCorrect.has(id)));
      newlyMissed.forEach((id) => merged.add(id));
      return Array.from(merged);
    });
    setSubmitted(true);
  };

  const openMissedBank = () => {
    const missedPool = REAL_ESTATE_MATH_QUESTIONS.filter((q) => missedSet.has(q.id));
    if (!missedPool.length) return;
    setAnswers((prev) => {
      const next = { ...prev };
      missedPool.forEach((q) => delete next[q.id]);
      return next;
    });
    setMode("missed");
    setPool(missedPool);
    setIdx(0);
    setShowSetupHint(false);
    setShowFullWork(false);
    setSubmitted(false);
  };

  const openFlaggedBank = () => {
    const flaggedPool = REAL_ESTATE_MATH_QUESTIONS.filter((q) => flaggedSet.has(q.id));
    if (!flaggedPool.length) return;
    setMode("flagged");
    setPool(flaggedPool);
    setIdx(0);
    setShowSetupHint(false);
    setShowFullWork(false);
    setSubmitted(false);
  };

  const clearAllSaved = () => {
    setAnswers({});
    setMissedIds([]);
    setFlaggedIds([]);
    setMode("drill");
    setSelectedCategory("All");
    setPool(REAL_ESTATE_MATH_QUESTIONS);
    setIdx(0);
    setShowSetupHint(false);
    setShowFullWork(false);
    setSubmitted(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const triggerPrint = (sheet: Exclude<PrintSheet, null>) => {
    setPrintSheet(sheet);
    trackPvuvEvent("tool_export", { tool: "real-estate-math", format: sheet });
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const goStep = (delta: number) => {
    setIdx((i) => Math.min(pool.length - 1, Math.max(0, i + delta)));
    setShowSetupHint(false);
    setShowFullWork(false);
  };

  const showResult =
    submitted ||
    (isStudyLike &&
      pool.length > 0 &&
      answeredCount === pool.length &&
      idx === pool.length - 1 &&
      answers[current?.id] !== undefined);

  useEffect(() => {
    if (showResult && !completedRef.current) {
      completedRef.current = true;
      trackPvuvEvent("tool_success", { tool: "real-estate-math", mode, pct: scoreStats.pct });
    }
  }, [showResult, mode, scoreStats.pct]);

  const fmtTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const selectedOpt = current ? answers[current.id] : undefined;
  const hasAnsweredCurrent = selectedOpt !== undefined;
  const isWrongCurrent =
    hasAnsweredCurrent && current && selectedOpt !== current.correctIndex;

  const printableQuestions = useMemo(() => {
    if (printSheet === "missed") {
      return REAL_ESTATE_MATH_QUESTIONS.filter((q) => missedSet.has(q.id));
    }
    // 20-question balanced worksheet
    const out: MathQuestion[] = [];
    const buckets = MATH_CATEGORIES.map((cat) =>
      REAL_ESTATE_MATH_QUESTIONS.filter((q) => q.category === cat),
    );
    let r = 0;
    while (out.length < 20) {
      for (const b of buckets) {
        if (b[r] && out.length < 20) out.push(b[r]);
      }
      r += 1;
    }
    return out;
  }, [printSheet, missedSet]);

  return (
    <div className="space-y-4">
      {/* Main Interactive Engine Card */}
      <section className="ex-card overflow-hidden no-print">
        {/* Top Mode & Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => selectCategory(selectedCategory)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === "drill"
                  ? "bg-[#1D4ED8] text-white"
                  : "bg-white text-slate-700 border border-slate-300 hover:border-slate-500"
              }`}
            >
              Topic Drill (40 Qs)
            </button>
            <button
              type="button"
              onClick={() => startTimedExam(examSize)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === "exam"
                  ? "bg-[#EA580C] text-white"
                  : "bg-white text-slate-700 border border-slate-300 hover:border-slate-500"
              }`}
            >
              Timed Exam
            </button>
            {missedIds.length > 0 && (
              <button
                type="button"
                onClick={openMissedBank}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  mode === "missed"
                    ? "bg-rose-600 text-white"
                    : "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                }`}
              >
                <AlertTriangle size={12} /> Missed ({missedIds.length})
              </button>
            )}
            {flaggedIds.length > 0 && (
              <button
                type="button"
                onClick={openFlaggedBank}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  mode === "flagged"
                    ? "bg-amber-600 text-white"
                    : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                }`}
              >
                <Bookmark size={12} /> Flagged ({flaggedIds.length})
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {mode === "exam" && !submitted && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-amber-300">
                <Clock size={13} /> {fmtTime(secondsLeft)}
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowCalc((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                showCalc
                  ? "border-[#0F172A] bg-[#0F172A] text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-slate-500"
              }`}
            >
              <Calculator size={13} /> {showCalc ? "Hide Calculator" : "Basic Calculator"}
            </button>
            <button
              type="button"
              onClick={clearAllSaved}
              title="Reset saved progress"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:text-rose-700 cursor-pointer"
            >
              <Trash2 size={12} /> Reset
            </button>
          </div>
        </div>

        {/* Sub-Bar: Formula Family Filter (Topic Drill) or Exam Size Presets (Timed Exam) */}
        {mode === "drill" && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-5 py-3">
            <button
              type="button"
              onClick={() => selectCategory("All")}
              className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                selectedCategory === "All"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All 40 Qs
            </button>
            {MATH_CATEGORIES.map((cat) => {
              const count = REAL_ESTATE_MATH_QUESTIONS.filter((q) => q.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => selectCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#1D4ED8] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        )}

        {mode === "exam" && !submitted && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-amber-50/70 px-5 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-amber-950">Timed Sprint Preset:</span>
              {(
                [
                  [7, "7 Qs · 10m (Pearson VUE Sprint)"],
                  [20, "20 Qs · 25m (State Math Sprint)"],
                  [40, "40 Qs · 50m (Full Math Mock)"],
                ] as const
              ).map(([size, label]) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => startTimedExam(size)}
                  className={`rounded-md px-2.5 py-1 font-bold transition cursor-pointer ${
                    examSize === size
                      ? "bg-[#EA580C] text-white"
                      : "bg-white text-slate-700 border border-amber-300 hover:border-amber-500"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-medium text-amber-900">
              Formula hints hidden during Timed Exam to match test-day rules.
            </span>
          </div>
        )}

        {/* Quiz Body + Optional Side Calculator */}
        <div className={`p-5 sm:p-7 ${showCalc ? "grid gap-6 lg:grid-cols-[1fr_290px]" : ""}`}>
          <div>
            {showResult ? (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div>
                    <p className="text-xs font-extrabold tracking-widest uppercase text-slate-500">
                      REAL ESTATE MATH DIAGNOSTIC RESULT
                    </p>
                    <p className="mt-1 font-display text-3xl font-bold text-fg">
                      {scoreStats.correct} / {scoreStats.total} ({scoreStats.pct}%)
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {scoreStats.passed
                        ? "Passed (75%+ target). Review any flagged traps below before booking."
                        : "Below 75% target. Use Topic Drill on your weakest formula family below."}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {scoreStats.missed.length > 0 && (
                      <button
                        type="button"
                        onClick={openMissedBank}
                        className="ex-btn-primary text-xs"
                      >
                        Retry {scoreStats.missed.length} Missed Questions
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => selectCategory("All")}
                      className="ex-btn-secondary text-xs"
                    >
                      <RotateCcw size={13} /> Back to Topic Drill
                    </button>
                  </div>
                </div>

                {/* Formula-Family Breakdown */}
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                    Accuracy by Formula Family
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {Object.entries(scoreStats.byCategory).map(([cat, stat]) => {
                      const pct = Math.round((stat.correct / stat.total) * 100);
                      return (
                        <div key={cat} className="rounded-xl border border-slate-200 p-3.5">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-fg">{cat}</span>
                            <span className="font-mono text-slate-700">
                              {stat.correct}/{stat.total} ({pct}%)
                            </span>
                          </div>
                          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${
                                pct >= 75 ? "bg-emerald-500" : "bg-[#EA580C]"
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : current ? (
              <div className="space-y-5">
                {/* Question Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 font-bold text-[#1D4ED8] border border-blue-200">
                      {current.category}
                    </span>
                    <span className="font-mono font-bold text-slate-500">
                      Question {idx + 1} of {pool.length}
                    </span>
                    {missedSet.has(current.id) && !hasAnsweredCurrent && (
                      <span className="rounded-md bg-rose-50 px-2 py-0.5 font-bold text-rose-700 border border-rose-200">
                        Previously Missed
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFlag(current.id)}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-bold transition cursor-pointer ${
                      flaggedSet.has(current.id)
                        ? "bg-amber-100 text-amber-900 border border-amber-300"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <Bookmark size={12} />
                    {flaggedSet.has(current.id) ? "Flagged" : "Flag"}
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#1D4ED8] transition-all"
                    style={{ width: `${((idx + 1) / pool.length) * 100}%` }}
                  />
                </div>

                {/* Prompt */}
                <p className="text-base font-semibold leading-relaxed text-fg sm:text-lg">
                  {current.prompt}
                </p>

                {/* Two-Step Progressive Hint Buttons (Study/Drill Modes Only) */}
                {isStudyLike && !hasAnsweredCurrent && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSetupHint((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-bold text-[#1D4ED8] hover:bg-blue-100 cursor-pointer"
                    >
                      <Lightbulb size={13} />
                      {showSetupHint ? "Hide Formula & Setup" : "Step 1: Show Formula & T-Chart Setup"}
                    </button>
                    {showSetupHint && (
                      <button
                        type="button"
                        onClick={() => setShowFullWork((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        {showFullWork ? "Hide Worked Steps" : "Step 2: Show Worked Calculation"}
                      </button>
                    )}
                  </div>
                )}

                {isStudyLike && showSetupHint && !hasAnsweredCurrent && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs leading-relaxed text-slate-800 space-y-1.5">
                    <p>
                      <strong className="text-[#1D4ED8]">Formula:</strong>{" "}
                      <span className="font-mono">{current.formulaHint}</span>
                    </p>
                    <p>
                      <strong className="text-[#1D4ED8]">T-Chart Setup:</strong> {current.tChartSetup}
                    </p>
                    {showFullWork && (
                      <ol className="mt-2 list-decimal pl-5 space-y-1 border-t border-blue-200 pt-2 font-mono text-[11px] text-slate-700">
                        {current.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                )}

                {/* Answer Choices */}
                <div className="space-y-2.5">
                  {current.options.map((opt, optIdx) => {
                    const isPicked = selectedOpt === optIdx;
                    const isCorrect = optIdx === current.correctIndex;
                    let cls =
                      "border-slate-200 bg-white hover:border-[#1D4ED8] hover:bg-blue-50/30 text-fg";
                    if (isStudyLike && hasAnsweredCurrent) {
                      if (isCorrect) {
                        cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                      } else if (isPicked) {
                        cls = "border-rose-500 bg-rose-50 text-rose-950";
                      } else {
                        cls = "border-slate-200 bg-slate-50/60 text-slate-500";
                      }
                    } else if (mode === "exam" && isPicked) {
                      cls = "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] font-semibold";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => selectOption(optIdx)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition cursor-pointer ${cls}`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="font-mono font-semibold">{opt}</span>
                        </span>
                        {isStudyLike && hasAnsweredCurrent && isCorrect && (
                          <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                        )}
                        {isStudyLike && hasAnsweredCurrent && isPicked && !isCorrect && (
                          <XCircle size={17} className="shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Trap-Distractor Autopsy + Full Worked Solution */}
                {isStudyLike && hasAnsweredCurrent && (
                  <div className="space-y-3">
                    {isWrongCurrent && current.distractorTraps[selectedOpt] && (
                      <div className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-950">
                        <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-700">
                          <AlertTriangle size={14} /> Wrong-Answer Trap Autopsy
                        </p>
                        <p className="mt-1 leading-relaxed">
                          {current.distractorTraps[selectedOpt]}
                        </p>
                      </div>
                    )}

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-slate-800 space-y-2">
                      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                        <ShieldCheck size={14} /> Step-by-Step Worked Solution
                      </p>
                      <p className="text-xs text-slate-700">
                        <strong>Setup:</strong> {current.tChartSetup}
                      </p>
                      <ol className="list-decimal pl-5 space-y-1 font-mono text-xs text-slate-800">
                        {current.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}

                {/* Navigation Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => goStep(-1)}
                    disabled={idx === 0}
                    className="ex-btn-secondary text-xs disabled:opacity-40"
                  >
                    ← Previous
                  </button>
                  <span className="font-mono text-xs text-slate-500">
                    Answered: {answeredCount}/{pool.length}
                  </span>
                  {mode === "exam" && idx === pool.length - 1 ? (
                    <button
                      type="button"
                      onClick={handleExamSubmit}
                      className="ex-btn-primary text-xs"
                    >
                      Submit Timed Exam
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goStep(1)}
                      disabled={idx === pool.length - 1}
                      className="ex-btn-primary text-xs disabled:opacity-40"
                    >
                      Next Question →
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          {showCalc && (
            <div className="lg:sticky lg:top-6 lg:self-start">
              <BasicExamCalculator onClose={() => setShowCalc(false)} />
            </div>
          )}
        </div>
      </section>

      {/* Zero-Email-Gate Printable Resources Bar */}
      <section className="ex-card flex flex-wrap items-center justify-between gap-4 bg-slate-50/80 px-5 py-4 no-print">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8]">
            ZERO-EMAIL-GATE PRINTABLE RESOURCES
          </p>
          <p className="mt-0.5 text-sm font-semibold text-fg">
            Print or Save as PDF instantly — no signup, no email capture.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => triggerPrint("formulas")}
            className="ex-btn-secondary text-xs"
          >
            <Printer size={14} /> 1-Page Formula Sheet (Print / PDF)
          </button>
          <button
            type="button"
            onClick={() => triggerPrint("worksheet20")}
            className="ex-btn-secondary text-xs"
          >
            <Printer size={14} /> 20-Q Worksheet + Answer Key
          </button>
          <button
            type="button"
            onClick={() => triggerPrint("missed")}
            disabled={missedIds.length === 0}
            className="ex-btn-primary text-xs disabled:opacity-45"
          >
            <Printer size={14} /> Print My Missed Questions ({missedIds.length})
          </button>
        </div>
      </section>

      {/* Dedicated Print-Only Output (Hidden on screen, clean on print/Save as PDF) */}
      {printSheet && (
        <div className="print-only-sheet hidden print:block text-black">
          <div className="mb-4 border-b-2 border-black pb-2">
            <h1 className="text-xl font-bold">
              {printSheet === "formulas"
                ? "Real Estate Math Formulas & Constants Cram Sheet"
                : printSheet === "missed"
                  ? `Personal Missed Real Estate Math Review (${printableQuestions.length} Questions)`
                  : "Real Estate Math Practice Worksheet (20 Questions + Worked Answer Key)"}
            </h1>
            <p className="text-xs text-slate-600">
              Free printable study sheet · passcrisp.com/real-estate/math-practice-test
            </p>
          </div>

          {printSheet === "formulas" ? (
            <div className="space-y-4">
              <div>
                <h2 className="mb-2 text-sm font-bold uppercase">8 Must-Memorize Constants</h2>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {MATH_CONSTANTS_8.map((c) => (
                    <div key={c.label} className="border border-slate-300 p-2">
                      <strong>{c.label}:</strong> {c.value} — {c.note}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="mb-2 text-sm font-bold uppercase">7 Core Formula Families</h2>
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-black text-left">
                      <th className="py-1 pr-2">Topic</th>
                      <th className="py-1 pr-2">Formula</th>
                      <th className="py-1">Common Trap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MATH_FORMULA_TABLE.map((row) => (
                      <tr key={row.family} className="border-b border-slate-300">
                        <td className="py-1.5 pr-2 font-bold">{row.family}</td>
                        <td className="py-1.5 pr-2 font-mono">{row.equation}</td>
                        <td className="py-1.5">{row.trap}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-xs">
              <div className="space-y-3">
                {printableQuestions.map((q, i) => (
                  <div key={q.id} className="break-inside-avoid border-b border-slate-200 pb-2.5">
                    <p className="font-bold">
                      {i + 1}. [{q.category}] {q.prompt}
                    </p>
                    <div className="mt-1 grid grid-cols-2 gap-1 pl-3 font-mono">
                      {q.options.map((o, oi) => (
                        <span key={o}>
                          {String.fromCharCode(65 + oi)}. {o}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="break-before-page pt-4">
                <h2 className="mb-3 border-b border-black pb-1 text-base font-bold">
                  Worked Answer Key
                </h2>
                <div className="space-y-2.5">
                  {printableQuestions.map((q, i) => (
                    <div key={q.id} className="break-inside-avoid">
                      <p className="font-bold">
                        {i + 1}. Answer: {String.fromCharCode(65 + q.correctIndex)} (
                        {q.options[q.correctIndex]})
                      </p>
                      <p className="font-mono text-[11px]">{q.steps.join(" → ")}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

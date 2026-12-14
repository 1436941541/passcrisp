"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Clock,
  RotateCcw,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import { trackPvuvEvent } from "@/components/shell/UxProbe";
import type { QuizQuestion } from "@/data/exams";

interface SavedExamState {
  answers: Record<string, number>;
  idx: number;
  missedIds: string[];
  flaggedIds: string[];
}

function storageKey(examId: string) {
  return `passcrisp_v1_exam_${examId}`;
}

function loadSavedState(examId: string): SavedExamState | null {
  try {
    const raw = window.localStorage.getItem(storageKey(examId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedExamState>;
    return {
      answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
      idx: typeof parsed.idx === "number" && parsed.idx >= 0 ? parsed.idx : 0,
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds.map(String) : [],
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds.map(String) : [],
    };
  } catch {
    return null;
  }
}

function persistState(examId: string, state: SavedExamState) {
  try {
    window.localStorage.setItem(storageKey(examId), JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

export default function PracticeExamEngine({
  examId,
  examTitle,
  questions,
  passPercent = 75,
  defaultMinutes = 15,
}: {
  examId: string;
  examTitle: string;
  questions: QuizQuestion[];
  passPercent?: number;
  defaultMinutes?: number;
}) {
  const [mode, setMode] = useState<"study" | "exam" | "missed" | "flagged">("study");
  const [pool, setPool] = useState<QuizQuestion[]>(questions);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(defaultMinutes * 60);
  const startedRef = useRef(false);
  const completedRef = useRef(false);

  // Hydrate saved progress, missed-question bank, and bookmarked questions on mount
  useEffect(() => {
    const saved = loadSavedState(examId);
    if (saved) {
      const validIds = new Set(questions.map((q) => q.id));
      const cleanAnswers: Record<string, number> = {};
      for (const [k, v] of Object.entries(saved.answers)) {
        if (validIds.has(k) && typeof v === "number") cleanAnswers[k] = v;
      }
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnswers(cleanAnswers);
      setIdx(Math.min(saved.idx, Math.max(0, questions.length - 1)));
      setMissedIds(saved.missedIds.filter((id) => validIds.has(id)));
      setFlaggedIds(saved.flaggedIds.filter((id) => validIds.has(id)));
    }
    setHydrated(true);
  }, [examId, questions]);

  // Auto-save whenever answers, current index, missed bank, or bookmarks change
  useEffect(() => {
    if (!hydrated) return;
    persistState(examId, {
      answers,
      idx: mode === "study" || mode === "exam" ? idx : 0,
      missedIds,
      flaggedIds,
    });
  }, [hydrated, examId, answers, idx, missedIds, flaggedIds, mode]);

  useEffect(() => {
    if (mode !== "exam" || submitted) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [mode, submitted]);

  const current = pool[idx];
  const answeredCount = useMemo(
    () => pool.filter((q) => answers[q.id] !== undefined).length,
    [pool, answers],
  );
  const missedSet = useMemo(() => new Set(missedIds), [missedIds]);
  const flaggedSet = useMemo(() => new Set(flaggedIds), [flaggedIds]);

  const scoreStats = useMemo(() => {
    let correct = 0;
    const missed: QuizQuestion[] = [];
    const byTopic: Record<string, { total: number; correct: number }> = {};
    for (const q of pool) {
      if (!byTopic[q.topic]) byTopic[q.topic] = { total: 0, correct: 0 };
      byTopic[q.topic].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        byTopic[q.topic].correct += 1;
      } else {
        missed.push(q);
      }
    }
    const pct = pool.length ? Math.round((correct / pool.length) * 100) : 0;
    return { correct, total: pool.length, pct, passed: pct >= passPercent, missed, byTopic };
  }, [answers, passPercent, pool]);

  const isStudyLike = mode === "study" || mode === "missed" || mode === "flagged";

  const selectOption = (optIdx: number) => {
    if (!current || submitted) return;
    if (isStudyLike && answers[current.id] !== undefined) return;
    if (!startedRef.current) {
      startedRef.current = true;
      trackPvuvEvent("tool_input", { tool: examId, mode });
    }
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }));

    // Update persistent missed-question bank automatically
    if (optIdx !== current.correctIndex) {
      setMissedIds((prev) => (prev.includes(current.id) ? prev : [...prev, current.id]));
    } else if (isStudyLike) {
      // Clear from missed bank once answered correctly in study/review mode
      setMissedIds((prev) => prev.filter((id) => id !== current.id));
    }
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId],
    );
  };

  const handleExamSubmit = () => {
    // Sync all missed questions from timed exam into persistent missed bank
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

  const resetRound = (
    nextPool: QuizQuestion[] = questions,
    nextMode: "study" | "exam" | "missed" | "flagged" = "study",
    clearAnswers = true,
  ) => {
    setMode(nextMode);
    setPool(nextPool);
    setIdx(0);
    if (clearAnswers) setAnswers({});
    setSubmitted(false);
    setSecondsLeft(defaultMinutes * 60);
    startedRef.current = false;
    completedRef.current = false;
  };

  const clearAllSaved = () => {
    setAnswers({});
    setMissedIds([]);
    setFlaggedIds([]);
    setMode("study");
    setPool(questions);
    setIdx(0);
    setSubmitted(false);
    try {
      window.localStorage.removeItem(storageKey(examId));
    } catch {
      // ignore
    }
  };

  const openMissedBank = () => {
    const missedPool = questions.filter((q) => missedSet.has(q.id));
    if (!missedPool.length) return;
    // Clear answers only for the missed subset so user can actively re-attempt them
    setAnswers((prev) => {
      const copy = { ...prev };
      missedPool.forEach((q) => delete copy[q.id]);
      return copy;
    });
    resetRound(missedPool, "missed", false);
  };

  const openFlaggedBank = () => {
    const flaggedPool = questions.filter((q) => flaggedSet.has(q.id));
    if (!flaggedPool.length) return;
    resetRound(flaggedPool, "flagged", false);
  };

  const fmtTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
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
      trackPvuvEvent("tool_success", { tool: examId, mode, pct: scoreStats.pct });
    }
  }, [showResult, examId, mode, scoreStats.pct]);

  return (
    <section
      id="practice-exam"
      className="ex-card overflow-hidden"
      data-ux-cta="exam_engine"
      data-ux-allow-rapid
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => resetRound(questions, "study", false)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              mode === "study"
                ? "bg-[#0F172A] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            Study Mode
          </button>
          <button
            type="button"
            onClick={() => resetRound(questions, "exam", true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              mode === "exam"
                ? "bg-[#1D4ED8] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            Timed Exam
          </button>
          <button
            type="button"
            onClick={openMissedBank}
            disabled={missedIds.length === 0}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors disabled:opacity-45 ${
              mode === "missed"
                ? "bg-amber-600 text-white"
                : "border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
            }`}
          >
            <AlertTriangle size={12} />
            Missed Bank ({missedIds.length})
          </button>
          {flaggedIds.length > 0 && (
            <button
              type="button"
              onClick={openFlaggedBank}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                mode === "flagged"
                  ? "bg-indigo-700 text-white"
                  : "border border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100"
              }`}
            >
              <Bookmark size={12} />
              Saved ({flaggedIds.length})
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 text-xs font-bold text-slate-600">
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono">
            Q {Math.min(idx + 1, Math.max(1, pool.length))} / {pool.length}
          </span>
          {mode === "exam" && (
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-amber-800">
              <Clock size={13} /> {fmtTime(secondsLeft)}
            </span>
          )}
          {(Object.keys(answers).length > 0 || missedIds.length > 0 || flaggedIds.length > 0) && (
            <button
              type="button"
              onClick={clearAllSaved}
              title="Reset saved progress & missed bank"
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-500 hover:border-red-300 hover:text-red-600"
            >
              <Trash2 size={12} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Auto-save confirmation strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-white px-5 py-2 text-[11px] font-semibold text-slate-500">
        <span>
          Progress &amp; missed questions auto-save locally in your browser (no login required).
        </span>
        {mode === "missed" && (
          <span className="font-bold text-amber-700">
            Reviewing Missed Bank — answer correctly to clear from bank
          </span>
        )}
        {mode === "flagged" && (
          <span className="font-bold text-indigo-700">Reviewing Saved / Bookmarked Questions</span>
        )}
      </div>

      {/* Main Body */}
      <div className="p-5 sm:p-8" data-exam-id={examId}>
        {submitted ? (
          <div className="space-y-6">
            <div
              className={`rounded-2xl border p-6 ${
                scoreStats.passed
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-amber-300 bg-amber-50"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    <ShieldCheck size={15} /> {examTitle} Result
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">
                    {scoreStats.pct}% ({scoreStats.correct}/{scoreStats.total}) —{" "}
                    {scoreStats.passed ? "Passing Score" : `Target ${passPercent}%`}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {scoreStats.missed.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setAnswers({});
                        resetRound(scoreStats.missed, "missed", true);
                      }}
                      className="ex-btn-primary"
                    >
                      Retry {scoreStats.missed.length} Missed
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => resetRound(questions, "study", true)}
                    className="ex-btn-secondary"
                  >
                    <RotateCcw size={15} /> Restart Full Set
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-slate-600">
                Score Breakdown by Topic
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {Object.entries(scoreStats.byTopic).map(([topic, stat]) => {
                  const p = Math.round((stat.correct / stat.total) * 100);
                  return (
                    <div key={topic} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                        <span>{topic}</span>
                        <span className="font-mono">
                          {stat.correct}/{stat.total} ({p}%)
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full ${
                            p >= passPercent ? "bg-emerald-600" : "bg-amber-500"
                          }`}
                          style={{ width: `${p}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : current ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                  {current.topic}
                </span>
                {missedSet.has(current.id) && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                    <AlertTriangle size={11} /> Previously Missed
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleFlag(current.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                    flaggedSet.has(current.id)
                      ? "border-indigo-300 bg-indigo-50 text-indigo-800"
                      : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
                  }`}
                >
                  <Bookmark size={12} fill={flaggedSet.has(current.id) ? "currentColor" : "none"} />
                  {flaggedSet.has(current.id) ? "Saved" : "Save"}
                </button>
                <span className="text-xs font-semibold text-slate-500">
                  Answered {answeredCount} of {pool.length}
                </span>
              </div>
            </div>

            <h2 className="font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
              {current.question}
            </h2>

            <div className="space-y-2.5">
              {current.options.map((opt, oi) => {
                const picked = answers[current.id];
                const isPicked = picked === oi;
                const reveal = isStudyLike && picked !== undefined;
                const isRight = oi === current.correctIndex;

                let cls =
                  "border-slate-200 bg-white text-slate-800 hover:border-[#1D4ED8] hover:bg-blue-50/40";
                if (reveal && isRight) {
                  cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                } else if (reveal && isPicked && !isRight) {
                  cls = "border-red-400 bg-red-50 text-red-950";
                } else if (!reveal && isPicked) {
                  cls = "border-[#1D4ED8] bg-blue-50 text-blue-950 font-semibold";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectOption(oi)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm transition-all ${cls}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-xs font-bold text-slate-700">
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span>{opt}</span>
                    </span>
                    {reveal && isRight && (
                      <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
                    )}
                    {reveal && isPicked && !isRight && (
                      <XCircle size={18} className="shrink-0 text-red-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {isStudyLike && answers[current.id] !== undefined && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                <p className="font-bold text-slate-900">Explanation</p>
                <p className="mt-1 leading-relaxed text-slate-700">{current.explanation}</p>
                {current.statuteRef && (
                  <p className="mt-2 font-mono text-xs font-semibold text-[#1D4ED8]">
                    Source: {current.statuteRef}
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                className="ex-btn-secondary disabled:opacity-40"
              >
                Previous
              </button>

              <div className="flex gap-2.5">
                {idx < pool.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setIdx((i) => Math.min(pool.length - 1, i + 1))}
                    className="ex-btn-primary"
                  >
                    Next Question →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleExamSubmit}
                    className="ex-btn-primary"
                  >
                    Finish &amp; View Score
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

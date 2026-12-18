"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Keyboard,
  Layers,
  Printer,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Target,
  Trash2,
  XCircle,
} from "lucide-react";
import { trackPvuvEvent } from "@/components/shell/UxProbe";
import {
  CONFUSING_PAIRS,
  REAL_ESTATE_VOCAB_TERMS,
  VOCAB_DOMAINS,
  type VocabDomain,
  type VocabTerm,
} from "@/data/realEstateVocab";
import {
  VOCAB_SCENARIO_QUESTIONS,
  type VocabScenarioQuestion,
} from "@/data/realEstateVocabScenarios";

type WorkspaceMode = "recall" | "scenario" | "flashcards" | "match" | "type";
type PrintMode = null | "pairs" | "domain" | "missed";

interface SavedVocabState {
  missedIds: string[];
  masteredIds: string[];
  scenarioMissedIds: string[];
}

const STORAGE_KEY = "passcrisp_v1_re_vocab";

function loadSaved(): SavedVocabState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedVocabState>;
    return {
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds.map(String) : [],
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds.map(String) : [],
      scenarioMissedIds: Array.isArray(parsed.scenarioMissedIds)
        ? parsed.scenarioMissedIds.map(String)
        : [],
    };
  } catch {
    return null;
  }
}

function saveState(state: SavedVocabState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota / private mode
  }
}

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isTypingMatch(input: string, targetTerm: string): boolean {
  const normInput = normalizeAnswer(input);
  if (!normInput || normInput.length < 2) return false;
  const fullNorm = normalizeAnswer(targetTerm);
  if (normInput === fullNorm) return true;
  // Also accept the main part before parentheses or em-dash, or acronym inside parens
  const beforeDash = normalizeAnswer(targetTerm.split("—")[0] ?? "");
  if (beforeDash && normInput === beforeDash) return true;
  const parenMatch = targetTerm.match(/\(([^)]+)\)/);
  if (parenMatch) {
    const inside = normalizeAnswer(parenMatch[1]);
    if (inside && normInput === inside) return true;
  }
  return false;
}

interface RecallQuestion {
  term: VocabTerm;
  options: VocabTerm[];
  correctIndex: number;
}

function buildRecallQuiz(
  pool: VocabTerm[],
  allTerms: VocabTerm[],
  size: number,
  seed: number,
): RecallQuestion[] {
  const picked = deterministicShuffle(pool, seed).slice(0, Math.min(size, pool.length));
  return picked.map((term, i) => {
    const sameDomain = allTerms.filter((t) => t.id !== term.id && t.domain === term.domain);
    const otherDomain = allTerms.filter((t) => t.id !== term.id && t.domain !== term.domain);
    const distractors = [
      ...deterministicShuffle(sameDomain, seed + i * 17).slice(0, 2),
      ...deterministicShuffle(otherDomain, seed + i * 31).slice(0, 1),
    ];
    // Guarantee 3 distractors
    while (distractors.length < 3) {
      const candidate = allTerms.find(
        (t) => t.id !== term.id && !distractors.some((d) => d.id === t.id),
      );
      if (!candidate) break;
      distractors.push(candidate);
    }
    const options = deterministicShuffle([term, ...distractors.slice(0, 3)], seed + i * 53);
    const correctIndex = options.findIndex((o) => o.id === term.id);
    return { term, options, correctIndex };
  });
}

export default function RealEstateVocabEngine() {
  const [mode, setMode] = useState<WorkspaceMode>("recall");
  const [selectedDomain, setSelectedDomain] = useState<VocabDomain | "All" | "Missed">("All");
  const [quizSize, setQuizSize] = useState<10 | 20 | 40>(10);
  const [timed, setTimed] = useState(false);
  const [roundSeed, setRoundSeed] = useState(20261218);

  // Persistent progress
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [scenarioMissedIds, setScenarioMissedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Recall Quiz state
  const [recallIdx, setRecallIdx] = useState(0);
  const [recallAnswers, setRecallAnswers] = useState<Record<string, number>>({});
  const [recallFinished, setRecallFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(10 * 45);

  // Scenario Quiz state
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [scenarioAnswers, setScenarioAnswers] = useState<Record<string, number>>({});
  const [scenarioFinished, setScenarioFinished] = useState(false);

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reverseMode, setReverseMode] = useState(false);

  // Match state
  const [matchSelectedTermId, setMatchSelectedTermId] = useState<string | null>(null);
  const [matchSelectedDefId, setMatchSelectedDefId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchWrongFlash, setMatchWrongFlash] = useState(false);
  const [matchMistakes, setMatchMistakes] = useState(0);
  const [matchElapsedSec, setMatchElapsedSec] = useState(0);
  const [matchActive, setMatchActive] = useState(false);

  // Type state
  const [typeIdx, setTypeIdx] = useState(0);
  const [typeInput, setTypeInput] = useState("");
  const [typeResult, setTypeResult] = useState<null | "correct" | "wrong">(null);
  const [typeShowHint, setTypeShowHint] = useState(false);
  const [typeStreak, setTypeStreak] = useState(0);

  // Print state
  const [printMode, setPrintMode] = useState<PrintMode>(null);

  const startedRef = useRef(false);
  const markInput = useCallback(() => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackPvuvEvent("tool_input", { tool: "real_estate_vocab_quiz" });
    }
  }, []);

  useEffect(() => {
    const saved = loadSaved();
    if (saved) {
      const validTermIds = new Set(REAL_ESTATE_VOCAB_TERMS.map((t) => t.id));
      const validScenIds = new Set(VOCAB_SCENARIO_QUESTIONS.map((q) => q.id));
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMissedIds(saved.missedIds.filter((id) => validTermIds.has(id)));
      setMasteredIds(saved.masteredIds.filter((id) => validTermIds.has(id)));
      setScenarioMissedIds(saved.scenarioMissedIds.filter((id) => validScenIds.has(id)));
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveState({ missedIds, masteredIds, scenarioMissedIds });
  }, [hydrated, missedIds, masteredIds, scenarioMissedIds]);

  const missedSet = useMemo(() => new Set(missedIds), [missedIds]);
  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const scenarioMissedSet = useMemo(() => new Set(scenarioMissedIds), [scenarioMissedIds]);

  const filteredTerms = useMemo(() => {
    if (selectedDomain === "Missed") {
      const subset = REAL_ESTATE_VOCAB_TERMS.filter((t) => missedSet.has(t.id));
      return subset.length > 0 ? subset : REAL_ESTATE_VOCAB_TERMS;
    }
    if (selectedDomain === "All") return REAL_ESTATE_VOCAB_TERMS;
    return REAL_ESTATE_VOCAB_TERMS.filter((t) => t.domain === selectedDomain);
  }, [selectedDomain, missedSet]);

  const filteredScenarios = useMemo<VocabScenarioQuestion[]>(() => {
    if (selectedDomain === "Missed") {
      const subset = VOCAB_SCENARIO_QUESTIONS.filter((q) => scenarioMissedSet.has(q.id));
      return subset.length > 0 ? subset : VOCAB_SCENARIO_QUESTIONS;
    }
    if (selectedDomain === "All") return VOCAB_SCENARIO_QUESTIONS;
    return VOCAB_SCENARIO_QUESTIONS.filter((q) => q.domain === selectedDomain);
  }, [selectedDomain, scenarioMissedSet]);

  const recallQuestions = useMemo(
    () => buildRecallQuiz(filteredTerms, REAL_ESTATE_VOCAB_TERMS, quizSize, roundSeed),
    [filteredTerms, quizSize, roundSeed],
  );

  const flashcardDeck = useMemo(
    () => deterministicShuffle(filteredTerms, roundSeed),
    [filteredTerms, roundSeed],
  );

  const typeDeck = useMemo(
    () => deterministicShuffle(filteredTerms, roundSeed + 99),
    [filteredTerms, roundSeed],
  );

  const matchPairTerms = useMemo(
    () => deterministicShuffle(filteredTerms, roundSeed + 41).slice(0, 6),
    [filteredTerms, roundSeed],
  );

  const matchShuffledDefs = useMemo(
    () => deterministicShuffle(matchPairTerms, roundSeed + 77),
    [matchPairTerms, roundSeed],
  );

  // Recall timer
  useEffect(() => {
    if (mode !== "recall" || !timed || recallFinished) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [mode, timed, recallFinished]);

  useEffect(() => {
    if (mode === "recall" && timed && !recallFinished && secondsLeft === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecallFinished(true);
      trackPvuvEvent("tool_success", { tool: "real_estate_vocab_quiz" });
    }
  }, [mode, timed, recallFinished, secondsLeft]);

  // Match timer
  useEffect(() => {
    if (mode !== "match" || !matchActive || matchedIds.length >= matchPairTerms.length) return;
    const t = window.setInterval(() => {
      setMatchElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(t);
  }, [mode, matchActive, matchedIds.length, matchPairTerms.length]);

  // Flashcards keyboard shortcuts
  useEffect(() => {
    if (mode !== "flashcards") return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        markInput();
        setFlipped((f) => !f);
      } else if (e.code === "ArrowRight") {
        setFlipped(false);
        setCardIdx((i) => (i + 1) % flashcardDeck.length);
      } else if (e.code === "ArrowLeft") {
        setFlipped(false);
        setCardIdx((i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, flashcardDeck.length, markInput]);

  const resetRound = useCallback(
    (newSeed?: number, nextSize?: 10 | 20 | 40) => {
      const sz = nextSize ?? quizSize;
      setRoundSeed(newSeed ?? Date.now());
      setRecallIdx(0);
      setRecallAnswers({});
      setRecallFinished(false);
      setSecondsLeft(sz * 45);
      setScenarioIdx(0);
      setScenarioAnswers({});
      setScenarioFinished(false);
      setCardIdx(0);
      setFlipped(false);
      setMatchedIds([]);
      setMatchSelectedTermId(null);
      setMatchSelectedDefId(null);
      setMatchMistakes(0);
      setMatchElapsedSec(0);
      setMatchActive(false);
      setTypeIdx(0);
      setTypeInput("");
      setTypeResult(null);
      setTypeShowHint(false);
    },
    [quizSize],
  );

  const handleDomainChange = (next: VocabDomain | "All" | "Missed") => {
    setSelectedDomain(next);
    resetRound(roundSeed + 7);
  };

  const handleRecallSelect = (optIdx: number) => {
    const q = recallQuestions[recallIdx];
    if (!q || recallAnswers[q.term.id] !== undefined) return;
    markInput();
    const isCorrect = optIdx === q.correctIndex;
    setRecallAnswers((prev) => ({ ...prev, [q.term.id]: optIdx }));
    if (!isCorrect) {
      setMissedIds((prev) => (prev.includes(q.term.id) ? prev : [...prev, q.term.id]));
    } else {
      setMasteredIds((prev) => (prev.includes(q.term.id) ? prev : [...prev, q.term.id]));
    }
  };

  const handleScenarioSelect = (optIdx: number) => {
    const q = filteredScenarios[scenarioIdx];
    if (!q || scenarioAnswers[q.id] !== undefined) return;
    markInput();
    const isCorrect = optIdx === q.correctIndex;
    setScenarioAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    if (!isCorrect) {
      setScenarioMissedIds((prev) => (prev.includes(q.id) ? prev : [...prev, q.id]));
    }
  };

  const handleMatchPick = (kind: "term" | "def", id: string) => {
    if (matchedIds.includes(id)) return;
    markInput();
    if (!matchActive) setMatchActive(true);
    const nextTerm = kind === "term" ? id : matchSelectedTermId;
    const nextDef = kind === "def" ? id : matchSelectedDefId;
    if (kind === "term") setMatchSelectedTermId(id);
    if (kind === "def") setMatchSelectedDefId(id);

    if (nextTerm && nextDef) {
      if (nextTerm === nextDef) {
        const nextMatched = [...matchedIds, nextTerm];
        setMatchedIds(nextMatched);
        setMatchSelectedTermId(null);
        setMatchSelectedDefId(null);
        if (nextMatched.length === matchPairTerms.length) {
          trackPvuvEvent("tool_success", { tool: "real_estate_vocab_quiz" });
        }
      } else {
        setMatchMistakes((m) => m + 1);
        setMatchWrongFlash(true);
        setMissedIds((prev) => (prev.includes(nextTerm) ? prev : [...prev, nextTerm]));
        window.setTimeout(() => {
          setMatchWrongFlash(false);
          setMatchSelectedTermId(null);
          setMatchSelectedDefId(null);
        }, 420);
      }
    }
  };

  const handleTypeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentTerm = typeDeck[typeIdx];
    if (!currentTerm || typeResult !== null) return;
    markInput();
    const ok = isTypingMatch(typeInput, currentTerm.term);
    if (ok) {
      setTypeResult("correct");
      setTypeStreak((s) => s + 1);
      setMasteredIds((prev) => (prev.includes(currentTerm.id) ? prev : [...prev, currentTerm.id]));
      trackPvuvEvent("tool_success", { tool: "real_estate_vocab_quiz" });
    } else {
      setTypeResult("wrong");
      setTypeStreak(0);
      setMissedIds((prev) => (prev.includes(currentTerm.id) ? prev : [...prev, currentTerm.id]));
    }
  };

  const triggerPrint = (sheet: Exclude<PrintMode, null>) => {
    trackPvuvEvent("tool_export", { tool: "real_estate_vocab_quiz", format: `print_${sheet}` });
    setPrintMode(sheet);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const recallCorrectCount = recallQuestions.filter(
    (q) => recallAnswers[q.term.id] === q.correctIndex,
  ).length;
  const recallPercent = recallQuestions.length
    ? Math.round((recallCorrectCount / recallQuestions.length) * 100)
    : 0;

  const scenarioCorrectCount = filteredScenarios.filter(
    (q) => scenarioAnswers[q.id] === q.correctIndex,
  ).length;
  const scenarioPercent = filteredScenarios.length
    ? Math.round((scenarioCorrectCount / filteredScenarios.length) * 100)
    : 0;

  const currentRecall = recallQuestions[recallIdx];
  const currentScenario = filteredScenarios[scenarioIdx];
  const currentCard = flashcardDeck[cardIdx % Math.max(1, flashcardDeck.length)];
  const currentTypeTerm = typeDeck[typeIdx % Math.max(1, typeDeck.length)];

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const missedTermsList = REAL_ESTATE_VOCAB_TERMS.filter((t) => missedSet.has(t.id));

  return (
    <div className="space-y-6">
      {/* Main Interactive Workspace */}
      <section className="ex-card overflow-hidden no-print">
        {/* Top Mode Tabs */}
        <div className="border-b border-slate-200 bg-[#0F172A] px-4 py-3.5 text-white sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "recall", label: "Quiz (Recall)", icon: Target },
                  { id: "scenario", label: "Exam Scenario (50 Qs)", icon: AlertTriangle },
                  { id: "flashcards", label: "Flashcards + Reverse", icon: Layers },
                  { id: "match", label: "Match (Timed)", icon: Sparkles },
                  { id: "type", label: "Type Spelling", icon: Keyboard },
                ] as const
              ).map((tab) => {
                const active = mode === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                      active
                        ? "bg-[#EA580C] text-white shadow-sm"
                        : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
                    }`}
                  >
                    <Icon size={14} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>
                Mastered <strong className="text-white">{masteredIds.length}</strong>/200
              </span>
              <span className="text-slate-600">·</span>
              <span>
                Missed <strong className="text-amber-300">{missedIds.length}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Domain Filter Bar (8 Pearson VUE National Domains) */}
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleDomainChange("All")}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                selectedDomain === "All"
                  ? "bg-[#1D4ED8] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              All 8 Domains (200)
            </button>
            {VOCAB_DOMAINS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => handleDomainChange(d.id)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  selectedDomain === d.id
                    ? "bg-[#1D4ED8] text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                }`}
              >
                {d.shortLabel}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleDomainChange("Missed")}
              disabled={missedIds.length === 0 && scenarioMissedIds.length === 0}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                selectedDomain === "Missed"
                  ? "bg-rose-600 text-white"
                  : "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 disabled:opacity-45"
              }`}
            >
              Missed Bank ({mode === "scenario" ? scenarioMissedIds.length : missedIds.length})
            </button>
          </div>
        </div>

        {/* MODE 1: RECALL QUIZ */}
        {mode === "recall" && (
          <div className="p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase">Quiz Length:</span>
                {([10, 20, 40] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setQuizSize(sz);
                      resetRound(Date.now(), sz);
                    }}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                      quizSize === sz
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {sz} Terms
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setTimed((t) => !t);
                    setSecondsLeft(quizSize * 45);
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                    timed
                      ? "bg-amber-100 text-amber-900 border border-amber-300"
                      : "border border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  <Clock size={13} />
                  {timed ? `Timed ${formatTimer(secondsLeft)}` : "Timer Off"}
                </button>
              </div>
              <button
                type="button"
                onClick={() => resetRound(Date.now())}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] hover:underline"
              >
                <Shuffle size={13} /> New Random Set
              </button>
            </div>

            {recallFinished ? (
              <div className="space-y-5">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                      RECALL QUIZ COMPLETE
                    </p>
                    <p className="mt-1 font-display text-3xl font-bold text-fg">
                      {recallCorrectCount} / {recallQuestions.length} ({recallPercent}%)
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {recallPercent >= 80
                        ? "Strong recall. Switch to Exam Scenario (50 Qs) to test wordy licensing traps."
                        : "Review your missed terms below, then click Retry Missed Terms Only."}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {missedIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleDomainChange("Missed")}
                        className="ex-btn-primary text-xs"
                      >
                        Retry Missed Terms Only ({missedIds.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => resetRound(Date.now())}
                      className="ex-btn-secondary text-xs"
                    >
                      <RotateCcw size={14} /> New Quiz
                    </button>
                  </div>
                </div>
              </div>
            ) : currentRecall ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-500">
                    Question {recallIdx + 1} of {recallQuestions.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-blue-50 px-2.5 py-0.5 font-semibold text-[#1D4ED8] border border-blue-200">
                      {currentRecall.term.domain}
                    </span>
                    {currentRecall.term.industryNotePostAug2024 && (
                      <span className="rounded-md bg-amber-50 px-2.5 py-0.5 font-bold text-amber-800 border border-amber-200">
                        Industry Note (Post-Aug 2024)
                      </span>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    WHICH REAL ESTATE TERM MATCHES THIS DEFINITION?
                  </p>
                  <p className="mt-2 text-base font-semibold leading-relaxed text-fg sm:text-lg">
                    {currentRecall.term.definition}
                  </p>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {currentRecall.options.map((opt, idx) => {
                    const picked = recallAnswers[currentRecall.term.id];
                    const answered = picked !== undefined;
                    const isCorrect = idx === currentRecall.correctIndex;
                    const isPicked = picked === idx;
                    let cls =
                      "border-slate-200 bg-white hover:border-[#1D4ED8] hover:bg-blue-50/40 text-fg";
                    if (answered) {
                      if (isCorrect) cls = "border-emerald-500 bg-emerald-50 text-emerald-950";
                      else if (isPicked) cls = "border-rose-400 bg-rose-50 text-rose-950";
                      else cls = "border-slate-200 bg-slate-50/60 text-slate-500";
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={answered}
                        onClick={() => handleRecallSelect(idx)}
                        className={`flex items-start gap-3 rounded-xl border p-4 text-left text-sm font-bold transition ${cls}`}
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="flex-1">{opt.term}</span>
                        {answered && isCorrect && (
                          <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
                        )}
                        {answered && isPicked && !isCorrect && (
                          <XCircle size={18} className="shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {recallAnswers[currentRecall.term.id] !== undefined && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-sm space-y-1.5">
                    <p className="font-bold text-[#0F172A]">
                      Exam Tip ({currentRecall.term.term}):{" "}
                      <span className="font-normal text-slate-700">{currentRecall.term.examTip}</span>
                    </p>
                    {currentRecall.term.confusedWith && (
                      <p className="text-xs text-slate-600">
                        <strong>Commonly confused with:</strong> {currentRecall.term.confusedWith}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={recallIdx === 0}
                    onClick={() => setRecallIdx((i) => Math.max(0, i - 1))}
                    className="ex-btn-secondary py-2 text-xs disabled:opacity-40"
                  >
                    <ArrowLeft size={14} /> Previous
                  </button>
                  {recallIdx < recallQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setRecallIdx((i) => i + 1)}
                      className="ex-btn-primary py-2 text-xs"
                    >
                      Next Term <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setRecallFinished(true);
                        trackPvuvEvent("tool_success", { tool: "real_estate_vocab_quiz" });
                      }}
                      className="ex-btn-primary py-2 text-xs"
                    >
                      Finish &amp; See Score <CheckCircle2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        )}

        {/* MODE 2: EXAM SCENARIO (50 WORDY TRAP QUESTIONS) */}
        {mode === "scenario" && (
          <div className="p-5 sm:p-7">
            {scenarioFinished ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase text-[#EA580C]">
                    EXAM SCENARIO DRILL COMPLETE
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold text-fg">
                    {scenarioCorrectCount} / {filteredScenarios.length} ({scenarioPercent}%)
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Licensing exams typically require 70–75% to pass. Aim for 85%+ on scenario traps before test day.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setScenarioIdx(0);
                    setScenarioAnswers({});
                    setScenarioFinished(false);
                  }}
                  className="ex-btn-primary text-xs"
                >
                  <RotateCcw size={14} /> Restart Scenario Drill
                </button>
              </div>
            ) : currentScenario ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-500">
                    Scenario {scenarioIdx + 1} of {filteredScenarios.length}
                  </span>
                  <span className="rounded-md bg-amber-50 px-2.5 py-0.5 font-bold text-amber-900 border border-amber-200">
                    {currentScenario.domain} · Exam Trap Drill
                  </span>
                </div>

                <p className="text-base font-semibold leading-relaxed text-fg">
                  {currentScenario.prompt}
                </p>

                <div className="space-y-2.5">
                  {currentScenario.options.map((opt, idx) => {
                    const picked = scenarioAnswers[currentScenario.id];
                    const answered = picked !== undefined;
                    const isCorrect = idx === currentScenario.correctIndex;
                    const isPicked = picked === idx;
                    let cls =
                      "border-slate-200 bg-white hover:border-[#1D4ED8] hover:bg-blue-50/40 text-fg";
                    if (answered) {
                      if (isCorrect) cls = "border-emerald-500 bg-emerald-50 text-emerald-950";
                      else if (isPicked) cls = "border-rose-400 bg-rose-50 text-rose-950";
                      else cls = "border-slate-200 bg-slate-50/60 text-slate-600";
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => handleScenarioSelect(idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition ${cls}`}
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="flex-1 font-medium leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {scenarioAnswers[currentScenario.id] !== undefined && (
                  <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <p className="text-sm font-bold text-emerald-900">
                      Why {String.fromCharCode(65 + currentScenario.correctIndex)} is right:{" "}
                      <span className="font-normal text-slate-800">{currentScenario.rationale}</span>
                    </p>
                    <div className="border-t border-slate-200 pt-2.5 space-y-1.5">
                      <p className="font-extrabold uppercase text-rose-800">
                        Why the other choices trap candidates:
                      </p>
                      {Object.entries(currentScenario.distractorTraps).map(([k, reason]) => (
                        <p key={k} className="text-slate-700">
                          <strong className="font-mono text-rose-700">
                            {String.fromCharCode(65 + Number(k))}:
                          </strong>{" "}
                          {reason}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={scenarioIdx === 0}
                    onClick={() => setScenarioIdx((i) => Math.max(0, i - 1))}
                    className="ex-btn-secondary py-2 text-xs disabled:opacity-40"
                  >
                    <ArrowLeft size={14} /> Previous
                  </button>
                  {scenarioIdx < filteredScenarios.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setScenarioIdx((i) => i + 1)}
                      className="ex-btn-primary py-2 text-xs"
                    >
                      Next Scenario <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setScenarioFinished(true);
                        trackPvuvEvent("tool_success", { tool: "real_estate_vocab_quiz" });
                      }}
                      className="ex-btn-primary py-2 text-xs"
                    >
                      Finish Scenario Drill <CheckCircle2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        )}

        {/* MODE 3: FLASHCARDS (FLIP + REVERSE MODE) */}
        {mode === "flashcards" && currentCard && (
          <div className="p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-bold text-slate-500">
                Card {(cardIdx % flashcardDeck.length) + 1} of {flashcardDeck.length} ·{" "}
                {currentCard.domain}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReverseMode((r) => !r);
                    setFlipped(false);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold border transition ${
                    reverseMode
                      ? "bg-[#1D4ED8] text-white border-[#1D4ED8]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
                  }`}
                >
                  <RefreshCw size={13} />
                  {reverseMode ? "Reverse Mode: On (Def → Term)" : "Reverse Mode: Off (Term → Def)"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRoundSeed(Date.now());
                    setCardIdx(0);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Shuffle size={13} /> Shuffle
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                markInput();
                setFlipped((f) => !f);
              }}
              className="w-full min-h-[240px] rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 sm:p-8 text-left shadow-sm transition hover:border-[#1D4ED8] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                  {flipped
                    ? reverseMode
                      ? "ANSWER · TERM"
                      : "BACK · DEFINITION & EXAM TIP"
                    : reverseMode
                      ? "FRONT · GUESS THE TERM"
                      : "FRONT · TERM"}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Click card or press Space to flip
                </span>
              </div>

              <div className="my-6">
                {!flipped ? (
                  reverseMode ? (
                    <p className="text-lg font-semibold leading-relaxed text-fg sm:text-xl">
                      {currentCard.definition}
                    </p>
                  ) : (
                    <div>
                      <p className="font-display text-3xl font-bold text-fg sm:text-4xl">
                        {currentCard.term}
                      </p>
                      {currentCard.industryNotePostAug2024 && (
                        <span className="mt-3 inline-block rounded-md bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 border border-amber-200">
                          Industry Note (Post-Aug 2024)
                        </span>
                      )}
                    </div>
                  )
                ) : reverseMode ? (
                  <div className="space-y-3">
                    <p className="font-display text-3xl font-bold text-[#1D4ED8]">
                      {currentCard.term}
                    </p>
                    <p className="text-sm text-slate-700">
                      <strong>Exam Tip:</strong> {currentCard.examTip}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-base font-medium leading-relaxed text-fg sm:text-lg">
                      {currentCard.definition}
                    </p>
                    <p className="rounded-lg bg-blue-50 px-3.5 py-2 text-xs text-slate-800 border border-blue-200">
                      <strong>Exam Tip:</strong> {currentCard.examTip}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  {currentCard.confusedWith
                    ? `Watch out vs. ${currentCard.confusedWith}`
                    : currentCard.domain}
                </span>
                <span>{masteredSet.has(currentCard.id) ? "✓ Mastered" : ""}</span>
              </div>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setCardIdx((i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length);
                  }}
                  className="ex-btn-secondary py-2 text-xs"
                >
                  <ArrowLeft size={14} /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setCardIdx((i) => (i + 1) % flashcardDeck.length);
                  }}
                  className="ex-btn-primary py-2 text-xs"
                >
                  Next <ArrowRight size={14} />
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    markInput();
                    setMissedIds((prev) =>
                      prev.includes(currentCard.id)
                        ? prev.filter((id) => id !== currentCard.id)
                        : [...prev, currentCard.id],
                    );
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold ${
                    missedSet.has(currentCard.id)
                      ? "border-rose-300 bg-rose-50 text-rose-700"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <Bookmark size={13} />
                  {missedSet.has(currentCard.id) ? "In Missed Bank" : "Save to Missed Bank"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    markInput();
                    setMasteredIds((prev) =>
                      prev.includes(currentCard.id) ? prev : [...prev, currentCard.id],
                    );
                    setMissedIds((prev) => prev.filter((id) => id !== currentCard.id));
                    setFlipped(false);
                    setCardIdx((i) => (i + 1) % flashcardDeck.length);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  <CheckCircle2 size={13} /> Mark Mastered
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODE 4: TIMED MATCH */}
        {mode === "match" && (
          <div className="p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-fg">
                  Match all 6 terms to their definitions as fast as you can.
                </p>
                <p className="text-xs text-slate-500">
                  Mismatches are automatically added to your local Missed Bank.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-amber-300">
                  {formatTimer(matchElapsedSec)} · {matchMistakes} miss{matchMistakes === 1 ? "" : "es"}
                </span>
                <button
                  type="button"
                  onClick={() => resetRound(Date.now())}
                  className="ex-btn-secondary py-1.5 text-xs"
                >
                  <Shuffle size={13} /> New 6-Pair Round
                </button>
              </div>
            </div>

            {matchedIds.length === matchPairTerms.length ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-3">
                <p className="font-display text-2xl font-bold text-emerald-950">
                  Round Cleared in {formatTimer(matchElapsedSec)} ({matchMistakes} misses)
                </p>
                <button
                  type="button"
                  onClick={() => resetRound(Date.now())}
                  className="ex-btn-primary text-xs"
                >
                  Play Next 6 Pairs <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase text-slate-500">Terms</p>
                  {matchPairTerms.map((t) => {
                    const done = matchedIds.includes(t.id);
                    const selected = matchSelectedTermId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        disabled={done}
                        onClick={() => handleMatchPick("term", t.id)}
                        className={`w-full rounded-xl border p-3.5 text-left text-sm font-bold transition ${
                          done
                            ? "border-emerald-200 bg-emerald-50/70 text-emerald-700 line-through opacity-55"
                            : selected
                              ? matchWrongFlash
                                ? "border-rose-500 bg-rose-50 text-rose-900"
                                : "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                              : "border-slate-200 bg-white hover:border-slate-400 text-fg"
                        }`}
                      >
                        {t.term}
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase text-slate-500">Definitions</p>
                  {matchShuffledDefs.map((t) => {
                    const done = matchedIds.includes(t.id);
                    const selected = matchSelectedDefId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        disabled={done}
                        onClick={() => handleMatchPick("def", t.id)}
                        className={`w-full rounded-xl border p-3.5 text-left text-xs leading-relaxed transition ${
                          done
                            ? "border-emerald-200 bg-emerald-50/70 text-emerald-700 opacity-55"
                            : selected
                              ? matchWrongFlash
                                ? "border-rose-500 bg-rose-50 text-rose-900"
                                : "border-[#1D4ED8] bg-blue-50 text-[#0F172A]"
                              : "border-slate-200 bg-white hover:border-slate-400 text-slate-700"
                        }`}
                      >
                        {t.definition}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* MODE 5: TYPE (ACTIVE SPELLING RECALL) */}
        {mode === "type" && currentTypeTerm && (
          <div className="p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono font-bold text-slate-500">
                Active Recall {(typeIdx % typeDeck.length) + 1} of {typeDeck.length} ·{" "}
                {currentTypeTerm.domain}
              </span>
              <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 font-mono font-bold text-emerald-800 border border-emerald-200">
                Streak: {typeStreak}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
              <p className="text-xs font-extrabold uppercase text-slate-500">
                TYPE THE EXACT REAL ESTATE TERM FOR THIS DEFINITION:
              </p>
              <p className="text-base font-semibold leading-relaxed text-fg">
                {currentTypeTerm.definition}
              </p>
              {typeShowHint && (
                <p className="font-mono text-xs font-bold text-[#1D4ED8]">
                  Hint: Starts with &ldquo;{currentTypeTerm.term.slice(0, 3)}…&rdquo; (
                  {currentTypeTerm.term.length} characters)
                </p>
              )}
            </div>

            <form onSubmit={handleTypeSubmit} className="flex flex-wrap gap-2.5">
              <input
                type="text"
                value={typeInput}
                onChange={(e) => setTypeInput(e.target.value)}
                disabled={typeResult !== null}
                placeholder="Type term name (e.g., Severalty, Novation, Steering)..."
                className="flex-1 min-w-[220px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-fg focus:border-[#1D4ED8] focus:outline-none"
              />
              {typeResult === null ? (
                <>
                  <button type="submit" className="ex-btn-primary py-2.5 text-xs">
                    Check Answer
                  </button>
                  <button
                    type="button"
                    onClick={() => setTypeShowHint(true)}
                    className="ex-btn-secondary py-2.5 text-xs"
                  >
                    Letter Hint
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setTypeIdx((i) => i + 1);
                    setTypeInput("");
                    setTypeResult(null);
                    setTypeShowHint(false);
                  }}
                  className="ex-btn-primary py-2.5 text-xs"
                >
                  Next Term <ArrowRight size={14} />
                </button>
              )}
            </form>

            {typeResult && (
              <div
                className={`rounded-xl border p-4 text-sm ${
                  typeResult === "correct"
                    ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                    : "border-rose-300 bg-rose-50 text-rose-950"
                }`}
              >
                <p className="font-bold">
                  {typeResult === "correct"
                    ? `Correct! ${currentTypeTerm.term}`
                    : `Expected: ${currentTypeTerm.term}`}
                </p>
                <p className="mt-1 text-xs opacity-90">{currentTypeTerm.examTip}</p>
              </div>
            )}
          </div>
        )}

        {/* Zero-Email-Gate Printable Resources Bar */}
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-slate-600">
              <Printer size={14} className="text-[#1D4ED8]" /> Printable Study Sheets (No Watermark):
            </span>
            <button
              type="button"
              onClick={() => triggerPrint("pairs")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              12 Confusing Pairs Sheet
            </button>
            <button
              type="button"
              onClick={() => triggerPrint("domain")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              Active Domain Glossary ({filteredTerms.length})
            </button>
            <button
              type="button"
              disabled={missedTermsList.length === 0}
              onClick={() => triggerPrint("missed")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-45"
            >
              My Missed Terms ({missedTermsList.length})
            </button>
          </div>
          {(missedIds.length > 0 || masteredIds.length > 0) && (
            <button
              type="button"
              onClick={() => {
                setMissedIds([]);
                setMasteredIds([]);
                setScenarioMissedIds([]);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600"
            >
              <Trash2 size={12} /> Reset Local Progress
            </button>
          )}
        </div>
      </section>

      {/* Clean Watermark-Free Print View */}
      {printMode && (
        <section className="hidden print:block space-y-4 text-black">
          <h2 className="text-xl font-bold">
            {printMode === "pairs"
              ? "Real Estate Exam — 12 High-Trap Confusing Term Pairs"
              : printMode === "missed"
                ? `My Missed Real Estate Vocabulary Terms (${missedTermsList.length})`
                : `Real Estate Vocabulary Glossary — ${selectedDomain} (${filteredTerms.length} Terms)`}
          </h2>
          {printMode === "pairs" ? (
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-black text-left">
                  <th className="py-1.5 pr-3">Confusing Pair</th>
                  <th className="py-1.5 pr-3">Key Distinction</th>
                  <th className="py-1.5">Exam Cue</th>
                </tr>
              </thead>
              <tbody>
                {CONFUSING_PAIRS.map((p) => (
                  <tr key={p.pair} className="border-b border-slate-300">
                    <td className="py-1.5 pr-3 font-bold">{p.pair}</td>
                    <td className="py-1.5 pr-3">{p.distinction}</td>
                    <td className="py-1.5">{p.examCue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="space-y-2 text-xs">
              {(printMode === "missed" ? missedTermsList : filteredTerms).map((t) => (
                <div key={t.id} className="border-b border-slate-300 pb-1.5">
                  <strong>{t.term}</strong> ({t.domain}): {t.definition}
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

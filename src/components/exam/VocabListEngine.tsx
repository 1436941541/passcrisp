"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eraser,
  Eye,
  EyeOff,
  PenTool,
  Printer,
  RotateCcw,
  Search,
  Shuffle,
  Undo2,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  OFFICIAL_CATEGORIES,
  USCIS_VOCAB_ITEMS,
  VOCAB_COUNTS,
  type OfficialVocabCategory,
  type VocabListItem,
} from "@/data/uscisVocabList";

type ScopeFilter =
  | "all"
  | "reading"
  | "writing"
  | "both"
  | "reading-only"
  | "writing-only";

type TrapFilter = "none" | "spelling" | "slash" | "no-abbrev" | "proper";
type PrintTemplate = "complete" | "unmastered" | "flashcards" | "dictation";
type SpeedRate = 1 | 0.75;
type PracticeTab = "type" | "tablet";

const STORAGE_KEY = "passcrisp:uscis-vocab-mastery:v1";

const ILLEGAL_ABBREV_MAP: Record<string, string> = {
  "u.s.": "United States",
  us: "United States",
  "u.s.a.": "United States",
  usa: "United States",
  "pres.": "President",
  pres: "President",
  "feb.": "February",
  feb: "February",
  "sept.": "September",
  sept: "September",
  "sep.": "September",
  sep: "September",
  "oct.": "October",
  oct: "October",
  "nov.": "November",
  nov: "November",
  nyc: "New York City",
  "n.y.c.": "New York City",
};

function trackPvuv(event: string, props: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    pvuv?: (cmd: string, name: string, data?: Record<string, string | number>) => void;
  };
  try {
    w.pvuv?.("event", event, props);
  } catch {
    // ignore analytics errors
  }
}

function cleanSpeechText(term: string): string {
  if (term === "fifty/50") return "fifty";
  if (term === "one hundred/100") return "one hundred";
  if (term === "U.S.") return "U S";
  if (term === "Washington, D.C.") return "Washington D C";
  return term.replace(/\//g, ", ");
}

function normalizeForCheck(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[.,!?']/g, "")
    .replace(/\s+/g, " ");
}

function evaluateWordAttempt(
  rawInput: string,
  targetTerm: string
): { status: "pass" | "fail"; message: string } {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { status: "fail", message: "Type the word you heard first." };
  }

  const lowerRaw = trimmed.toLowerCase();
  if (targetTerm.toLowerCase() !== "washington, d.c.") {
    const tokens = lowerRaw.split(/\s+/);
    for (const tok of tokens) {
      if (ILLEGAL_ABBREV_MAP[tok]) {
        return {
          status: "fail",
          message: `Unapproved abbreviation "${trimmed}" fails on the USCIS writing test. Spell out "${ILLEGAL_ABBREV_MAP[tok]}".`,
        };
      }
    }
  }

  const accepted = targetTerm.split("/").map((part) => normalizeForCheck(part));
  const normInput = normalizeForCheck(trimmed);

  if (accepted.includes(normInput)) {
    return {
      status: "pass",
      message: `Correct! Official Writing entry: "${targetTerm}".`,
    };
  }

  // Also accept Washington DC without periods
  if (
    targetTerm.toLowerCase() === "washington, d.c." &&
    normInput === "washington dc"
  ) {
    return {
      status: "pass",
      message: 'Accepted! Official Writing entry: "Washington, D.C.".',
    };
  }

  return {
    status: "fail",
    message: `Not quite. Official Writing entry: "${targetTerm}". Check every letter and try again.`,
  };
}

export default function VocabListEngine() {
  const [scope, setScope] = useState<ScopeFilter>("all");
  const [category, setCategory] = useState<OfficialVocabCategory | "ALL">("ALL");
  const [trapFilter, setTrapFilter] = useState<TrapFilter>("none");
  const [search, setSearch] = useState("");
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);

  // Audio controls
  const [speed, setSpeed] = useState<SpeedRate>(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState<string>("");
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Mastery localStorage
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  // Print template
  const [printTemplate, setPrintTemplate] = useState<PrintTemplate>("complete");

  // Collapsible Quick Word Dictation & Tablet Pad drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [practiceTab, setPracticeTab] = useState<PracticeTab>("type");
  const [dictIndex, setDictIndex] = useState(0);
  const [dictInput, setDictInput] = useState("");
  const [dictFeedback, setDictFeedback] = useState<{
    status: "pass" | "fail";
    message: string;
  } | null>(null);
  const [showModelWord, setShowModelWord] = useState(false);

  // Tablet canvas refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef<Array<Array<{ x: number; y: number }>>>([]);
  const currentStrokeRef = useRef<Array<{ x: number; y: number }>>([]);
  const [strokeCount, setStrokeCount] = useState(0);

  const hasTrackedInputRef = useRef(false);
  const trackFirstInput = useCallback(() => {
    if (hasTrackedInputRef.current) return;
    hasTrackedInputRef.current = true;
    trackPvuv("tool_input", { tool: "uscis-vocab-list" });
  }, []);

  // Load mastery state safely after mount
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (Array.isArray(parsed)) {
            setMasteredIds(parsed.filter((x): x is string => typeof x === "string"));
          }
        }
      } catch {
        // ignore storage errors
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const persistMastery = useCallback((next: string[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  // Load Web Speech voices
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices();
      const en = all.filter((v) => v.lang.toLowerCase().startsWith("en"));
      setVoices(en);
      if (!selectedVoiceUri && en.length > 0) {
        const preferred =
          en.find((v) => v.lang === "en-US" && /natural|google|samantha|aria/i.test(v.name)) ||
          en.find((v) => v.lang === "en-US") ||
          en[0];
        if (preferred) setSelectedVoiceUri(preferred.voiceURI);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [selectedVoiceUri]);

  const speakWord = useCallback(
    (item: VocabListItem, customRate?: SpeedRate) => {
      trackFirstInput();
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleanSpeechText(item.term));
      utter.lang = "en-US";
      utter.rate = customRate ?? speed;
      const chosen = voices.find((v) => v.voiceURI === selectedVoiceUri);
      if (chosen) utter.voice = chosen;
      utter.onstart = () => setSpeakingId(item.id);
      utter.onend = () => setSpeakingId(null);
      utter.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utter);
    },
    [selectedVoiceUri, speed, trackFirstInput, voices]
  );

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);

  const readingMasteredCount = useMemo(
    () => USCIS_VOCAB_ITEMS.filter((i) => i.inReading && masteredSet.has(i.id)).length,
    [masteredSet]
  );

  const writingMasteredCount = useMemo(
    () => USCIS_VOCAB_ITEMS.filter((i) => i.inWriting && masteredSet.has(i.id)).length,
    [masteredSet]
  );

  const toggleMastered = useCallback(
    (id: string) => {
      trackFirstInput();
      setMasteredIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
        persistMastery(next);
        if (!exists) {
          trackPvuv("tool_success", { tool: "uscis-vocab-list" });
        }
        return next;
      });
    },
    [persistMastery, trackFirstInput]
  );

  const resetProgress = useCallback(() => {
    setMasteredIds([]);
    persistMastery([]);
  }, [persistMastery]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return USCIS_VOCAB_ITEMS.filter((item) => {
      if (scope === "reading" && !item.inReading) return false;
      if (scope === "writing" && !item.inWriting) return false;
      if (scope === "both" && item.scope !== "both") return false;
      if (scope === "reading-only" && item.scope !== "reading-only") return false;
      if (scope === "writing-only" && item.scope !== "writing-only") return false;

      if (category !== "ALL") {
        const matchesCat =
          item.readingCategories.includes(category) ||
          item.writingCategories.includes(category);
        if (!matchesCat) return false;
      }

      if (trapFilter === "spelling" && !item.isSpellingTrap) return false;
      if (trapFilter === "slash" && !item.isSlashVariant) return false;
      if (trapFilter === "no-abbrev" && !item.isNoAbbrevAlert) return false;
      if (trapFilter === "proper" && !item.isProperNoun) return false;

      if (unmasteredOnly && masteredSet.has(item.id)) return false;

      if (q && !item.term.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [category, masteredSet, scope, search, trapFilter, unmasteredOnly]);

  // Writing pool for quick dictation drawer
  const dictationPool = useMemo(() => {
    const writingFromFiltered = filteredItems.filter((i) => i.inWriting);
    if (writingFromFiltered.length > 0) return writingFromFiltered;
    return USCIS_VOCAB_ITEMS.filter((i) => i.inWriting);
  }, [filteredItems]);

  const activeDictWord =
    dictationPool[dictIndex % dictationPool.length] ?? USCIS_VOCAB_ITEMS[0];

  const handleCheckDictation = useCallback(() => {
    trackFirstInput();
    const res = evaluateWordAttempt(dictInput, activeDictWord.term);
    setDictFeedback(res);
    if (res.status === "pass") {
      trackPvuv("tool_success", { tool: "uscis-vocab-list" });
    }
  }, [activeDictWord.term, dictInput, trackFirstInput]);

  // Canvas drawing helpers
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle ruled baseline
    ctx.save();
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(16, canvas.height * 0.72);
    ctx.lineTo(canvas.width - 16, canvas.height * 0.72);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const stroke of strokesRef.current) {
      if (stroke.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    if (drawerOpen && practiceTab === "tablet") {
      redrawCanvas();
    }
  }, [drawerOpen, practiceTab, redrawCanvas]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    trackFirstInput();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getCanvasPoint(e);
    currentStrokeRef.current = [pt];
    strokesRef.current = [...strokesRef.current, currentStrokeRef.current];
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const pt = getCanvasPoint(e);
    currentStrokeRef.current.push(pt);
    redrawCanvas();
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    setStrokeCount(strokesRef.current.length);
  };

  const clearCanvas = () => {
    strokesRef.current = [];
    currentStrokeRef.current = [];
    setStrokeCount(0);
    redrawCanvas();
  };

  const undoCanvas = () => {
    strokesRef.current = strokesRef.current.slice(0, -1);
    setStrokeCount(strokesRef.current.length);
    redrawCanvas();
  };

  const nextDictationWord = (random = false) => {
    setDictInput("");
    setDictFeedback(null);
    setShowModelWord(false);
    clearCanvas();
    setDictIndex((prev) =>
      random
        ? Math.floor(Math.random() * dictationPool.length)
        : (prev + 1) % dictationPool.length
    );
  };

  const handlePrint = () => {
    trackPvuv("tool_export", { tool: "uscis-vocab-list", format: printTemplate });
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const printItems = useMemo(() => {
    if (printTemplate === "unmastered") {
      return USCIS_VOCAB_ITEMS.filter((i) => !masteredSet.has(i.id));
    }
    if (printTemplate === "dictation") {
      return USCIS_VOCAB_ITEMS.filter((i) => i.inWriting);
    }
    return USCIS_VOCAB_ITEMS;
  }, [masteredSet, printTemplate]);

  const readingPct = Math.round((readingMasteredCount / VOCAB_COUNTS.readingEntries) * 100);
  const writingPct = Math.round((writingMasteredCount / VOCAB_COUNTS.writingUnique) * 100);

  return (
    <div className="space-y-6">
      {/* Screen Interactive Studio */}
      <section className="ex-card overflow-hidden print:hidden">
        {/* Progress Header */}
        <div
          className="border-b border-slate-200 bg-slate-50 px-5 py-4"
          data-ux-ignore-dead
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-fg">
                  <span>Reading Mastery</span>
                  <span className="font-mono text-[#1D4ED8]">
                    {readingMasteredCount}/{VOCAB_COUNTS.readingEntries} ({readingPct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#1D4ED8] transition-all"
                    style={{ width: `${readingPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold text-fg">
                  <span>Writing Mastery (75 PDF entries)</span>
                  <span className="font-mono text-[#EA580C]">
                    {writingMasteredCount}/{VOCAB_COUNTS.writingUnique} ({writingPct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#EA580C] transition-all"
                    style={{ width: `${writingPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  trackFirstInput();
                  setUnmasteredOnly((prev) => {
                    const next = !prev;
                    if (next) {
                      setPrintTemplate("unmastered");
                    } else if (printTemplate === "unmastered") {
                      setPrintTemplate("complete");
                    }
                    return next;
                  });
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  unmasteredOnly
                    ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8]"
                }`}
              >
                Unmastered Only
              </button>
              <button
                type="button"
                onClick={resetProgress}
                disabled={masteredIds.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-rose-400 hover:text-rose-700 disabled:opacity-40"
              >
                <RotateCcw size={13} />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Scope Tabs & Smart Filters */}
        <div className="space-y-4 border-b border-slate-200 bg-white p-5" data-ux-allow-rapid>
          {/* 6-State Scope Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Vocabulary List Scope">
            {(
              [
                { id: "all", label: `All ${VOCAB_COUNTS.totalUnique} Unique` },
                { id: "reading", label: `Reading (${VOCAB_COUNTS.readingEntries})` },
                {
                  id: "writing",
                  label: `Writing (${VOCAB_COUNTS.writingUnique} / 75 PDF)`,
                },
                { id: "both", label: `Shared (${VOCAB_COUNTS.sharedExact})` },
                { id: "reading-only", label: `Reading Only (${VOCAB_COUNTS.readingOnly})` },
                { id: "writing-only", label: `Writing Only (${VOCAB_COUNTS.writingOnly})` },
              ] as { id: ScopeFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={scope === tab.id}
                onClick={() => {
                  trackFirstInput();
                  setScope(tab.id);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  scope === tab.id
                    ? "bg-[#0F172A] text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search, Category, Audio & Print Bar */}
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  trackFirstInput();
                  setSearch(e.target.value);
                }}
                placeholder="Search any official word..."
                aria-label="Search official USCIS vocabulary"
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs text-fg placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={category}
                onChange={(e) => {
                  trackFirstInput();
                  setCategory(e.target.value as OfficialVocabCategory | "ALL");
                }}
                aria-label="Filter by official USCIS category"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-fg focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="ALL">All 9 Official Categories</option>
                {OFFICIAL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5 md:col-span-5">
              <button
                type="button"
                onClick={() => setSpeed(1)}
                className={`rounded-lg border px-2.5 py-2 text-xs font-bold ${
                  speed === 1
                    ? "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                    : "border-slate-300 bg-white text-slate-600"
                }`}
              >
                1.0× Normal
              </button>
              <button
                type="button"
                onClick={() => setSpeed(0.75)}
                className={`rounded-lg border px-2.5 py-2 text-xs font-bold ${
                  speed === 0.75
                    ? "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                    : "border-slate-300 bg-white text-slate-600"
                }`}
              >
                0.75× Slow
              </button>
              {voices.length > 0 && (
                <select
                  value={selectedVoiceUri}
                  onChange={(e) => setSelectedVoiceUri(e.target.value)}
                  aria-label="Select English pronunciation voice"
                  className="min-w-0 flex-1 truncate rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-700"
                >
                  {voices.slice(0, 12).map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Smart Trap Capsules + Print Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Smart Traps:
              </span>
              {(
                [
                  { id: "spelling", label: "Spelling Traps" },
                  { id: "slash", label: "Slash Variants" },
                  { id: "no-abbrev", label: "No-Abbrev Alerts" },
                  { id: "proper", label: "Proper Nouns" },
                ] as { id: TrapFilter; label: string }[]
              ).map((pill) => {
                const active = trapFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => {
                      trackFirstInput();
                      setTrapFilter(active ? "none" : pill.id);
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                      active
                        ? "border-[#EA580C] bg-orange-50 text-[#EA580C]"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={printTemplate}
                onChange={(e) => setPrintTemplate(e.target.value as PrintTemplate)}
                aria-label="Choose print PDF layout"
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="complete">Print: Complete Dual List (98)</option>
                <option value="unmastered">
                  Print: Unmastered Only ({VOCAB_COUNTS.totalUnique - masteredIds.length})
                </option>
                <option value="flashcards">Print: Cut-Out Flashcards</option>
                <option value="dictation">Print: Ruled Dictation Sheet (74)</option>
              </select>
              <button
                type="button"
                onClick={handlePrint}
                data-ux-cta="vocab-print-pdf"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#C2410C]"
              >
                <Printer size={14} />
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Quick Word Dictation & Tablet Pad Drawer */}
        <div className="border-b border-slate-200 bg-blue-50/40">
          <button
            type="button"
            onClick={() => {
              trackFirstInput();
              setDrawerOpen((v) => !v);
            }}
            className="flex w-full items-center justify-between px-5 py-3 text-left text-xs font-extrabold text-[#1D4ED8] hover:bg-blue-50/80"
          >
            <span className="inline-flex items-center gap-2">
              <PenTool size={14} />
              Quick Word Dictation &amp; Tablet Pad (Test Single Writing Words &amp; Stylus Feel)
            </span>
            {drawerOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {drawerOpen && (
            <div className="border-t border-blue-100 bg-white px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPracticeTab("type")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      practiceTab === "type"
                        ? "bg-[#0F172A] text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    Type Spelling Check
                  </button>
                  <button
                    type="button"
                    onClick={() => setPracticeTab("tablet")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      practiceTab === "tablet"
                        ? "bg-[#0F172A] text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    Draw on Tablet Pad
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakWord(activeDictWord, speed)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1E40AF]"
                  >
                    <Volume2 size={14} />
                    Play Word ({speed === 1 ? "1.0×" : "0.75×"})
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModelWord((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {showModelWord ? <EyeOff size={13} /> : <Eye size={13} />}
                    {showModelWord ? "Hide Word" : "Peek Word"}
                  </button>
                  <button
                    type="button"
                    onClick={() => nextDictationWord(true)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1D4ED8]"
                  >
                    <Shuffle size={13} />
                    Next Word
                  </button>
                </div>
              </div>

              {showModelWord && (
                <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs text-slate-800">
                  Model Writing Word:{" "}
                  <strong className="font-mono text-sm text-[#1D4ED8]">
                    {activeDictWord.term}
                  </strong>
                  {activeDictWord.note && (
                    <span className="ml-2 text-slate-600">({activeDictWord.note})</span>
                  )}
                </div>
              )}

              {practiceTab === "type" ? (
                <div className="mt-3 space-y-2.5">
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={dictInput}
                      onChange={(e) => setDictInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleCheckDictation();
                      }}
                      placeholder="Listen and type the official writing word..."
                      aria-label="Type dictated writing word"
                      className="min-w-[220px] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-fg focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCheckDictation}
                      className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                    >
                      Check Spelling
                    </button>
                  </div>
                  {dictFeedback && (
                    <div
                      className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                        dictFeedback.status === "pass"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-rose-200 bg-rose-50 text-rose-800"
                      }`}
                    >
                      {dictFeedback.status === "pass" ? (
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
                      ) : (
                        <XCircle size={15} className="mt-0.5 shrink-0" />
                      )}
                      <span>{dictFeedback.message}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-50">
                    <canvas
                      ref={canvasRef}
                      width={680}
                      height={150}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      className="h-[140px] w-full cursor-crosshair touch-none bg-white"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span>
                      Practice stylus or finger spacing, then click <strong>Peek Word</strong> to
                      self-check legibility (no handwriting OCR).
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={undoCanvas}
                        disabled={strokeCount === 0}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 disabled:opacity-40"
                      >
                        <Undo2 size={13} />
                        Undo
                      </button>
                      <button
                        type="button"
                        onClick={clearCanvas}
                        disabled={strokeCount === 0}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 disabled:opacity-40"
                      >
                        <Eraser size={13} />
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Interactive Word Grid */}
        <div className="p-5" data-ux-allow-rapid>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Showing <strong className="text-fg">{filteredItems.length}</strong> of{" "}
              <strong className="text-fg">{VOCAB_COUNTS.totalUnique}</strong> unique official
              entries (exact-entry matching).
            </span>
            {(scope !== "all" ||
              category !== "ALL" ||
              trapFilter !== "none" ||
              search ||
              unmasteredOnly) && (
              <button
                type="button"
                onClick={() => {
                  setScope("all");
                  setCategory("ALL");
                  setTrapFilter("none");
                  setSearch("");
                  setUnmasteredOnly(false);
                }}
                className="font-bold text-[#1D4ED8] underline"
              >
                Clear All Filters
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-sm text-slate-600">
              No vocabulary entries match your current filters. Clear a filter or turn off{" "}
              <strong>Unmastered Only</strong> to view all 98 words.
            </div>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const isMastered = masteredSet.has(item.id);
                const isSpeaking = speakingId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`flex flex-col justify-between rounded-xl border p-3 transition ${
                      isMastered
                        ? "border-emerald-300 bg-emerald-50/40"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleMastered(item.id)}
                          aria-label={`Mark ${item.term} as ${isMastered ? "unmastered" : "mastered"}`}
                          aria-pressed={isMastered}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition ${
                            isMastered
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : "border-slate-300 bg-white text-transparent hover:border-emerald-500"
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </button>
                        <div>
                          <div className="font-display text-base font-bold text-fg">
                            {item.term}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-1">
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                                item.scope === "both"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : item.scope === "reading-only"
                                    ? "bg-blue-100 text-[#1D4ED8]"
                                    : "bg-orange-100 text-[#EA580C]"
                              }`}
                            >
                              {item.scope === "both"
                                ? "Both"
                                : item.scope === "reading-only"
                                  ? "Reading Only"
                                  : "Writing Only"}
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                              {item.primaryCategory}
                            </span>
                            {item.isDualListedInWriting && (
                              <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold text-purple-800">
                                2× Writing
                              </span>
                            )}
                            {item.isNoAbbrevAlert && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                                <AlertTriangle size={10} />
                                Abbrev
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => speakWord(item)}
                        aria-label={`Pronounce ${item.term}`}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition ${
                          isSpeaking
                            ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                        }`}
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>

                    {item.note && (
                      <p className="mt-2 border-t border-slate-100 pt-1.5 text-[11px] leading-snug text-slate-600">
                        {item.note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Dedicated Watermark-Free Print Layout */}
      <section className="hidden print:block">
        <div className="mb-4 border-b-2 border-slate-900 pb-2">
          <h2 className="text-xl font-bold text-black">
            USCIS Official Reading &amp; Writing Vocabulary List (rev. 08/08)
          </h2>
          <p className="text-xs text-slate-700">
            Layout:{" "}
            {printTemplate === "complete"
              ? "Complete Dual List (98 Unique Entries)"
              : printTemplate === "unmastered"
                ? `Unmastered Review Sheet (${printItems.length} Remaining Words)`
                : printTemplate === "flashcards"
                  ? "Cut-Out Flashcards (98 Entries)"
                  : "Ruled Writing Dictation Sheet (74 Unique Writing Entries)"}
            {" · "}passcrisp.com/us-citizenship/reading-writing-vocabulary-list
          </p>
        </div>

        {printTemplate === "flashcards" ? (
          <div className="grid grid-cols-3 gap-2">
            {printItems.map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid rounded border border-dashed border-slate-500 p-3 text-center"
              >
                <div className="text-base font-bold text-black">{item.term}</div>
                <div className="mt-1 text-[10px] uppercase text-slate-600">
                  {item.scope === "both"
                    ? "Reading + Writing"
                    : item.scope === "reading-only"
                      ? "Reading Only"
                      : "Writing Only"}{" "}
                  · {item.primaryCategory}
                </div>
              </div>
            ))}
          </div>
        ) : printTemplate === "dictation" ? (
          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
            {printItems.map((item, idx) => (
              <div key={item.id} className="break-inside-avoid border-b border-slate-400 pb-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-black">
                    {idx + 1}. {item.term}
                  </span>
                  <span className="text-[10px] text-slate-600">{item.primaryCategory}</span>
                </div>
                <div className="mt-3 border-b border-dotted border-slate-500" />
              </div>
            ))}
          </div>
        ) : (
          <div className="columns-3 gap-4 text-xs">
            {printItems.map((item) => (
              <div
                key={item.id}
                className="mb-1.5 flex items-baseline justify-between break-inside-avoid border-b border-slate-200 pb-1"
              >
                <span className="font-bold text-black">☐ {item.term}</span>
                <span className="text-[10px] text-slate-600">
                  {item.scope === "both" ? "R+W" : item.scope === "reading-only" ? "R" : "W"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

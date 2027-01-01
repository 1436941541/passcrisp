"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Printer,
  RotateCcw,
  RotateCw,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { USCIS_CIVICS_QUESTIONS } from "@/data/uscisQuestions";
import type { QuizQuestion } from "@/data/stateQuestions";

type DeckFilter = "all" | "flagged" | "65-20" | "dynamic";
type SectionFilter =
  | "all"
  | "American Government"
  | "American History"
  | "Symbols & Holidays"
  | "Principles of American Government"
  | "System of Government"
  | "Rights & Responsibilities"
  | "Colonial Period & Independence"
  | "1800s U.S. History"
  | "Recent American History";

type PrintScope = "current" | "flagged" | "65-20" | "all" | "test";
type PrintLayout = "duplex" | "fold";
type SpeechRate = 1 | 0.75;
type CardStatus = "known" | "flagged";

interface FlashcardItem {
  id: string;
  number: number;
  topic: string;
  section: "American Government" | "American History" | "Symbols & Holidays";
  question: string;
  answers: string[];
  rawAnswer: string;
  explanation: string;
  isStarred: boolean;
  isDynamic: boolean;
  needsWriteIn: boolean;
  verifyUrl?: string;
  verifyLabel?: string;
}

const STORAGE_KEY = "passcrisp:uscis-civics-flashcards-2027:v1";
const STORAGE_EVENT = "passcrisp-flashcards-storage-change";
const EMPTY_STATUS_RAW = "{}";

function subscribeEmpty() {
  return () => {};
}

function subscribeStatusStore(cb: () => void) {
  window.addEventListener(STORAGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(STORAGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function getStatusSnapshotRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_STATUS_RAW;
  } catch {
    return EMPTY_STATUS_RAW;
  }
}

function getStatusServerSnapshotRaw(): string {
  return EMPTY_STATUS_RAW;
}

function writeStatusStore(next: Record<string, CardStatus>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

const DYNAMIC_META: Record<
  string,
  { url: string; label: string; writeIn: boolean }
> = {
  "civ-23": {
    url: "https://www.senate.gov/senators/senators-contact.htm",
    label: "Verify at senate.gov",
    writeIn: true,
  },
  "civ-29": {
    url: "https://www.house.gov/representatives/find-your-representative",
    label: "Verify at house.gov",
    writeIn: true,
  },
  "civ-30": {
    url: "https://www.uscis.gov/citizenship/testupdates",
    label: "Verify Speaker at uscis.gov",
    writeIn: false,
  },
  "civ-38": {
    url: "https://www.uscis.gov/citizenship/testupdates",
    label: "Verify President at uscis.gov",
    writeIn: false,
  },
  "civ-39": {
    url: "https://www.uscis.gov/citizenship/testupdates",
    label: "Verify VP at uscis.gov",
    writeIn: false,
  },
  "civ-57": {
    url: "https://www.uscis.gov/citizenship/testupdates",
    label: "Verify Chief Justice at uscis.gov",
    writeIn: false,
  },
  "civ-61": {
    url: "https://www.usa.gov/state-governor",
    label: "Verify Governor at usa.gov",
    writeIn: true,
  },
};

const TOPIC_TO_SECTION: Record<
  string,
  "American Government" | "American History" | "Symbols & Holidays"
> = {
  "Principles of American Government": "American Government",
  "System of Government": "American Government",
  "Rights & Responsibilities": "American Government",
  "Colonial Period & Independence": "American History",
  "1800s U.S. History": "American History",
  "Recent American History": "American History",
  "Symbols & Holidays": "Symbols & Holidays",
};

function trackPvuv(event: string, props: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    pvuv?: (cmd: string, name: string, data?: Record<string, string | number>) => void;
  };
  try {
    w.pvuv?.("event", event, props);
  } catch {
    // ignore analytics failures
  }
}

function splitOutsideParens(input: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "(") {
      depth++;
    } else if (ch === ")" && depth > 0) {
      depth--;
    } else if (depth === 0 && input.slice(i, i + 3) === " / ") {
      parts.push(input.slice(start, i).trim());
      start = i + 3;
      i += 2;
    }
  }
  const tail = input.slice(start).trim();
  if (tail) parts.push(tail);
  return parts.filter(Boolean);
}

function formatCardAnswers(raw: string): string[] {
  const cleaned = raw
    .replace(
      /\s*\(verify current officeholder at uscis\.gov\/citizenship\/testupdates on interview day\)/gi,
      "",
    )
    .replace(/\s*\(also acceptable:\s*([^)]+)\)/gi, " / Also acceptable: $1")
    .replace(/\s*\(any \d+\)/gi, "")
    .trim();

  const parts = splitOutsideParens(cleaned);
  return parts.length > 0 ? parts : [cleaned];
}

function buildFlashcards(questions: QuizQuestion[]): FlashcardItem[] {
  return questions.map((q, idx) => {
    const number = idx + 1;
    const rawAnswer = q.options[q.correctIndex] ?? "";
    const dyn = DYNAMIC_META[q.id];
    const needsWriteIn = Boolean(dyn?.writeIn || q.id === "civ-62");
    return {
      id: q.id,
      number,
      topic: q.topic,
      section: TOPIC_TO_SECTION[q.topic] ?? "American Government",
      question: q.question,
      answers: formatCardAnswers(rawAnswer),
      rawAnswer,
      explanation: q.explanation,
      isStarred: Boolean(q.statuteRef?.includes("*")),
      isDynamic: Boolean(dyn),
      needsWriteIn,
      verifyUrl: dyn?.url,
      verifyLabel: dyn?.label,
    };
  });
}

const ALL_CARDS: FlashcardItem[] = buildFlashcards(USCIS_CIVICS_QUESTIONS);

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = Math.floor((s / 4294967296) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Paginates cards into fixed 6-card sheets (2 cols x 3 rows).
 * Pads incomplete final sheets with null BEFORE row-wise horizontal mirroring
 * so physical front/back columns stay 100% aligned when printed Flip on Long Edge.
 */
function buildDuplexSheets(cards: FlashcardItem[]) {
  const sheets: Array<{
    sheetNumber: number;
    front: Array<FlashcardItem | null>;
    back: Array<FlashcardItem | null>;
  }> = [];

  for (let i = 0; i < cards.length; i += 6) {
    const front: Array<FlashcardItem | null> = cards.slice(i, i + 6);
    while (front.length < 6) {
      front.push(null);
    }
    const back: Array<FlashcardItem | null> = [
      front[1],
      front[0],
      front[3],
      front[2],
      front[5],
      front[4],
    ];
    sheets.push({
      sheetNumber: Math.floor(i / 6) + 1,
      front,
      back,
    });
  }
  return sheets;
}

function buildFoldSheets(cards: FlashcardItem[]) {
  const sheets: Array<{
    sheetNumber: number;
    rows: Array<FlashcardItem | null>;
  }> = [];

  for (let i = 0; i < cards.length; i += 4) {
    const rows: Array<FlashcardItem | null> = cards.slice(i, i + 4);
    while (rows.length < 4) {
      rows.push(null);
    }
    sheets.push({
      sheetNumber: Math.floor(i / 4) + 1,
      rows,
    });
  }
  return sheets;
}

export default function CivicsFlashcardsEngine() {
  const [deckFilter, setDeckFilter] = useState<DeckFilter>("all");
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>("all");
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(2027);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [largeText, setLargeText] = useState(false);

  const statusRaw = useSyncExternalStore(
    subscribeStatusStore,
    getStatusSnapshotRaw,
    getStatusServerSnapshotRaw,
  );
  const statusMap = useMemo<Record<string, CardStatus>>(() => {
    try {
      return JSON.parse(statusRaw) as Record<string, CardStatus>;
    } catch {
      return {};
    }
  }, [statusRaw]);

  // Audio state (SSR-safe via useSyncExternalStore)
  const [speechRate, setSpeechRate] = useState<SpeechRate>(1);
  const [autoRead, setAutoRead] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechSupported = useSyncExternalStore(
    subscribeEmpty,
    () => "speechSynthesis" in window,
    () => true,
  );

  // Print controls
  const [showPrintPanel, setShowPrintPanel] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [printScope, setPrintScope] = useState<PrintScope>("current");
  const [printLayout, setPrintLayout] = useState<PrintLayout>("duplex");

  useEffect(() => {
    const onBeforePrint = () => setIsPrinting(true);
    const onAfterPrint = () => setIsPrinting(false);
    window.addEventListener("beforeprint", onBeforePrint);
    window.addEventListener("afterprint", onAfterPrint);
    return () => {
      window.removeEventListener("beforeprint", onBeforePrint);
      window.removeEventListener("afterprint", onAfterPrint);
    };
  }, []);

  const hasTrackedInput = useRef(false);
  const hasTrackedSuccess = useRef(false);

  const knownCount = useMemo(
    () => Object.values(statusMap).filter((v) => v === "known").length,
    [statusMap],
  );
  const flaggedCount = useMemo(
    () => Object.values(statusMap).filter((v) => v === "flagged").length,
    [statusMap],
  );

  const filteredCards = useMemo(() => {
    let list = ALL_CARDS;
    if (deckFilter === "flagged") {
      list = list.filter((c) => statusMap[c.id] === "flagged");
    } else if (deckFilter === "65-20") {
      list = list.filter((c) => c.isStarred);
    } else if (deckFilter === "dynamic") {
      list = list.filter((c) => c.isDynamic);
    }

    if (sectionFilter !== "all") {
      list = list.filter(
        (c) => c.section === sectionFilter || c.topic === sectionFilter,
      );
    }

    return isShuffled ? deterministicShuffle(list, shuffleSeed) : list;
  }, [deckFilter, sectionFilter, statusMap, isShuffled, shuffleSeed]);

  const safeIndex =
    filteredCards.length > 0 ? Math.min(currentIndex, filteredCards.length - 1) : 0;
  const activeCard = filteredCards[safeIndex] ?? null;

  const markInputTracked = useCallback(() => {
    if (!hasTrackedInput.current) {
      hasTrackedInput.current = true;
      trackPvuv("tool_input", { tool: "civics-flashcards-2027" });
    }
  }, []);

  const markSuccessTracked = useCallback(() => {
    if (!hasTrackedSuccess.current) {
      hasTrackedSuccess.current = true;
      trackPvuv("tool_success", { tool: "civics-flashcards-2027" });
    }
  }, []);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakCard = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      markInputTracked();
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = speechRate;
      utter.onstart = () => setIsSpeaking(true);
      utter.onend = () => setIsSpeaking(false);
      utter.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utter);
    },
    [speechRate, markInputTracked],
  );

  useEffect(() => {
    if (autoRead && activeCard && !isFlipped) {
      const timer = window.setTimeout(() => {
        speakCard(`Question ${activeCard.number}. ${activeCard.question}`);
      }, 180);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [autoRead, activeCard, isFlipped, speakCard]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const goPrev = useCallback(() => {
    if (filteredCards.length === 0) return;
    stopSpeech();
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev <= 0 ? filteredCards.length - 1 : prev - 1));
  }, [filteredCards.length, stopSpeech]);

  const goNext = useCallback(() => {
    if (filteredCards.length === 0) return;
    stopSpeech();
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  }, [filteredCards.length, stopSpeech]);

  const handleFlip = useCallback(() => {
    if (!activeCard) return;
    markInputTracked();
    setIsFlipped((prev) => !prev);
  }, [activeCard, markInputTracked]);

  const markCard = useCallback(
    (status: CardStatus) => {
      if (!activeCard) return;
      markInputTracked();
      markSuccessTracked();
      stopSpeech();
      writeStatusStore({ ...statusMap, [activeCard.id]: status });
      setIsFlipped(false);
      if (deckFilter !== "flagged") {
        setCurrentIndex((prev) =>
          filteredCards.length > 0 ? (prev + 1) % filteredCards.length : 0,
        );
      }
    },
    [activeCard, deckFilter, filteredCards.length, markInputTracked, markSuccessTracked, statusMap, stopSpeech],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        handleFlip();
      } else if (e.key === "1") {
        e.preventDefault();
        markCard("flagged");
      } else if (e.key === "2") {
        e.preventDefault();
        markCard("known");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleFlip, markCard, goNext, goPrev]);

  const printCards = useMemo(() => {
    if (printScope === "test") {
      return ALL_CARDS.slice(0, 6);
    }
    if (printScope === "flagged") {
      const flagged = ALL_CARDS.filter((c) => statusMap[c.id] === "flagged");
      return flagged.length > 0 ? flagged : ALL_CARDS.slice(0, 6);
    }
    if (printScope === "65-20") {
      return ALL_CARDS.filter((c) => c.isStarred);
    }
    if (printScope === "all") {
      return ALL_CARDS;
    }
    return filteredCards.length > 0 ? filteredCards : ALL_CARDS;
  }, [printScope, statusMap, filteredCards]);

  const duplexSheets = useMemo(() => buildDuplexSheets(printCards), [printCards]);
  const foldSheets = useMemo(() => buildFoldSheets(printCards), [printCards]);

  const handlePrint = () => {
    markInputTracked();
    markSuccessTracked();
    trackPvuv("tool_export", {
      tool: "civics-flashcards-2027",
      format: `${printLayout}_${printScope}`,
    });
    window.print();
  };

  const resetProgress = () => {
    stopSpeech();
    writeStatusStore({});
    setCurrentIndex(0);
    setIsFlipped(false);
    if (deckFilter === "flagged") {
      setDeckFilter("all");
    }
  };

  const selectDeckFilter = (next: DeckFilter) => {
    markInputTracked();
    stopSpeech();
    setDeckFilter(next);
    setCurrentIndex(0);
    setIsFlipped(false);
    if (next === "flagged") {
      setPrintScope("flagged");
    } else if (next === "65-20") {
      setPrintScope("65-20");
    }
  };

  const masteredPct = Math.round((knownCount / ALL_CARDS.length) * 100);

  return (
    <div className="space-y-6 print:space-y-0">
      {/* Interactive Workbench (Hidden on Print) */}
      <section className="ex-card overflow-hidden print:hidden">
        {/* Top Deck Filter Bar */}
        <div
          className="border-b border-slate-200 bg-slate-50/90 px-4 py-3.5 sm:px-6"
          data-ux-allow-rapid
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ["all", "All 128"],
                  ["flagged", `Need Practice (${flaggedCount})`],
                  ["65-20", "65/20 Starred (20)"],
                  ["dynamic", "Dynamic Officials (7)"],
                ] as Array<[DeckFilter, string]>
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectDeckFilter(key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    deckFilter === key
                      ? key === "flagged"
                        ? "bg-[#EA580C] text-white shadow-xs"
                        : "bg-[#0F172A] text-white shadow-xs"
                      : "border border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  markInputTracked();
                  setIsShuffled((prev) => {
                    const next = !prev;
                    if (next) setShuffleSeed(Date.now() % 100000);
                    return next;
                  });
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  isShuffled
                    ? "bg-[#1D4ED8] text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8]"
                }`}
              >
                <Shuffle size={13} />
                {isShuffled ? "Shuffled" : "Shuffle"}
              </button>

              <button
                type="button"
                onClick={() => setLargeText((prev) => !prev)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  largeText
                    ? "bg-[#1D4ED8] text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8]"
                }`}
                aria-pressed={largeText}
              >
                A+ Large Text
              </button>

              <button
                type="button"
                data-ux-cta="toggle_print_panel"
                onClick={() => setShowPrintPanel((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  showPrintPanel
                    ? "bg-[#EA580C] text-white"
                    : "border border-[#EA580C] bg-orange-50 text-[#C2410C] hover:bg-[#EA580C] hover:text-white"
                }`}
              >
                <Printer size={13} />
                Print Flashcards
              </button>
            </div>
          </div>

          {/* Second Row: Topic Cluster + Audio + Mastery Progress */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="fc-section-filter" className="sr-only">
                Filter by section or topic group
              </label>
              <select
                id="fc-section-filter"
                value={sectionFilter}
                onChange={(e) => {
                  markInputTracked();
                  stopSpeech();
                  setSectionFilter(e.target.value as SectionFilter);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="all">All 3 Sections / 7 Topic Groups (128)</option>
                <optgroup label="3 Official Sections">
                  <option value="American Government">American Government (72)</option>
                  <option value="American History">American History (46)</option>
                  <option value="Symbols & Holidays">Symbols &amp; Holidays (10)</option>
                </optgroup>
                <optgroup label="7 Topic Groups">
                  <option value="Principles of American Government">
                    Principles of American Government (15)
                  </option>
                  <option value="System of Government">System of Government (47)</option>
                  <option value="Rights & Responsibilities">Rights &amp; Responsibilities (10)</option>
                  <option value="Colonial Period & Independence">
                    Colonial Period &amp; Independence (17)
                  </option>
                  <option value="1800s U.S. History">1800s U.S. History (10)</option>
                  <option value="Recent American History">Recent American History (19)</option>
                </optgroup>
              </select>

              {speechSupported ? (
                <div className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (!activeCard) return;
                      if (isSpeaking) {
                        stopSpeech();
                      } else {
                        const text = isFlipped
                          ? `Answer: ${activeCard.answers.join(". ")}`
                          : `Question ${activeCard.number}. ${activeCard.question}`;
                        speakCard(text);
                      }
                    }}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold transition ${
                      isSpeaking
                        ? "bg-[#1D4ED8] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {isSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
                    {isSpeaking ? "Stop" : "Read Aloud"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpeechRate((r) => (r === 1 ? 0.75 : 1))}
                    className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] font-bold text-slate-700 hover:bg-slate-200"
                    title="Toggle normal vs. slow oral speed"
                  >
                    {speechRate === 1 ? "1.0×" : "0.75× Slow"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoRead((a) => !a)}
                    className={`rounded-md px-2 py-1 text-[11px] font-bold transition ${
                      autoRead
                        ? "bg-emerald-100 text-emerald-800"
                        : "text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    Auto-Read {autoRead ? "On" : "Off"}
                  </button>
                </div>
              ) : (
                <span className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  Audio unavailable in this browser
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-2" data-ux-ignore-dead>
                <span className="font-mono font-bold text-emerald-700">
                  {knownCount}/128 Mastered ({masteredPct}%)
                </span>
                <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-emerald-600 transition-all"
                    style={{ width: `${masteredPct}%` }}
                  />
                </div>
              </div>
              {(knownCount > 0 || flaggedCount > 0) && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-red-600"
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Collapsible Print Studio Drawer */}
        {showPrintPanel && (
          <div className="border-b border-orange-200 bg-orange-50/60 px-4 py-4 sm:px-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#C2410C]">
                    Watermark-Free Printable Flashcards (US Letter)
                  </p>
                  <p className="mt-0.5 text-xs text-slate-700">
                    Duplex mode pads partial pages and mirrors back rows automatically for{" "}
                    <strong>Flip on Long Edge</strong>. Set printer scale to <strong>100%</strong>{" "}
                    and turn off browser headers/footers.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <div>
                    <label
                      htmlFor="fc-print-scope"
                      className="block text-[11px] font-bold uppercase text-slate-600"
                    >
                      1. Which Cards to Print
                    </label>
                    <select
                      id="fc-print-scope"
                      value={printScope}
                      onChange={(e) => setPrintScope(e.target.value as PrintScope)}
                      className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
                    >
                      <option value="current">
                        Current Filtered Deck ({filteredCards.length} cards)
                      </option>
                      <option value="flagged">
                        Flagged Need Practice Only ({flaggedCount > 0 ? flaggedCount : "0 — sample 6"})
                      </option>
                      <option value="65-20">65/20 Starred Deck (20 cards)</option>
                      <option value="all">All 128 Official Cards</option>
                      <option value="test">2-Page Alignment Test Sheet (6 cards)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="fc-print-layout"
                      className="block text-[11px] font-bold uppercase text-slate-600"
                    >
                      2. Print Layout
                    </label>
                    <select
                      id="fc-print-layout"
                      value={printLayout}
                      onChange={(e) => setPrintLayout(e.target.value as PrintLayout)}
                      className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
                    >
                      <option value="duplex">
                        Double-Sided Mirrored (Flip Long Edge · 6/page)
                      </option>
                      <option value="fold">
                        Single-Sided Fold &amp; Cut (Zero Alignment Risk · 4/page)
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <button
                  type="button"
                  data-ux-cta="print_flashcards_pdf"
                  onClick={handlePrint}
                  className="ex-btn-primary text-xs"
                >
                  <Printer size={14} />
                  Print / Save PDF ({printCards.length} Cards ·{" "}
                  {printLayout === "duplex"
                    ? `${duplexSheets.length * 2} Pages`
                    : `${foldSheets.length} Pages`}
                  )
                </button>
                {printScope === "flagged" && flaggedCount === 0 && (
                  <span className="text-[11px] font-semibold text-amber-800">
                    No cards flagged yet — showing first 6 cards as preview.
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Active Flashcard Stage */}
        <div className="p-4 sm:p-6">
          {!activeCard ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <p className="font-display text-lg font-bold text-fg">
                {deckFilter === "flagged"
                  ? "Your Need Practice queue is empty."
                  : "No flashcards match this filter combination."}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {deckFilter === "flagged"
                  ? "Switch back to All 128 and press 1 (Need Practice) on any tricky card to build your custom drill & print deck."
                  : "Reset the section filter to view all cards in this deck."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setDeckFilter("all");
                  setSectionFilter("all");
                  setCurrentIndex(0);
                }}
                className="ex-btn-secondary mt-4 text-xs"
              >
                Show All 128 Flashcards
              </button>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-4">
              {/* Card Counter & Status Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-extrabold text-fg">
                    Card {safeIndex + 1} of {filteredCards.length}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700">
                    Q{activeCard.number}
                  </span>
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                    {activeCard.topic}
                  </span>
                  {activeCard.isStarred && (
                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
                      ★ 65/20 Starred
                    </span>
                  )}
                  {activeCard.isDynamic && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-900">
                      <AlertTriangle size={11} />
                      Verify Before Interview
                    </span>
                  )}
                </div>

                {statusMap[activeCard.id] && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                      statusMap[activeCard.id] === "known"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-orange-100 text-[#C2410C]"
                    }`}
                  >
                    {statusMap[activeCard.id] === "known" ? "Marked: Know It" : "Flagged: Need Practice"}
                  </span>
                )}
              </div>

              {/* Interactive Card Surface */}
              <div
                role="button"
                tabIndex={0}
                data-interactive="true"
                data-ux-allow-rapid
                onClick={handleFlip}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleFlip();
                  }
                }}
                aria-label={
                  isFlipped
                    ? `Answer side of question ${activeCard.number}. Click to flip back to question.`
                    : `Question ${activeCard.number}. Click to flip and reveal official USCIS answer.`
                }
                className={`group relative flex min-h-[270px] cursor-pointer flex-col justify-between rounded-2xl border-2 p-6 transition sm:min-h-[300px] sm:p-8 ${
                  isFlipped
                    ? "border-[#1D4ED8] bg-blue-50/35"
                    : "border-slate-200 bg-white hover:border-[#1D4ED8]/70 hover:shadow-md"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    {isFlipped ? "OFFICIAL USCIS ANSWER (FORM M-1778)" : "QUESTION · SPEAK ALOUD FIRST"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1D4ED8]">
                    <RotateCw size={12} />
                    {isFlipped ? "Click or Space to show question" : "Click or Space to flip"}
                  </span>
                </div>

                {!isFlipped ? (
                  <div className="my-6">
                    <p
                      className={`font-display font-bold leading-snug text-fg ${
                        largeText ? "text-2xl sm:text-4xl" : "text-xl sm:text-3xl"
                      }`}
                    >
                      {activeCard.question}
                    </p>
                    <p className="mt-4 text-xs text-slate-500">
                      Say one official answer aloud before flipping — the real USCIS civics test is
                      oral with no multiple-choice options.
                    </p>
                  </div>
                ) : (
                  <div className="my-4 space-y-3">
                    <p className="text-xs font-semibold text-slate-500">
                      Q{activeCard.number}: {activeCard.question}
                    </p>
                    {activeCard.answers.length > 1 ? (
                      <ul
                        className={`list-disc space-y-1.5 pl-5 font-bold text-emerald-900 ${
                          largeText ? "text-xl sm:text-2xl" : "text-base sm:text-xl"
                        }`}
                      >
                        {activeCard.answers.map((ans) => (
                          <li key={ans}>{ans}</li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        className={`font-bold leading-snug text-emerald-900 ${
                          largeText ? "text-xl sm:text-2xl" : "text-base sm:text-xl"
                        }`}
                      >
                        {activeCard.answers[0]}
                      </p>
                    )}

                    <p className="rounded-lg border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                      <strong className="text-fg">Oral Study Note:</strong> {activeCard.explanation}
                    </p>

                    {activeCard.verifyUrl && (
                      <div
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-950"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>
                          <strong>2027 Dynamic Officeholder:</strong> Verify on interview day (120th
                          Congress convenes Jan 3, 2027).
                        </span>
                        <a
                          href={activeCard.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-extrabold text-[#1D4ED8] underline"
                        >
                          {activeCard.verifyLabel}
                          <ExternalLink size={11} />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-slate-200/70 pt-3 text-[11px] text-slate-500">
                  <span>{activeCard.section}</span>
                  <span className="font-mono">
                    Space: Flip · 1: Need Practice · 2: Know It · ←/→: Move
                  </span>
                </div>
              </div>

              {/* Action Controls */}
              <div
                className="flex flex-wrap items-center justify-between gap-2"
                data-ux-allow-rapid
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="ex-btn-secondary px-3 py-2 text-xs"
                    aria-label="Previous flashcard"
                  >
                    <ArrowLeft size={14} />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="ex-btn-secondary px-3 py-2 text-xs"
                    aria-label="Next flashcard"
                  >
                    Next
                    <ArrowRight size={14} />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markCard("flagged")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#EA580C] bg-orange-50 px-3.5 py-2 text-xs font-extrabold text-[#C2410C] transition hover:bg-[#EA580C] hover:text-white"
                  >
                    <Sparkles size={13} />
                    Need Practice (1)
                  </button>
                  <button
                    type="button"
                    onClick={handleFlip}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-fg transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    {isFlipped ? "Show Question" : "Flip Card (Space)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => markCard("known")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-800"
                  >
                    <CheckCircle2 size={13} />
                    Know It (2)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Dedicated Watermark-Free Printable Sheet (Mounted only when Print panel is open or printing) */}
      {(showPrintPanel || isPrinting) && (
        <section className="hidden print:block print-only-sheet">
        {printLayout === "duplex" ? (
          <div>
            {duplexSheets.map((sheet) => (
              <Fragment key={`sheet-${sheet.sheetNumber}`}>
                {/* FRONT SHEET */}
                <div className="fc-print-sheet">
                  <div className="mb-1 flex items-center justify-between border-b border-slate-400 pb-1 text-[9px] text-slate-700">
                    <span className="font-bold text-black">
                      USCIS 2025 Civics Flashcards (Form M-1778) · Sheet {sheet.sheetNumber}A — FRONT
                      (Questions)
                    </span>
                    <span>Print 100% Scale · Flip on Long Edge · passcrisp.com</span>
                  </div>
                  <div className="fc-duplex-grid">
                    {sheet.front.map((card, idx) => (
                      <div key={`f-${sheet.sheetNumber}-${idx}`} className="fc-duplex-cell">
                        {card ? (
                          <>
                            <div className="flex items-center justify-between text-[9px] font-bold uppercase text-slate-600">
                              <span>
                                Q{card.number}
                                {card.isStarred ? " ★ 65/20" : ""}
                                {card.isDynamic ? " · VERIFY 2027" : ""}
                              </span>
                              <span>{card.section}</span>
                            </div>
                            <p className="my-auto text-[12px] font-bold leading-snug text-black">
                              {card.question}
                            </p>
                            <div className="text-[8px] text-slate-500">FRONT · Q{card.number}</div>
                          </>
                        ) : (
                          <div className="my-auto text-center text-[9px] text-slate-400">
                            (Blank alignment spacer)
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* BACK SHEET (Mirrored Row-by-Row) */}
                <div className="fc-print-sheet">
                  <div className="mb-1 flex items-center justify-between border-b border-slate-400 pb-1 text-[9px] text-slate-700">
                    <span className="font-bold text-black">
                      USCIS 2025 Civics Flashcards (Form M-1778) · Sheet {sheet.sheetNumber}B — BACK
                      (Mirrored Answers)
                    </span>
                    <span>Row-mirrored for Duplex Long-Edge Print</span>
                  </div>
                  <div className="fc-duplex-grid">
                    {sheet.back.map((card, idx) => (
                      <div key={`b-${sheet.sheetNumber}-${idx}`} className="fc-duplex-cell">
                        {card ? (
                          <>
                            <div className="flex items-center justify-between text-[9px] font-bold uppercase text-slate-600">
                              <span>Answer · Q{card.number}</span>
                              <span>{card.isStarred ? "★ 65/20" : "Form M-1778"}</span>
                            </div>
                            <div className="my-auto space-y-1">
                              <p
                                className={`font-bold leading-tight text-black ${
                                  card.rawAnswer.length > 140 ? "text-[9px]" : "text-[10.5px]"
                                }`}
                              >
                                {card.answers.join(" • ")}
                              </p>
                              {card.needsWriteIn && (
                                <div className="pt-1 text-[9px] text-slate-700">
                                  My state&apos;s answer: ________________________
                                </div>
                              )}
                            </div>
                            <div className="text-[8px] text-slate-600">
                              {card.isDynamic
                                ? "Verify at uscis.gov/citizenship/testupdates"
                                : `BACK · Q${card.number}`}
                            </div>
                          </>
                        ) : (
                          <div className="my-auto text-center text-[9px] text-slate-400">
                            (Blank alignment spacer)
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        ) : (
          <div>
            {foldSheets.map((sheet) => (
              <div key={`fold-${sheet.sheetNumber}`} className="fc-print-sheet">
                <div className="mb-1 flex items-center justify-between border-b border-slate-400 pb-1 text-[9px] text-slate-700">
                  <span className="font-bold text-black">
                    USCIS 2025 Civics Flashcards · Single-Sided Fold &amp; Cut · Page{" "}
                    {sheet.sheetNumber}
                  </span>
                  <span>Cut dashed rows · Fold dotted center line · passcrisp.com</span>
                </div>
                <div className="fc-fold-grid">
                  {sheet.rows.map((card, idx) => (
                    <div key={`fr-${sheet.sheetNumber}-${idx}`} className="fc-fold-row">
                      {card ? (
                        <>
                          <div className="fc-fold-half fc-fold-half-left">
                            <div className="text-[9px] font-bold uppercase text-slate-600">
                              Q{card.number}
                              {card.isStarred ? " ★ 65/20" : ""} · {card.topic}
                            </div>
                            <p className="my-auto text-[11px] font-bold leading-snug text-black">
                              {card.question}
                            </p>
                            <div className="text-[8px] text-slate-500">FRONT · Fold right →</div>
                          </div>
                          <div className="fc-fold-half">
                            <div className="text-[9px] font-bold uppercase text-slate-600">
                              Answer · Q{card.number}
                            </div>
                            <div className="my-auto space-y-1">
                              <p
                                className={`font-bold leading-tight text-black ${
                                  card.rawAnswer.length > 140 ? "text-[8.5px]" : "text-[10px]"
                                }`}
                              >
                                {card.answers.join(" • ")}
                              </p>
                              {card.needsWriteIn && (
                                <div className="pt-1 text-[8.5px] text-slate-700">
                                  My state&apos;s answer: ______________________
                                </div>
                              )}
                            </div>
                            <div className="text-[8px] text-slate-500">
                              {card.isDynamic
                                ? "Verify at uscis.gov/citizenship/testupdates"
                                : "BACK"}
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="fc-fold-half fc-fold-half-left" />
                          <div className="fc-fold-half" />
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        </section>
      )}
    </div>
  );
}

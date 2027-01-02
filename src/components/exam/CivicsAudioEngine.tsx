"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  ExternalLink,
  Pause,
  Play,
  Printer,
  Repeat,
  RotateCcw,
  Shuffle,
  SkipBack,
  SkipForward,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { USCIS_CIVICS_QUESTIONS } from "@/data/uscisQuestions";
import type { QuizQuestion } from "@/data/stateQuestions";

type PoolFilter = "all" | "missed" | "65-20" | "dynamic";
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

type AnswerMode = "short" | "full" | "question-only";
type PauseSeconds = 0 | 3 | 5 | 7 | 10 | 15;
type SpeechRate = 0.75 | 0.9 | 1 | 1.15 | 1.25;
type PlayPhase = "idle" | "question" | "pause" | "answer" | "gap";
type ItemStatus = "known" | "missed";
type PrintScope = "current" | "missed" | "65-20" | "all";

interface AudioCard {
  id: string;
  number: number;
  topic: string;
  section: "American Government" | "American History" | "Symbols & Holidays";
  question: string;
  shortAnswer: string;
  fullAnswerDisplay: string;
  fullAnswerSpoken: string;
  explanation: string;
  isStarred: boolean;
  isDynamic: boolean;
  verifyUrl?: string;
  verifyLabel?: string;
}

interface StoredState {
  statuses: Record<string, ItemStatus>;
  lastQuestionId?: string;
}

const STORAGE_KEY = "passcrisp:uscis-civics-audio-2027:v1";
const STORAGE_EVENT = "passcrisp-audio-storage-change";
const EMPTY_STORE_RAW = '{"statuses":{}}';

function subscribeEmpty() {
  return () => {};
}

function subscribeStore(cb: () => void) {
  window.addEventListener(STORAGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(STORAGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function getStoreSnapshotRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_STORE_RAW;
  } catch {
    return EMPTY_STORE_RAW;
  }
}

function getStoreServerSnapshotRaw(): string {
  return EMPTY_STORE_RAW;
}

function writeStore(next: StoredState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

const DYNAMIC_META: Record<string, { url: string; label: string }> = {
  "civ-23": {
    url: "https://www.senate.gov/senators/senators-contact.htm",
    label: "Verify at senate.gov",
  },
  "civ-29": {
    url: "https://www.house.gov/representatives/find-your-representative",
    label: "Verify at house.gov",
  },
  "civ-30": {
    url: "https://www.uscis.gov/citizenship/testupdates",
    label: "Verify Speaker at uscis.gov",
  },
  "civ-38": {
    url: "https://www.uscis.gov/citizenship/testupdates",
    label: "Verify President at uscis.gov",
  },
  "civ-39": {
    url: "https://www.uscis.gov/citizenship/testupdates",
    label: "Verify VP at uscis.gov",
  },
  "civ-57": {
    url: "https://www.uscis.gov/citizenship/testupdates",
    label: "Verify Chief Justice at uscis.gov",
  },
  "civ-61": {
    url: "https://www.usa.gov/state-governor",
    label: "Verify Governor at usa.gov",
  },
};

/**
 * Explicit Short Official spoken answers for all multi-item ("Name two / three / five")
 * and dynamic/local questions so Short Official mode NEVER truncates below the USCIS minimum
 * and NEVER reads raw URLs aloud.
 */
const EXPLICIT_SHORT_ANSWERS: Record<string, string> = {
  "civ-10": "Equality and liberty.",
  "civ-15": "So one part does not become too powerful (checks and balances).",
  "civ-16": "Legislative, executive, and judicial.",
  "civ-19": "Senate and House of Representatives.",
  "civ-23": "Answers vary by state. Check your state's current U.S. senators before your interview.",
  "civ-29": "Answers vary by congressional district. Check your U.S. representative before your interview.",
  "civ-30": "Mike Johnson. Always verify the sitting Speaker of the House on your interview day.",
  "civ-38": "Donald Trump. Always verify the sitting President on your interview day.",
  "civ-39": "JD Vance. Always verify the sitting Vice President on your interview day.",
  "civ-48": "Secretary of State and Secretary of Defense.",
  "civ-57": "John Roberts. Always verify the sitting Chief Justice on your interview day.",
  "civ-61": "Answers vary by state. Check your state's current governor before your interview.",
  "civ-62": "Answers vary by state. Know the capital of the state where you live.",
  "civ-65": "Freedom of speech, freedom of religion, and freedom of assembly.",
  "civ-67": "Defend the U.S. Constitution and obey the laws of the United States.",
  "civ-69": "Vote and join a civic or community group.",
  "civ-81": "New York, New Jersey, Virginia, Georgia, and Maryland.",
  "civ-121": "Because there were 13 original colonies.",
  "civ-126": "Independence Day, Thanksgiving Day, and Juneteenth.",
  "civ-127": "A holiday to honor soldiers who died in military service.",
  "civ-128": "A holiday to honor people who have served in the U.S. military.",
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
    // ignore analytics errors
  }
}

function cleanSpokenText(raw: string): string {
  return raw
    .replace(/\(verify current officeholder at [^)]+\)/gi, "(verify current officeholder before your interview)")
    .replace(/\s+\/\s+/g, ", or ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildShortAnswer(q: QuizQuestion): string {
  if (EXPLICIT_SHORT_ANSWERS[q.id]) {
    return EXPLICIT_SHORT_ANSWERS[q.id];
  }
  const raw = q.options[q.correctIndex] ?? "";
  // Split slash-separated alternatives first and take the first clean option
  const firstSlash = raw.split(" / ")[0].trim();
  const asksForOne = /\b(name one|what is one|describe one|give one)\b/i.test(q.question);
  if (asksForOne && firstSlash.includes(",")) {
    const firstComma = firstSlash.split(",")[0].trim();
    if (firstComma.length >= 3) {
      return firstComma.replace(/^or\s+/i, "").replace(/\.$/, "") + ".";
    }
  }
  return cleanSpokenText(firstSlash).replace(/\.$/, "") + ".";
}

function buildAudioCards(): AudioCard[] {
  return USCIS_CIVICS_QUESTIONS.map((q: QuizQuestion, index: number) => {
    const raw = q.options[q.correctIndex] ?? "";
    const dyn = DYNAMIC_META[q.id];
    const isStarred = Boolean(q.statuteRef?.includes("*"));
    return {
      id: q.id,
      number: index + 1,
      topic: q.topic,
      section: TOPIC_TO_SECTION[q.topic] ?? "American Government",
      question: q.question,
      shortAnswer: buildShortAnswer(q),
      fullAnswerDisplay: raw,
      fullAnswerSpoken: cleanSpokenText(raw),
      explanation: q.explanation,
      isStarred,
      isDynamic: Boolean(dyn),
      verifyUrl: dyn?.url,
      verifyLabel: dyn?.label,
    };
  });
}

const ALL_CARDS: AudioCard[] = buildAudioCards();

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface WakeLockSentinelLike {
  released?: boolean;
  release: () => Promise<void>;
  addEventListener?: (type: string, listener: () => void) => void;
}

export default function CivicsAudioEngine() {
  const isClient = useSyncExternalStore(
    subscribeEmpty,
    () => true,
    () => false,
  );
  const storeRaw = useSyncExternalStore(
    subscribeStore,
    getStoreSnapshotRaw,
    getStoreServerSnapshotRaw,
  );

  const storedState = useMemo<StoredState>(() => {
    try {
      const parsed = JSON.parse(storeRaw) as Partial<StoredState>;
      return {
        statuses:
          parsed && parsed.statuses && typeof parsed.statuses === "object"
            ? (parsed.statuses as Record<string, ItemStatus>)
            : {},
        lastQuestionId:
          typeof parsed?.lastQuestionId === "string" ? parsed.lastQuestionId : undefined,
      };
    } catch {
      return { statuses: {} };
    }
  }, [storeRaw]);

  const statuses = storedState.statuses;

  // Filters & playback preferences
  const [poolFilter, setPoolFilter] = useState<PoolFilter>("all");
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>("all");
  const [shuffled, setShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const [answerMode, setAnswerMode] = useState<AnswerMode>("short");
  const [pauseSeconds, setPauseSeconds] = useState<PauseSeconds>(5);
  const [speechRate, setSpeechRate] = useState<SpeechRate>(1);
  const [repeatTwice, setRepeatTwice] = useState(false);
  const [hideText, setHideText] = useState(false);
  const [largeText, setLargeText] = useState(false);

  // Playback runtime state
  const [activeIndex, setActiveIndex] = useState(0);
  const [loopTick, setLoopTick] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<PlayPhase>("idle");
  const [repeatPass, setRepeatPass] = useState<1 | 2>(1);
  const [countdownLeft, setCountdownLeft] = useState<number>(0);

  // Voice selection
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>("");

  // Wake Lock state (derived status avoids synchronous setState in effect)
  const [wakeLockWanted, setWakeLockWanted] = useState(false);
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const [wakeLockFailed, setWakeLockFailed] = useState(false);
  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);

  // Print panel
  const [printOpen, setPrintOpen] = useState(false);
  const [printScope, setPrintScope] = useState<PrintScope>("current");

  // Internal playback cancellation token
  const runIdRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const countdownIntervalRef = useRef<number | null>(null);
  const skipPauseResolverRef = useRef<(() => void) | null>(null);
  const trackedInputRef = useRef(false);

  const speechAvailable = isClient && typeof window !== "undefined" && "speechSynthesis" in window;
  const wakeLockSupported =
    isClient && typeof navigator !== "undefined" && "wakeLock" in navigator;
  const wakeLockStatus: "off" | "active" | "unsupported" = !wakeLockWanted
    ? "off"
    : !wakeLockSupported || wakeLockFailed
      ? "unsupported"
      : wakeLockActive
        ? "active"
        : "off";

  // Load available English voices
  useEffect(() => {
    if (!speechAvailable) return;
    const loadVoices = () => {
      const list = window.speechSynthesis
        .getVoices()
        .filter((v) => v.lang.toLowerCase().startsWith("en"));
      setVoices(list);
      setSelectedVoiceURI((prev) => {
        if (prev && list.some((v) => v.voiceURI === prev)) return prev;
        const preferred =
          list.find((v) => v.lang === "en-US" && /natural|samantha|google us|aria|jenny/i.test(v.name)) ||
          list.find((v) => v.lang === "en-US") ||
          list[0];
        return preferred?.voiceURI ?? "";
      });
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", loadVoices);
    };
  }, [speechAvailable]);

  // Derived stats
  const missedCount = useMemo(
    () => ALL_CARDS.filter((c) => statuses[c.id] === "missed").length,
    [statuses],
  );
  const knownCount = useMemo(
    () => ALL_CARDS.filter((c) => statuses[c.id] === "known").length,
    [statuses],
  );

  // Filtered deck
  const baseDeck = useMemo(() => {
    return ALL_CARDS.filter((card) => {
      if (poolFilter === "missed" && statuses[card.id] !== "missed") return false;
      if (poolFilter === "65-20" && !card.isStarred) return false;
      if (poolFilter === "dynamic" && !card.isDynamic) return false;
      if (sectionFilter !== "all") {
        if (
          sectionFilter === "American Government" ||
          sectionFilter === "American History" ||
          sectionFilter === "Symbols & Holidays"
        ) {
          if (card.section !== sectionFilter) return false;
        } else if (card.topic !== sectionFilter) {
          return false;
        }
      }
      return true;
    });
  }, [poolFilter, sectionFilter, statuses]);

  const deck = useMemo(() => {
    if (!shuffled) return baseDeck;
    void shuffleSeed;
    return shuffleArray(baseDeck);
  }, [baseDeck, shuffled, shuffleSeed]);

  const safeIndex = deck.length > 0 ? Math.min(activeIndex, deck.length - 1) : 0;
  const currentCard = deck[safeIndex] ?? null;

  // Pure ref/timer/speech cleanup (safe to call inside useEffect without triggering setState)
  const clearTimersAndSpeech = useCallback(() => {
    runIdRef.current += 1;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (countdownIntervalRef.current !== null) {
      window.clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    skipPauseResolverRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore cancel errors
      }
    }
  }, []);

  // Full stop (event handlers only)
  const stopPlaybackEngine = useCallback(() => {
    clearTimersAndSpeech();
    setPhase("idle");
    setCountdownLeft(0);
    setRepeatPass(1);
  }, [clearTimersAndSpeech]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimersAndSpeech();
      if (wakeLockRef.current && !wakeLockRef.current.released) {
        wakeLockRef.current.release().catch(() => {});
      }
    };
  }, [clearTimersAndSpeech]);

  // Wake Lock manager (foreground only)
  useEffect(() => {
    if (!isClient || !wakeLockWanted || !wakeLockSupported) {
      if (wakeLockRef.current && !wakeLockRef.current.released) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
      return;
    }

    let cancelled = false;
    const requestLock = async () => {
      try {
        const nav = navigator as unknown as {
          wakeLock?: { request: (type: "screen") => Promise<WakeLockSentinelLike> };
        };
        const sentinel = await nav.wakeLock?.request("screen");
        if (!sentinel || cancelled) {
          sentinel?.release().catch(() => {});
          return;
        }
        wakeLockRef.current = sentinel;
        setWakeLockFailed(false);
        setWakeLockActive(true);
        sentinel.addEventListener?.("release", () => {
          if (!cancelled) setWakeLockActive(false);
        });
      } catch {
        if (!cancelled) {
          setWakeLockActive(false);
          setWakeLockFailed(true);
        }
      }
    };

    void requestLock();
    const onVisibility = () => {
      if (document.visibilityState === "visible" && wakeLockWanted) {
        void requestLock();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibility);
      if (wakeLockRef.current && !wakeLockRef.current.released) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
    };
  }, [isClient, wakeLockWanted, wakeLockSupported]);

  // Speak single utterance helper
  const speakText = useCallback(
    (text: string, runId: number): Promise<boolean> => {
      return new Promise((resolve) => {
        if (runIdRef.current !== runId) {
          resolve(false);
          return;
        }
        if (typeof window === "undefined" || !("speechSynthesis" in window)) {
          resolve(false);
          return;
        }
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(text);
          utter.lang = "en-US";
          utter.rate = speechRate;
          const chosen = voices.find((v) => v.voiceURI === selectedVoiceURI);
          if (chosen) utter.voice = chosen;

          let settled = false;
          const done = (ok: boolean) => {
            if (settled) return;
            settled = true;
            resolve(ok && runIdRef.current === runId);
          };
          utter.onend = () => done(true);
          utter.onerror = () => done(false);
          window.speechSynthesis.speak(utter);
        } catch {
          resolve(false);
        }
      });
    },
    [speechRate, voices, selectedVoiceURI],
  );

  // Wait with live countdown (supports Skip Pause)
  const waitWithCountdown = useCallback((seconds: number, runId: number): Promise<boolean> => {
    return new Promise((resolve) => {
      if (runIdRef.current !== runId || seconds <= 0) {
        setCountdownLeft(0);
        resolve(runIdRef.current === runId);
        return;
      }
      setCountdownLeft(seconds);
      const startedAt = Date.now();
      const targetMs = seconds * 1000;

      const finish = () => {
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        if (countdownIntervalRef.current !== null) {
          window.clearInterval(countdownIntervalRef.current);
          countdownIntervalRef.current = null;
        }
        skipPauseResolverRef.current = null;
        setCountdownLeft(0);
        resolve(runIdRef.current === runId);
      };

      skipPauseResolverRef.current = finish;
      countdownIntervalRef.current = window.setInterval(() => {
        if (runIdRef.current !== runId) {
          finish();
          return;
        }
        const remaining = Math.max(0, Math.ceil((targetMs - (Date.now() - startedAt)) / 1000));
        setCountdownLeft(remaining);
      }, 200);

      timerRef.current = window.setTimeout(finish, targetMs);
    });
  }, []);

  // Main playback loop whenever isPlaying or activeIndex/settings change
  useEffect(() => {
    if (!isPlaying || !currentCard || !speechAvailable) {
      clearTimersAndSpeech();
      return;
    }

    clearTimersAndSpeech();
    const runId = runIdRef.current;

    // Persist last played question
    writeStore({ statuses: storedState.statuses, lastQuestionId: currentCard.id });

    const runCard = async () => {
      await Promise.resolve();
      if (runIdRef.current !== runId) return;

      const totalPasses: (1 | 2)[] = repeatTwice ? [1, 2] : [1];
      for (const pass of totalPasses) {
        if (runIdRef.current !== runId) return;
        setRepeatPass(pass);
        setPhase("question");
        const qSpoken = `Question ${currentCard.number}. ${currentCard.question}`;
        const qOk = await speakText(qSpoken, runId);
        if (!qOk || runIdRef.current !== runId) return;

        if (pauseSeconds > 0) {
          setPhase("pause");
          const pOk = await waitWithCountdown(pauseSeconds, runId);
          if (!pOk || runIdRef.current !== runId) return;
        }

        if (answerMode !== "question-only") {
          setPhase("answer");
          const ansText =
            answerMode === "short" ? currentCard.shortAnswer : currentCard.fullAnswerSpoken;
          const aOk = await speakText(`Answer. ${ansText}`, runId);
          if (!aOk || runIdRef.current !== runId) return;
        }

        if (pass === 1 && repeatTwice) {
          setPhase("gap");
          const gOk = await waitWithCountdown(1, runId);
          if (!gOk || runIdRef.current !== runId) return;
        }
      }

      if (runIdRef.current !== runId) return;
      trackPvuv("tool_success", {
        tool: "uscis-audio-practice-2027",
        question: currentCard.number,
        mode: answerMode,
      });

      // Brief 2-second inter-card gap then auto-advance (loopTick guarantees 1-card loop replays)
      setPhase("gap");
      const gapOk = await waitWithCountdown(2, runId);
      if (!gapOk || runIdRef.current !== runId) return;

      setActiveIndex((prev) => (deck.length > 0 ? (prev + 1) % deck.length : 0));
      setLoopTick((t) => t + 1);
    };

    void runCard();
    return () => {
      clearTimersAndSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, currentCard?.id, loopTick, answerMode, pauseSeconds, speechRate, repeatTwice, speechAvailable]);

  const togglePlay = () => {
    if (!currentCard || !speechAvailable) return;
    if (isPlaying) {
      setIsPlaying(false);
      stopPlaybackEngine();
    } else {
      if (!trackedInputRef.current) {
        trackedInputRef.current = true;
        trackPvuv("tool_input", {
          tool: "uscis-audio-practice-2027",
          pool: poolFilter,
          mode: answerMode,
        });
      }
      setIsPlaying(true);
    }
  };

  const goPrev = () => {
    if (deck.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const goNext = () => {
    if (deck.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % deck.length);
  };

  const replayCurrent = () => {
    if (!currentCard || !speechAvailable) return;
    setIsPlaying(true);
    setLoopTick((t) => t + 1);
  };

  const skipPauseNow = () => {
    skipPauseResolverRef.current?.();
  };

  const markStatus = (status: ItemStatus) => {
    if (!currentCard) return;
    const nextStatuses = { ...statuses, [currentCard.id]: status };
    writeStore({ statuses: nextStatuses, lastQuestionId: currentCard.id });
    if (!trackedInputRef.current) {
      trackedInputRef.current = true;
      trackPvuv("tool_input", { tool: "uscis-audio-practice-2027", action: status });
    }
    if (poolFilter === "missed" && status === "known") {
      if (deck.length <= 1) {
        setIsPlaying(false);
        stopPlaybackEngine();
        setActiveIndex(0);
      } else {
        setActiveIndex((prev) => Math.max(0, Math.min(prev, deck.length - 2)));
      }
    }
  };

  const handlePoolChange = (nextPool: PoolFilter) => {
    setIsPlaying(false);
    stopPlaybackEngine();
    setPoolFilter(nextPool);
    setActiveIndex(0);
    trackPvuv("tool_input", { tool: "uscis-audio-practice-2027", pool: nextPool });
  };

  const handleSectionChange = (nextSec: SectionFilter) => {
    setIsPlaying(false);
    stopPlaybackEngine();
    setSectionFilter(nextSec);
    setActiveIndex(0);
  };

  const toggleShuffle = () => {
    setIsPlaying(false);
    stopPlaybackEngine();
    setShuffled((prev) => !prev);
    setShuffleSeed((s) => s + 1);
    setActiveIndex(0);
  };

  const resetProgress = () => {
    setIsPlaying(false);
    stopPlaybackEngine();
    writeStore({ statuses: {} });
    setPoolFilter("all");
    setActiveIndex(0);
  };

  const resumeSavedPlace = () => {
    if (!storedState.lastQuestionId) return;
    const idx = deck.findIndex((c) => c.id === storedState.lastQuestionId);
    if (idx >= 0) setActiveIndex(idx);
  };

  // Print list derived from printScope
  const printCards = useMemo(() => {
    if (printScope === "all") return ALL_CARDS;
    if (printScope === "65-20") return ALL_CARDS.filter((c) => c.isStarred);
    if (printScope === "missed") return ALL_CARDS.filter((c) => statuses[c.id] === "missed");
    return deck;
  }, [printScope, deck, statuses]);

  const handlePrint = () => {
    trackPvuv("tool_export", {
      tool: "uscis-audio-practice-2027",
      format: `pdf-${printScope}`,
    });
    window.print();
  };

  const phaseLabel =
    phase === "question"
      ? repeatTwice
        ? `Reading Question (Pass ${repeatPass}/2)`
        : "Reading Question"
      : phase === "pause"
        ? `Speak Answer Aloud — ${countdownLeft}s`
        : phase === "answer"
          ? repeatTwice
            ? `Reading Answer (Pass ${repeatPass}/2)`
            : "Reading Answer"
          : phase === "gap"
            ? "Next Question..."
            : "Ready to Play";

  const showAnswerText =
    !hideText || phase === "answer" || phase === "gap" || answerMode === "question-only";

  return (
    <div className="space-y-6">
      {/* Main Interactive Audio Console */}
      <section className="ex-card overflow-hidden print:hidden">
        {/* Top Pool Tabs + Progress Summary */}
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5" data-ux-allow-rapid>
              {(
                [
                  ["all", `All 128 (${ALL_CARDS.length})`],
                  ["missed", `Missed Loop (${missedCount})`],
                  ["65-20", "65/20 Starred (20)"],
                  ["dynamic", "Dynamic Officials (7)"],
                ] as [PoolFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handlePoolChange(key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    poolFilter === key
                      ? "bg-[#0F172A] text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-emerald-800">
                Got It: {knownCount}/128
              </span>
              {storedState.lastQuestionId && poolFilter === "all" && !isPlaying && (
                <button
                  type="button"
                  onClick={resumeSavedPlace}
                  className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1D4ED8] hover:bg-blue-100"
                >
                  Resume Last Q
                </button>
              )}
              {(knownCount > 0 || missedCount > 0) && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-red-300 hover:text-red-700"
                >
                  <RotateCcw size={12} /> Reset
                </button>
              )}
            </div>
          </div>

          {/* Topic Filter + Quick Toggles */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <span>Topic:</span>
              <select
                value={sectionFilter}
                onChange={(e) => handleSectionChange(e.target.value as SectionFilter)}
                aria-label="Filter questions by USCIS section or topic"
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
              >
                <option value="all">All 7 Topic Groups</option>
                <optgroup label="USCIS Sections">
                  <option value="American Government">American Government (72)</option>
                  <option value="American History">American History (46)</option>
                  <option value="Symbols & Holidays">Symbols &amp; Holidays (10)</option>
                </optgroup>
                <optgroup label="7 Topic Clusters">
                  <option value="Principles of American Government">
                    Principles of American Government
                  </option>
                  <option value="System of Government">System of Government</option>
                  <option value="Rights & Responsibilities">Rights &amp; Responsibilities</option>
                  <option value="Colonial Period & Independence">
                    Colonial Period &amp; Independence
                  </option>
                  <option value="1800s U.S. History">1800s U.S. History</option>
                  <option value="Recent American History">Recent American History</option>
                  <option value="Symbols & Holidays">Symbols &amp; Holidays</option>
                </optgroup>
              </select>
            </label>

            <button
              type="button"
              onClick={toggleShuffle}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                shuffled
                  ? "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              <Shuffle size={13} />
              {shuffled ? "Shuffled" : "Topic Order"}
            </button>

            <button
              type="button"
              onClick={() => setRepeatTwice((r) => !r)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                repeatTwice
                  ? "border-[#EA580C] bg-orange-50 text-[#EA580C]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              <Repeat size={13} />
              Repeat 2× {repeatTwice ? "On" : "Off"}
            </button>

            <button
              type="button"
              onClick={() => setHideText((h) => !h)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                hideText
                  ? "border-[#0F172A] bg-[#0F172A] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              {hideText ? <EyeOff size={13} /> : <Eye size={13} />}
              {hideText ? "Blind Audio: On" : "Hide Text"}
            </button>

            <button
              type="button"
              onClick={() => setLargeText((l) => !l)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                largeText
                  ? "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              A+ Large Text
            </button>

            <button
              type="button"
              onClick={() => {
                setWakeLockWanted((w) => {
                  const next = !w;
                  if (!next) {
                    setWakeLockActive(false);
                    setWakeLockFailed(false);
                  }
                  return next;
                });
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                wakeLockStatus === "active"
                  ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                  : wakeLockWanted
                    ? "border-amber-400 bg-amber-50 text-amber-800"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              <Sun size={13} />
              Keep Screen Awake:{" "}
              {wakeLockStatus === "active"
                ? "Active"
                : wakeLockWanted && wakeLockStatus === "unsupported"
                  ? "Unsupported"
                  : "Off"}
            </button>
          </div>
        </div>

        {/* Active Card Stage */}
        <div className="p-5 sm:p-8">
          {!currentCard ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="font-display text-lg font-bold text-fg">
                {poolFilter === "missed"
                  ? "No questions in your Missed Loop yet."
                  : "No questions match this pool and topic combination."}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {poolFilter === "missed" ? (
                  <>
                    Play from All 128 and tap <strong>Missed — Replay Later</strong> on any question
                    you want to drill again.
                  </>
                ) : (
                  <>
                    Reset the topic filter to <strong>All 7 Topic Groups</strong> to listen to all
                    items in this pool.
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  if (poolFilter === "missed") {
                    handlePoolChange("all");
                  } else {
                    handleSectionChange("all");
                  }
                }}
                className="mt-4 rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1D4ED8]"
              >
                {poolFilter === "missed" ? "Switch to All 128 Questions" : "Show All 7 Topic Groups"}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Status Bar */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 text-xs"
                data-ux-ignore-dead
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#0F172A] px-2.5 py-1 font-mono font-extrabold text-white">
                    Q{currentCard.number}
                    {currentCard.isStarred ? "*" : ""}
                  </span>
                  <span className="font-semibold text-slate-500">
                    Track {safeIndex + 1} of {deck.length} · {currentCard.topic}
                  </span>
                  {currentCard.isStarred && (
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800">
                      65/20 Starred
                    </span>
                  )}
                  {currentCard.isDynamic && (
                    <span className="rounded-md bg-amber-50 px-2 py-0.5 font-bold text-amber-800">
                      Dynamic Official
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-bold ${
                      phase === "pause"
                        ? "bg-orange-100 text-[#EA580C]"
                        : isPlaying
                          ? "bg-blue-100 text-[#1D4ED8]"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {isPlaying ? <Volume2 size={13} /> : <VolumeX size={13} />}
                    {phaseLabel}
                  </span>
                  {phase === "pause" && (
                    <button
                      type="button"
                      onClick={skipPauseNow}
                      className="rounded-full border border-orange-300 bg-white px-2.5 py-1 text-[11px] font-bold text-[#EA580C] hover:bg-orange-50"
                    >
                      Skip Pause →
                    </button>
                  )}
                </div>
              </div>

              {/* Question & Answer Display Panel */}
              <div
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6"
                data-ux-ignore-dead
              >
                {hideText ? (
                  <div className="py-4 text-center">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                      Blind Listening Mode Active
                    </p>
                    <p className="mt-2 font-display text-xl font-bold text-fg">
                      Listen to Q{currentCard.number} and say your answer aloud.
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Turn off <strong>Blind Audio</strong> anytime to inspect the exact text.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h2
                      className={`font-display font-bold leading-snug text-fg ${
                        largeText ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                      }`}
                    >
                      {currentCard.question}
                    </h2>

                    {phase === "pause" && (
                      <div className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-bold text-[#EA580C]">
                        Speak your answer aloud now... Answer plays in {countdownLeft}s
                      </div>
                    )}

                    {showAnswerText && (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <p className="text-[11px] font-extrabold uppercase tracking-wide text-emerald-800">
                          {answerMode === "short"
                            ? "Short Official Spoken Answer"
                            : answerMode === "full"
                              ? "All Accepted Official Answers"
                              : "Official Reference Answer (Question-Only Audio)"}
                        </p>
                        <p
                          className={`mt-1 font-bold text-emerald-950 ${
                            largeText ? "text-xl" : "text-base"
                          }`}
                        >
                          {answerMode === "short"
                            ? currentCard.shortAnswer
                            : currentCard.fullAnswerDisplay}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                          {currentCard.explanation}
                        </p>
                        {currentCard.verifyUrl && (
                          <a
                            href={currentCard.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] underline"
                          >
                            {currentCard.verifyLabel}
                            <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Primary Playback Transport Controls */}
              <div className="flex flex-wrap items-center justify-center gap-3" data-ux-allow-rapid>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous question"
                  className="inline-flex h-12 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 hover:border-[#0F172A]"
                >
                  <SkipBack size={16} /> Prev
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!speechAvailable}
                  data-ux-cta="audio-play-toggle"
                  className="inline-flex h-14 min-w-[170px] items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-7 text-base font-extrabold text-white shadow-sm transition hover:bg-[#c2410c] disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {isPlaying ? (
                    <>
                      <Pause size={20} /> Pause Audio
                    </>
                  ) : (
                    <>
                      <Play size={20} /> Play Audio
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={replayCurrent}
                  disabled={!speechAvailable}
                  className="inline-flex h-12 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-50"
                >
                  <RotateCcw size={15} /> Replay Q
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next question"
                  className="inline-flex h-12 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 hover:border-[#0F172A]"
                >
                  Next <SkipForward size={16} />
                </button>
              </div>

              {/* Large Self-Check Buttons (Parked or Passenger Use) */}
              <div className="grid gap-3 sm:grid-cols-2" data-ux-allow-rapid>
                <button
                  type="button"
                  onClick={() => markStatus("missed")}
                  className={`flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-extrabold transition ${
                    statuses[currentCard.id] === "missed"
                      ? "border-[#EA580C] bg-orange-50 text-[#EA580C]"
                      : "border-slate-200 bg-white text-slate-800 hover:border-[#EA580C] hover:text-[#EA580C]"
                  }`}
                >
                  <AlertTriangle size={17} />
                  {statuses[currentCard.id] === "missed"
                    ? "Flagged in Missed Loop"
                    : "Missed — Replay Later"}
                </button>

                <button
                  type="button"
                  onClick={() => markStatus("known")}
                  className={`flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-extrabold transition ${
                    statuses[currentCard.id] === "known"
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-800 hover:border-emerald-600 hover:text-emerald-800"
                  }`}
                >
                  <CheckCircle2 size={17} />
                  {statuses[currentCard.id] === "known" ? "Marked Got It" : "Got It"}
                </button>
              </div>

              {/* Audio Tuning Controls Bar */}
              <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 md:grid-cols-3">
                {/* Answer Pause */}
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    Answer Pause (Recall Timer)
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5" data-ux-allow-rapid>
                    {([0, 3, 5, 7, 10, 15] as PauseSeconds[]).map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setPauseSeconds(sec)}
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          pauseSeconds === sec
                            ? "bg-[#1D4ED8] text-white"
                            : "border border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]"
                        }`}
                      >
                        {sec}s
                      </button>
                    ))}
                  </div>
                </div>

                {/* Speed */}
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    Speech Speed
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5" data-ux-allow-rapid>
                    {([0.75, 0.9, 1, 1.15, 1.25] as SpeechRate[]).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setSpeechRate(rate)}
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          speechRate === rate
                            ? "bg-[#1D4ED8] text-white"
                            : "border border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]"
                        }`}
                      >
                        {rate === 1 ? "1.0×" : `${rate}×`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Answer Verbosity */}
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    Answer Audio
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5" data-ux-allow-rapid>
                    {(
                      [
                        ["short", "Short Official"],
                        ["full", "All Accepted"],
                        ["question-only", "Q Only"],
                      ] as [AnswerMode, string][]
                    ).map(([mode, label]) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setAnswerMode(mode)}
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          answerMode === mode
                            ? "bg-[#0F172A] text-white"
                            : "border border-slate-200 bg-white text-slate-700 hover:border-[#0F172A]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Voice Picker + Print PDF + Honest Browser Caveat */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  {voices.length > 0 && (
                    <label className="flex items-center gap-1.5 font-semibold text-slate-600">
                      <span>Voice:</span>
                      <select
                        value={selectedVoiceURI}
                        onChange={(e) => setSelectedVoiceURI(e.target.value)}
                        aria-label="Select English speech synthesis voice"
                        className="max-w-[220px] rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-800"
                      >
                        {voices.map((v) => (
                          <option key={v.voiceURI} value={v.voiceURI}>
                            {v.name} ({v.lang})
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  {!speechAvailable && isClient && (
                    <span className="font-semibold text-amber-800">
                      Browser Web Speech API is unavailable on this device. Use the transcript PDF
                      below.
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setPrintOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <Printer size={14} />
                  Print Audio Script PDF
                </button>
              </div>

              {/* Collapsible Print Audio Script Drawer */}
              {printOpen && (
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-fg">
                        Export Watermark-Free Text Audio Script (PDF / Print)
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Prints clean questions + Short Official answers (no MP3 audio file is
                        included).
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={printScope}
                        onChange={(e) => setPrintScope(e.target.value as PrintScope)}
                        aria-label="Choose question set to print"
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800"
                      >
                        <option value="current">Current Filtered Track ({deck.length})</option>
                        <option value="missed">Missed Loop Only ({missedCount})</option>
                        <option value="65-20">65/20 Starred Only (20)</option>
                        <option value="all">All 128 Questions (128)</option>
                      </select>
                      <button
                        type="button"
                        onClick={handlePrint}
                        disabled={printCards.length === 0}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1D4ED8] disabled:bg-slate-300"
                      >
                        <Printer size={13} /> Print / Save PDF ({printCards.length})
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Commute & Browser Disclosure */}
              <p className="text-[11px] leading-relaxed text-slate-500">
                <strong>Hands-Free &amp; Safety Note:</strong> Start playback before driving and
                only tap buttons when parked or as a passenger. Audio runs locally via your
                browser&apos;s Web Speech API—locking your phone screen or switching apps (especially
                on iOS Safari) may pause playback, so enable <strong>Keep Screen Awake</strong> and
                keep this tab open in the foreground.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Print-Only Clean Audio Script Sheet */}
      <section className="hidden print:block">
        <div className="mb-4 border-b border-slate-300 pb-3">
          <h1 className="text-xl font-bold text-black">
            PassCrisp — USCIS 2025 Civics Test Audio Study Script ({printCards.length} Questions)
          </h1>
          <p className="mt-1 text-xs text-slate-700">
            Official Form M-1778 (for Form N-400 filed Oct 20, 2025+) · Verified January 2, 2027 ·
            Independent study sheet (verify dynamic officials at uscis.gov/citizenship/testupdates).
          </p>
        </div>
        <div className="space-y-2.5 text-xs">
          {printCards.map((card) => (
            <div key={card.id} className="break-inside-avoid border-b border-slate-200 pb-2">
              <p className="font-bold text-black">
                Q{card.number}
                {card.isStarred ? "*" : ""}. {card.question}
              </p>
              <p className="mt-0.5 text-slate-800">
                <strong>Short Official Answer:</strong> {card.shortAnswer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

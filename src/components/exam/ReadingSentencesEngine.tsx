"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Highlighter,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Sparkles,
  Tablet,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  FORTY_FIVE_READING_SENTENCES,
  OFFICIAL_READING_VOCAB_LIST,
  READING_FUNCTION_WORDS,
  READING_TOPICS,
  type ReadingSentenceItem,
  type ReadingTopic,
} from "@/data/uscisReadingSentences";

type Mode = "cards" | "handsfree" | "tablet";
type SpeedRate = 1 | 0.75;

const STORAGE_KEY = "passcrisp:uscis-reading-45-mastery:v1";

function trackPvuv(event: string, props: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    pvuv?: (cmd: string, name: string, data?: Record<string, string | number>) => void;
  };
  try {
    w.pvuv?.("event", event, props);
  } catch {
    // ignore if analytics is blocked
  }
}

function pickRandom<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function cleanWordForSpeech(token: string): string {
  return token.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9.']+$/g, "");
}

function isFunctionWord(token: string): boolean {
  const bare = token.replace(/[^A-Za-z]/g, "").toLowerCase();
  return READING_FUNCTION_WORDS.has(bare);
}

export default function ReadingSentencesEngine() {
  const [mode, setMode] = useState<Mode>("cards");
  const [topicFilter, setTopicFilter] = useState<ReadingTopic | "ALL" | "TRAPS">("ALL");
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  // Audio & reading assist controls
  const [speed, setSpeed] = useState<SpeedRate>(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState<string>("");
  const [highlightContent, setHighlightContent] = useState(true);
  const [showTips, setShowTips] = useState(true);
  const [largeText, setLargeText] = useState(false);
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(null);
  const [speechStatus, setSpeechStatus] = useState<string>("");

  // Mastery localStorage
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [needsWorkIds, setNeedsWorkIds] = useState<string[]>([]);

  // Hands-free shadowing loop
  const [loopRunning, setLoopRunning] = useState(false);
  const [loopPhase, setLoopPhase] = useState<"idle" | "listening" | "repeat">("idle");
  const [repeatCountdown, setRepeatCountdown] = useState(4);
  const loopTimerRef = useRef<number | null>(null);
  const loopCountdownRef = useRef<number | null>(null);

  // 1-of-3 Tablet Exam Mock
  const [mockQueue, setMockQueue] = useState<ReadingSentenceItem[]>(() =>
    FORTY_FIVE_READING_SENTENCES.slice(0, 3)
  );
  const [mockStep, setMockStep] = useState(0);
  const [mockResult, setMockResult] = useState<"in_progress" | "passed" | "failed">("in_progress");
  const [mockAttempts, setMockAttempts] = useState<
    { sentence: ReadingSentenceItem; outcome: "clear" | "unsure" }[]
  >([]);

  const hasTrackedInputRef = useRef(false);
  const trackFirstInput = useCallback(() => {
    if (hasTrackedInputRef.current) return;
    hasTrackedInputRef.current = true;
    trackPvuv("tool_input", { tool: "uscis-reading-sentences-2027" });
  }, []);

  // Load saved mastery asynchronously after mount to avoid hydration mismatch and cascading effect renders
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { mastered?: string[]; needsWork?: string[] };
          if (Array.isArray(parsed.mastered)) setMasteredIds(parsed.mastered);
          if (Array.isArray(parsed.needsWork)) setNeedsWorkIds(parsed.needsWork);
        }
      } catch {
        // ignore storage errors
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const persistProgress = useCallback((nextMastered: string[], nextNeedsWork: string[]) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ mastered: nextMastered, needsWork: nextNeedsWork })
      );
    } catch {
      // ignore
    }
  }, []);

  // Load Web Speech English voices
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

  const stopLoopTimers = useCallback(() => {
    if (loopTimerRef.current !== null) {
      window.clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    if (loopCountdownRef.current !== null) {
      window.clearInterval(loopCountdownRef.current);
      loopCountdownRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  useEffect(() => {
    return () => {
      stopLoopTimers();
    };
  }, [stopLoopTimers]);

  const filteredSentences = useMemo(() => {
    let list = FORTY_FIVE_READING_SENTENCES;
    if (topicFilter === "TRAPS") {
      list = list.filter((s) => s.trickyWords.length > 0);
    } else if (topicFilter !== "ALL") {
      list = list.filter((s) => s.topic === topicFilter);
    }
    if (unmasteredOnly) {
      const remaining = list.filter((s) => !masteredIds.includes(s.id));
      if (remaining.length > 0) list = remaining;
    }
    return list;
  }, [topicFilter, unmasteredOnly, masteredIds]);

  const safeIndex =
    filteredSentences.length > 0 ? Math.min(cardIndex, filteredSentences.length - 1) : 0;
  const currentCard = filteredSentences[safeIndex] ?? FORTY_FIVE_READING_SENTENCES[0];

  const speakText = useCallback(
    (text: string, customRate?: SpeedRate, onEnd?: () => void) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setSpeechStatus("Browser speech playback is unavailable on this device.");
        onEnd?.();
        return;
      }
      trackFirstInput();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = customRate ?? speed;
      const chosen = voices.find((v) => v.voiceURI === selectedVoiceUri);
      if (chosen) utterance.voice = chosen;
      utterance.onend = () => {
        setActiveWordIdx(null);
        onEnd?.();
      };
      utterance.onerror = () => {
        setActiveWordIdx(null);
        onEnd?.();
      };
      setSpeechStatus("");
      window.speechSynthesis.speak(utterance);
    },
    [speed, voices, selectedVoiceUri, trackFirstInput]
  );

  const handleTapWord = (token: string, idx: number) => {
    const clean = cleanWordForSpeech(token);
    if (!clean) return;
    setActiveWordIdx(idx);
    speakText(clean, speed);
  };

  const markSentence = (id: string, status: "mastered" | "needs_work") => {
    trackFirstInput();
    let nextMastered = masteredIds;
    let nextNeedsWork = needsWorkIds;
    if (status === "mastered") {
      nextMastered = masteredIds.includes(id) ? masteredIds : [...masteredIds, id];
      nextNeedsWork = needsWorkIds.filter((item) => item !== id);
      trackPvuv("tool_success", { tool: "uscis-reading-sentences-2027", action: "mastered" });
    } else {
      nextNeedsWork = needsWorkIds.includes(id) ? needsWorkIds : [...needsWorkIds, id];
      nextMastered = masteredIds.filter((item) => item !== id);
    }
    setMasteredIds(nextMastered);
    setNeedsWorkIds(nextNeedsWork);
    persistProgress(nextMastered, nextNeedsWork);
  };

  // Hands-Free Shadowing Loop controller
  const runLoopStepRef = useRef<(indexToPlay: number) => void>(() => {});

  const runLoopStep = useCallback(
    (indexToPlay: number) => {
      const sentence = filteredSentences[indexToPlay];
      if (!sentence) {
        setLoopRunning(false);
        setLoopPhase("idle");
        return;
      }
      setCardIndex(indexToPlay);
      setLoopPhase("listening");
      setRepeatCountdown(4);

      speakText(sentence.text, speed, () => {
        setLoopPhase("repeat");
        let secs = 4;
        setRepeatCountdown(secs);
        loopCountdownRef.current = window.setInterval(() => {
          secs -= 1;
          setRepeatCountdown(Math.max(0, secs));
        }, 1000);

        loopTimerRef.current = window.setTimeout(() => {
          if (loopCountdownRef.current !== null) {
            window.clearInterval(loopCountdownRef.current);
            loopCountdownRef.current = null;
          }
          const nextIdx = (indexToPlay + 1) % filteredSentences.length;
          runLoopStepRef.current(nextIdx);
        }, 4000);
      });
    },
    [filteredSentences, speakText, speed]
  );

  useEffect(() => {
    runLoopStepRef.current = runLoopStep;
  }, [runLoopStep]);

  const toggleHandsFreeLoop = () => {
    if (loopRunning) {
      stopLoopTimers();
      setLoopRunning(false);
      setLoopPhase("idle");
    } else {
      trackFirstInput();
      setLoopRunning(true);
      runLoopStep(safeIndex);
    }
  };

  const switchMode = (nextMode: Mode) => {
    stopLoopTimers();
    setLoopRunning(false);
    setLoopPhase("idle");
    setMode(nextMode);
    if (nextMode === "tablet") {
      startNewTabletMock();
    }
  };

  const startNewTabletMock = () => {
    trackFirstInput();
    const drawn = pickRandom(FORTY_FIVE_READING_SENTENCES, 3);
    setMockQueue(drawn);
    setMockStep(0);
    setMockResult("in_progress");
    setMockAttempts([]);
  };

  const handleMockDecision = (outcome: "clear" | "unsure") => {
    const active = mockQueue[mockStep];
    if (!active || mockResult !== "in_progress") return;
    const nextAttempts = [...mockAttempts, { sentence: active, outcome }];
    setMockAttempts(nextAttempts);

    if (outcome === "clear") {
      setMockResult("passed");
      trackPvuv("tool_success", { tool: "uscis-reading-sentences-2027", mode: "tablet_pass" });
    } else if (mockStep >= 2) {
      setMockResult("failed");
      trackPvuv("tool_success", { tool: "uscis-reading-sentences-2027", mode: "tablet_retest" });
    } else {
      setMockStep((prev) => prev + 1);
    }
  };

  const handlePrintPdf = () => {
    trackPvuv("tool_export", { tool: "uscis-reading-sentences-2027", format: "pdf_print" });
    const win = window.open("", "_blank", "width=900,height=780");
    if (!win) {
      window.print();
      return;
    }
    const groupedHtml = READING_TOPICS.map((topic) => {
      const items = FORTY_FIVE_READING_SENTENCES.filter((s) => s.topic === topic);
      return `
        <h3>${topic} (${items.length})</h3>
        <ol start="${items[0]?.number ?? 1}">
          ${items
            .map(
              (s) =>
                `<li><strong>${s.text}</strong>${
                  s.pronunciationNote ? ` <span class="note">— ${s.pronunciationNote}</span>` : ""
                }</li>`
            )
            .join("")}
        </ol>
      `;
    }).join("");

    const vocabHtml = OFFICIAL_READING_VOCAB_LIST.map(
      (cat) =>
        `<div class="vcat"><strong>${cat.category} (${cat.entries.length}):</strong> ${cat.entries.join(
          ", "
        )}</div>`
    ).join("");

    win.document.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>USCIS Reading Test Sentences (45 Drills + 64 Official Words) — PassCrisp</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0F172A; margin: 28px; line-height: 1.5; }
    h1 { font-size: 20px; margin: 0 0 6px; }
    .sub { font-size: 12px; color: #475569; margin: 0 0 18px; }
    h2 { font-size: 15px; border-bottom: 1px solid #CBD5E1; padding-bottom: 4px; margin: 20px 0 10px; }
    h3 { font-size: 13px; color: #1D4ED8; margin: 14px 0 6px; }
    ol { margin: 0 0 10px 20px; padding: 0; font-size: 13px; }
    li { margin-bottom: 5px; }
    .note { color: #64748B; font-size: 11px; font-weight: 400; }
    .vcat { font-size: 12px; margin-bottom: 6px; }
    .foot { margin-top: 20px; font-size: 11px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 8px; }
    @media print { body { margin: 14px; } }
  </style>
</head>
<body>
  <h1>USCIS Reading Test Sentences — 45 Original Practice Drills</h1>
  <p class="sub">100% built from the official USCIS rev. 08/08 Reading Vocabulary List (64 entries / 71 forms, 0 out-of-vocabulary words). Pass rule: read 1 of 3 sentences aloud clearly. Source: passcrisp.com</p>
  <h2>Part 1: 45 Practice Reading Questions (Read Aloud — Do Not Answer)</h2>
  ${groupedHtml}
  <h2>Part 2: Official USCIS Reading Vocabulary List (rev. 08/08 · 64 Entries)</h2>
  ${vocabHtml}
  <p class="foot">Independent study sheet from PassCrisp (not affiliated with USCIS). Verify current test updates at uscis.gov.</p>
  <script>window.onload = function(){ window.print(); };</script>
</body>
</html>`);
    win.document.close();
  };

  const renderInteractiveSentence = (sentence: ReadingSentenceItem, tabletStyle = false) => {
    const tokens = sentence.text.split(" ");
    return (
      <div
        data-ux-allow-rapid="true"
        className={`flex flex-wrap items-baseline gap-x-2 gap-y-2 leading-snug ${
          tabletStyle
            ? largeText
              ? "text-3xl sm:text-4xl"
              : "text-2xl sm:text-3xl"
            : largeText
              ? "text-3xl sm:text-4xl"
              : "text-xl sm:text-2xl"
        }`}
      >
        {tokens.map((tok, idx) => {
          const func = isFunctionWord(tok);
          const isSpeakingThis = activeWordIdx === idx;
          return (
            <button
              key={`${sentence.id}-${idx}`}
              type="button"
              onClick={() => handleTapWord(tok, idx)}
              title={`Tap to hear "${cleanWordForSpeech(tok)}"`}
              className={`rounded-lg px-1.5 py-0.5 text-left transition ${
                isSpeakingThis
                  ? "bg-amber-200 text-slate-950 ring-2 ring-amber-500"
                  : highlightContent && !tabletStyle
                    ? func
                      ? "font-normal text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      : "bg-blue-50/80 font-extrabold text-slate-950 underline decoration-blue-300 decoration-2 underline-offset-4 hover:bg-blue-100"
                    : "font-bold text-slate-950 hover:bg-slate-100"
              }`}
            >
              {tok}
            </button>
          );
        })}
      </div>
    );
  };

  const masteredPercent = Math.round(
    (masteredIds.length / FORTY_FIVE_READING_SENTENCES.length) * 100
  );

  return (
    <section
      aria-label="Interactive USCIS Reading Test Sentences Studio"
      className="ex-card overflow-hidden border-2 border-slate-200/90"
    >
      {/* Mode Switcher + PDF Export Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Practice modes">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "cards"}
            onClick={() => switchMode("cards")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition ${
              mode === "cards"
                ? "bg-[#0F172A] text-white shadow-sm"
                : "border border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            }`}
          >
            <Volume2 size={14} /> Reading Cards (45)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "handsfree"}
            onClick={() => switchMode("handsfree")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition ${
              mode === "handsfree"
                ? "bg-[#0F172A] text-white shadow-sm"
                : "border border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            }`}
          >
            <Headphones size={14} /> Hands-Free Loop
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "tablet"}
            onClick={() => switchMode("tablet")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition ${
              mode === "tablet"
                ? "bg-[#1D4ED8] text-white shadow-sm"
                : "border border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            }`}
          >
            <Tablet size={14} /> 1-of-3 Tablet Mock
          </button>
        </div>

        <button
          type="button"
          onClick={handlePrintPdf}
          data-ux-cta="print_45_reading_pdf"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
        >
          <Printer size={14} /> Print / Save 45-Sentence PDF
        </button>
      </div>

      {/* Audio & Assist Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2" data-ux-allow-rapid="true">
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
            Audio Speed:
          </span>
          <button
            type="button"
            onClick={() => setSpeed(1)}
            className={`rounded-md px-2.5 py-1 text-xs font-bold ${
              speed === 1
                ? "bg-[#1D4ED8] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            1.0× Normal
          </button>
          <button
            type="button"
            onClick={() => setSpeed(0.75)}
            className={`rounded-md px-2.5 py-1 text-xs font-bold ${
              speed === 0.75
                ? "bg-[#EA580C] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            0.75× Slow
          </button>

          {voices.length > 0 && (
            <label className="ml-1 inline-flex items-center gap-1.5 text-xs text-slate-600">
              <span className="sr-only">Voice</span>
              <select
                value={selectedVoiceUri}
                onChange={(e) => setSelectedVoiceUri(e.target.value)}
                aria-label="Select English voice"
                className="max-w-[170px] rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700"
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2" data-ux-allow-rapid="true">
          {mode !== "tablet" && (
            <button
              type="button"
              onClick={() => setHighlightContent((prev) => !prev)}
              aria-pressed={highlightContent}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-bold transition ${
                highlightContent
                  ? "border-blue-300 bg-blue-50 text-[#1D4ED8]"
                  : "border-slate-300 bg-white text-slate-600"
              }`}
            >
              <Highlighter size={13} /> Highlight Content Words
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowTips((prev) => !prev)}
            aria-pressed={showTips}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-bold transition ${
              showTips
                ? "border-amber-300 bg-amber-50 text-amber-800"
                : "border-slate-300 bg-white text-slate-600"
            }`}
          >
            <Sparkles size={13} /> Pronunciation Tips
          </button>
          <button
            type="button"
            onClick={() => setLargeText((prev) => !prev)}
            aria-pressed={largeText}
            className={`rounded-md border px-2.5 py-1 text-xs font-bold transition ${
              largeText
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-300 bg-white text-slate-700"
            }`}
          >
            Large Text (A+)
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      {mode !== "tablet" ? (
        <div className="p-4 sm:p-6">
          {/* Topic & Trap Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" data-ux-allow-rapid="true">
              <button
                type="button"
                onClick={() => {
                  setTopicFilter("ALL");
                  setCardIndex(0);
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  topicFilter === "ALL"
                    ? "bg-[#0F172A] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                All 45
              </button>
              <button
                type="button"
                onClick={() => {
                  setTopicFilter("TRAPS");
                  setCardIndex(0);
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  topicFilter === "TRAPS"
                    ? "bg-[#EA580C] text-white"
                    : "bg-amber-50 text-amber-900 hover:bg-amber-100"
                }`}
              >
                Pronunciation Traps Only
              </button>
              {READING_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => {
                    setTopicFilter(topic);
                    setCardIndex(0);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    topicFilter === topic
                      ? "bg-[#1D4ED8] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-600">
              <input
                type="checkbox"
                checked={unmasteredOnly}
                onChange={(e) => {
                  setUnmasteredOnly(e.target.checked);
                  setCardIndex(0);
                }}
                className="rounded border-slate-300"
              />
              Unmastered only
            </label>
          </div>

          {/* Active Reading Card */}
          <div className="mt-5 rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono font-bold text-slate-700">
                  Card {safeIndex + 1} / {filteredSentences.length} (#{currentCard.number})
                </span>
                <span className="font-bold text-[#1D4ED8]">{currentCard.topic}</span>
              </div>
              <div data-ux-ignore-dead="true" className="text-xs font-semibold text-slate-500">
                {masteredIds.includes(currentCard.id) ? (
                  <span className="text-emerald-700">● Mastered</span>
                ) : needsWorkIds.includes(currentCard.id) ? (
                  <span className="text-amber-700">● Needs Practice</span>
                ) : (
                  <span>Tap any word to hear it alone</span>
                )}
              </div>
            </div>

            {/* Sentence Display with Tap-Any-Word & Content-Word Highlighting */}
            <div className="mt-6 min-h-[76px]">
              {renderInteractiveSentence(currentCard, false)}
            </div>

            {highlightContent && (
              <p data-ux-ignore-dead="true" className="mt-3 text-xs text-slate-500">
                <strong className="text-slate-800">Highlighted words</strong> are meaning-carrying
                content words (say every one clearly). Muted short words (<em>a, the, of, in</em>)
                are function words.
              </p>
            )}

            {showTips && currentCard.pronunciationNote && (
              <div
                data-ux-ignore-dead="true"
                className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950"
              >
                <strong>Pronunciation tip:</strong> {currentCard.pronunciationNote}
              </div>
            )}

            {speechStatus && (
              <p data-ux-ignore-dead="true" className="mt-3 text-xs font-semibold text-rose-700">
                {speechStatus}
              </p>
            )}

            {/* Primary Audio & Mastery Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <div className="flex flex-wrap items-center gap-2" data-ux-allow-rapid="true">
                {mode === "handsfree" ? (
                  <button
                    type="button"
                    onClick={toggleHandsFreeLoop}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold text-white shadow-sm ${
                      loopRunning
                        ? "bg-rose-600 hover:bg-rose-700"
                        : "bg-[#1D4ED8] hover:bg-blue-800"
                    }`}
                  >
                    {loopRunning ? <Pause size={16} /> : <Play size={16} />}
                    {loopRunning ? "Stop Shadowing Loop" : "Start Hands-Free Loop"}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => speakText(currentCard.text, speed)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-blue-800"
                    >
                      <Volume2 size={16} /> Listen ({speed === 0.75 ? "0.75× Slow" : "1.0×"})
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(currentCard.text, 0.75)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-extrabold text-slate-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                    >
                      <RotateCcw size={14} /> Repeat Slowly
                    </button>
                  </>
                )}

                {mode === "handsfree" && loopRunning && (
                  <span
                    data-ux-ignore-dead="true"
                    className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#1D4ED8]"
                  >
                    {loopPhase === "listening"
                      ? "Listening..."
                      : `Read aloud now (${repeatCountdown}s)...`}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2" data-ux-allow-rapid="true">
                <button
                  type="button"
                  onClick={() => markSentence(currentCard.id, "needs_work")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-amber-900 hover:bg-amber-100"
                >
                  <XCircle size={14} /> Needs Practice
                </button>
                <button
                  type="button"
                  onClick={() => {
                    markSentence(currentCard.id, "mastered");
                    if (safeIndex < filteredSentences.length - 1) {
                      setCardIndex((prev) => prev + 1);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 size={14} /> Mastered
                </button>
              </div>
            </div>

            {mode === "handsfree" && (
              <p data-ux-ignore-dead="true" className="mt-3 text-xs text-slate-500">
                Hands-Free Loop plays one sentence, pauses 4 seconds for you to read aloud, then
                advances automatically. On some mobile browsers, keep the screen awake while
                playing.
              </p>
            )}
          </div>

          {/* Card Navigation + Local Progress Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2" data-ux-allow-rapid="true">
              <button
                type="button"
                onClick={() =>
                  setCardIndex((prev) =>
                    prev > 0 ? prev - 1 : Math.max(0, filteredSentences.length - 1)
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8]"
              >
                <ChevronLeft size={14} /> Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setCardIndex((prev) => (prev + 1) % Math.max(1, filteredSentences.length))
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8]"
              >
                Next <ChevronRight size={14} />
              </button>
            </div>

            <div data-ux-ignore-dead="true" className="flex flex-1 items-center justify-end gap-3">
              <div className="h-2 w-36 overflow-hidden rounded-full bg-slate-200 sm:w-48">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all"
                  style={{ width: `${masteredPercent}%` }}
                />
              </div>
              <span className="text-xs font-bold text-slate-600">
                {masteredIds.length} / {FORTY_FIVE_READING_SENTENCES.length} Mastered (Saved
                Locally)
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* 1-of-3 Tablet Exam Mock Workspace */
        <div className="p-4 sm:p-6">
          <div className="mx-auto max-w-2xl rounded-3xl border-[6px] border-slate-800 bg-white p-6 shadow-md sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs">
              <span className="font-mono font-bold uppercase tracking-wide text-slate-500">
                USCIS Tablet Reading Self-Check · Sentence {Math.min(mockStep + 1, 3)} of 3
              </span>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-bold text-[#1D4ED8]">
                Pass 1 of 3 to Stop
              </span>
            </div>

            {mockResult === "in_progress" ? (
              <>
                <p data-ux-ignore-dead="true" className="mt-4 text-xs text-slate-500">
                  Read this sentence aloud clearly—do <strong>not</strong> answer the question. Tap
                  any word only if you need to check pronunciation after reading.
                </p>

                <div className="my-8 rounded-2xl border border-slate-200 bg-slate-50/70 px-5 py-8">
                  {renderInteractiveSentence(mockQueue[mockStep], true)}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => speakText(mockQueue[mockStep].text, speed)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-extrabold text-slate-700 hover:border-[#1D4ED8]"
                  >
                    <Volume2 size={14} /> Check Pronunciation ({speed === 0.75 ? "0.75×" : "1.0×"})
                  </button>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleMockDecision("unsure")}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-extrabold text-rose-800 hover:bg-rose-100"
                    >
                      <XCircle size={15} /> Unsure / Next Sentence
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMockDecision("clear")}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 size={15} /> Read Clearly (Pass)
                    </button>
                  </div>
                </div>
              </>
            ) : mockResult === "passed" ? (
              <div data-ux-ignore-dead="true" className="my-6 space-y-4">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                  <p className="text-base font-extrabold text-emerald-900">
                    Passed on Sentence {mockAttempts.length} of 3 — Official Stopping Rule Triggered
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-emerald-800">
                    Under USCIS Policy Manual Vol. 12, Part E, Ch. 2, the officer stops the reading
                    test immediately once you read 1 sentence aloud clearly. (Self-check drill only;
                    final scoring rests with the USCIS officer.)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewTabletMock}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                >
                  <RotateCcw size={14} /> Run Another 3-Sentence Tablet Mock
                </button>
              </div>
            ) : (
              <div data-ux-ignore-dead="true" className="my-6 space-y-4">
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <p className="text-base font-extrabold text-amber-950">
                    0 of 3 Cleared — Review These 3 Sentences
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-amber-900">
                    At a real interview, missing all 3 reading sentences triggers one automatic
                    retest 60–90 days later (8 CFR 312.5(a)) covering only the reading portion.
                    Replay each sentence slowly below before trying again:
                  </p>
                  <ul className="mt-3 space-y-2 text-xs font-bold text-slate-900">
                    {mockQueue.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-2">
                        <span>{item.text}</span>
                        <button
                          type="button"
                          onClick={() => speakText(item.text, 0.75)}
                          className="rounded-md bg-white px-2 py-1 text-[11px] font-bold text-[#1D4ED8] ring-1 ring-slate-200"
                        >
                          0.75× Play
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={startNewTabletMock}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                >
                  <RotateCcw size={14} /> Try a Fresh 3-Sentence Mock
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

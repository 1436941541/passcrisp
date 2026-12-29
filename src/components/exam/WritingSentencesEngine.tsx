"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  List,
  PenTool,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  Undo2,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  FIFTY_WRITING_SENTENCES,
  OFFICIAL_WRITING_VOCAB_LIST,
  WRITING_TOPICS,
  type WritingSentenceItem,
  type WritingTopic,
} from "@/data/uscisWritingSentences";
import {
  gradeWritingAttempt,
  type GradeResult,
  type GradingMode,
} from "@/lib/uscisGrader";

type Mode = "dictation" | "exam" | "browse";
type InputMethod = "type" | "draw";

interface StrokePoint {
  x: number;
  y: number;
}

const STORAGE_KEY = "passcrisp:uscis-writing-50-mastery:v1";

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

interface TabletPadProps {
  strokes: StrokePoint[][];
  setStrokes: React.Dispatch<React.SetStateAction<StrokePoint[][]>>;
  onStrokeComplete?: () => void;
}

function TabletHandwritingPad({ strokes, setStrokes, onStrokeComplete }: TabletPadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const currentStrokeRef = useRef<StrokePoint[]>([]);

  const redraw = useCallback((allStrokes: StrokePoint[][]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(300, Math.round(rect.width * dpr));
    const targetH = Math.round(180 * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, 180);

    // Subtle ruled guide lines mimicking the USCIS digital tablet box
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 1;
    [56, 108, 152].forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(12, y);
      ctx.lineTo(rect.width - 12, y);
      ctx.stroke();
    });

    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const stroke of allStrokes) {
      if (stroke.length === 0) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    redraw(strokes);
  }, [strokes, redraw]);

  useEffect(() => {
    const onResize = () => redraw(strokes);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [strokes, redraw]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    currentStrokeRef.current = [pt];
    setStrokes((prev) => [...prev, [pt]]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const pt = getPoint(e);
    currentStrokeRef.current = [...currentStrokeRef.current, pt];
    const latest = currentStrokeRef.current;
    setStrokes((prev) => {
      const next = [...prev];
      next[next.length - 1] = latest;
      return next;
    });
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    onStrokeComplete?.();
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
          <PenTool size={13} className="text-[#1D4ED8]" />
          On-Screen Tablet Handwriting Pad (Stylus, Finger, or Mouse · Self-Check)
        </span>
        <div className="flex items-center gap-1.5" data-ux-allow-rapid="true">
          <button
            type="button"
            onClick={() => setStrokes((prev) => prev.slice(0, -1))}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-slate-400 disabled:opacity-40"
          >
            <Undo2 size={12} /> Undo
          </button>
          <button
            type="button"
            onClick={() => setStrokes([])}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700 disabled:opacity-40"
          >
            <Trash2 size={12} /> Clear Pad
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: "none" }}
        aria-label="Digital tablet handwriting practice pad"
        className="h-[180px] w-full cursor-crosshair rounded-xl border-2 border-dashed border-slate-300 bg-white shadow-inner"
      />
      <p className="text-[11px] text-slate-500">
        No handwriting OCR auto-grading — practice spacing letters cleanly with a stylus or finger,
        then click <strong>Reveal Model Sentence</strong> to self-check.
      </p>
    </div>
  );
}

export default function WritingSentencesEngine() {
  const [mode, setMode] = useState<Mode>("dictation");
  const [inputMethod, setInputMethod] = useState<InputMethod>("type");
  const [gradingMode, setGradingMode] = useState<GradingMode>("forgiving");
  const [noPeek, setNoPeek] = useState(true);
  const [topicFilter, setTopicFilter] = useState<"All" | WritingTopic>("All");
  const [trapsOnly, setTrapsOnly] = useState(false);

  // Audio controls
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>("");
  const [audioHint, setAudioHint] = useState<string>("");

  // Dictation state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [revealedModel, setRevealedModel] = useState(false);
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);

  // Local mastery persistence
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  // 1-of-3 Writing Exam Mock state
  const [examPool, setExamPool] = useState<WritingSentenceItem[]>(() =>
    FIFTY_WRITING_SENTENCES.slice(0, 3)
  );
  const [examAttempt, setExamAttempt] = useState(0);
  const [examDone, setExamDone] = useState(false);
  const [examPassed, setExamPassed] = useState<boolean | null>(null);
  const [examMissed, setExamMissed] = useState<string[]>([]);

  const hasTrackedInputRef = useRef(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setMasteredIds(parsed);
        }
      } catch {
        // ignore storage errors
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const markMastered = useCallback((id: string) => {
    setMasteredIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      const list = window.speechSynthesis
        .getVoices()
        .filter((v) => v.lang.toLowerCase().startsWith("en"));
      setVoices(list);
      if (list.length > 0 && !selectedVoiceURI) {
        const us = list.find((v) => v.lang.toLowerCase() === "en-us") || list[0];
        setSelectedVoiceURI(us.voiceURI);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [selectedVoiceURI]);

  const speakText = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setAudioHint(
          "Browser speech audio is unavailable on this device. Reveal the sentence to practice."
        );
        return;
      }
      setAudioHint("");
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = speechRate;
      const chosen = voices.find((v) => v.voiceURI === selectedVoiceURI);
      if (chosen) utter.voice = chosen;
      window.speechSynthesis.speak(utter);
      if (!hasTrackedInputRef.current) {
        hasTrackedInputRef.current = true;
        trackPvuv("tool_input", { tool: "uscis-writing-sentences-50" });
      }
    },
    [speechRate, voices, selectedVoiceURI]
  );

  const filteredPool = useMemo(() => {
    return FIFTY_WRITING_SENTENCES.filter((s) => {
      if (topicFilter !== "All" && s.topic !== topicFilter) return false;
      if (trapsOnly && s.trickyWords.length === 0) return false;
      return true;
    });
  }, [topicFilter, trapsOnly]);

  const activePool = filteredPool.length > 0 ? filteredPool : FIFTY_WRITING_SENTENCES;
  const currentSentence = activePool[currentIdx % activePool.length];
  const activeExamSentence = examPool[examAttempt] || examPool[0];

  const resetInput = () => {
    setTypedAnswer("");
    setGradeResult(null);
    setRevealedModel(false);
    setStrokes([]);
  };

  const startFreshExam = () => {
    setExamPool(pickRandom(FIFTY_WRITING_SENTENCES, 3));
    setExamAttempt(0);
    setExamDone(false);
    setExamPassed(null);
    setExamMissed([]);
    resetInput();
    trackPvuv("tool_input", { tool: "uscis-writing-sentences-50" });
  };

  const handleCheckAnswer = (expectedText: string, itemId: string, isExam: boolean) => {
    if (!hasTrackedInputRef.current) {
      hasTrackedInputRef.current = true;
      trackPvuv("tool_input", { tool: "uscis-writing-sentences-50" });
    }
    const res = gradeWritingAttempt(typedAnswer, expectedText, gradingMode);
    setGradeResult(res);
    setRevealedModel(true);
    if (res.passed) {
      markMastered(itemId);
      trackPvuv("tool_success", { tool: "uscis-writing-sentences-50" });
      if (isExam) {
        setExamPassed(true);
        setExamDone(true);
      }
    } else if (isExam) {
      setExamMissed((prev) => [...prev, expectedText]);
    }
  };

  const handleExamAdvance = () => {
    if (examAttempt >= 2) {
      setExamPassed(false);
      setExamDone(true);
    } else {
      setExamAttempt((prev) => prev + 1);
      resetInput();
    }
  };

  const handleExamSelfMark = (passed: boolean) => {
    if (passed) {
      markMastered(activeExamSentence.id);
      setExamPassed(true);
      setExamDone(true);
      trackPvuv("tool_success", { tool: "uscis-writing-sentences-50" });
    } else {
      setExamMissed((prev) => [...prev, activeExamSentence.text]);
      handleExamAdvance();
    }
  };

  const loadSentenceInDictation = (sentence: WritingSentenceItem) => {
    setTopicFilter("All");
    setTrapsOnly(false);
    const idx = FIFTY_WRITING_SENTENCES.findIndex((s) => s.id === sentence.id);
    setCurrentIdx(idx >= 0 ? idx : 0);
    setMode("dictation");
    resetInput();
    speakText(sentence.text);
  };

  const handlePrintPdf = () => {
    trackPvuv("tool_export", { tool: "uscis-writing-sentences-50", format: "print-pdf" });
    const win = window.open("", "_blank", "width=920,height=1040");
    if (!win) {
      window.print();
      return;
    }
    const vocabHtml = OFFICIAL_WRITING_VOCAB_LIST.map(
      (c) =>
        `<div class="cat"><h4>${c.category} (${c.entries.length})</h4><p>${c.entries.join(", ")}</p></div>`
    ).join("");
    const sentencesHtml = FIFTY_WRITING_SENTENCES.map(
      (s) =>
        `<li><strong>${s.number}.</strong> ${s.text} <span class="tag">[${s.topic}]</span><div class="line"></div></li>`
    ).join("");

    win.document.write(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>50 USCIS Writing Test Sentences & Official rev. 08/08 Vocabulary PDF · PassCrisp</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0f172a; max-width: 820px; margin: 24px auto; padding: 0 20px; line-height: 1.45; }
  h1 { font-size: 20px; margin: 0 0 4px; }
  .sub { font-size: 12px; color: #475569; margin-bottom: 14px; }
  h2 { font-size: 15px; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin: 18px 0 10px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .cat { border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 10px; break-inside: avoid; }
  .cat h4 { margin: 0 0 4px; font-size: 11px; text-transform: uppercase; color: #1d4ed8; }
  .cat p { margin: 0; font-size: 12px; }
  ol { padding-left: 18px; }
  li { margin-bottom: 10px; font-size: 13px; break-inside: avoid; }
  .tag { font-size: 10px; color: #64748b; }
  .line { border-bottom: 1px dashed #94a3b8; height: 22px; margin-top: 4px; }
  .note { background: #f8fafc; border: 1px solid #cbd5e1; padding: 8px 12px; font-size: 11px; border-radius: 6px; margin-bottom: 14px; }
  @media print { .no-print { display: none; } }
</style>
</head>
<body>
  <div class="no-print" style="margin-bottom:14px;padding:10px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:6px;font-size:12px;">
    <strong>Tip:</strong> Set Destination to <strong>Save as PDF</strong> in your browser print dialog for a clean, watermark-free worksheet.
    <button onclick="window.print()" style="margin-left:10px;padding:4px 10px;font-weight:700;cursor:pointer;">Print / Save as PDF</button>
  </div>
  <h1>50 USCIS Writing Test Sentences + Official rev. 08/08 Vocabulary (75 Entries)</h1>
  <div class="sub">100% official rev. 08/08 writing vocabulary · 0 out-of-vocabulary words · PassCrisp.com · Verified Dec 29, 2026</div>
  <div class="note"><strong>Official Pass Rule:</strong> Write 1 of up to 3 dictated sentences clearly enough for the officer to understand. Minor spelling, capitalization, or punctuation errors are tolerated; numbers (50/fifty, 100/one hundred) are interchangeable; unapproved abbreviations (U.S., Pres., Feb.) fail.</div>
  <h2>1. Official USCIS Writing Vocabulary List (75 Entries · rev. 08/08)</h2>
  <div class="grid">${vocabHtml}</div>
  <h2>2. All 50 Original Writing Practice Sentences (Copy &amp; Dictation Lines)</h2>
  <ol>${sentencesHtml}</ol>
</body>
</html>`);
    win.document.close();
    win.focus();
  };

  return (
    <section
      aria-label="USCIS Writing Test Sentences Dictation Studio"
      className="ex-card overflow-hidden"
    >
      {/* Top Bar: Mode Switcher + Print PDF */}
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Writing practice modes">
            {(
              [
                ["dictation", "Dictation Practice"],
                ["exam", "1-of-3 Exam Mock"],
                ["browse", "Browse 50 Sentences"],
              ] as [Mode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => {
                  setMode(m);
                  resetInput();
                  if (m === "exam" && examDone) startFreshExam();
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-extrabold transition ${
                  mode === m
                    ? "bg-[#0F172A] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                }`}
              >
                {m === "browse" && <List size={12} className="mr-1 inline" />}
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              data-ux-ignore-dead="true"
              className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800"
            >
              Mastered: {masteredIds.length}/50
            </span>
            <button
              type="button"
              onClick={handlePrintPdf}
              data-ux-cta="print-50-sentences-pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <Printer size={13} /> Print / Save 50-Sentence PDF
            </button>
          </div>
        </div>

        {/* Audio, Grading & Input Controls */}
        <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-3 text-xs">
          <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setSpeechRate(1.0)}
              className={`rounded-md px-2.5 py-1 font-bold ${
                speechRate === 1.0
                  ? "bg-[#1D4ED8] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              1.0× Normal
            </button>
            <button
              type="button"
              onClick={() => setSpeechRate(0.8)}
              className={`rounded-md px-2.5 py-1 font-bold ${
                speechRate === 0.8
                  ? "bg-[#1D4ED8] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              0.8× Slow
            </button>
          </div>

          {voices.length > 1 && (
            <label className="inline-flex items-center gap-1.5 text-slate-600">
              <span className="font-semibold">Voice:</span>
              <select
                value={selectedVoiceURI}
                onChange={(e) => setSelectedVoiceURI(e.target.value)}
                aria-label="Select officer audio voice"
                className="max-w-[180px] rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-800"
              >
                {voices.slice(0, 10).map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>
          )}

          {mode !== "browse" && (
            <>
              <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setGradingMode("forgiving")}
                  className={`rounded-md px-2.5 py-1 font-bold ${
                    gradingMode === "forgiving"
                      ? "bg-emerald-700 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  USCIS-Style Forgiving
                </button>
                <button
                  type="button"
                  onClick={() => setGradingMode("strict")}
                  className={`rounded-md px-2.5 py-1 font-bold ${
                    gradingMode === "strict"
                      ? "bg-slate-800 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Strict Spelling
                </button>
              </div>

              <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setInputMethod("type")}
                  className={`rounded-md px-2.5 py-1 font-bold ${
                    inputMethod === "type"
                      ? "bg-[#EA580C] text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Type Answer
                </button>
                <button
                  type="button"
                  onClick={() => setInputMethod("draw")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-bold ${
                    inputMethod === "draw"
                      ? "bg-[#EA580C] text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <PenTool size={12} /> Draw on Tablet
                </button>
              </div>
            </>
          )}
        </div>
        {audioHint && <p className="mt-2 text-xs font-medium text-amber-800">{audioHint}</p>}
      </div>

      {/* Main Workspace */}
      <div className="p-5 sm:p-7">
        {/* MODE 1: DICTATION PRACTICE */}
        {mode === "dictation" && (
          <div className="space-y-5">
            {/* Topic & Spelling Traps Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-[#1D4ED8]">
                  Sentence #{currentSentence.number} ({(currentIdx % activePool.length) + 1} /{" "}
                  {activePool.length})
                </span>
                <select
                  value={topicFilter}
                  onChange={(e) => {
                    setTopicFilter(e.target.value as "All" | WritingTopic);
                    setCurrentIdx(0);
                    resetInput();
                  }}
                  aria-label="Filter writing sentences by topic"
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                >
                  <option value="All">All 6 Topics (50)</option>
                  {WRITING_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {currentSentence.trickyWords.length > 0 && (
                  <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                    Traps: {currentSentence.trickyWords.join(", ")}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTrapsOnly((prev) => !prev);
                    setCurrentIdx(0);
                    resetInput();
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold ${
                    trapsOnly
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <Sparkles size={12} /> Spelling Traps Only
                </button>
                <button
                  type="button"
                  onClick={() => setNoPeek((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:border-slate-300"
                >
                  {noPeek ? <EyeOff size={12} /> : <Eye size={12} />}
                  {noPeek ? "No Peek: ON" : "No Peek: OFF"}
                </button>
              </div>
            </div>

            {/* Officer Audio Box */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => speakText(currentSentence.text)}
                  data-ux-cta="play-writing-audio"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-blue-800"
                >
                  <Volume2 size={16} /> Play Dictation Audio
                </button>
                <button
                  type="button"
                  onClick={() => speakText(currentSentence.text)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <RotateCcw size={13} /> Ask Officer to Repeat (No Penalty)
                </button>
              </div>

              <div className="mt-4" data-ux-ignore-dead="true">
                {!noPeek || revealedModel ? (
                  <div>
                    <p className="font-display text-lg font-bold text-fg">
                      Model Sentence: &ldquo;{currentSentence.text}&rdquo;
                    </p>
                    {currentSentence.spellingNote && (
                      <p className="mt-1 text-xs font-medium text-slate-600">
                        Tip: {currentSentence.spellingNote}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs font-medium text-slate-500">
                    Sentence hidden (No Peek). Listen carefully and write the complete sentence
                    below—you can replay as many times as needed.
                  </p>
                )}
              </div>
            </div>

            {/* Type OR Draw Workspace */}
            {inputMethod === "type" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleCheckAnswer(currentSentence.text, currentSentence.id, false);
                }}
                className="space-y-3"
              >
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  Type What You Hear (
                  {gradingMode === "forgiving"
                    ? "USCIS-Style Forgiving Mode"
                    : "Strict Spelling Mode"}
                  )
                </label>
                <input
                  type="text"
                  value={typedAnswer}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  placeholder="Type the dictated sentence here..."
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="submit"
                    className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                  >
                    Check Sentence
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealedModel(true)}
                    className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-slate-400"
                  >
                    Reveal Model Sentence
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentIdx((prev) => (prev + 1) % activePool.length);
                      resetInput();
                    }}
                    className="ml-auto rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    Next Sentence →
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                <TabletHandwritingPad
                  strokes={strokes}
                  setStrokes={setStrokes}
                  onStrokeComplete={() => {
                    if (!hasTrackedInputRef.current) {
                      hasTrackedInputRef.current = true;
                      trackPvuv("tool_input", { tool: "uscis-writing-sentences-50" });
                    }
                  }}
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setRevealedModel(true);
                      trackPvuv("tool_success", { tool: "uscis-writing-sentences-50" });
                    }}
                    className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                  >
                    Reveal Model Sentence
                  </button>
                  {revealedModel && (
                    <button
                      type="button"
                      onClick={() => {
                        markMastered(currentSentence.id);
                        setCurrentIdx((prev) => (prev + 1) % activePool.length);
                        resetInput();
                      }}
                      className="rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-800"
                    >
                      Mark Mastered &amp; Next →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentIdx((prev) => (prev + 1) % activePool.length);
                      resetInput();
                    }}
                    className="ml-auto rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    Skip / Next →
                  </button>
                </div>
              </div>
            )}

            {/* Grading Feedback Banner */}
            {gradeResult && (
              <div
                data-ux-ignore-dead="true"
                className={`rounded-xl border p-4 text-sm ${
                  gradeResult.passed
                    ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                    : "border-rose-200 bg-rose-50 text-rose-950"
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold">
                  {gradeResult.passed ? (
                    <CheckCircle2 size={16} className="text-emerald-700" />
                  ) : (
                    <XCircle size={16} className="text-rose-700" />
                  )}
                  {gradeResult.headline}
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                  {gradeResult.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* MODE 2: 1-OF-3 WRITING EXAM MOCK */}
        {mode === "exam" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="rounded-md bg-orange-50 px-2.5 py-1 text-xs font-extrabold text-[#EA580C]">
                  Official 1-of-3 Writing Cutoff Simulation
                </span>
                <p className="mt-1 text-xs text-slate-600">
                  Write <strong>1 of up to 3</strong> dictated sentences correctly to pass
                  immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={startFreshExam}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <RotateCcw size={12} /> New 3-Sentence Draw
              </button>
            </div>

            {examDone ? (
              <div
                data-ux-ignore-dead="true"
                className={`rounded-2xl border p-6 ${
                  examPassed
                    ? "border-emerald-200 bg-emerald-50/70"
                    : "border-rose-200 bg-rose-50/70"
                }`}
              >
                <h3 className="font-display text-xl font-bold text-fg">
                  {examPassed
                    ? `Passed on Attempt ${examAttempt + 1} of 3!`
                    : "Did Not Pass — All 3 Writing Attempts Used"}
                </h3>
                <p className="mt-1 text-xs text-slate-700">
                  {examPassed
                    ? "Under USCIS Policy Manual rules, the writing test stops immediately once you write 1 sentence clearly enough to understand."
                    : "In a real interview, missing all 3 writing sentences triggers one automatic retest 60–90 days later covering only the failed portion."}
                </p>
                {examMissed.length > 0 && (
                  <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-xs">
                    <p className="font-bold text-slate-800">Sentences to Review:</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-600">
                      {examMissed.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <button
                  type="button"
                  onClick={startFreshExam}
                  className="mt-4 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                >
                  Run Another 1-of-3 Mock →
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1">
                    Attempt {examAttempt + 1} of 3
                  </span>
                  <span className="text-slate-500">Topic: {activeExamSentence.topic}</span>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => speakText(activeExamSentence.text)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-blue-800"
                    >
                      <Volume2 size={16} /> Play Officer Dictation
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(activeExamSentence.text)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8]"
                    >
                      <RotateCcw size={13} /> Ask Officer to Repeat (No Penalty)
                    </button>
                  </div>
                  {revealedModel && (
                    <p className="mt-3 font-display text-base font-bold text-fg">
                      Model Sentence: &ldquo;{activeExamSentence.text}&rdquo;
                    </p>
                  )}
                </div>

                {inputMethod === "type" ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleCheckAnswer(activeExamSentence.text, activeExamSentence.id, true);
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      value={typedAnswer}
                      onChange={(e) => setTypedAnswer(e.target.value)}
                      placeholder="Type the dictated sentence..."
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="submit"
                        className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                      >
                        Submit Attempt {examAttempt + 1}
                      </button>
                      {gradeResult && !gradeResult.passed && (
                        <button
                          type="button"
                          onClick={handleExamAdvance}
                          className="rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-orange-700"
                        >
                          {examAttempt >= 2 ? "See Final Result →" : `Try Sentence ${examAttempt + 2} of 3 →`}
                        </button>
                      )}
                    </div>
                  </form>
                ) : (
                  <div className="space-y-3">
                    <TabletHandwritingPad strokes={strokes} setStrokes={setStrokes} />
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setRevealedModel(true)}
                        className="rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                      >
                        Reveal Model Sentence
                      </button>
                      {revealedModel && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleExamSelfMark(true)}
                            className="rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-800"
                          >
                            Clear &amp; Correct (Pass)
                          </button>
                          <button
                            type="button"
                            onClick={() => handleExamSelfMark(false)}
                            className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-extrabold text-rose-800 hover:bg-rose-100"
                          >
                            Missed / Unclear (Next Attempt)
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {gradeResult && !gradeResult.passed && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-950">
                    <p className="font-extrabold">{gradeResult.headline}</p>
                    <ul className="mt-1 list-disc pl-5">
                      {gradeResult.reasons.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* MODE 3: INTERACTIVE BROWSE ALL 50 */}
        {mode === "browse" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setTopicFilter("All")}
                  className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                    topicFilter === "All"
                      ? "bg-[#0F172A] text-white"
                      : "border border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  All (50)
                </button>
                {WRITING_TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopicFilter(t)}
                    className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                      topicFilter === t
                        ? "bg-[#1D4ED8] text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-[#1D4ED8]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setTrapsOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-bold ${
                  trapsOnly
                    ? "border-amber-400 bg-amber-50 text-amber-900"
                    : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                <Sparkles size={12} /> Traps Only
              </button>
            </div>

            <div className="grid gap-2.5 md:grid-cols-2">
              {activePool.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[11px] font-bold text-slate-500">
                        #{item.number}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase text-[#1D4ED8]">
                        {item.topic}
                      </span>
                      {masteredIds.includes(item.id) && (
                        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                          Mastered
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-bold text-fg">{item.text}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => speakText(item.text)}
                      aria-label={`Listen to sentence ${item.number}`}
                      className="rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                    >
                      <Volume2 size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => loadSentenceInDictation(item)}
                      className="rounded-lg bg-[#0F172A] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#1D4ED8]"
                    >
                      Drill
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

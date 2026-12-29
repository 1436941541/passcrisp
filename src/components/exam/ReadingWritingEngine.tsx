"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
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
  READING_SENTENCES,
  READING_VOCAB_CATEGORIES,
  SAMPLE_QA_PAIRS,
  TRICKY_NINE_WORDS,
  WRITING_SENTENCES,
  WRITING_VOCAB_CATEGORIES,
  type ReadingSentence,
  type WritingSentence,
} from "@/data/uscisReadingWriting";
import {
  gradeWritingAttempt,
  type GradeResult,
  type GradingMode,
} from "@/lib/uscisGrader";

type Mode = "exam" | "reading" | "writing" | "paired";
type InputMethod = "type" | "draw";
type ExamStage = "reading" | "writing" | "done";

interface StrokePoint {
  x: number;
  y: number;
}

const STORAGE_KEY = "passcrisp:uscis-rw-mastery:v1";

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

    // Subtle USCIS tablet ruled guide lines
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 1;
    [56, 108, 152].forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(12, y);
      ctx.lineTo(rect.width - 12, y);
      ctx.stroke();
    });

    // Draw strokes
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
          On-Screen Handwriting Practice Pad (Stylus, Finger, or Mouse · Self-Check)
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
        No handwriting OCR auto-grading — write clearly with spaces between words, then click{" "}
        <strong>Reveal Model Sentence</strong> to self-check your spelling and legibility.
      </p>
    </div>
  );
}

export default function ReadingWritingEngine() {
  const [mode, setMode] = useState<Mode>("writing");
  const [inputMethod, setInputMethod] = useState<InputMethod>("type");
  const [gradingMode, setGradingMode] = useState<GradingMode>("forgiving");
  const [noPeek, setNoPeek] = useState(true);
  const [trickyOnly, setTrickyOnly] = useState(false);

  // Audio controls
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>("");
  const [audioHint, setAudioHint] = useState<string>("");

  // Drill indices & inputs
  const [readIdx, setReadIdx] = useState(0);
  const [writeIdx, setWriteIdx] = useState(0);
  const [pairIdx, setPairIdx] = useState(0);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [revealedModel, setRevealedModel] = useState(false);
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);

  // Local mastery persistence
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [showVocabDrawer, setShowVocabDrawer] = useState(false);
  const [vocabTab, setVocabTab] = useState<"reading" | "writing">("writing");

  // 1-of-3 Exam Simulation state
  const [examReadingPool, setExamReadingPool] = useState<ReadingSentence[]>(() =>
    READING_SENTENCES.slice(0, 3)
  );
  const [examWritingPool, setExamWritingPool] = useState<WritingSentence[]>(() =>
    WRITING_SENTENCES.slice(0, 3)
  );
  const [examStage, setExamStage] = useState<ExamStage>("reading");
  const [examReadAttempt, setExamReadAttempt] = useState(0);
  const [examWriteAttempt, setExamWriteAttempt] = useState(0);
  const [examReadPassed, setExamReadPassed] = useState<boolean | null>(null);
  const [examWritePassed, setExamWritePassed] = useState<boolean | null>(null);
  const [examMissedNotes, setExamMissedNotes] = useState<string[]>([]);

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
        setAudioHint("Browser speech audio is unavailable on this device. Reveal the sentence to practice.");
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
        trackPvuv("tool_input", { tool: "uscis-reading-writing" });
      }
    },
    [speechRate, voices, selectedVoiceURI]
  );

  const filteredWritingPool = useMemo(() => {
    if (!trickyOnly) return WRITING_SENTENCES;
    return WRITING_SENTENCES.filter((s) => s.trickyWords.length > 0);
  }, [trickyOnly]);

  const currentReading = READING_SENTENCES[readIdx % READING_SENTENCES.length];
  const currentWriting = filteredWritingPool[writeIdx % filteredWritingPool.length];
  const currentPair = SAMPLE_QA_PAIRS[pairIdx % SAMPLE_QA_PAIRS.length];

  const resetWritingInput = () => {
    setTypedAnswer("");
    setGradeResult(null);
    setRevealedModel(false);
    setStrokes([]);
  };

  const startFreshExam = () => {
    setExamReadingPool(pickRandom(READING_SENTENCES, 3));
    setExamWritingPool(pickRandom(WRITING_SENTENCES, 3));
    setExamStage("reading");
    setExamReadAttempt(0);
    setExamWriteAttempt(0);
    setExamReadPassed(null);
    setExamWritePassed(null);
    setExamMissedNotes([]);
    resetWritingInput();
    trackPvuv("tool_input", { tool: "uscis-reading-writing" });
  };

  const handleCheckWriting = (expectedText: string, itemId: string, isExam: boolean) => {
    if (!hasTrackedInputRef.current) {
      hasTrackedInputRef.current = true;
      trackPvuv("tool_input", { tool: "uscis-reading-writing" });
    }
    const res = gradeWritingAttempt(typedAnswer, expectedText, gradingMode);
    setGradeResult(res);
    setRevealedModel(true);
    if (res.passed) {
      markMastered(itemId);
      trackPvuv("tool_success", { tool: "uscis-reading-writing" });
      if (isExam) {
        setExamWritePassed(true);
        setExamStage("done");
      }
    } else if (isExam) {
      setExamMissedNotes((prev) => [...prev, expectedText]);
    }
  };

  const handleExamReadMark = (passed: boolean) => {
    const item = examReadingPool[examReadAttempt];
    if (passed) {
      markMastered(item.id);
      setExamReadPassed(true);
      setExamStage("writing");
      resetWritingInput();
    } else {
      setExamMissedNotes((prev) => [...prev, item.text]);
      if (examReadAttempt >= 2) {
        setExamReadPassed(false);
        setExamStage("writing");
        resetWritingInput();
      } else {
        setExamReadAttempt((prev) => prev + 1);
      }
    }
  };

  const handleExamWriteSelfMark = (passed: boolean) => {
    const item = examWritingPool[examWriteAttempt];
    if (passed) {
      markMastered(item.id);
      setExamWritePassed(true);
      setExamStage("done");
      trackPvuv("tool_success", { tool: "uscis-reading-writing" });
    } else {
      setExamMissedNotes((prev) => [...prev, item.text]);
      if (examWriteAttempt >= 2) {
        setExamWritePassed(false);
        setExamStage("done");
      } else {
        setExamWriteAttempt((prev) => prev + 1);
        resetWritingInput();
      }
    }
  };

  const handleExamNextWriteAttempt = () => {
    if (examWriteAttempt >= 2) {
      setExamWritePassed(false);
      setExamStage("done");
    } else {
      setExamWriteAttempt((prev) => prev + 1);
      resetWritingInput();
    }
  };

  const handlePrintPdfSheet = () => {
    trackPvuv("tool_export", { tool: "uscis-reading-writing", format: "print-pdf" });
    const win = window.open("", "_blank", "width=900,height=1000");
    if (!win) {
      window.print();
      return;
    }
    const readingHtml = READING_VOCAB_CATEGORIES.map(
      (c) =>
        `<div class="cat"><h4>${c.category} (${c.entries.length})</h4><p>${c.entries.join(", ")}</p></div>`
    ).join("");
    const writingHtml = WRITING_VOCAB_CATEGORIES.map(
      (c) =>
        `<div class="cat"><h4>${c.category} (${c.entries.length})</h4><p>${c.entries.join(", ")}</p></div>`
    ).join("");
    const sentencesHtml = WRITING_SENTENCES.slice(0, 30)
      .map(
        (s, idx) =>
          `<li><strong>${idx + 1}.</strong> ${s.text}<div class="line"></div></li>`
      )
      .join("");

    win.document.write(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>USCIS Reading & Writing Study Sheet (rev. 08/08) · PassCrisp</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0f172a; max-width: 820px; margin: 24px auto; padding: 0 20px; line-height: 1.45; }
  h1 { font-size: 20px; margin: 0 0 4px; }
  .sub { font-size: 12px; color: #475569; margin-bottom: 16px; }
  h2 { font-size: 15px; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin: 18px 0 10px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .cat { border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 10px; break-inside: avoid; }
  .cat h4 { margin: 0 0 4px; font-size: 11px; text-transform: uppercase; color: #1d4ed8; }
  .cat p { margin: 0; font-size: 12px; }
  ol { padding-left: 18px; columns: 1; }
  li { margin-bottom: 10px; font-size: 13px; break-inside: avoid; }
  .line { border-bottom: 1px dashed #94a3b8; height: 22px; margin-top: 4px; }
  .note { background: #f8fafc; border: 1px solid #cbd5e1; padding: 8px 12px; font-size: 11px; border-radius: 6px; margin-bottom: 14px; }
  @media print { .no-print { display: none; } }
</style>
</head>
<body>
  <div class="no-print" style="margin-bottom:14px;padding:10px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:6px;font-size:12px;">
    <strong>Tip:</strong> In the print dialog, set Destination to <strong>Save as PDF</strong> for a clean watermark-free study sheet.
    <button onclick="window.print()" style="margin-left:10px;padding:4px 10px;font-weight:700;cursor:pointer;">Print / Save as PDF</button>
  </div>
  <h1>USCIS English Reading &amp; Writing Vocabulary + 30 Dictation Sentences</h1>
  <div class="sub">Based strictly on official USCIS rev. 08/08 lists (unchanged by the Oct 20, 2025 civics update) · PassCrisp.com · Verified Dec 29, 2026</div>
  <div class="note"><strong>Official Pass Rule:</strong> Read 1 of up to 3 sentences correctly &amp; write 1 of up to 3 dictated sentences correctly. Minor spelling/capitalization/punctuation errors are allowed if meaning is clear; abbreviations fail (except official <em>Washington, D.C.</em>).</div>
  <h2>1. Official Reading Vocabulary List (64 Entries · rev. 08/08)</h2>
  <div class="grid">${readingHtml}</div>
  <h2>2. Official Writing Vocabulary List (75 Entries · rev. 08/08)</h2>
  <div class="grid">${writingHtml}</div>
  <h2>3. 30 Original Dictation Practice Sentences (Copy &amp; Blind-Write Lines)</h2>
  <ol>${sentencesHtml}</ol>
</body>
</html>`);
    win.document.close();
    win.focus();
  };

  const activeExamWriting = examWritingPool[examWriteAttempt];
  const activeExamReading = examReadingPool[examReadAttempt];

  return (
    <section
      aria-label="USCIS Reading and Writing Practice Studio"
      className="ex-card overflow-hidden"
    >
      {/* Top Bar: Mode Switcher + Print PDF */}
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Practice modes">
            {(
              [
                ["writing", "Writing Dictation"],
                ["reading", "Reading Drill"],
                ["exam", "Exam Simulation (1 of 3)"],
                ["paired", "Paired Q→A"],
              ] as [Mode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => {
                  setMode(m);
                  resetWritingInput();
                  if (m === "exam" && examStage === "done") startFreshExam();
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-extrabold transition ${
                  mode === m
                    ? "bg-[#0F172A] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              data-ux-ignore-dead="true"
              className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800"
            >
              Mastered: {masteredIds.length}/66
            </span>
            <button
              type="button"
              onClick={handlePrintPdfSheet}
              data-ux-cta="print-pdf-sheet"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <Printer size={13} /> Print / Save as PDF
            </button>
          </div>
        </div>

        {/* Audio & Grading Toolbar */}
        <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-3 text-xs">
          <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setSpeechRate(1.0)}
              className={`rounded-md px-2.5 py-1 font-bold ${
                speechRate === 1.0 ? "bg-[#1D4ED8] text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              1.0× Normal
            </button>
            <button
              type="button"
              onClick={() => setSpeechRate(0.8)}
              className={`rounded-md px-2.5 py-1 font-bold ${
                speechRate === 0.8 ? "bg-[#1D4ED8] text-white" : "text-slate-600 hover:text-slate-900"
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

          {(mode === "writing" || mode === "exam") && (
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
          )}

          {(mode === "writing" || mode === "exam") && (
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
          )}
        </div>
        {audioHint && (
          <p className="mt-2 text-xs font-medium text-amber-800">{audioHint}</p>
        )}
      </div>

      {/* Main Workspace Body */}
      <div className="p-5 sm:p-7">
        {/* MODE 1: WRITING DICTATION */}
        {mode === "writing" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-[#1D4ED8]">
                  Writing Sentence {(writeIdx % filteredWritingPool.length) + 1} /{" "}
                  {filteredWritingPool.length}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {currentWriting.topic}
                </span>
                {currentWriting.trickyWords.length > 0 && (
                  <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                    Tricky: {currentWriting.trickyWords.join(", ")}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTrickyOnly((prev) => !prev);
                    setWriteIdx(0);
                    resetWritingInput();
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold ${
                    trickyOnly
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <Sparkles size={12} /> Tricky 9 Words Only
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

            {/* Officer Audio Prompt Card */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => speakText(currentWriting.text)}
                  data-ux-cta="play-dictation-audio"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-blue-800"
                >
                  <Volume2 size={16} /> Play Dictation Audio
                </button>
                <button
                  type="button"
                  onClick={() => speakText(currentWriting.text)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <RotateCcw size={13} /> Ask Officer to Repeat (No Penalty)
                </button>
              </div>

              <div className="mt-4" data-ux-ignore-dead="true">
                {!noPeek || revealedModel ? (
                  <p className="font-display text-lg font-bold text-fg">
                    Model Sentence: &ldquo;{currentWriting.text}&rdquo;
                  </p>
                ) : (
                  <p className="text-xs font-medium text-slate-500">
                    Sentence hidden (No Peek). Listen carefully and write the complete sentence
                    below—you can request a repeat anytime without losing points.
                  </p>
                )}
              </div>
            </div>

            {/* Type OR Draw Workspace */}
            {inputMethod === "type" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleCheckWriting(currentWriting.text, currentWriting.id, false);
                }}
                className="space-y-3"
              >
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  Type What You Hear ({gradingMode === "forgiving" ? "USCIS-Style Forgiving Mode" : "Strict Spelling Mode"})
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
                      setWriteIdx((prev) => (prev + 1) % filteredWritingPool.length);
                      resetWritingInput();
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
                      trackPvuv("tool_input", { tool: "uscis-reading-writing" });
                    }
                  }}
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setRevealedModel(true);
                      trackPvuv("tool_success", { tool: "uscis-reading-writing" });
                    }}
                    className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                  >
                    Reveal Model Sentence
                  </button>
                  {revealedModel && (
                    <button
                      type="button"
                      onClick={() => {
                        markMastered(currentWriting.id);
                        setWriteIdx((prev) => (prev + 1) % filteredWritingPool.length);
                        resetWritingInput();
                      }}
                      className="rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-800"
                    >
                      Self-Check Passed · Next →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setWriteIdx((prev) => (prev + 1) % filteredWritingPool.length);
                      resetWritingInput();
                    }}
                    className="ml-auto rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    Skip / Next →
                  </button>
                </div>
              </div>
            )}

            {/* Grading Feedback */}
            {gradeResult && (
              <div
                data-ux-ignore-dead="true"
                className={`rounded-xl border p-4 ${
                  gradeResult.passed
                    ? "border-emerald-200 bg-emerald-50/80 text-emerald-950"
                    : "border-rose-200 bg-rose-50/80 text-rose-950"
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  {gradeResult.passed ? (
                    <CheckCircle2 size={17} className="text-emerald-700" />
                  ) : (
                    <XCircle size={17} className="text-rose-700" />
                  )}
                  {gradeResult.headline}
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                  {gradeResult.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <p className="mt-2 text-[11px] opacity-75">
                  Simulated practice grader aligned to USCIS Scoring Guidelines—final determination
                  at the interview always rests with your USCIS officer.
                </p>
              </div>
            )}
          </div>
        )}

        {/* MODE 2: READING DRILL */}
        {mode === "reading" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-[#1D4ED8]">
                Reading Sentence {(readIdx % READING_SENTENCES.length) + 1} /{" "}
                {READING_SENTENCES.length}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {currentReading.topic} · Official Reading Vocabulary Only
              </span>
            </div>

            <div
              data-ux-ignore-dead="true"
              className="rounded-2xl border-2 border-slate-200 bg-white px-6 py-10 text-center shadow-sm"
            >
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                READ ALOUD CLEARLY WITHOUT EXTENDED PAUSES
              </p>
              <p className="mt-3 font-display text-2xl font-bold text-fg sm:text-3xl">
                {currentReading.text}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => speakText(currentReading.text)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-blue-800"
              >
                <Volume2 size={15} /> Hear Pronunciation ({speechRate}×)
              </button>
              <button
                type="button"
                onClick={() => {
                  markMastered(currentReading.id);
                  trackPvuv("tool_success", { tool: "uscis-reading-writing" });
                  setReadIdx((prev) => (prev + 1) % READING_SENTENCES.length);
                }}
                className="rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-800"
              >
                I Read It Clearly · Next →
              </button>
              <button
                type="button"
                onClick={() => setReadIdx((prev) => (prev + 1) % READING_SENTENCES.length)}
                className="ml-auto rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-slate-400"
              >
                Next Sentence →
              </button>
            </div>
          </div>
        )}

        {/* MODE 3: 1-OF-3 EXAM SIMULATION */}
        {mode === "exam" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
              <div className="flex flex-wrap items-center gap-3 font-bold">
                <span className={examStage === "reading" ? "text-[#1D4ED8]" : "text-slate-600"}>
                  Part 1: Reading ({examReadPassed === true ? "PASSED" : examReadPassed === false ? "0/3 FAILED" : `Attempt ${examReadAttempt + 1} of 3`})
                </span>
                <span className="text-slate-300">|</span>
                <span className={examStage === "writing" ? "text-[#1D4ED8]" : "text-slate-600"}>
                  Part 2: Writing ({examWritePassed === true ? "PASSED" : examWritePassed === false ? "0/3 FAILED" : `Attempt ${examWriteAttempt + 1} of 3`})
                </span>
              </div>
              <button
                type="button"
                onClick={startFreshExam}
                className="inline-flex items-center gap-1 font-bold text-slate-700 hover:text-[#1D4ED8]"
              >
                <RotateCcw size={12} /> Restart Simulation
              </button>
            </div>

            {examStage === "reading" && activeExamReading && (
              <div className="space-y-4">
                <div
                  data-ux-ignore-dead="true"
                  className="rounded-2xl border-2 border-slate-200 bg-white px-6 py-9 text-center"
                >
                  <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                    Reading Attempt {examReadAttempt + 1} of 3 — Pass 1 to Advance Immediately
                  </p>
                  <p className="mt-3 font-display text-2xl font-bold text-fg sm:text-3xl">
                    {activeExamReading.text}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => speakText(activeExamReading.text)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#1D4ED8]"
                  >
                    <Volume2 size={14} /> Check Pronunciation
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExamReadMark(true)}
                    className="rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-800"
                  >
                    Mark Reading Passed (Stop Part 1)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExamReadMark(false)}
                    className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800 hover:bg-rose-100"
                  >
                    Stumbled / Need Next Sentence
                  </button>
                </div>
              </div>
            )}

            {examStage === "writing" && activeExamWriting && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
                  <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                    Writing Attempt {examWriteAttempt + 1} of 3 — Pass 1 to Complete Exam
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => speakText(activeExamWriting.text)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-blue-800"
                    >
                      <Volume2 size={15} /> Play Dictated Sentence
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(activeExamWriting.text)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-700"
                    >
                      <RotateCcw size={12} /> Ask Officer to Repeat
                    </button>
                  </div>
                  {revealedModel && (
                    <p className="mt-3 font-display text-base font-bold text-fg">
                      Model Sentence: &ldquo;{activeExamWriting.text}&rdquo;
                    </p>
                  )}
                </div>

                {inputMethod === "type" ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleCheckWriting(activeExamWriting.text, activeExamWriting.id, true);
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
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="submit"
                        className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                      >
                        Submit Attempt {examWriteAttempt + 1}
                      </button>
                      {gradeResult && !gradeResult.passed && (
                        <button
                          type="button"
                          onClick={handleExamNextWriteAttempt}
                          className="rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-extrabold text-white"
                        >
                          {examWriteAttempt >= 2 ? "View Exam Result →" : `Try Sentence ${examWriteAttempt + 2} of 3 →`}
                        </button>
                      )}
                    </div>
                  </form>
                ) : (
                  <div className="space-y-3">
                    <TabletHandwritingPad strokes={strokes} setStrokes={setStrokes} />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setRevealedModel(true)}
                        className="rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-extrabold text-white"
                      >
                        Reveal Model Sentence
                      </button>
                      {revealedModel && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleExamWriteSelfMark(true)}
                            className="rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white"
                          >
                            Self-Mark Pass (Finish Exam)
                          </button>
                          <button
                            type="button"
                            onClick={() => handleExamWriteSelfMark(false)}
                            className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800"
                          >
                            Need Retry (Next Sentence)
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {gradeResult && !gradeResult.passed && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50/80 p-4 text-xs text-rose-950">
                    <p className="font-extrabold">{gradeResult.headline}</p>
                    <p className="mt-1">{gradeResult.reasons[0]}</p>
                  </div>
                )}
              </div>
            )}

            {examStage === "done" && (
              <div
                data-ux-ignore-dead="true"
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3"
              >
                <h3 className="font-display text-xl font-bold text-fg">
                  Simulation Summary:{" "}
                  {examReadPassed && examWritePassed
                    ? "Passed Both Reading & Writing"
                    : "Retest Recommended (60–90 Day Rule)"}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="font-extrabold text-slate-500">READING PART</p>
                    <p className={`mt-1 text-sm font-bold ${examReadPassed ? "text-emerald-700" : "text-rose-700"}`}>
                      {examReadPassed ? "Passed (1 of 3 met)" : "0 of 3 — Retest Reading Only"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="font-extrabold text-slate-500">WRITING PART</p>
                    <p className={`mt-1 text-sm font-bold ${examWritePassed ? "text-emerald-700" : "text-rose-700"}`}>
                      {examWritePassed ? "Passed (1 of 3 met)" : "0 of 3 — Retest Writing Only"}
                    </p>
                  </div>
                </div>
                {examMissedNotes.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
                    <p className="font-extrabold">Sentences to Review:</p>
                    <ul className="mt-1 list-disc pl-5">
                      {examMissedNotes.map((m, idx) => (
                        <li key={`${m}-${idx}`}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <button
                  type="button"
                  onClick={startFreshExam}
                  className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
                >
                  Start New Randomized 1-of-3 Exam
                </button>
              </div>
            )}
          </div>
        )}

        {/* MODE 4: PAIRED Q -> A */}
        {mode === "paired" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-[#1D4ED8]">
                Paired Q→A {(pairIdx % SAMPLE_QA_PAIRS.length) + 1} / {SAMPLE_QA_PAIRS.length}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {currentPair.topic}
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <p className="text-[11px] font-extrabold uppercase text-[#1D4ED8]">
                  1. Reading Question (Official Reading List)
                </p>
                <p className="mt-2 font-display text-lg font-bold text-fg">
                  {currentPair.reading}
                </p>
                <button
                  type="button"
                  onClick={() => speakText(currentPair.reading)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8]"
                >
                  <Volume2 size={13} /> Listen Reading
                </button>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-emerald-50/50 p-5">
                <p className="text-[11px] font-extrabold uppercase text-emerald-800">
                  2. Matching Writing Answer (Official Writing List)
                </p>
                <p className="mt-2 font-display text-lg font-bold text-fg">
                  {currentPair.writing}
                </p>
                <button
                  type="button"
                  onClick={() => speakText(currentPair.writing)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 hover:border-emerald-600"
                >
                  <Volume2 size={13} /> Listen Writing
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPairIdx((prev) => (prev + 1) % SAMPLE_QA_PAIRS.length)}
                className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1D4ED8]"
              >
                Next Q→A Pair →
              </button>
            </div>
          </div>
        )}

        {/* Interactive Official Vocabulary Drawer */}
        <div className="mt-6 border-t border-slate-200 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowVocabDrawer((prev) => !prev)}
              className="text-xs font-extrabold text-[#1D4ED8] hover:underline"
            >
              {showVocabDrawer
                ? "Hide Full Official rev. 08/08 Vocabulary Lists ▲"
                : "Browse All 64 Reading & 75 Writing Official rev. 08/08 Words ▼"}
            </button>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-500">
              <span>Tricky 9:</span>
              {TRICKY_NINE_WORDS.slice(0, 5).map((w) => (
                <span key={w} className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
                  {w}
                </span>
              ))}
              <span>+4 more</span>
            </div>
          </div>

          {showVocabDrawer && (
            <div className="mt-4 space-y-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setVocabTab("reading")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    vocabTab === "reading"
                      ? "bg-[#0F172A] text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  Reading List (64 Entries)
                </button>
                <button
                  type="button"
                  onClick={() => setVocabTab("writing")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    vocabTab === "writing"
                      ? "bg-[#0F172A] text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  Writing List (75 Entries)
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {(vocabTab === "reading"
                  ? READING_VOCAB_CATEGORIES
                  : WRITING_VOCAB_CATEGORIES
                ).map((cat) => (
                  <div
                    key={cat.category}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                  >
                    <p className="text-[11px] font-extrabold uppercase text-[#1D4ED8]">
                      {cat.category} ({cat.entries.length})
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {cat.entries.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

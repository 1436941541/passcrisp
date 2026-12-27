"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Printer,
  RotateCcw,
  Search,
  Volume2,
  VolumeX,
} from "lucide-react";
import { trackPvuvEvent } from "@/components/shell/UxProbe";
import {
  N400_DEFINITIONS,
  N400_VOCAB_GROUPS,
  type N400VocabGroupId,
} from "@/data/n400Definitions";

type ViewMode = "glossary" | "flashcards";
const STORAGE_KEY = "passcrisp_v1_n400_known_terms";

export default function N400DefinitionsTool() {
  const [view, setView] = useState<ViewMode>("glossary");
  const [group, setGroup] = useState<N400VocabGroupId | "all">("all");
  const [query, setQuery] = useState("");
  const [speechRate, setSpeechRate] = useState<1 | 0.75>(0.75);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [knownIds, setKnownIds] = useState<string[]>([]);
  const [queue, setQueue] = useState<string[]>(() => N400_DEFINITIONS.map((d) => d.id));
  const [flipped, setFlipped] = useState(false);

  const firedInputRef = useRef(false);
  const firedSuccessRef = useRef(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setKnownIds(parsed);
        }
      } catch {
        // ignore
      }
    });
    return () => {
      active = false;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const markInput = () => {
    if (!firedInputRef.current) {
      firedInputRef.current = true;
      trackPvuvEvent("tool_input", { tool: "n400-definitions" });
    }
  };

  const markSuccess = () => {
    if (!firedSuccessRef.current) {
      firedSuccessRef.current = true;
      trackPvuvEvent("tool_success", { tool: "n400-definitions" });
    }
  };

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return N400_DEFINITIONS.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.plainEnglish.toLowerCase().includes(q) ||
        item.triggerQuestion.toLowerCase().includes(q)
      );
    });
  }, [group, query]);

  const termMap = useMemo(
    () => new Map(N400_DEFINITIONS.map((d) => [d.id, d])),
    [],
  );

  const activeFlashcard = queue.length > 0 ? termMap.get(queue[0]) ?? null : null;

  const speakWord = (id: string, text: string) => {
    markInput();
    markSuccess();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = speechRate;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utter);
  };

  const handleFlashcardDecision = (known: boolean) => {
    if (!activeFlashcard) return;
    markInput();
    markSuccess();
    setFlipped(false);
    if (known) {
      setKnownIds((prev) => {
        const next = prev.includes(activeFlashcard.id) ? prev : [...prev, activeFlashcard.id];
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      setQueue((prev) => prev.slice(1));
    } else {
      setQueue((prev) => {
        const [head, ...rest] = prev;
        const insertAt = Math.min(3, rest.length);
        return [...rest.slice(0, insertAt), head, ...rest.slice(insertAt)];
      });
    }
  };

  const resetDeck = () => {
    markInput();
    const ids = filteredTerms.map((t) => t.id);
    setQueue(ids.length > 0 ? ids : N400_DEFINITIONS.map((d) => d.id));
    setFlipped(false);
  };

  const handlePrint = () => {
    trackPvuvEvent("tool_export", { tool: "n400-definitions", format: "print-pdf" });
    if (typeof window !== "undefined") window.print();
  };

  return (
    <section className="ex-card overflow-hidden" data-ux-allow-rapid>
      {/* Top View & Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3.5 sm:px-6 print:hidden">
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
          <button
            type="button"
            onClick={() => {
              markInput();
              setView("glossary");
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
              view === "glossary"
                ? "bg-[#0F172A] text-white"
                : "text-slate-600 hover:text-fg"
            }`}
          >
            Searchable Glossary ({N400_DEFINITIONS.length})
          </button>
          <button
            type="button"
            onClick={() => {
              markInput();
              setView("flashcards");
              if (queue.length === 0) resetDeck();
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
              view === "flashcards"
                ? "bg-[#0F172A] text-white"
                : "text-slate-600 hover:text-fg"
            }`}
          >
            Audio Flashcards ({knownIds.length}/{N400_DEFINITIONS.length} Known)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              markInput();
              setSpeechRate((r) => (r === 1 ? 0.75 : 1));
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8]"
          >
            <Volume2 size={13} /> {speechRate === 0.75 ? "0.75× Slow" : "1.0× Normal"}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
          >
            <Printer size={13} /> Print / Save PDF
          </button>
        </div>
      </div>

      {/* Topic Filters & Search */}
      <div className="space-y-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6 print:hidden">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              markInput();
              setGroup("all");
              if (view === "flashcards") {
                setQueue(N400_DEFINITIONS.map((d) => d.id));
                setFlipped(false);
              }
            }}
            className={`rounded-full px-3 py-1 text-xs font-bold transition ${
              group === "all"
                ? "bg-[#1D4ED8] text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All Topics (54)
          </button>
          {N400_VOCAB_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                markInput();
                setGroup(g.id);
                if (view === "flashcards") {
                  setQueue(N400_DEFINITIONS.filter((d) => d.group === g.id).map((d) => d.id));
                  setFlipped(false);
                }
              }}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                group === g.id
                  ? "bg-[#1D4ED8] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {g.shortLabel}
            </button>
          ))}
        </div>

        {view === "glossary" && (
          <div className="relative max-w-md">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                markInput();
                setQuery(e.target.value);
              }}
              placeholder="Search any N-400 word (e.g., cited, habitual, owe, bear arms)..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-fg outline-none focus:border-[#1D4ED8] focus:bg-white"
            />
          </div>
        )}
      </div>

      {/* View 1: Audio Flashcards */}
      {view === "flashcards" && (
        <div className="p-6 sm:p-8 print:hidden">
          {activeFlashcard ? (
            <div className="mx-auto max-w-xl">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold uppercase text-[#1D4ED8]">
                  {activeFlashcard.groupLabel}
                </span>
                <span className="font-mono font-bold">{queue.length} cards left in queue</span>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-center sm:p-8">
                <p className="font-display text-2xl font-extrabold text-fg sm:text-3xl">
                  {activeFlashcard.term}
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      speakWord(
                        activeFlashcard.id,
                        `${activeFlashcard.term}. ${activeFlashcard.triggerQuestion}`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                  >
                    {speakingId === activeFlashcard.id ? (
                      <VolumeX size={14} />
                    ) : (
                      <Volume2 size={14} />
                    )}
                    Listen ({speechRate}×)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      markInput();
                      setFlipped((f) => !f);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    {flipped ? "Hide Meaning" : "Show Plain-English Meaning"}
                  </button>
                </div>

                {flipped && (
                  <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-left text-xs leading-relaxed">
                    <p className="text-sm font-bold text-emerald-800">
                      {activeFlashcard.plainEnglish}
                    </p>
                    <p className="text-slate-600">
                      <strong>Simple spoken answer:</strong> &ldquo;{activeFlashcard.spokenSample}
                      &rdquo;
                    </p>
                    <p className="text-slate-500">
                      <strong>Trigger question:</strong> {activeFlashcard.triggerQuestion}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleFlashcardDecision(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  <CheckCircle2 size={14} /> I know it
                </button>
                <button
                  type="button"
                  onClick={() => handleFlashcardDecision(false)}
                  className="rounded-lg border border-amber-300 bg-amber-50 px-5 py-2.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
                >
                  Review again
                </button>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center">
              <p className="font-display text-xl font-bold text-fg">
                You completed all flashcards in this set!
              </p>
              <button
                type="button"
                onClick={resetDeck}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
              >
                <RotateCcw size={13} /> Restart Deck
              </button>
            </div>
          )}
        </div>
      )}

      {/* View 2: Full Static-Rendered Searchable Glossary (Always SSR + Printable) */}
      <div className={view === "flashcards" ? "hidden print:block" : "block"}>
        <div className="divide-y divide-slate-100">
          {filteredTerms.map((item, idx) => {
            const isSpeaking = speakingId === item.id;
            const isKnown = knownIds.includes(item.id);
            return (
              <article
                key={item.id}
                id={item.id}
                className="flex flex-col gap-2 px-4 py-4 sm:px-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      #{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-fg">{item.term}</h3>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                      {item.groupLabel}
                    </span>
                    {isKnown && (
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 print:hidden">
                        Known
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakWord(item.id, `${item.term}. ${item.plainEnglish}`)
                    }
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-bold transition print:hidden ${
                      isSpeaking
                        ? "border-[#EA580C] bg-orange-50 text-[#EA580C]"
                        : "border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]"
                    }`}
                  >
                    {isSpeaking ? <VolumeX size={12} /> : <Volume2 size={12} />}
                    {isSpeaking ? "Stop" : "Listen"}
                  </button>
                </div>
                <p className="text-sm font-semibold text-slate-800">{item.plainEnglish}</p>
                <p className="text-xs text-slate-600">
                  <strong>Simple spoken answer:</strong> &ldquo;{item.spokenSample}&rdquo; ·{" "}
                  <span className="text-slate-500">
                    <strong>Trigger question:</strong> {item.triggerQuestion}
                  </span>
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bookmark,
  ChevronDown,
  ChevronUp,
  FileText,
  Volume2,
  VolumeX,
} from "lucide-react";
import { trackPvuvEvent } from "@/components/shell/UxProbe";
import {
  N400_INTERVIEW_ITEMS,
  N400_SECTIONS,
  type N400SectionId,
} from "@/data/n400Catalog";
import { N400_DEFINITIONS } from "@/data/n400Definitions";

type EditionMode = "01-30-26" | "01-20-25";

const STORAGE_KEY = "passcrisp_v1_n400_interview_bookmarks";

const TERM_BY_ID = new Map(N400_DEFINITIONS.map((t) => [t.id, t]));

export default function N400QuestionLibrary() {
  const [edition, setEdition] = useState<EditionMode>("01-30-26");
  const [activeSection, setActiveSection] = useState<N400SectionId | "all">("have-you-ever");
  const [speechRate, setSpeechRate] = useState<1 | 0.8>(1);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [openYesIds, setOpenYesIds] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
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
          if (Array.isArray(parsed)) setBookmarks(parsed);
        }
      } catch {
        // ignore storage errors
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
      trackPvuvEvent("tool_input", { tool: "n400-interview-questions" });
    }
  };

  const markSuccess = () => {
    if (!firedSuccessRef.current) {
      firedSuccessRef.current = true;
      trackPvuvEvent("tool_success", { tool: "n400-interview-questions" });
    }
  };

  const filteredItems = useMemo(() => {
    return N400_INTERVIEW_ITEMS.filter((item) => {
      if (showBookmarksOnly && !bookmarks.includes(item.id)) return false;
      if (activeSection !== "all" && item.section !== activeSection) return false;
      return true;
    });
  }, [activeSection, bookmarks, showBookmarksOnly]);

  const speakPrompt = (id: string, text: string) => {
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

  const toggleYesPanel = (id: string) => {
    markInput();
    markSuccess();
    setOpenYesIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBookmark = (id: string) => {
    markInput();
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <section className="ex-card overflow-hidden" data-ux-allow-rapid>
      {/* Top Toolbar: Edition Toggle + Speech Rate + Bookmarks */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
            Form Edition:
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => {
                markInput();
                setEdition("01-30-26");
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                edition === "01-30-26"
                  ? "bg-[#0F172A] text-white"
                  : "text-slate-600 hover:text-fg"
              }`}
            >
              01/30/26 (Part 11)
            </button>
            <button
              type="button"
              onClick={() => {
                markInput();
                setEdition("01-20-25");
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                edition === "01-20-25"
                  ? "bg-[#0F172A] text-white"
                  : "text-slate-600 hover:text-fg"
              }`}
            >
              01/20/25 (Part 9)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              markInput();
              setSpeechRate((r) => (r === 1 ? 0.8 : 1));
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
          >
            <Volume2 size={13} />
            Audio Speed: {speechRate === 1 ? "1.0×" : "0.8× Slow"}
          </button>
          <button
            type="button"
            onClick={() => {
              markInput();
              setShowBookmarksOnly((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              showBookmarksOnly
                ? "border-[#EA580C] bg-orange-50 text-[#EA580C]"
                : "border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]"
            }`}
          >
            <Bookmark size={13} />
            Saved ({bookmarks.length})
          </button>
        </div>
      </div>

      {/* 6 Section Filter Chips */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => {
            markInput();
            setActiveSection("all");
          }}
          className={`rounded-full px-3 py-1 text-xs font-bold transition ${
            activeSection === "all"
              ? "bg-[#1D4ED8] text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          All Sections ({N400_INTERVIEW_ITEMS.length})
        </button>
        {N400_SECTIONS.map((sec) => {
          const count = N400_INTERVIEW_ITEMS.filter((i) => i.section === sec.id).length;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                markInput();
                setActiveSection(sec.id);
              }}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                activeSection === sec.id
                  ? "bg-[#1D4ED8] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {sec.shortLabel} ({count})
            </button>
          );
        })}
      </div>

      {/* Inline Educational / Non-Legal Advice Banner */}
      <div className="border-b border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs leading-relaxed text-amber-950 sm:px-6">
        <strong>Educational rehearsal only — not legal advice.</strong> Never memorize automatic
        &ldquo;No&rdquo; answers. Answer every Form N-400 question truthfully based on your own
        history, and consult a qualified immigration attorney if you answer &ldquo;Yes&rdquo; to
        criminal, tax, voting, or citizenship-claim questions.
      </div>

      {/* Question Cards */}
      <div className="divide-y divide-slate-200">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No saved questions in this section yet. Tap the bookmark icon on any card to save it for
            review.
          </div>
        ) : (
          filteredItems.map((item) => {
            const isSpeaking = speakingId === item.id;
            const isYesOpen = Boolean(openYesIds[item.id]);
            const isSaved = bookmarks.includes(item.id);
            const partLabel =
              edition === "01-30-26" ? item.edition013026Ref : item.edition012025Ref;

            return (
              <article key={item.id} className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-[#1D4ED8]">
                      {partLabel}
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                      {item.topicTag}
                    </span>
                    {item.polarityTrap && (
                      <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2 py-0.5 text-[11px] font-extrabold text-rose-800">
                        <AlertTriangle size={11} /> Polarity Trap
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakPrompt(item.id, item.officerPrompt)}
                      className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-bold transition ${
                        isSpeaking
                          ? "border-[#EA580C] bg-orange-50 text-[#EA580C]"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                      }`}
                    >
                      {isSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      {isSpeaking ? "Stop" : "Play Audio"}
                    </button>
                    <button
                      type="button"
                      aria-label={isSaved ? "Remove bookmark" : "Bookmark question"}
                      onClick={() => toggleBookmark(item.id)}
                      className={`rounded-md border p-1.5 transition ${
                        isSaved
                          ? "border-[#EA580C] bg-orange-50 text-[#EA580C]"
                          : "border-slate-200 bg-white text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      <Bookmark size={13} fill={isSaved ? "currentColor" : "none"} />
                    </button>
                  </div>
                </div>

                <h3 className="mt-2.5 text-base font-bold leading-snug text-fg">
                  &ldquo;{item.officerPrompt}&rdquo;
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  <strong>Plain-English rephrase:</strong> {item.rephrasePrompt}
                </p>

                <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-800">
                  <strong className="text-emerald-800">Spoken Answer Pattern:</strong>{" "}
                  {item.plainAnswerPattern}
                </div>

                {item.polarityTrap && (
                  <div className="mt-2.5 rounded-lg border border-rose-200 bg-rose-50/70 px-3.5 py-2 text-xs leading-relaxed text-rose-900">
                    <strong>Watch the wording:</strong> {item.polarityTrap}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {(item.yesFollowUp || item.m477Reference) && (
                    <button
                      type="button"
                      onClick={() => toggleYesPanel(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                    >
                      <FileText size={13} />
                      Reveal Yes Follow-Up &amp; M-477 Docs
                      {isYesOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    </button>
                  )}

                  {item.relatedTermIds && item.relatedTermIds.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-slate-400">Key terms:</span>
                      {item.relatedTermIds.map((tid) => {
                        const term = TERM_BY_ID.get(tid);
                        if (!term) return null;
                        return (
                          <Link
                            key={tid}
                            href={`/us-citizenship/n400-definitions#${tid}`}
                            className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8] hover:border-[#1D4ED8]"
                          >
                            {term.term}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {isYesOpen && (item.yesFollowUp || item.m477Reference) && (
                  <div
                    className="mt-3 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700"
                    data-ux-ignore-dead
                  >
                    <p className="text-[11px] font-bold text-amber-800">
                      Educational rehearsal only — not legal advice. Consult an immigration
                      attorney if a Yes answer involves criminal, tax, voting, or citizenship-claim
                      history.
                    </p>
                    {item.yesFollowUp && (
                      <p>
                        <strong className="text-fg">Common Officer Follow-Up:</strong>{" "}
                        {item.yesFollowUp}
                      </p>
                    )}
                    {item.m477Reference && (
                      <p>
                        <strong className="text-fg">
                          Commonly Requested Supporting Documents (per USCIS Form M-477):
                        </strong>{" "}
                        {item.m477Reference}
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

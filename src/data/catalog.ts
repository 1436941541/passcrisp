// 全站考试注册表（单一事实源 · 2026-12-24，工作台规范第 17 条落地）
//
// 派生关系：
//   - 首页「所有考试总入口（Exam Categories）」与「最新考试（Latest 6）」
//   - src/app/sitemap.ts
//   - src/app/llms.txt/route.ts
//
// 新增考试页规则：
//   - 新增房地产州页：只需往 src/data/exams.ts 的 REAL_ESTATE_STATES 加 1 条（自动进入 EXAM_REGISTRY）+ 题库 + changelog；
//   - 新增其他品类考试页（公民入籍/公证员/保险/ServSafe 等）：往下方 STANDALONE_EXAMS 加 1 条（新品类同步往 EXAM_CATEGORIES 加 1 条）+ changelog；
//   - 严禁再手写 sitemap.ts、llms.txt 或首页最新槽位。

import { REAL_ESTATE_STATES } from "./exams";

export type ExamCategoryId =
  | "real-estate"
  | "us-citizenship"
  | "notary-public"
  | "insurance"
  | "servsafe";

export interface ExamCategory {
  id: ExamCategoryId;
  badge: string;
  name: string;
  href: string;
  summary: string;
  ctaLabel: string;
  llmsTitle: string;
  llmsDescription: string;
}

export interface ExamEntry {
  href: string;
  category: ExamCategoryId;
  badge: string;
  title: string;
  meta: string;
  subtitle: string;
  cta: string;
  publishedAt: string;
  llmsSection: "core" | "real-estate-states" | "us-citizenship" | "other";
  llmsTitle: string;
  llmsDescription: string;
}

/** 全站已上线考证品类大厅（每开一个新品类 Hub，往这里加 1 条，首页总入口与 sitemap/llms 自动更新） */
export const EXAM_CATEGORIES: ExamCategory[] = [
  {
    id: "real-estate",
    badge: "REAL ESTATE",
    name: "Real Estate License Exams",
    href: "/real-estate",
    summary:
      "State-specific statute drills, national math & vocabulary practice, and official Pearson VUE / PSI blueprint weights.",
    ctaLabel: "Browse Real Estate Exams",
    llmsTitle: "Real Estate License Exam Hub",
    llmsDescription:
      "20-question national real estate practice exam, math formula sheet, and state-by-state exam table.",
  },
  {
    id: "us-citizenship",
    badge: "USCIS CIVICS",
    name: "U.S. Citizenship Civics Test",
    href: "/us-citizenship",
    summary:
      "Updated Oct 20, 2025+ Form M-1778 128-question civics bank, filing-date router, Web Speech audio, and 65/20 exemption track.",
    ctaLabel: "Start Citizenship Prep",
    llmsTitle: "U.S. Citizenship Civics Test Hub",
    llmsDescription:
      "Official Form M-1778 128-question USCIS civics practice test, filing-date router, and 65/20 exemption prep.",
  },
];

/** 房地产各州页：直接从 REAL_ESTATE_STATES 映射，避免双份维护 */
const REAL_ESTATE_STATE_EXAMS: ExamEntry[] = REAL_ESTATE_STATES.map((st) => ({
  href: `/real-estate/${st.slug}`,
  category: "real-estate",
  badge: st.stateCode,
  title: `${st.stateName} Real Estate Exam`,
  meta: st.officialQuestions,
  subtitle: `Pass: ${st.passingScore}`,
  cta: "Practice Free",
  publishedAt: st.publishedAt,
  llmsSection: "real-estate-states",
  llmsTitle: st.llmsTitle || `${st.stateName} Real Estate Exam Practice Test (${st.agency})`,
  llmsDescription:
    st.llmsDescription ||
    `${st.stateSpecificQuestions.length} ${st.stateName} state-law questions + 20 national drills, ${st.officialQuestions} ${st.passingScore} specs, and watermark-free print sheet.`,
}));

/** 非州级独立考试页（房地产专项 + 公民入籍 + 未来新品类子页） */
const STANDALONE_EXAMS: ExamEntry[] = [
  {
    href: "/real-estate/math-practice-test",
    category: "real-estate",
    badge: "MATH",
    title: "Real Estate Math Practice Test",
    meta: "40 Qs · 7 Topics",
    subtitle: "T-chart hints, trap autopsy, calculators & printable PDF",
    cta: "Drill Math Free",
    publishedAt: "2026-12-17T19:08:00+08:00",
    llmsSection: "core",
    llmsTitle: "Real Estate Math Practice Test",
    llmsDescription:
      "40 verified real estate math questions across 7 formula families, T-chart setup hints, wrong-answer trap breakdowns, 4-tab scratchpad calculators, and zero-email-gate printable worksheets.",
  },
  {
    href: "/real-estate/vocabulary-quiz",
    category: "real-estate",
    badge: "VOCAB",
    title: "Real Estate Vocabulary Quiz",
    meta: "200 Terms · 5 Modes",
    subtitle: "50 scenario traps, Reverse Flashcards, Match, Type & print",
    cta: "Drill Terms Free",
    publishedAt: "2026-12-18T19:13:00+08:00",
    llmsSection: "core",
    llmsTitle: "Real Estate Vocabulary Quiz",
    llmsDescription:
      "200 national licensing terms across 8 Pearson VUE domains, 50 wordy Exam Scenario trap questions, Flashcards with Reverse Mode, Timed Match, Type Spelling, 12 confusing pairs table, and watermark-free printable study sheets.",
  },
  {
    href: "/us-citizenship/128-civics-questions-test",
    category: "us-citizenship",
    badge: "USCIS 128",
    title: "USCIS 128-Question Civics Test",
    meta: "128 Qs · 2025 Bank",
    subtitle: "20-Q early-stop mock (12/20 pass) & Web Speech audio",
    cta: "Practice Free",
    publishedAt: "2026-12-14T16:24:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "USCIS 128-Question Civics Practice Test (Form M-1778)",
    llmsDescription:
      "All 128 official 2025 questions with 20-question 12-right / 9-wrong early-stop mock exam, browser Web Speech Read Aloud (1.0x/0.85x), Large Text, and watermark-free print sheet.",
  },
  {
    href: "/us-citizenship/65-20-exemption-practice-test",
    category: "us-citizenship",
    badge: "USCIS 65/20",
    title: "USCIS 65/20 Exemption Civics Test",
    meta: "20 Starred Qs",
    subtitle: "Large Text, 0.85x slow audio & 10-Q mock (6/10 pass)",
    cta: "Practice Free",
    publishedAt: "2026-12-18T20:00:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "USCIS 65/20 Exemption Civics Practice Test (20 Starred Questions)",
    llmsDescription:
      "All 20 starred 2025 Form M-1778 questions with default Large Text (A+), 0.85x slow Read Aloud audio, 10-question 6-right / 5-wrong early-stop mock, and 2025 Large-Print Sheet with Governor write-in lines.",
  },
  {
    href: "/us-citizenship/n400-interview-questions",
    category: "us-citizenship",
    badge: "N-400 Q&A",
    title: "N-400 Interview Questions & Yes/No Guide",
    meta: "6 Sections · 01/30/26",
    subtitle: "Part 11 / Part 9 toggle, audio & M-477 follow-up notes",
    cta: "Browse Questions",
    publishedAt: "2026-12-27T23:30:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "Form N-400 Interview Questions & 37 Yes/No Guide (01/30/26 & 01/20/25)",
    llmsDescription:
      "Free browsable Form N-400 interview question library mapped to 01/30/26 (Part 11) and 01/20/25 (Part 9), covering 5-year social media vetting, polarity traps, audio playback, and USCIS M-477 reference notes.",
  },
  {
    href: "/us-citizenship/n400-practice-test",
    category: "us-citizenship",
    badge: "N-400 MOCK",
    title: "N-400 Practice Test (Audio Simulator)",
    meta: "Blind Audio · 4 Domains",
    subtitle: "Filing-date router, Rephrase button & readiness report",
    cta: "Start Audio Mock",
    publishedAt: "2026-12-27T23:31:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "Free USCIS N-400 Practice Test (Blind-Audio Oral & Yes/No Simulator)",
    llmsDescription:
      "Audio-first Form N-400 practice test with filing-date router, Hide Question Text blind listening, officer Rephrase button, oral self-check & scenario quiz, and 4-domain readiness diagnostics.",
  },
  {
    href: "/us-citizenship/n400-definitions",
    category: "us-citizenship",
    badge: "N-400 VOCAB",
    title: "N-400 Definitions & Audio Flashcards",
    meta: "54 Terms · 0.75x Audio",
    subtitle: "Plain-English glossary, confusing ladders & Print PDF",
    cta: "Study 54 Terms",
    publishedAt: "2026-12-27T23:32:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "USCIS N-400 Vocabulary Definitions & Audio Flashcards (54 Core Terms)",
    llmsDescription:
      "54 high-frequency Form N-400 definitions across Part 11/9/12 with USCIS Test_Scoring_Guidelines rule callout, 3 confusing-term ladders, 0.75x spaced flashcards, and watermark-free PDF print view.",
  },
  {
    href: "/us-citizenship/reading-writing-practice-test",
    category: "us-citizenship",
    badge: "ENGLISH R&W",
    title: "US Citizenship Reading & Writing Test",
    meta: "64 Read · 75 Write",
    subtitle: "Forgiving grader, tablet pad, 1-of-3 mock & Print PDF",
    cta: "Practice Free",
    publishedAt: "2026-12-29T18:30:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "US Citizenship Reading and Writing Test (Official rev. 08/08 Vocabulary)",
    llmsDescription:
      "Free zero-login USCIS English reading and writing simulator built strictly from official rev. 08/08 vocabulary lists (64 reading / 75 writing entries), featuring USCIS-style forgiving grading, an on-screen tablet handwriting pad, 1-of-3 early-stop simulation, and watermark-free Print / Save as PDF study sheets.",
  },
  {
    href: "/us-citizenship/writing-test-sentences-2027",
    category: "us-citizenship",
    badge: "WRITING 50",
    title: "USCIS Writing Test Sentences (50 Drills)",
    meta: "50 Sentences · 75 Words",
    subtitle: "100% official rev. 08/08 vocab, audio, tablet pad & PDF",
    cta: "Practice 50 Sentences",
    publishedAt: "2026-12-29T18:50:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "USCIS Writing Test Sentences (50 Original Drills · 100% Official rev. 08/08 Vocabulary)",
    llmsDescription:
      "50 original USCIS writing test dictation sentences covering 100% of all 75 official rev. 08/08 Writing Vocabulary entries (0 out-of-vocabulary words), with 1.0x/0.8x Web Speech audio, USCIS-style forgiving vs. strict grading, illegal-abbreviation alerts, tablet handwriting pad, 12 spelling traps table, and watermark-free 50-sentence PDF worksheet.",
  },
  {
    href: "/us-citizenship/reading-test-sentences-2027",
    category: "us-citizenship",
    badge: "READING 45",
    title: "USCIS Reading Test Sentences (45 Drills)",
    meta: "45 Sentences · 64 Words",
    subtitle: "0.75x audio, word tap, content highlights & tablet mock",
    cta: "Practice 45 Sentences",
    publishedAt: "2026-12-30T18:30:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "USCIS Reading Test Sentences (45 Original Drills · 100% Official rev. 08/08 Vocabulary)",
    llmsDescription:
      "45 original interrogative USCIS reading test sentences covering 100% of all 64 official rev. 08/08 Reading Vocabulary entries (71 expanded forms, 0 out-of-vocabulary words), with 1.0x/0.75x Web Speech audio, tap-any-word pronunciation, content-word highlighting, Hands-Free shadowing loop, 1-of-3 tablet self-check mock, 12 pronunciation traps table, and watermark-free 45-sentence PDF.",
  },
  {
    href: "/us-citizenship/reading-writing-vocabulary-list",
    category: "us-citizenship",
    badge: "VOCAB 98",
    title: "USCIS Reading & Writing Vocabulary Lists",
    meta: "64 Read · 75 Write",
    subtitle: "0.75x audio, mastery tracker, smart traps & 4 PDF layouts",
    cta: "Study 98 Words",
    publishedAt: "2026-12-31T18:20:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "USCIS Reading and Writing Vocabulary Lists (Official rev. 08/08 · 98 Unique Entries)",
    llmsDescription:
      "Interactive study hub for all 64 official USCIS rev. 08/08 Reading Vocabulary entries and 75 Writing PDF entries (74 unique words, 98 combined unique entries: 40 shared, 24 Reading-only, 34 Writing-only), featuring zero-login localStorage mastery tracking, 1.0x/0.75x Web Speech word pronunciation, 4 smart trap filters, quick word dictation & tablet handwriting pad, and 4 watermark-free Print/PDF layouts.",
  },
  {
    href: "/us-citizenship/civics-flashcards-2027",
    category: "us-citizenship",
    badge: "FLASHCARDS 128",
    title: "US Citizenship Test Flashcards (128 Qs)",
    meta: "128 Cards · Printable",
    subtitle: "0.75x audio, flag missed cards & mirrored double-sided PDF",
    cta: "Study Flashcards",
    publishedAt: "2027-01-01T18:30:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "US Citizenship Test Flashcards (128 Official Form M-1778 Questions · Free & Printable)",
    llmsDescription:
      "Free zero-login interactive flip flashcards for all 128 official USCIS Form M-1778 (2025) civics questions (applicable to 2027 interviews for N-400 filed Oct 20, 2025+), featuring 1.0x/0.75x Web Speech audio, keyboard shortcuts, localStorage Need Practice flagging, 65/20 Starred (20) & Dynamic Officials (7) filters, and watermark-free Double-Sided Mirrored (Flip on Long Edge) or Single-Sided Fold & Cut PDF printing—including printing only flagged missed cards.",
  },
  {
    href: "/us-citizenship/audio-practice-test-2027",
    category: "us-citizenship",
    badge: "AUDIO 128",
    title: "US Citizenship Test Audio Practice (128 Qs)",
    meta: "128 Qs · 0–15s Pause",
    subtitle: "Short Official answers, 0.75x speed, Repeat 2x & Missed Loop",
    cta: "Listen Free",
    publishedAt: "2027-01-02T18:30:00+08:00",
    llmsSection: "us-citizenship",
    llmsTitle: "US Citizenship Test Audio Practice (128 Official Form M-1778 Questions · Free Hands-Free Player)",
    llmsDescription:
      "Free zero-login browser audio player for all 128 official USCIS Form M-1778 (2025) civics questions (applicable to 2027 interviews for N-400 filed Oct 20, 2025+) with zero audio ads, customizable 0–15s answer pause countdown, 0.75x–1.25x speech speed, Short Official (honoring exact minimum counts) vs. All Accepted vs. Question-Only modes, Repeat 2x, Hide Text blind listening, foreground Screen Wake Lock, auto-saved Missed Loop, 65/20 Starred (20) & Dynamic Officials (7) filters, and watermark-free audio script PDF export.",
  },
];

/** 全站所有具体考试页统一注册表 */
export const EXAM_REGISTRY: ExamEntry[] = [
  ...REAL_ESTATE_STATE_EXAMS,
  ...STANDALONE_EXAMS,
];

/** 跨全站按 publishedAt 倒序取最新 N 场考试（供首页 data-latest-strip 使用） */
export function getLatestExams(limit = 6): ExamEntry[] {
  return [...EXAM_REGISTRY]
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, limit);
}

/** 统计某考证品类下的已上线考试数 */
export function getCategoryExamCount(category: ExamCategoryId): number {
  return EXAM_REGISTRY.filter((e) => e.category === category).length;
}

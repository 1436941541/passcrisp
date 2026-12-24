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

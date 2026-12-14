export interface ChangelogEntry {
  date: string;
  version?: string;
  title: string;
  summary: string;
  changes: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-12-14",
    version: "v1.2.0",
    title: "Complete 128 Official USCIS Form M-1778 Civics Question Bank",
    summary:
      "Expanded the U.S. Citizenship practice bank from 40 to all 128 official public-domain USCIS Form M-1778 questions, including all 20 starred (*) 65/20 Special Consideration items.",
    changes: [
      "Added every single official question (Q1–Q128) across Principles of American Government, System of Government, Rights & Responsibilities, Colonial Period & Independence, 1800s & Recent U.S. History, and Symbols & Holidays.",
      "Aligned the 65/20 Special Consideration exam directly to all 20 official starred (*) Form M-1778 questions with dynamic officeholder interview reminders.",
      "Total free practice bank across PassCrisp now stands at 210 verified statute- and M-1778-backed questions with automatic local progress saving and Missed Bank review.",
    ],
  },
  {
    date: "2026-12-14",
    version: "v1.1.0",
    title: "Local Auto-Save, Persistent Missed-Question Bank & 142-Question Expansion",
    summary:
      "Upgraded all 10 exam pages with browser-local progress saving, a persistent Missed Bank, question bookmarking, and expanded state-specific & USCIS Form M-1778 banks.",
    changes: [
      "Added automatic browser-local progress saving (answers, current question, Missed Bank, and Saved bookmarks) with zero login required.",
      "Added 'Previously Missed' badges on questions you missed in earlier sessions and a one-click Missed Bank review mode.",
      "Expanded Real Estate question banks across FL, TX, CA, NY, GA, and NC (10–12 state-specific statute drills each + 20 national scenario/math questions) and USCIS Citizenship to 40 Form M-1778 questions + complete 20-question 65/20 pool.",
    ],
  },
  {
    date: "2026-12-10",
    version: "v1.0.0",
    title: "PassCrisp Launch — Real Estate (10 States) & 2025/2026 U.S. Citizenship Prep",
    summary:
      "Launched PassCrisp with free, no-signup timed practice exams, instant statute-backed answer explanations, and official blueprint specifications.",
    changes: [
      "Added Real Estate License Exam Hub plus 10 state-specific practice tests (FL, TX, CA, NY, GA, NC, IL, PA, OH, AZ).",
      "Added U.S. Citizenship Civics Hub supporting the 2025/2026 128-question naturalization blueprint and 65/20 exemption test.",
      "Launched dual-mode quiz engine: Study Mode (instant explanations) and Exam Mode (timed simulation + domain breakdown + missed-question retry).",
    ],
  },
];

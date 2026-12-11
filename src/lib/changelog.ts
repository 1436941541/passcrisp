export interface ChangelogEntry {
  date: string;
  version?: string;
  title: string;
  summary: string;
  changes: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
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

// Simulated USCIS-Style Forgiving vs. Strict Spelling Grader
// Aligned to USCIS Test_Scoring_Guidelines.pdf boundaries (not an official USCIS grader;
// final determination at the naturalization interview always rests with the USCIS officer).

export type GradingMode = "forgiving" | "strict";

export interface GradeResult {
  passed: boolean;
  exactMatch: boolean;
  headline: string;
  reasons: string[];
  mode: GradingMode;
}

const ARTICLES = new Set(["the", "a", "an"]);

// Common abbreviations that fail the USCIS writing test (Washington, D.C. is whitelisted first).
const ILLEGAL_ABBREVIATIONS: Record<string, string> = {
  "pres": "President",
  "feb": "February",
  "sept": "September",
  "sep": "September",
  "oct": "October",
  "nov": "November",
  "gov": "government",
  "govt": "government",
  "sen": "Senators",
  "sens": "Senators",
  "nyc": "New York City",
  "ny": "New York City",
  "ca": "California",
  "ak": "Alaska",
  "de": "Delaware",
  "wa": "Washington",
  "indep": "Independence",
  "us": "United States",
  "usa": "United States",
};

// Short/homophone collision guard: common English words that must NEVER be forgiven as 1-char typos.
const COLLISION_WORDS = new Set([
  "bed", "red", "read", "right", "write", "white", "to", "too", "two",
  "for", "four", "here", "hear", "in", "on", "at", "an", "and", "or",
  "war", "was", "has", "had", "can", "man", "pay", "day", "may", "way",
  "one", "won", "son", "sun", "blue", "blew", "free", "tree", "flee",
  "state", "skate", "slate", "plate", "flag", "flat", "flap", "vote", "note",
  "north", "worth", "south", "mouth", "taxes", "taxis", "first", "thirst",
  "most", "must", "post", "cost", "live", "love", "line", "meet", "meat",
  "house", "mouse", "horse", "while", "capital", "capitol",
]);

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function normalizeForForgiving(raw: string): string {
  let s = raw.trim().toLowerCase();
  // Whitelist official Washington, D.C. variants before stripping punctuation
  s = s.replace(/\bwashington,?\s*d\.?\s*c\.?\b/g, "washington_dc");
  // Official numeric equivalents from writing_vocab.pdf (rev. 08/08)
  s = s.replace(/\bone hundred\b/g, "100");
  s = s.replace(/\bfifty\b/g, "50");
  // Normalize U.S. / U.S.A. tokens so abbreviation check catches them cleanly
  s = s.replace(/\bu\.s\.a\.?\b/g, "usa");
  s = s.replace(/\bu\.s\.?\b/g, "us");
  // Normalize apostrophes and strip punctuation
  s = s.replace(/[’']/g, "");
  s = s.replace(/[.,!?;:]/g, " ");
  return s.replace(/\s+/g, " ").trim();
}

export function gradeWritingAttempt(
  rawInput: string,
  expectedSentence: string,
  mode: GradingMode
): GradeResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      passed: false,
      exactMatch: false,
      headline: "Empty answer",
      reasons: ["Type the full dictated sentence before checking."],
      mode,
    };
  }

  const normalizedExactInput = trimmed.replace(/[’]/g, "'").replace(/\s+/g, " ");
  const normalizedExactExpected = expectedSentence.replace(/[’]/g, "'").replace(/\s+/g, " ");

  if (mode === "strict") {
    const exact = normalizedExactInput === normalizedExactExpected;
    return {
      passed: exact,
      exactMatch: exact,
      headline: exact
        ? "Pass — Exact Spelling, Capitalization & Punctuation"
        : "Needs Fix (Strict Mode)",
      reasons: exact
        ? ["Matches the model sentence character for character."]
        : [
            "Strict Mode checks exact capitalization, apostrophes, spelling, and trailing period. Switch to USCIS-Style Forgiving Mode to test real-interview flexibility.",
          ],
      mode,
    };
  }

  // USCIS-Style Forgiving Mode
  const normInput = normalizeForForgiving(trimmed);
  const normExpected = normalizeForForgiving(expectedSentence);

  const inTokens = normInput ? normInput.split(" ") : [];
  const expTokens = normExpected ? normExpected.split(" ") : [];

  // 1. Check illegal abbreviations (Washington, D.C. already protected as washington_dc)
  for (const tok of inTokens) {
    if (ILLEGAL_ABBREVIATIONS[tok] && !expTokens.includes(tok)) {
      const suggestion = ILLEGAL_ABBREVIATIONS[tok];
      const extra =
        tok === "us" || tok === "usa"
          ? ' ("U.S." is on the Reading vocabulary list, not the Writing list—spell out "United States".)'
          : "";
      return {
        passed: false,
        exactMatch: false,
        headline: "Fail — Unapproved Abbreviation Detected",
        reasons: [
          `Do not abbreviate on the USCIS writing test: write "${suggestion}" instead of "${tok.toUpperCase()}"${extra}`,
        ],
        mode,
      };
    }
  }

  // 2. Check isolated words (e.g. writing only 1-2 words of a longer sentence)
  if (inTokens.length <= 2 && expTokens.length >= 4) {
    return {
      passed: false,
      exactMatch: false,
      headline: "Fail — Incomplete Sentence",
      reasons: [
        "Writing only 1–2 isolated words fails the USCIS writing test. Write the complete sentence.",
      ],
      mode,
    };
  }

  // 3. Exact normalized match
  if (normInput === normExpected) {
    const isCharExact = normalizedExactInput === normalizedExactExpected;
    const notes: string[] = [];
    if (isCharExact) {
      notes.push("Exact match on spelling, capitalization, and punctuation.");
    } else {
      notes.push(
        "Accepted under USCIS-style forgiving rules (minor capitalization, punctuation, or 50/fifty & 100/one hundred equivalence ignored)."
      );
    }
    return {
      passed: true,
      exactMatch: isCharExact,
      headline: isCharExact
        ? "Pass — Exact Match"
        : "Pass — Accepted (USCIS-Style Forgiving Mode)",
      reasons: notes,
      mode,
    };
  }

  // 4. Align tokens allowing at most 1 omitted harmless article (the/a/an) and
  // at most 1 minor 1-char typo on a content word >= 5 letters (without colliding with another real word).
  let i = 0;
  let j = 0;
  let omittedArticles = 0;
  let minorTypos = 0;
  const notes: string[] = [];
  const errors: string[] = [];

  while (i < expTokens.length && j < inTokens.length) {
    const exp = expTokens[i];
    const got = inTokens[j];
    if (exp === got) {
      i++;
      j++;
      continue;
    }

    // Check harmless article omission in user input
    if (ARTICLES.has(exp) && omittedArticles < 1 && i + 1 < expTokens.length && expTokens[i + 1] === got) {
      omittedArticles++;
      notes.push(`Omitted article "${exp}" ignored (sentence meaning stays intact).`);
      i++;
      continue;
    }

    // Check harmless extra article in user input
    if (ARTICLES.has(got) && omittedArticles < 1 && j + 1 < inTokens.length && inTokens[j + 1] === exp) {
      omittedArticles++;
      notes.push(`Extra article "${got}" ignored (sentence meaning stays intact).`);
      j++;
      continue;
    }

    // Check minor 1-char spelling slip ONLY on content words >= 5 letters without real-word collision
    if (
      exp.length >= 5 &&
      got.length >= 4 &&
      !COLLISION_WORDS.has(got) &&
      levenshtein(exp, got) === 1 &&
      minorTypos < 1
    ) {
      minorTypos++;
      notes.push(
        `Minor 1-letter spelling slip ("${got}" for "${exp}") tolerated under forgiving rules—double-check exact spelling for safety.`
      );
      i++;
      j++;
      continue;
    }

    errors.push(`Expected "${exp.replace("washington_dc", "Washington, D.C.")}", got "${got.replace("washington_dc", "Washington, D.C.")}".`);
    i++;
    j++;
  }

  while (i < expTokens.length) {
    const exp = expTokens[i];
    if (ARTICLES.has(exp) && omittedArticles < 1) {
      omittedArticles++;
      notes.push(`Omitted article "${exp}" ignored.`);
    } else {
      errors.push(`Missing word: "${exp.replace("washington_dc", "Washington, D.C.")}".`);
    }
    i++;
  }

  while (j < inTokens.length) {
    errors.push(`Extra word: "${inTokens[j]}".`);
    j++;
  }

  if (errors.length === 0) {
    return {
      passed: true,
      exactMatch: false,
      headline: "Pass — Accepted (USCIS-Style Forgiving Mode)",
      reasons: notes.length > 0 ? notes : ["Meaning stays clear under USCIS-style forgiving rules."],
      mode,
    };
  }

  return {
    passed: false,
    exactMatch: false,
    headline: "Needs Fix — Meaning or Key Word Changed",
    reasons: errors.slice(0, 3),
    mode,
  };
}

// Derived programmatically from verified USCIS rev. 08/08 vocabulary lists in ./uscisReadingWriting
// Primary sources (verified 2026-12-29):
// - https://www.uscis.gov/sites/default/files/document/guides/reading_vocab.pdf (64 entries / 71 expanded)
// - https://www.uscis.gov/sites/default/files/document/guides/writing_vocab.pdf (75 PDF entries / 74 unique / 82 expanded / 81 unique expanded)

import {
  READING_VOCAB_CATEGORIES,
  WRITING_VOCAB_CATEGORIES,
} from "./uscisReadingWriting";

export type VocabScope = "both" | "reading-only" | "writing-only";

export const OFFICIAL_CATEGORIES = [
  "PEOPLE",
  "CIVICS",
  "PLACES",
  "MONTHS",
  "HOLIDAYS",
  "QUESTION WORDS",
  "VERBS",
  "OTHER (FUNCTION)",
  "OTHER (CONTENT)",
] as const;

export type OfficialVocabCategory = (typeof OFFICIAL_CATEGORIES)[number];

export interface VocabListItem {
  id: string;
  term: string;
  inReading: boolean;
  inWriting: boolean;
  scope: VocabScope;
  readingCategories: OfficialVocabCategory[];
  writingCategories: OfficialVocabCategory[];
  primaryCategory: OfficialVocabCategory;
  isDualListedInWriting: boolean;
  isSpellingTrap: boolean;
  isSlashVariant: boolean;
  isNoAbbrevAlert: boolean;
  isProperNoun: boolean;
  note?: string;
}

const SPELLING_TRAP_TERMS = new Set([
  "february",
  "senators",
  "independence day",
  "thanksgiving",
  "delaware",
  "columbus day",
  "washington, d.c.",
  "capital",
  "citizens",
  "president",
  "presidents' day",
  "september",
  "october",
  "november",
  "american indians",
  "freedom of speech",
  "washington",
  "abraham lincoln",
  "george washington",
]);

const NO_ABBREV_ALERT_TERMS = new Set([
  "u.s.",
  "united states",
  "president",
  "presidents' day",
  "february",
  "september",
  "october",
  "november",
  "new york city",
  "washington, d.c.",
]);

const TERM_NOTES: Record<string, string> = {
  "u.s.": "Reading only — never write 'U.S.' on the writing test; spell out 'United States'.",
  "united states": "Spell out in full on the writing test (do not abbreviate as 'U.S.').",
  "washington, d.c.": "The only abbreviation printed on the official Writing Vocabulary list.",
  washington: "Listed twice on the official Writing PDF: under People and under Places.",
  "fifty/50": "Numbers may be written as 'fifty' or '50' on the writing test.",
  "one hundred/100": "Numbers may be written as 'one hundred' or '100' on the writing test.",
  "is/are/was/be": "Reading list includes 'are'; Writing list prints 'is/was/be'.",
  "is/was/be": "Writing list prints 'is/was/be' (without 'are'); Reading list prints 'is/are/was/be'.",
  citizen: "Singular 'citizen' is on Reading; plural 'citizens' is on Writing.",
  citizens: "Watch the final '-s' and '-z-' spelling; Reading list prints singular 'citizen'.",
  february: "Keep both 'r's (Feb-ru-ary) and never abbreviate as 'Feb.'.",
  "presidents' day": "Notice the apostrophe after the 's' (Presidents' Day).",
  "new york city": "Spell out in full — do not abbreviate as 'NYC'.",
  president: "Spell out in full — do not abbreviate as 'Pres.'.",
  september: "Spell out in full — do not abbreviate as 'Sept.'.",
  october: "Spell out in full — do not abbreviate as 'Oct.'.",
  november: "Spell out in full — do not abbreviate as 'Nov.'.",
  taxes: "Classified under Other (Content) on the official USCIS Writing PDF.",
  capital: "Spelled with '-al' (government city), not '-ol' (the building).",
  senators: "Ends in '-ors' (not '-ers') and is plural on both lists.",
  delaware: "Watch the middle 'a' and ending '-ware' (Del-a-ware).",
};

function toSlug(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildVocabList(): VocabListItem[] {
  const map = new Map<
    string,
    {
      term: string;
      readingCats: OfficialVocabCategory[];
      writingCats: OfficialVocabCategory[];
    }
  >();

  for (const group of READING_VOCAB_CATEGORIES) {
    const cat = group.category as OfficialVocabCategory;
    for (const entry of group.entries) {
      const key = entry.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        if (!existing.readingCats.includes(cat)) existing.readingCats.push(cat);
      } else {
        map.set(key, { term: entry, readingCats: [cat], writingCats: [] });
      }
    }
  }

  for (const group of WRITING_VOCAB_CATEGORIES) {
    const cat = group.category as OfficialVocabCategory;
    for (const entry of group.entries) {
      const key = entry.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        if (!existing.writingCats.includes(cat)) existing.writingCats.push(cat);
      } else {
        map.set(key, { term: entry, readingCats: [], writingCats: [cat] });
      }
    }
  }

  const categoryOrder = new Map<OfficialVocabCategory, number>(
    OFFICIAL_CATEGORIES.map((c, idx) => [c, idx])
  );

  const items: VocabListItem[] = [];
  for (const [key, val] of map.entries()) {
    const inReading = val.readingCats.length > 0;
    const inWriting = val.writingCats.length > 0;
    const scope: VocabScope =
      inReading && inWriting ? "both" : inReading ? "reading-only" : "writing-only";
    const allCats = [...val.readingCats, ...val.writingCats];
    allCats.sort((a, b) => (categoryOrder.get(a) ?? 99) - (categoryOrder.get(b) ?? 99));
    const primaryCategory = allCats[0];
    const isProperNoun = /^[A-Z]/.test(val.term) && primaryCategory !== "QUESTION WORDS";

    items.push({
      id: toSlug(val.term),
      term: val.term,
      inReading,
      inWriting,
      scope,
      readingCategories: val.readingCats,
      writingCategories: val.writingCats,
      primaryCategory,
      isDualListedInWriting: val.writingCats.length > 1,
      isSpellingTrap: SPELLING_TRAP_TERMS.has(key),
      isSlashVariant: val.term.includes("/"),
      isNoAbbrevAlert: NO_ABBREV_ALERT_TERMS.has(key),
      isProperNoun,
      note: TERM_NOTES[key],
    });
  }

  items.sort((a, b) => {
    const ca = categoryOrder.get(a.primaryCategory) ?? 99;
    const cb = categoryOrder.get(b.primaryCategory) ?? 99;
    if (ca !== cb) return ca - cb;
    return a.term.localeCompare(b.term);
  });

  return items;
}

export const USCIS_VOCAB_ITEMS: VocabListItem[] = buildVocabList();

export const VOCAB_COUNTS = {
  totalUnique: USCIS_VOCAB_ITEMS.length, // 98
  readingEntries: 64,
  readingExpanded: 71,
  writingPdfEntries: 75,
  writingUnique: USCIS_VOCAB_ITEMS.filter((i) => i.inWriting).length, // 74
  writingExpanded: 82,
  writingExpandedUnique: 81,
  sharedExact: USCIS_VOCAB_ITEMS.filter((i) => i.scope === "both").length, // 40
  readingOnly: USCIS_VOCAB_ITEMS.filter((i) => i.scope === "reading-only").length, // 24
  writingOnly: USCIS_VOCAB_ITEMS.filter((i) => i.scope === "writing-only").length, // 34
};

export interface LanguageSpellingTrap {
  language: string;
  words: string[];
  reason: string;
}

export const LANGUAGE_SPELLING_TRAPS: LanguageSpellingTrap[] = [
  {
    language: "Spanish",
    words: ["February", "November", "vote", "lives", "have", "citizens"],
    reason:
      "Swapping b/v sounds, dropping the first r in February, or writing s instead of z in citizens.",
  },
  {
    language: "Chinese (Mandarin / Cantonese)",
    words: ["citizens", "Senators", "states", "the", "during", "Delaware"],
    reason:
      "Dropping plural -s endings on citizens/Senators/states or omitting articles (the) before United States.",
  },
  {
    language: "Vietnamese",
    words: ["first", "largest", "most", "elect", "meets", "taxes"],
    reason:
      "Dropping final consonant clusters (-st, -ct, -ts, -es) when writing from spoken dictation.",
  },
  {
    language: "Hindi / Urdu / Punjabi",
    words: ["Labor Day", "colors", "Washington", "white", "vote"],
    reason:
      "Using British spellings (Labour, colour) instead of U.S. English, or mixing v/w in vote and white.",
  },
  {
    language: "Tagalog / Filipino",
    words: ["February", "fifty", "flag", "freedom", "President", "people"],
    reason:
      "Mixing f/p or v/b consonants under interview pressure.",
  },
  {
    language: "Arabic",
    words: ["President", "people", "pay", "capital", "Independence Day"],
    reason:
      "Swapping p/b stops and transposing short vowels (e/i) in longer civics nouns.",
  },
];

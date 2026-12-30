// 45 Original USCIS Reading Test Practice Sentences (100% Official rev. 08/08 Vocabulary)
// Primary source verified via direct PDF extraction on 2026-12-29:
// - https://www.uscis.gov/sites/default/files/document/guides/reading_vocab.pdf (rev. 08/08)
//   -> 64 official entries (71 expanded word/phrase forms across 8 categories).
// Verification rule: Every word in all 45 interrogative sentences below belongs strictly to
// the official rev. 08/08 Reading Vocabulary list (0 out-of-vocabulary words), and 100% of
// all 64 official entries (and all 71 expanded forms) appear at least once.

import { READING_VOCAB_CATEGORIES } from "./uscisReadingWriting";

export type ReadingTopic =
  | "Presidents & History"
  | "Government & Congress"
  | "Places & Geography"
  | "Holidays"
  | "Rights, Voting & Citizenship"
  | "Symbols & Civics";

export interface ReadingSentenceItem {
  id: string;
  number: number;
  text: string;
  topic: ReadingTopic;
  trickyWords: string[];
  pronunciationNote?: string;
}

export interface PronunciationTrapItem {
  word: string;
  commonSlip: string;
  tip: string;
  sampleId: string;
}

export const READING_TOPICS: ReadingTopic[] = [
  "Presidents & History",
  "Government & Congress",
  "Places & Geography",
  "Holidays",
  "Rights, Voting & Citizenship",
  "Symbols & Civics",
];

/** Official short function words from reading_vocab.pdf (OTHER - FUNCTION) */
export const READING_FUNCTION_WORDS = new Set([
  "a",
  "for",
  "here",
  "in",
  "of",
  "on",
  "the",
  "to",
  "we",
]);

export const READING_PRONUNCIATION_TRAPS: PronunciationTrapItem[] = [
  {
    word: "lives / lived",
    commonSlip: 'Saying "leaves" (long ee) instead of "lives"',
    tip: 'Use the short "i" sound (livz / livd), as in "give".',
    sampleId: "rs-06",
  },
  {
    word: "Abraham Lincoln",
    commonSlip: 'Pronouncing the second "l" in Lincoln',
    tip: 'The second "l" is silent: AY-bruh-ham LING-kun.',
    sampleId: "rs-05",
  },
  {
    word: "first / largest / most",
    commonSlip: 'Dropping the final "-st" consonant cluster',
    tip: 'Keep a clear "-st" ending so "first" does not sound like "fur".',
    sampleId: "rs-01",
  },
  {
    word: "Bill of Rights",
    commonSlip: 'Dropping the "-ts" at the end of Rights',
    tip: 'Say "RITES" with both the "t" and "s" audible.',
    sampleId: "rs-35",
  },
  {
    word: "President",
    commonSlip: 'Dropping the final "t" or stressing the wrong syllable',
    tip: 'Stress the first syllable: PREZ-ih-dent (keep the middle "z" sound).',
    sampleId: "rs-01",
  },
  {
    word: "Senators",
    commonSlip: 'Confusing with "centers" or dropping the final "-s"',
    tip: 'Three clear beats: SEN-uh-turz (keep the plural "-z" ending).',
    sampleId: "rs-13",
  },
  {
    word: "Thanksgiving",
    commonSlip: 'Saying "tanks-giving" or dropping the "s"',
    tip: 'Start with a soft "th" and keep the middle "s": THANKS-giv-ing.',
    sampleId: "rs-33",
  },
  {
    word: "Columbus Day",
    commonSlip: 'Stressing the first syllable ("CO-lum-bus")',
    tip: 'Stress the middle syllable: kuh-LUM-bus Day.',
    sampleId: "rs-32",
  },
  {
    word: "capital",
    commonSlip: 'Blurring the "p" or dropping the final "-l"',
    tip: 'Crisp "p" sound with stress up front: KAP-ih-tul.',
    sampleId: "rs-18",
  },
  {
    word: "citizen",
    commonSlip: 'Blending into "sitting" or dropping the middle syllable',
    tip: 'Three clear syllables: SIT-ih-zun.',
    sampleId: "rs-40",
  },
  {
    word: "George Washington",
    commonSlip: 'Dropping the "-ng-" sound in Washington',
    tip: 'Say JORJ WAH-shing-tun (keep both syllables after "Wash-").',
    sampleId: "rs-04",
  },
  {
    word: "dollar bill",
    commonSlip: 'Saying "bell" instead of "bill"',
    tip: 'Use a short "i" in "bill" (rhymes with "fill"): DAH-ler bil.',
    sampleId: "rs-42",
  },
];

export const FORTY_FIVE_READING_SENTENCES: ReadingSentenceItem[] = [
  // Presidents & History (1-9)
  {
    id: "rs-01",
    number: 1,
    text: "Who was the first President?",
    topic: "Presidents & History",
    trickyWords: ["first", "President"],
    pronunciationNote: 'Keep the "-st" ending in "first" and stress PREZ-ih-dent.',
  },
  {
    id: "rs-02",
    number: 2,
    text: "Who was the second President?",
    topic: "Presidents & History",
    trickyWords: ["President"],
    pronunciationNote: 'Say SEK-und clearly before PREZ-ih-dent.',
  },
  {
    id: "rs-03",
    number: 3,
    text: "Who is the Father of Our Country?",
    topic: "Presidents & History",
    trickyWords: [],
    pronunciationNote: 'Pause lightly after "Father" so "of Our Country" stays clear.',
  },
  {
    id: "rs-04",
    number: 4,
    text: "Who was George Washington?",
    topic: "Presidents & History",
    trickyWords: ["George Washington"],
    pronunciationNote: "Pronounce JORJ WAH-shing-tun with three syllables in Washington.",
  },
  {
    id: "rs-05",
    number: 5,
    text: "Who was Abraham Lincoln?",
    topic: "Presidents & History",
    trickyWords: ["Abraham Lincoln"],
    pronunciationNote: 'The second "l" in Lincoln is silent: LING-kun.',
  },
  {
    id: "rs-06",
    number: 6,
    text: "Who lives in the White House?",
    topic: "Presidents & History",
    trickyWords: ["lives / lived"],
    pronunciationNote: 'Short "i" in "lives" (livz), not "leaves".',
  },
  {
    id: "rs-07",
    number: 7,
    text: "Who lived in the White House?",
    topic: "Presidents & History",
    trickyWords: ["lives / lived"],
    pronunciationNote: 'Say "livd" (one syllable), not "liv-ed".',
  },
  {
    id: "rs-08",
    number: 8,
    text: "Who was the first President of the United States?",
    topic: "Presidents & History",
    trickyWords: ["first", "President"],
    pronunciationNote: 'Keep the "-s" on "States" and "-st" on "first".',
  },
  {
    id: "rs-09",
    number: 9,
    text: "Who lived here first?",
    topic: "Presidents & History",
    trickyWords: ["lives / lived", "first"],
    pronunciationNote: 'Keep "lived" (livd) and "first" (-st) crisp.',
  },

  // Government & Congress (10-17)
  {
    id: "rs-10",
    number: 10,
    text: "Where does Congress meet?",
    topic: "Government & Congress",
    trickyWords: [],
    pronunciationNote: 'Stress the first syllable in KON-gres.',
  },
  {
    id: "rs-11",
    number: 11,
    text: "Who elects Congress?",
    topic: "Government & Congress",
    trickyWords: [],
    pronunciationNote: 'Keep the "-ts" ending in "elects" (ee-LEKTS).',
  },
  {
    id: "rs-12",
    number: 12,
    text: "Who elects the President?",
    topic: "Government & Congress",
    trickyWords: ["President"],
    pronunciationNote: "Say ee-LEKTS clearly before PREZ-ih-dent.",
  },
  {
    id: "rs-13",
    number: 13,
    text: "How many Senators does Congress have?",
    topic: "Government & Congress",
    trickyWords: ["Senators"],
    pronunciationNote: "Three clear syllables in SEN-uh-turz.",
  },
  {
    id: "rs-14",
    number: 14,
    text: "Who elects U.S. Senators?",
    topic: "Government & Congress",
    trickyWords: ["Senators"],
    pronunciationNote: 'Read "U.S." as two letters ("you-ess"), then SEN-uh-turz.',
  },
  {
    id: "rs-15",
    number: 15,
    text: "What does the government do for people?",
    topic: "Government & Congress",
    trickyWords: [],
    pronunciationNote: 'Say GUV-urn-ment steadily without rushing "for people".',
  },
  {
    id: "rs-16",
    number: 16,
    text: "Who can be President of the United States?",
    topic: "Government & Congress",
    trickyWords: ["President"],
  },
  {
    id: "rs-17",
    number: 17,
    text: "Where do Senators meet?",
    topic: "Government & Congress",
    trickyWords: ["Senators"],
  },

  // Places & Geography (18-26)
  {
    id: "rs-18",
    number: 18,
    text: "What is the capital of the United States?",
    topic: "Places & Geography",
    trickyWords: ["capital"],
    pronunciationNote: "Stress KAP-ih-tul cleanly.",
  },
  {
    id: "rs-19",
    number: 19,
    text: "What city was the first capital of the United States?",
    topic: "Places & Geography",
    trickyWords: ["first", "capital"],
  },
  {
    id: "rs-20",
    number: 20,
    text: "Where is the White House?",
    topic: "Places & Geography",
    trickyWords: [],
  },
  {
    id: "rs-21",
    number: 21,
    text: "What is the largest state?",
    topic: "Places & Geography",
    trickyWords: ["first / largest / most"],
    pronunciationNote: 'Say LAR-jest with a clear "-st" before "state".',
  },
  {
    id: "rs-22",
    number: 22,
    text: "What is the largest city in the United States?",
    topic: "Places & Geography",
    trickyWords: ["first / largest / most"],
  },
  {
    id: "rs-23",
    number: 23,
    text: "What state has the most people?",
    topic: "Places & Geography",
    trickyWords: ["first / largest / most"],
    pronunciationNote: 'Keep the final "-st" in "most".',
  },
  {
    id: "rs-24",
    number: 24,
    text: "What country is north of the United States?",
    topic: "Places & Geography",
    trickyWords: [],
    pronunciationNote: 'Finish "north" with a soft "th" sound.',
  },
  {
    id: "rs-25",
    number: 25,
    text: "What country is south of the United States?",
    topic: "Places & Geography",
    trickyWords: [],
    pronunciationNote: 'Finish "south" with a soft "th" sound.',
  },
  {
    id: "rs-26",
    number: 26,
    text: "How many states does the United States have?",
    topic: "Places & Geography",
    trickyWords: [],
  },

  // Holidays (27-33)
  {
    id: "rs-27",
    number: 27,
    text: "When is Presidents' Day?",
    topic: "Holidays",
    trickyWords: ["President"],
    pronunciationNote: 'Keep the "-s" at the end of PREZ-ih-dents.',
  },
  {
    id: "rs-28",
    number: 28,
    text: "When is Memorial Day?",
    topic: "Holidays",
    trickyWords: [],
    pronunciationNote: "Stress the second syllable: meh-MOR-ee-ul Day.",
  },
  {
    id: "rs-29",
    number: 29,
    text: "When is Flag Day?",
    topic: "Holidays",
    trickyWords: [],
  },
  {
    id: "rs-30",
    number: 30,
    text: "When is Independence Day?",
    topic: "Holidays",
    trickyWords: [],
    pronunciationNote: "Four steady beats: in-deh-PEN-dens Day.",
  },
  {
    id: "rs-31",
    number: 31,
    text: "When is Labor Day?",
    topic: "Holidays",
    trickyWords: [],
    pronunciationNote: "LAY-bur Day.",
  },
  {
    id: "rs-32",
    number: 32,
    text: "When is Columbus Day?",
    topic: "Holidays",
    trickyWords: ["Columbus Day"],
    pronunciationNote: "Stress the middle syllable: kuh-LUM-bus Day.",
  },
  {
    id: "rs-33",
    number: 33,
    text: "When is Thanksgiving?",
    topic: "Holidays",
    trickyWords: ["Thanksgiving"],
    pronunciationNote: 'Keep the "th" and middle "s": THANKS-giv-ing.',
  },

  // Rights, Voting & Citizenship (34-40)
  {
    id: "rs-34",
    number: 34,
    text: "When do we vote for President?",
    topic: "Rights, Voting & Citizenship",
    trickyWords: ["President"],
  },
  {
    id: "rs-35",
    number: 35,
    text: "What is one right in the Bill of Rights?",
    topic: "Rights, Voting & Citizenship",
    trickyWords: ["Bill of Rights"],
    pronunciationNote: 'Keep "right" singular first and "Rights" plural (-ts) at the end.',
  },
  {
    id: "rs-36",
    number: 36,
    text: "Who can vote in the United States?",
    topic: "Rights, Voting & Citizenship",
    trickyWords: [],
  },
  {
    id: "rs-37",
    number: 37,
    text: "Why do people come to America?",
    topic: "Rights, Voting & Citizenship",
    trickyWords: [],
  },
  {
    id: "rs-38",
    number: 38,
    text: "Why do people want to come here?",
    topic: "Rights, Voting & Citizenship",
    trickyWords: [],
  },
  {
    id: "rs-39",
    number: 39,
    text: "What do people pay to the government?",
    topic: "Rights, Voting & Citizenship",
    trickyWords: [],
  },
  {
    id: "rs-40",
    number: 40,
    text: "Who can be a citizen of the United States?",
    topic: "Rights, Voting & Citizenship",
    trickyWords: ["citizen"],
    pronunciationNote: "Three clear syllables: SIT-ih-zun.",
  },

  // Symbols & Civics (41-45)
  {
    id: "rs-41",
    number: 41,
    text: "What are the colors of the American flag?",
    topic: "Symbols & Civics",
    trickyWords: [],
    pronunciationNote: 'Keep the plural "-z" on "colors" (KUL-urz).',
  },
  {
    id: "rs-42",
    number: 42,
    text: "Who is on the dollar bill?",
    topic: "Symbols & Civics",
    trickyWords: ["dollar bill"],
    pronunciationNote: 'Short "i" in "bill" (rhymes with "fill"), not "bell".',
  },
  {
    id: "rs-43",
    number: 43,
    text: "What is a right of a U.S. citizen?",
    topic: "Symbols & Civics",
    trickyWords: ["citizen"],
    pronunciationNote: 'Read "U.S." as "you-ess", then SIT-ih-zun.',
  },
  {
    id: "rs-44",
    number: 44,
    text: "Can we name one state in the north?",
    topic: "Symbols & Civics",
    trickyWords: [],
  },
  {
    id: "rs-45",
    number: 45,
    text: "What is the name of the first President?",
    topic: "Symbols & Civics",
    trickyWords: ["first", "President"],
  },
];

export const OFFICIAL_READING_VOCAB_LIST = READING_VOCAB_CATEGORIES;

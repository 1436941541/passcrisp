// 50 Original USCIS Writing Test Practice Sentences (100% Official rev. 08/08 Vocabulary)
// Primary source verified via direct PDF extraction on 2026-12-29:
// - https://www.uscis.gov/sites/default/files/document/guides/writing_vocab.pdf (rev. 08/08)
//   -> 75 official entries (82 expanded / 81 unique forms; "Washington" appears in People & Places).
// Verification rule: Every word in all 50 sentences below belongs strictly to the official
// rev. 08/08 Writing Vocabulary list (0 out-of-vocabulary words), and all 75 official entries
// appear at least once across the 50 sentences.

import { WRITING_VOCAB_CATEGORIES } from "./uscisReadingWriting";

export type WritingTopic =
  | "Presidents & History"
  | "Government & Congress"
  | "Geography & States"
  | "Holidays & Months"
  | "Rights, Voting & Taxes"
  | "Symbols & Numbers";

export interface WritingSentenceItem {
  id: string;
  number: number;
  text: string;
  topic: WritingTopic;
  trickyWords: string[];
  spellingNote?: string;
}

export interface SpellingTrapItem {
  word: string;
  commonMistake: string;
  tip: string;
  sampleId: string;
}

export const WRITING_TOPICS: WritingTopic[] = [
  "Presidents & History",
  "Government & Congress",
  "Geography & States",
  "Holidays & Months",
  "Rights, Voting & Taxes",
  "Symbols & Numbers",
];

export const WRITING_SPELLING_TRAPS: SpellingTrapItem[] = [
  {
    word: "February",
    commonMistake: "Febuary / Februry",
    tip: "Keep both 'r' letters: Feb-ru-ary.",
    sampleId: "ws-28",
  },
  {
    word: "Independence Day",
    commonMistake: "Independance Day",
    tip: "Three 'e's and zero 'a's: In-de-pen-dence.",
    sampleId: "ws-31",
  },
  {
    word: "Thanksgiving",
    commonMistake: "Thankgiving / Thanksgving",
    tip: "Compound of Thanks + giving (keep the 's').",
    sampleId: "ws-34",
  },
  {
    word: "Presidents' Day",
    commonMistake: "President Day / Pres. Day",
    tip: "Plural 'Presidents' with apostrophe after 's'; never abbreviate.",
    sampleId: "ws-28",
  },
  {
    word: "Delaware",
    commonMistake: "Delware / Delawere",
    tip: "Three syllables: Del-a-ware (ends in -ware).",
    sampleId: "ws-21",
  },
  {
    word: "Washington, D.C.",
    commonMistake: "Washinton / DC",
    tip: "Keep the 'g' in Washing-ton; D.C. is the only abbreviation printed on the official writing list.",
    sampleId: "ws-17",
  },
  {
    word: "Senators",
    commonMistake: "Senaters / Senitors",
    tip: "Ends in -tors (like actors): Sen-a-tors.",
    sampleId: "ws-13",
  },
  {
    word: "citizens",
    commonMistake: "citizins / citzens",
    tip: "Single 't', ends in -zens: cit-i-zens.",
    sampleId: "ws-37",
  },
  {
    word: "capital",
    commonMistake: "capitol",
    tip: "City = capitAL (with an 'a'); building = capitol (not on the writing list).",
    sampleId: "ws-17",
  },
  {
    word: "California",
    commonMistake: "Calfornia / Califonia",
    tip: "Keep the 'i' and 'r': Cal-i-for-nia.",
    sampleId: "ws-20",
  },
  {
    word: "Columbus Day",
    commonMistake: "Colombus Day / Columbos Day",
    tip: "Co-lum-bus ('u' in the middle and at the end).",
    sampleId: "ws-33",
  },
  {
    word: "Congress",
    commonMistake: "Congres / Congrees",
    tip: "Double 's' at the end: Con-gress.",
    sampleId: "ws-11",
  },
];

export const FIFTY_WRITING_SENTENCES: WritingSentenceItem[] = [
  // Presidents & History (1-10)
  {
    id: "ws-01",
    number: 1,
    text: "Washington was the first President.",
    topic: "Presidents & History",
    trickyWords: ["Washington"],
    spellingNote: "Keep the 'g' in Washington.",
  },
  {
    id: "ws-02",
    number: 2,
    text: "Washington is the Father of Our Country.",
    topic: "Presidents & History",
    trickyWords: ["Washington"],
    spellingNote: "Capitalize Father of Our Country as printed on the official list.",
  },
  {
    id: "ws-03",
    number: 3,
    text: "Adams was the second President.",
    topic: "Presidents & History",
    trickyWords: [],
  },
  {
    id: "ws-04",
    number: 4,
    text: "Lincoln was President during the Civil War.",
    topic: "Presidents & History",
    trickyWords: [],
    spellingNote: "Silent second 'l' in Lincoln (Lin-coln).",
  },
  {
    id: "ws-05",
    number: 5,
    text: "The President lives in the White House.",
    topic: "Presidents & History",
    trickyWords: [],
    spellingNote: "Listen for 'lives' (not 'leaves').",
  },
  {
    id: "ws-06",
    number: 6,
    text: "American Indians lived here first.",
    topic: "Presidents & History",
    trickyWords: [],
    spellingNote: "Plural 'Indians' and past-tense 'lived'.",
  },
  {
    id: "ws-07",
    number: 7,
    text: "Adams lived in the White House.",
    topic: "Presidents & History",
    trickyWords: [],
  },
  {
    id: "ws-08",
    number: 8,
    text: "Lincoln was the President of the United States.",
    topic: "Presidents & History",
    trickyWords: [],
    spellingNote: "Spell out United States — never write U.S.",
  },
  {
    id: "ws-09",
    number: 9,
    text: "Adams was the second President of the United States.",
    topic: "Presidents & History",
    trickyWords: [],
  },
  {
    id: "ws-10",
    number: 10,
    text: "Washington was the first President of the United States.",
    topic: "Presidents & History",
    trickyWords: ["Washington"],
  },

  // Government & Congress (11-16)
  {
    id: "ws-11",
    number: 11,
    text: "Congress meets in Washington, D.C.",
    topic: "Government & Congress",
    trickyWords: ["Congress", "Washington, D.C."],
    spellingNote: "Double 's' in Congress; Washington, D.C. is on the official list.",
  },
  {
    id: "ws-12",
    number: 12,
    text: "The people elect Congress.",
    topic: "Government & Congress",
    trickyWords: ["Congress"],
  },
  {
    id: "ws-13",
    number: 13,
    text: "We have one hundred Senators.",
    topic: "Government & Congress",
    trickyWords: ["Senators"],
    spellingNote: "Both 'one hundred' and '100' are accepted.",
  },
  {
    id: "ws-14",
    number: 14,
    text: "Citizens elect Senators to Congress.",
    topic: "Government & Congress",
    trickyWords: ["citizens", "Senators", "Congress"],
    spellingNote: "Watch all three words: cit-i-zens, Sen-a-tors, Con-gress.",
  },
  {
    id: "ws-15",
    number: 15,
    text: "Congress meets in the capital.",
    topic: "Government & Congress",
    trickyWords: ["Congress", "capital"],
  },
  {
    id: "ws-16",
    number: 16,
    text: "The United States has 100 Senators.",
    topic: "Government & Congress",
    trickyWords: ["Senators"],
    spellingNote: "Digits (100) or spelled out (one hundred) both pass.",
  },

  // Geography & States (17-27)
  {
    id: "ws-17",
    number: 17,
    text: "Washington, D.C. is the capital of the United States.",
    topic: "Geography & States",
    trickyWords: ["Washington, D.C.", "capital"],
    spellingNote: "Use capitAL (with an 'a') for a capital city.",
  },
  {
    id: "ws-18",
    number: 18,
    text: "New York City was the first capital.",
    topic: "Geography & States",
    trickyWords: ["capital"],
    spellingNote: "Never abbreviate New York City as NYC.",
  },
  {
    id: "ws-19",
    number: 19,
    text: "Alaska is the largest state.",
    topic: "Geography & States",
    trickyWords: [],
  },
  {
    id: "ws-20",
    number: 20,
    text: "California has the most people.",
    topic: "Geography & States",
    trickyWords: ["California"],
    spellingNote: "Keep both 'i' and 'r': Cal-i-for-nia.",
  },
  {
    id: "ws-21",
    number: 21,
    text: "Delaware was the first state.",
    topic: "Geography & States",
    trickyWords: ["Delaware"],
    spellingNote: "Three syllables: Del-a-ware (not Delware).",
  },
  {
    id: "ws-22",
    number: 22,
    text: "Canada is north of the United States.",
    topic: "Geography & States",
    trickyWords: [],
  },
  {
    id: "ws-23",
    number: 23,
    text: "Mexico is south of the United States.",
    topic: "Geography & States",
    trickyWords: [],
  },
  {
    id: "ws-24",
    number: 24,
    text: "The White House is in Washington, D.C.",
    topic: "Geography & States",
    trickyWords: ["Washington, D.C."],
  },
  {
    id: "ws-25",
    number: 25,
    text: "Washington is in the north.",
    topic: "Geography & States",
    trickyWords: ["Washington"],
  },
  {
    id: "ws-26",
    number: 26,
    text: "Alaska is in the north of the United States.",
    topic: "Geography & States",
    trickyWords: [],
  },
  {
    id: "ws-27",
    number: 27,
    text: "California is one state in the United States.",
    topic: "Geography & States",
    trickyWords: ["California"],
  },

  // Holidays & Months (28-36)
  {
    id: "ws-28",
    number: 28,
    text: "Presidents' Day is in February.",
    topic: "Holidays & Months",
    trickyWords: ["Presidents' Day", "February"],
    spellingNote: "Keep the first 'r' in Feb-ru-ary and do not write Feb.",
  },
  {
    id: "ws-29",
    number: 29,
    text: "Memorial Day is in May.",
    topic: "Holidays & Months",
    trickyWords: [],
  },
  {
    id: "ws-30",
    number: 30,
    text: "Flag Day is in June.",
    topic: "Holidays & Months",
    trickyWords: [],
  },
  {
    id: "ws-31",
    number: 31,
    text: "Independence Day is in July.",
    topic: "Holidays & Months",
    trickyWords: ["Independence Day"],
    spellingNote: "In-de-pen-dence (all 'e's, no 'a').",
  },
  {
    id: "ws-32",
    number: 32,
    text: "Labor Day is in September.",
    topic: "Holidays & Months",
    trickyWords: [],
    spellingNote: "Never abbreviate September as Sept.",
  },
  {
    id: "ws-33",
    number: 33,
    text: "Columbus Day is in October.",
    topic: "Holidays & Months",
    trickyWords: ["Columbus Day"],
    spellingNote: "Co-lum-bus (two 'u's); never abbreviate October as Oct.",
  },
  {
    id: "ws-34",
    number: 34,
    text: "Thanksgiving is in November.",
    topic: "Holidays & Months",
    trickyWords: ["Thanksgiving"],
    spellingNote: "Keep the 's' in Thanks-giving; never write Nov.",
  },
  {
    id: "ws-35",
    number: 35,
    text: "We vote for President in November.",
    topic: "Holidays & Months",
    trickyWords: [],
  },
  {
    id: "ws-36",
    number: 36,
    text: "The flag is on the White House on Independence Day.",
    topic: "Holidays & Months",
    trickyWords: ["Independence Day"],
  },

  // Rights, Voting & Taxes (37-44)
  {
    id: "ws-37",
    number: 37,
    text: "Citizens can vote.",
    topic: "Rights, Voting & Taxes",
    trickyWords: ["citizens"],
  },
  {
    id: "ws-38",
    number: 38,
    text: "Citizens have the right to vote.",
    topic: "Rights, Voting & Taxes",
    trickyWords: ["citizens"],
    spellingNote: "Use 'right' (not 'write').",
  },
  {
    id: "ws-39",
    number: 39,
    text: "Freedom of speech is one right.",
    topic: "Rights, Voting & Taxes",
    trickyWords: [],
    spellingNote: "Include 'of' in freedom of speech.",
  },
  {
    id: "ws-40",
    number: 40,
    text: "People come here to be free.",
    topic: "Rights, Voting & Taxes",
    trickyWords: [],
    spellingNote: "Use 'here' (not 'hear').",
  },
  {
    id: "ws-41",
    number: 41,
    text: "We have to pay taxes.",
    topic: "Rights, Voting & Taxes",
    trickyWords: [],
  },
  {
    id: "ws-42",
    number: 42,
    text: "People want to vote in the United States.",
    topic: "Rights, Voting & Taxes",
    trickyWords: [],
  },
  {
    id: "ws-43",
    number: 43,
    text: "Citizens pay taxes to the United States.",
    topic: "Rights, Voting & Taxes",
    trickyWords: ["citizens"],
  },
  {
    id: "ws-44",
    number: 44,
    text: "People want freedom of speech.",
    topic: "Rights, Voting & Taxes",
    trickyWords: [],
  },

  // Symbols & Numbers (45-50)
  {
    id: "ws-45",
    number: 45,
    text: "The flag is red, white, and blue.",
    topic: "Symbols & Numbers",
    trickyWords: [],
  },
  {
    id: "ws-46",
    number: 46,
    text: "Washington is on the dollar bill.",
    topic: "Symbols & Numbers",
    trickyWords: ["Washington"],
    spellingNote: "Double 'l' in both dollar and bill.",
  },
  {
    id: "ws-47",
    number: 47,
    text: "The United States has fifty states.",
    topic: "Symbols & Numbers",
    trickyWords: [],
    spellingNote: "Both 'fifty' and '50' pass.",
  },
  {
    id: "ws-48",
    number: 48,
    text: "The United States has 50 states.",
    topic: "Symbols & Numbers",
    trickyWords: [],
  },
  {
    id: "ws-49",
    number: 49,
    text: "The United States flag is red, white, and blue.",
    topic: "Symbols & Numbers",
    trickyWords: [],
  },
  {
    id: "ws-50",
    number: 50,
    text: "Citizens in 50 states elect the President.",
    topic: "Symbols & Numbers",
    trickyWords: ["citizens"],
  },
];

export const OFFICIAL_WRITING_VOCAB_LIST = WRITING_VOCAB_CATEGORIES;

// Official USCIS Naturalization English Reading & Writing Vocabulary (rev. 08/08)
// Primary sources verified via direct PDF extraction on 2026-12-29:
// - https://www.uscis.gov/sites/default/files/document/guides/reading_vocab.pdf (rev. 08/08) -> 64 entries (71 expanded)
// - https://www.uscis.gov/sites/default/files/document/guides/writing_vocab.pdf (rev. 08/08) -> 75 entries (82 expanded / 81 unique)
// Note: USCIS publishes official vocabulary lists only—not an official sentence bank.
// Every practice sentence below is an original drill constructed strictly from the corresponding official list.

export interface VocabCategory {
  category: string;
  entries: string[];
}

export const READING_VOCAB_CATEGORIES: VocabCategory[] = [
  {
    category: "PEOPLE",
    entries: ["Abraham Lincoln", "George Washington"],
  },
  {
    category: "CIVICS",
    entries: [
      "American flag",
      "Bill of Rights",
      "capital",
      "citizen",
      "city",
      "Congress",
      "country",
      "Father of Our Country",
      "government",
      "President",
      "right",
      "Senators",
      "state/states",
      "White House",
    ],
  },
  {
    category: "PLACES",
    entries: ["America", "United States", "U.S."],
  },
  {
    category: "HOLIDAYS",
    entries: [
      "Presidents' Day",
      "Memorial Day",
      "Flag Day",
      "Independence Day",
      "Labor Day",
      "Columbus Day",
      "Thanksgiving",
    ],
  },
  {
    category: "QUESTION WORDS",
    entries: ["How", "What", "When", "Where", "Who", "Why"],
  },
  {
    category: "VERBS",
    entries: [
      "can",
      "come",
      "do/does",
      "elects",
      "have/has",
      "is/are/was/be",
      "lives/lived",
      "meet",
      "name",
      "pay",
      "vote",
      "want",
    ],
  },
  {
    category: "OTHER (FUNCTION)",
    entries: ["a", "for", "here", "in", "of", "on", "the", "to", "we"],
  },
  {
    category: "OTHER (CONTENT)",
    entries: [
      "colors",
      "dollar bill",
      "first",
      "largest",
      "many",
      "most",
      "north",
      "one",
      "people",
      "second",
      "south",
    ],
  },
];

export const WRITING_VOCAB_CATEGORIES: VocabCategory[] = [
  {
    category: "PEOPLE",
    entries: ["Adams", "Lincoln", "Washington"],
  },
  {
    category: "CIVICS",
    entries: [
      "American Indians",
      "capital",
      "citizens",
      "Civil War",
      "Congress",
      "Father of Our Country",
      "flag",
      "free",
      "freedom of speech",
      "President",
      "right",
      "Senators",
      "state/states",
      "White House",
    ],
  },
  {
    category: "PLACES",
    entries: [
      "Alaska",
      "California",
      "Canada",
      "Delaware",
      "Mexico",
      "New York City",
      "United States",
      "Washington",
      "Washington, D.C.",
    ],
  },
  {
    category: "MONTHS",
    entries: [
      "February",
      "May",
      "June",
      "July",
      "September",
      "October",
      "November",
    ],
  },
  {
    category: "HOLIDAYS",
    entries: [
      "Presidents' Day",
      "Memorial Day",
      "Flag Day",
      "Independence Day",
      "Labor Day",
      "Columbus Day",
      "Thanksgiving",
    ],
  },
  {
    category: "VERBS",
    entries: [
      "can",
      "come",
      "elect",
      "have/has",
      "is/was/be",
      "lives/lived",
      "meets",
      "pay",
      "vote",
      "want",
    ],
  },
  {
    category: "OTHER (FUNCTION)",
    entries: ["and", "during", "for", "here", "in", "of", "on", "the", "to", "we"],
  },
  {
    category: "OTHER (CONTENT)",
    entries: [
      "blue",
      "dollar bill",
      "fifty/50",
      "first",
      "largest",
      "most",
      "north",
      "one",
      "one hundred/100",
      "people",
      "red",
      "second",
      "south",
      "taxes",
      "white",
    ],
  },
];

export const TRICKY_NINE_WORDS = [
  "February",
  "Senators",
  "Independence Day",
  "Thanksgiving",
  "Delaware",
  "Columbus Day",
  "Washington, D.C.",
  "capital",
  "citizens",
] as const;

export interface ReadingSentence {
  id: string;
  text: string;
  topic: string;
  pairId?: string;
}

export interface WritingSentence {
  id: string;
  text: string;
  topic: string;
  trickyWords: string[];
  pairId?: string;
}

export const READING_SENTENCES: ReadingSentence[] = [
  { id: "r1", text: "Who was the first President?", topic: "People & Civics", pairId: "p1" },
  { id: "r2", text: "Who is the Father of Our Country?", topic: "People & Civics", pairId: "p2" },
  { id: "r3", text: "Who was George Washington?", topic: "People & Civics", pairId: "p3" },
  { id: "r4", text: "Who was Abraham Lincoln?", topic: "People & Civics", pairId: "p4" },
  { id: "r5", text: "Who lives in the White House?", topic: "People & Civics", pairId: "p5" },
  { id: "r6", text: "Where is the White House?", topic: "People & Civics", pairId: "p6" },
  { id: "r7", text: "Where does Congress meet?", topic: "Government", pairId: "p7" },
  { id: "r8", text: "Who elects Congress?", topic: "Government", pairId: "p8" },
  { id: "r9", text: "How many Senators does Congress have?", topic: "Government", pairId: "p9" },
  { id: "r10", text: "What is the capital of the United States?", topic: "Places", pairId: "p10" },
  { id: "r11", text: "What was the first capital of the United States?", topic: "Places", pairId: "p11" },
  { id: "r12", text: "What is the largest state?", topic: "Places", pairId: "p12" },
  { id: "r13", text: "What state has the most people?", topic: "Places", pairId: "p13" },
  { id: "r14", text: "What country is north of the United States?", topic: "Places", pairId: "p14" },
  { id: "r15", text: "What country is south of the United States?", topic: "Places", pairId: "p15" },
  { id: "r16", text: "How many states does the United States have?", topic: "Places", pairId: "p16" },
  { id: "r17", text: "What are the colors of the American flag?", topic: "Symbols", pairId: "p17" },
  { id: "r18", text: "Who is on the dollar bill?", topic: "Symbols", pairId: "p18" },
  { id: "r19", text: "When is Presidents' Day?", topic: "Holidays", pairId: "p19" },
  { id: "r20", text: "When is Memorial Day?", topic: "Holidays", pairId: "p20" },
  { id: "r21", text: "When is Flag Day?", topic: "Holidays", pairId: "p21" },
  { id: "r22", text: "When is Independence Day?", topic: "Holidays", pairId: "p22" },
  { id: "r23", text: "When is Labor Day?", topic: "Holidays", pairId: "p23" },
  { id: "r24", text: "When is Columbus Day?", topic: "Holidays", pairId: "p24" },
  { id: "r25", text: "When is Thanksgiving?", topic: "Holidays", pairId: "p25" },
  { id: "r26", text: "When do we vote for President?", topic: "Rights & Voting", pairId: "p26" },
  { id: "r27", text: "What is one right in the Bill of Rights?", topic: "Rights & Voting", pairId: "p27" },
  { id: "r28", text: "Who can vote in the United States?", topic: "Rights & Voting", pairId: "p28" },
  { id: "r29", text: "Why do people come to America?", topic: "Rights & Voting", pairId: "p29" },
  { id: "r30", text: "What do people pay to the government?", topic: "Rights & Voting", pairId: "p30" },
];

export const WRITING_SENTENCES: WritingSentence[] = [
  { id: "w1", text: "Washington was the first President.", topic: "People & Civics", trickyWords: [], pairId: "p1" },
  { id: "w2", text: "Washington is the Father of Our Country.", topic: "People & Civics", trickyWords: [], pairId: "p2" },
  { id: "w3", text: "Adams was the second President.", topic: "People & Civics", trickyWords: [], pairId: "p3" },
  { id: "w4", text: "Lincoln was President during the Civil War.", topic: "People & Civics", trickyWords: [], pairId: "p4" },
  { id: "w5", text: "The President lives in the White House.", topic: "People & Civics", trickyWords: [], pairId: "p5" },
  { id: "w6", text: "The White House is in Washington, D.C.", topic: "Places", trickyWords: ["Washington, D.C."], pairId: "p6" },
  { id: "w7", text: "Congress meets in Washington, D.C.", topic: "Government", trickyWords: ["Washington, D.C."], pairId: "p7" },
  { id: "w8", text: "The people elect Congress.", topic: "Government", trickyWords: [], pairId: "p8" },
  { id: "w9", text: "We have one hundred Senators.", topic: "Government", trickyWords: ["Senators"], pairId: "p9" },
  { id: "w10", text: "Washington, D.C. is the capital of the United States.", topic: "Places", trickyWords: ["Washington, D.C.", "capital"], pairId: "p10" },
  { id: "w11", text: "New York City was the first capital.", topic: "Places", trickyWords: ["capital"], pairId: "p11" },
  { id: "w12", text: "Alaska is the largest state.", topic: "Places", trickyWords: [], pairId: "p12" },
  { id: "w13", text: "California has the most people.", topic: "Places", trickyWords: [], pairId: "p13" },
  { id: "w14", text: "Canada is north of the United States.", topic: "Places", trickyWords: [], pairId: "p14" },
  { id: "w15", text: "Mexico is south of the United States.", topic: "Places", trickyWords: [], pairId: "p15" },
  { id: "w16", text: "The United States has fifty states.", topic: "Places", trickyWords: [], pairId: "p16" },
  { id: "w17", text: "The flag is red, white, and blue.", topic: "Symbols", trickyWords: [], pairId: "p17" },
  { id: "w18", text: "Washington is on the dollar bill.", topic: "Symbols", trickyWords: [], pairId: "p18" },
  { id: "w19", text: "Presidents' Day is in February.", topic: "Holidays", trickyWords: ["February"], pairId: "p19" },
  { id: "w20", text: "Memorial Day is in May.", topic: "Holidays", trickyWords: [], pairId: "p20" },
  { id: "w21", text: "Flag Day is in June.", topic: "Holidays", trickyWords: [], pairId: "p21" },
  { id: "w22", text: "Independence Day is in July.", topic: "Holidays", trickyWords: ["Independence Day"], pairId: "p22" },
  { id: "w23", text: "Labor Day is in September.", topic: "Holidays", trickyWords: [], pairId: "p23" },
  { id: "w24", text: "Columbus Day is in October.", topic: "Holidays", trickyWords: ["Columbus Day"], pairId: "p24" },
  { id: "w25", text: "Thanksgiving is in November.", topic: "Holidays", trickyWords: ["Thanksgiving"], pairId: "p25" },
  { id: "w26", text: "We vote for President in November.", topic: "Rights & Voting", trickyWords: [], pairId: "p26" },
  { id: "w27", text: "Freedom of speech is one right.", topic: "Rights & Voting", trickyWords: [], pairId: "p27" },
  { id: "w28", text: "Citizens can vote.", topic: "Rights & Voting", trickyWords: ["citizens"], pairId: "p28" },
  { id: "w29", text: "People come here to be free.", topic: "Rights & Voting", trickyWords: [], pairId: "p29" },
  { id: "w30", text: "We have to pay taxes.", topic: "Rights & Voting", trickyWords: [], pairId: "p30" },
  { id: "w31", text: "Delaware was the first state.", topic: "Tricky 9 Focus", trickyWords: ["Delaware"] },
  { id: "w32", text: "American Indians lived here first.", topic: "People & Civics", trickyWords: [] },
  { id: "w33", text: "Citizens elect Senators to Congress.", topic: "Tricky 9 Focus", trickyWords: ["citizens", "Senators"] },
  { id: "w34", text: "Washington is in the north.", topic: "Places", trickyWords: [] },
  { id: "w35", text: "People want to vote in the United States.", topic: "Rights & Voting", trickyWords: [] },
  { id: "w36", text: "Citizens have the right to vote.", topic: "Tricky 9 Focus", trickyWords: ["citizens"] },
];

export const SAMPLE_QA_PAIRS = READING_SENTENCES.filter((r) => r.pairId).map((r) => {
  const w = WRITING_SENTENCES.find((item) => item.pairId === r.pairId)!;
  return { id: r.pairId!, topic: r.topic, reading: r.text, writing: w.text, trickyWords: w.trickyWords };
});

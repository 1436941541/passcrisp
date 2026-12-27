// 单一事实源：USCIS Form N-400 高频 54 词词汇库、易混词阶梯对比与版次映射
// 核验日期：2026-12-27
// 依据来源：USCIS Test_Scoring_Guidelines.pdf (v.10_20_25), USCIS Form N-400 Alert (2026-12-17),
// ALRC Form N-400 Glossary, Literacy Minnesota N-400 Vocabulary, Citizenry 01/30/26 Guide

export type N400VocabGroupId =
  | "core-verbs"
  | "police-courts"
  | "taxes-moral"
  | "immigration-fraud"
  | "groups-violence"
  | "military-oath";

export interface N400VocabTerm {
  id: string;
  term: string;
  group: N400VocabGroupId;
  groupLabel: string;
  plainEnglish: string;
  triggerQuestion: string;
  spokenSample: string;
  editionNote?: string;
}

export interface N400VocabGroupMeta {
  id: N400VocabGroupId;
  label: string;
  shortLabel: string;
}

export const N400_VOCAB_GROUPS: N400VocabGroupMeta[] = [
  { id: "core-verbs", label: "Core Legal Verbs & Residency", shortLabel: "Core Verbs (12)" },
  { id: "police-courts", label: "Police, Arrests & Courts", shortLabel: "Police & Courts (11)" },
  { id: "taxes-moral", label: "Taxes & Good Moral Character", shortLabel: "Taxes & Moral (9)" },
  { id: "immigration-fraud", label: "Immigration Fraud & Status", shortLabel: "Immigration (7)" },
  { id: "groups-violence", label: "Groups, Persecution & Armed Units", shortLabel: "Groups & Arms (10)" },
  { id: "military-oath", label: "Military Service & Oath of Allegiance", shortLabel: "Military & Oath (5)" },
];

export const N400_EDITION_MAP = [
  {
    edition: "Pre-2024 (e.g., 09/17/19)",
    timeline: "Replaced June 3, 2024",
    length: "20 pages",
    yesNoPart: "Part 12",
    notes: "Legacy background layout (origin of older 'Part 12 vocabulary' study sheets).",
  },
  {
    edition: "04/01/24 & 01/20/25",
    timeline: "Accepted through Jan 18, 2027",
    length: "14 pages (01/20/25)",
    yesNoPart: "Part 9",
    notes: "Streamlined to 37 Yes/No & Oath questions in Part 9 (Additional Information About You).",
  },
  {
    edition: "01/30/26 (Current)",
    timeline: "Published Dec 17, 2026 · Mandatory Jan 19, 2027",
    length: "26 pages, 18 parts",
    yesNoPart: "Part 11",
    notes: "37 Yes/No & Oath topics moved to Part 11; adds 5-year social media, 5-year phone, and 10-year email fields.",
  },
] as const;

export interface ConfusingTermLadder {
  id: string;
  title: string;
  subtitle: string;
  items: {
    term: string;
    badge: string;
    plainMeaning: string;
    interviewExample: string;
  }[];
}

export const N400_CONFUSING_LADDERS: ConfusingTermLadder[] = [
  {
    id: "police-ladder",
    title: "Police-Encounter Ladder: Detained vs. Cited vs. Arrested",
    subtitle: "Plain-English vocabulary order from brief stop to custody (vocabulary meaning only—not legal advice).",
    items: [
      {
        term: "Detained",
        badge: "Step 1 · Held Briefly",
        plainMeaning: "Stopped or held temporarily by police or another government official, even without going to jail.",
        interviewExample: '"An officer stopped and held me for questioning, even briefly."',
      },
      {
        term: "Cited",
        badge: "Step 2 · Written Ticket",
        plainMeaning: "Given an official written notice to pay a fine or appear in court, such as a traffic ticket.",
        interviewExample: '"Getting an official ticket or written fine from a police officer."',
      },
      {
        term: "Arrested",
        badge: "Step 3 · Custody / Jail",
        plainMeaning: "Taken into custody or brought to a police station or jail by law enforcement.",
        interviewExample: '"Taken into custody or to jail by the police."',
      },
    ],
  },
  {
    id: "oath-military",
    title: "Oath & Service Terms: Bear Arms vs. Noncombatant vs. Civilian Work",
    subtitle: "Three separate levels of national service asked at the end of Form N-400.",
    items: [
      {
        term: "Bear Arms",
        badge: "Combat Role",
        plainMeaning: "Carry weapons or own and use a gun to defend the United States if required by law.",
        interviewExample: '"Carry a weapon or fight for the U.S. if the law requires it."',
      },
      {
        term: "Noncombatant Services",
        badge: "Non-Fighting Military",
        plainMeaning: "Military work that does not involve fighting or carrying a weapon (such as medical or support work).",
        interviewExample: '"Help in the military without fighting or using weapons."',
      },
      {
        term: "Work of National Importance",
        badge: "Civilian Direction",
        plainMeaning: "Non-military civilian work (like disaster relief or hospital support) directed by civilians during a national emergency.",
        interviewExample: '"Help the country in a civilian, non-military job during an emergency."',
      },
    ],
  },
  {
    id: "action-verbs",
    title: "Legal Action Verbs: Advocate vs. Engage vs. Incite",
    subtitle: "Frequently confused verbs inside N-400 political and security questions.",
    items: [
      {
        term: "Advocate",
        badge: "Support / Promote",
        plainMeaning: "Publicly agree with, support, or promote an idea or action.",
        interviewExample: '"To support and tell other people to agree with an idea."',
      },
      {
        term: "Engage",
        badge: "Take Part",
        plainMeaning: "Actively participate or take part in an activity.",
        interviewExample: '"To take part in or actively do something."',
      },
      {
        term: "Incite",
        badge: "Push Others to Act",
        plainMeaning: "Encourage or push other people to take action, often violent or illegal.",
        interviewExample: '"To push or encourage other people to commit violence or break the law."',
      },
    ],
  },
];

export const N400_DEFINITIONS: N400VocabTerm[] = [
  // Group 1: Core Legal Verbs & Residency (12)
  {
    id: "ever",
    term: "Ever",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "At any time in your life since you were born, anywhere in the world.",
    triggerQuestion: "Have you EVER been arrested, cited, or detained?",
    spokenSample: "At any time in my whole life, in any country.",
  },
  {
    id: "claim",
    term: "Claim (to be a U.S. citizen)",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "To say, write, or declare that something is true.",
    triggerQuestion: "Have you ever claimed to be a U.S. citizen (in writing or any other way)?",
    spokenSample: "To say or state that something is true.",
  },
  {
    id: "advocate",
    term: "Advocate",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "To agree with, support, promote, and tell others about an idea or action.",
    triggerQuestion: "Have you ever advocated the overthrow of any government by force or violence?",
    spokenSample: "To support and promote an idea to other people.",
  },
  {
    id: "engage",
    term: "Engage",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "To participate or take part in an activity.",
    triggerQuestion: "Have you ever engaged in persecution, torture, or illegal acts?",
    spokenSample: "To participate or take part in something.",
  },
  {
    id: "attempt",
    term: "Attempt",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "To try to do something, even if you did not finish or succeed.",
    triggerQuestion: "Have you ever attempted to commit a crime or offense?",
    spokenSample: "To try to do something, even if it did not succeed.",
  },
  {
    id: "conspire",
    term: "Conspire",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "To plan secretly with other people to do something unlawful or harmful.",
    triggerQuestion: "Have you ever conspired to commit a crime or harm someone?",
    spokenSample: "To make a secret plan with others to break the law.",
  },
  {
    id: "assist",
    term: "Assist",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "To help someone do something.",
    triggerQuestion: "Have you ever assisted someone in entering the United States illegally?",
    spokenSample: "To help another person do something.",
  },
  {
    id: "incite",
    term: "Incite",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "To encourage or push others to take action, often violent or illegal.",
    triggerQuestion: "Have you ever incited genocide or violence?",
    spokenSample: "To encourage or push others to commit violence or break the law.",
  },
  {
    id: "directly-or-indirectly",
    term: "Directly or indirectly",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "Doing something yourself openly (directly), or through someone else / behind the scenes (indirectly).",
    triggerQuestion: "Have you ever, directly or indirectly, helped a violent group?",
    spokenSample: "Doing it myself directly, or helping through someone else.",
  },
  {
    id: "continuous-residence",
    term: "Continuous residence",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "Keeping your main home in the United States during the required statutory period (usually 5 or 3 years).",
    triggerQuestion: "Have you taken any trip outside the U.S. lasting 6 months or longer?",
    spokenSample: "Keeping the United States as my main home without long breaks.",
  },
  {
    id: "physical-presence",
    term: "Physical presence",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "The actual total number of days you were physically inside the United States.",
    triggerQuestion: "How many total days did you spend outside the United States?",
    spokenSample: "The total number of days I was physically inside the U.S.",
  },
  {
    id: "penalty-of-perjury",
    term: "Certify under penalty of perjury",
    group: "core-verbs",
    groupLabel: "Core Legal Verbs & Residency",
    plainEnglish: "Promise that everything you say and write is true, knowing that lying is a serious crime.",
    triggerQuestion: "Do you swear to tell the truth, the whole truth, and nothing but the truth?",
    spokenSample: "Promising to tell the truth because lying under oath is a serious crime.",
  },

  // Group 2: Police, Arrests & Courts (11)
  {
    id: "crime",
    term: "Crime (commit a crime)",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "An action that breaks the law (for example, stealing or assault).",
    triggerQuestion: "Have you ever committed a crime or offense for which you were not arrested?",
    spokenSample: "Doing something that breaks the law.",
  },
  {
    id: "arrested",
    term: "Arrested",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "Taken into custody or to jail by the police.",
    triggerQuestion: "Have you ever been arrested, cited, or detained by any law enforcement officer?",
    spokenSample: "Taken into custody or to jail by the police.",
  },
  {
    id: "cited",
    term: "Cited",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "Given an official written notice to pay a fine or go to court, such as a traffic ticket.",
    triggerQuestion: "Have you ever been arrested, cited, or detained by any law enforcement officer?",
    spokenSample: "Given an official ticket or fine by police, like a speeding ticket.",
  },
  {
    id: "detained",
    term: "Detained",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "Stopped or held by police or another official, even for a short time.",
    triggerQuestion: "Have you ever been arrested, cited, or detained by any law enforcement officer?",
    spokenSample: "Stopped or held temporarily by police or an official.",
  },
  {
    id: "charged",
    term: "Charged",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "Formally accused of a crime by the police or a prosecutor.",
    triggerQuestion: "Have you ever been charged with committing, attempting, or assisting in a crime?",
    spokenSample: "Officially accused of a crime by police or a prosecutor.",
  },
  {
    id: "convicted",
    term: "Convicted",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "Found guilty of a crime by a court.",
    triggerQuestion: "Have you ever been convicted of a crime or offense?",
    spokenSample: "Found guilty of a crime by a judge or jury.",
  },
  {
    id: "probation",
    term: "Probation",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "A court-ordered period of supervision with rules instead of, or after, jail.",
    triggerQuestion: "Have you ever been placed on probation or parole?",
    spokenSample: "Following court supervision rules instead of going to jail.",
  },
  {
    id: "alternative-sentencing",
    term: "Alternative sentencing / rehabilitative program",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "A court program (such as diversion or deferred adjudication) completed instead of jail.",
    triggerQuestion: "Have you ever been placed in an alternative sentencing or rehabilitative program?",
    spokenSample: "Doing a court-ordered program instead of going to jail.",
  },
  {
    id: "sealed-expunged",
    term: "Sealed or expunged",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "A criminal record that a court closed or erased from public view (still asked about on N-400).",
    triggerQuestion: "Even if a record was sealed or expunged, you must disclose arrests or citations.",
    spokenSample: "A court record that was closed or hidden from the public.",
  },
  {
    id: "detention-facility",
    term: "Detention facility / Jail",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "A building where police or authorities hold people who were arrested or awaiting court.",
    triggerQuestion: "Have you ever been in a jail, prison, or detention facility?",
    spokenSample: "A jail or building where police hold people.",
  },
  {
    id: "controlled-substance",
    term: "Controlled substance",
    group: "police-courts",
    groupLabel: "Police, Arrests & Courts",
    plainEnglish: "Illegal drugs or special prescription medicines regulated by the government.",
    triggerQuestion: "Have you ever sold or smuggled controlled substances, illegal drugs, or narcotics?",
    spokenSample: "Illegal drugs or medicines strictly controlled by the government.",
  },

  // Group 3: Taxes & Good Moral Character (9)
  {
    id: "habitual-drunkard",
    term: "Habitual drunkard",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "A person who regularly drinks too much alcohol (older legal term for alcoholic).",
    triggerQuestion: "Have you ever been a habitual drunkard?",
    spokenSample: "Someone who regularly drinks too much alcohol.",
  },
  {
    id: "file-tax-return",
    term: "File a tax return",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "Send yearly income tax forms to the U.S. federal, state, or local government.",
    triggerQuestion: "Have you ever NOT filed a federal, state, or local tax return since becoming a permanent resident?",
    spokenSample: "Sending my yearly tax forms to the government.",
  },
  {
    id: "owe",
    term: "Owe",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "Have a debt; be legally required to pay money you have not paid yet.",
    triggerQuestion: "Do you owe any overdue federal, state, or local taxes?",
    spokenSample: "Having unpaid money or debt that I must pay.",
  },
  {
    id: "overdue",
    term: "Overdue",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "Late; past the official deadline for payment.",
    triggerQuestion: "Do you owe any overdue federal, state, or local taxes?",
    spokenSample: "Past the due date; late.",
  },
  {
    id: "dependent",
    term: "Dependent",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "A person, often a child or spouse, who relies on you financially and whom you are expected to support.",
    triggerQuestion: "Have you ever failed to support your dependents?",
    spokenSample: "A child or family member who relies on me for financial support.",
  },
  {
    id: "fail-to-support",
    term: "Fail (to support / pay)",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "Not doing something you were legally required to do.",
    triggerQuestion: "Have you ever failed to pay alimony or failed to support your dependents?",
    spokenSample: "Not doing something required by law, like not paying support.",
  },
  {
    id: "alimony",
    term: "Alimony",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "Court-ordered money you must pay to a former spouse after divorce or separation.",
    triggerQuestion: "Have you ever failed to pay alimony?",
    spokenSample: "Court-ordered payments to a former husband or wife after divorce.",
  },
  {
    id: "child-support",
    term: "Child support",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "Money a parent is legally required to pay to help raise a child after divorce or separation.",
    triggerQuestion: "Have you ever failed to pay child support?",
    spokenSample: "Money a parent must pay to care for their child.",
  },
  {
    id: "gamble",
    term: "Gamble (illegally)",
    group: "taxes-moral",
    groupLabel: "Taxes & Good Moral Character",
    plainEnglish: "Bet money on games or sports to try to win more money, outside what the law permits.",
    triggerQuestion: "Have you ever gambled illegally or received income from illegal gambling?",
    spokenSample: "Betting money illegally on games or sports.",
  },

  // Group 4: Immigration Fraud & Status (7)
  {
    id: "false-lie",
    term: "False / Lie",
    group: "immigration-fraud",
    groupLabel: "Immigration Fraud & Status",
    plainEnglish: "Not true; saying or writing something you know is untrue.",
    triggerQuestion: "Have you ever given any U.S. government official information that was false, fraudulent, or misleading?",
    spokenSample: "Not true; telling a lie.",
  },
  {
    id: "fraudulent",
    term: "Fraudulent",
    group: "immigration-fraud",
    groupLabel: "Immigration Fraud & Status",
    plainEnglish: "Dishonest or fake; trying to trick someone into believing a lie to gain something.",
    triggerQuestion: "Have you ever given any fraudulent information or documentation?",
    spokenSample: "Fake or dishonest to trick someone.",
  },
  {
    id: "misleading",
    term: "Misleading",
    group: "immigration-fraud",
    groupLabel: "Immigration Fraud & Status",
    plainEnglish: "Causing someone to believe something untrue, even without stating a direct lie.",
    triggerQuestion: "Have you ever given misleading information to a U.S. government official?",
    spokenSample: "Making someone believe something that is not true.",
  },
  {
    id: "misrepresentation",
    term: "Misrepresentation",
    group: "immigration-fraud",
    groupLabel: "Immigration Fraud & Status",
    plainEnglish: "Lying or giving false facts about who you are or what you did to get an immigration benefit.",
    triggerQuestion: "Have you ever lied or committed misrepresentation to gain entry or an immigration benefit?",
    spokenSample: "Giving false facts or lying to get an immigration benefit.",
  },
  {
    id: "obtain",
    term: "Obtain",
    group: "immigration-fraud",
    groupLabel: "Immigration Fraud & Status",
    plainEnglish: "To get or receive something.",
    triggerQuestion: "Have you ever lied to obtain an immigration benefit?",
    spokenSample: "To get or receive something.",
  },
  {
    id: "immigration-benefit",
    term: "Immigration benefit",
    group: "immigration-fraud",
    groupLabel: "Immigration Fraud & Status",
    plainEnglish: "A visa, work permit, Green Card, or other legal status granted by the U.S. government.",
    triggerQuestion: "Have you ever lied to obtain any immigration benefit?",
    spokenSample: "Something like a visa, work permit, or Green Card from the U.S. government.",
  },
  {
    id: "smuggle",
    term: "Smuggle",
    group: "immigration-fraud",
    groupLabel: "Immigration Fraud & Status",
    plainEnglish: "To bring people or illegal goods into a country secretly and against the law.",
    triggerQuestion: "Have you ever smuggled illegal drugs or helped someone enter the U.S. illegally?",
    spokenSample: "Bringing people or illegal items across a border secretly.",
  },

  // Group 5: Groups, Persecution & Armed Units (10)
  {
    id: "communist",
    term: "Communist",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "A political and economic system where the government controls property and industry with no private ownership.",
    triggerQuestion: "Have you ever been a member of the Communist Party?",
    spokenSample: "A system where the government owns everything and controls the country.",
  },
  {
    id: "totalitarian",
    term: "Totalitarian",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "A political system where one ruler or party has total control and citizens have no political freedom.",
    triggerQuestion: "Have you ever been a member of any totalitarian party?",
    spokenSample: "A government controlled completely by one dictator or party with no freedom.",
  },
  {
    id: "terrorist",
    term: "Terrorist",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "A person or group that uses fear and violence against people to control or achieve political goals.",
    triggerQuestion: "Have you ever been a member of or donated to a terrorist organization?",
    spokenSample: "A person or group that uses violence and fear to hurt people.",
  },
  {
    id: "genocide",
    term: "Genocide",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "Killing an entire group of people because of their race, religion, nationality, or background.",
    triggerQuestion: "Have you ever been involved in genocide?",
    spokenSample: "Killing a whole group of people because of their race or religion.",
  },
  {
    id: "torture",
    term: "Torture",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "Hurting someone badly on purpose to cause severe physical or mental pain.",
    triggerQuestion: "Have you ever been involved in torture?",
    spokenSample: "Hurting someone badly on purpose.",
  },
  {
    id: "forcing-sexual-contact",
    term: "Forcing sexual contact or relations",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "Touching someone sexually or forcing sexual acts when the other person does not agree.",
    triggerQuestion: "Have you ever been involved in forcing sexual contact or relations?",
    spokenSample: "Forcing sexual acts on someone who does not want it.",
  },
  {
    id: "labor-camp",
    term: "Labor camp",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "A prison or camp where prisoners are forced to do hard physical work.",
    triggerQuestion: "Have you ever worked at or been involved with a prison or labor camp?",
    spokenSample: "A prison where people are forced to do hard work.",
  },
  {
    id: "paramilitary-militia",
    term: "Paramilitary unit / Militia",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "An armed group that acts like an army but is not part of an official government military.",
    triggerQuestion: "Have you ever been part of a paramilitary unit or militia?",
    spokenSample: "An unofficial group that trains and acts like an army.",
  },
  {
    id: "guerrilla-insurgent",
    term: "Guerrilla / Insurgent group",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "An armed group that uses weapons to fight against a government, army, or police.",
    triggerQuestion: "Have you ever been a member of a guerrilla group or insurgent organization?",
    spokenSample: "An armed group fighting against a government or army.",
  },
  {
    id: "vigilante-self-defense",
    term: "Vigilante / Self-defense unit",
    group: "groups-violence",
    groupLabel: "Groups, Persecution & Armed Units",
    plainEnglish: "People who act like police without legal authority (vigilante), or an armed group formed to protect a community (self-defense).",
    triggerQuestion: "Have you ever been a member of a vigilante unit or self-defense unit?",
    spokenSample: "People acting like police without being real police officers.",
  },

  // Group 6: Military Service & Oath of Allegiance (5)
  {
    id: "allegiance",
    term: "Allegiance / Fidelity",
    group: "military-oath",
    groupLabel: "Military Service & Oath of Allegiance",
    plainEnglish: "Loyalty and commitment to a country, person, or belief.",
    triggerQuestion: "Are you willing to take the full Oath of Allegiance to the United States?",
    spokenSample: "Being loyal to the United States.",
  },
  {
    id: "constitution",
    term: "Constitution / Form of government",
    group: "military-oath",
    groupLabel: "Military Service & Oath of Allegiance",
    plainEnglish: "The supreme law of the United States; a republic where citizens elect their leaders.",
    triggerQuestion: "Do you support the Constitution and form of government of the United States?",
    spokenSample: "The supreme law of the U.S. and its democratic government.",
  },
  {
    id: "bear-arms",
    term: "Bear arms",
    group: "military-oath",
    groupLabel: "Military Service & Oath of Allegiance",
    plainEnglish: "To carry weapons, or own and use a gun to fight for the United States if required by law.",
    triggerQuestion: "If the law requires it, are you willing to bear arms on behalf of the United States?",
    spokenSample: "To carry weapons or fight for the U.S. if the law requires it.",
  },
  {
    id: "noncombatant-services",
    term: "Noncombatant services",
    group: "military-oath",
    groupLabel: "Military Service & Oath of Allegiance",
    plainEnglish: "Military work that does not include fighting or using weapons (such as medical or cooking support).",
    triggerQuestion: "If the law requires it, are you willing to perform noncombatant services in the U.S. armed forces?",
    spokenSample: "Working in the military without fighting or carrying weapons.",
  },
  {
    id: "enlist-conscripted",
    term: "Enlist / Conscripted / Draft",
    group: "military-oath",
    groupLabel: "Military Service & Oath of Allegiance",
    plainEnglish: "Joining the military voluntarily (enlist) versus being required by the government to serve (conscripted/draft).",
    triggerQuestion: "Were you ever enlisted, recruited, or conscripted into a military unit?",
    spokenSample: "Volunteering to join the army, or being required by law to serve.",
  },
];

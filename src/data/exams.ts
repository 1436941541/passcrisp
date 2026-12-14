import {
  NATIONAL_RE_QUESTIONS,
  STATE_QUESTIONS,
  type QuizQuestion,
} from "./stateQuestions";
import { USCIS_65_20_QUESTIONS, USCIS_CIVICS_QUESTIONS } from "./uscisQuestions";

export type { QuizQuestion };
export { NATIONAL_RE_QUESTIONS, USCIS_65_20_QUESTIONS, USCIS_CIVICS_QUESTIONS };

export interface StateExamSpec {
  slug: string;
  stateCode: string;
  stateName: string;
  agency: string;
  testingVendor: string;
  officialQuestions: string;
  examFormat: string;
  timeLimitLabel: string;
  passingScore: string;
  passPercentNum: number;
  examFee: string;
  reviewedDate: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  topicWeights: { topic: string; percent: number }[];
  highFailTopics: string[];
  examDayNote: string;
  stateSpecificQuestions: QuizQuestion[];
  faq: { q: string; a: string }[];
}

export const REAL_ESTATE_STATES: StateExamSpec[] = [
  {
    slug: "florida-practice-test",
    stateCode: "FL",
    stateName: "Florida",
    agency: "Florida Real Estate Commission (FREC / DBPR)",
    testingVendor: "Pearson VUE",
    officialQuestions: "100 Qs",
    examFormat: "Single Integrated State Exam (no separate national section)",
    timeLimitLabel: "3.5 hours",
    passingScore: "75% (75/100)",
    passPercentNum: 75,
    examFee: "$36.75–$57.75*",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Florida Real Estate Exam Practice Test (FREC 2026)",
    seoDescription:
      "Practice Florida FREC real estate exam questions free with zero signup. Covers F.S. Ch. 475, transaction brokerage, escrow deadlines, doc stamps, and Pearson VUE 100-question rules.",
    keywords: [
      "florida real estate exam practice test",
      "free florida real estate practice exam",
      "frec practice test",
      "florida sales associate exam prep",
    ],
    topicWeights: [
      { topic: "Florida Real Estate Law & FREC Rules (Ch. 475 / 61J2)", percent: 45 },
      { topic: "Real Estate Principles, Agency & Practices", percent: 45 },
      { topic: "Real Estate Math, Prorations & Doc Stamps", percent: 10 },
    ],
    highFailTopics: [
      "Transaction brokerage is the statutory default presumption in Florida—dual agency is illegal under F.S. § 475.278.",
      "Escrow delivery deadlines: sales associates must deliver earnest money by end of next business day; brokers must deposit by end of the 3rd business day (F.A.C. 61J2-14.009).",
      "Florida is a lien-theory mortgage state (no deeds of trust)—national-only prep banks waste time drilling trust deeds.",
      "Documentary stamp math ($0.70/$100 outside Miami-Dade), 15-day new-condo vs. 3-business-day resale rescission, and 45-hour post-licensing null-and-void rule.",
    ],
    examDayNote:
      "Pearson VUE administers Florida's single 100-question exam (3.5 hours) plus unidentified pilot items. Note: scheduling an official Pearson VUE Exam Review after a failed attempt enforces a 21-day exclusion before you can self-schedule a retake.",
    stateSpecificQuestions: STATE_QUESTIONS["florida-practice-test"],
    faq: [
      {
        q: "Why do generic national prep tools hurt Florida real estate exam candidates?",
        a: "Florida has no separate national exam portion—its 100-question Pearson VUE exam integrates F.S. Ch. 475 and F.A.C. 61J2 throughout. Generic national banks drill concepts Florida does not use, such as deeds of trust, while under-testing Florida's transaction-brokerage default presumption.",
      },
      {
        q: "Which agency relationship is presumed by default in Florida?",
        a: "Under F.S. § 475.278, Florida licensees are legally presumed to operate as transaction brokers unless a single-agent or no-brokerage relationship is properly established and disclosed in writing.",
      },
      {
        q: "What happens if you fail and request a Pearson VUE Exam Review in Florida?",
        a: "If you schedule an Exam Review/Playback after failing, Pearson VUE enforces a mandatory 21-day exclusion period before you can self-schedule a retake. Skipping the review lets you rebook the next open seat.",
      },
    ],
  },
  {
    slug: "texas-practice-test",
    stateCode: "TX",
    stateName: "Texas",
    agency: "Texas Real Estate Commission (TREC)",
    testingVendor: "Pearson VUE",
    officialQuestions: "120 scored (+15 pretest)",
    examFormat: "Two-Part Exam: 80 National (150m) + 40 State (90m)",
    timeLimitLabel: "4 hours",
    passingScore: "70% each portion",
    passPercentNum: 70,
    examFee: "$58",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Texas Real Estate Exam Practice Test (TREC 2026)",
    seoDescription:
      "Free Texas TREC real estate practice exam with instant statute explanations and zero signup. Drills TRELA, intermediary brokerage, promulgated contracts, and 70% split-section scoring.",
    keywords: [
      "texas real estate exam practice test",
      "free texas real estate practice exam",
      "trec practice test",
      "texas sales agent exam prep",
    ],
    topicWeights: [
      { topic: "National Real Estate Principles & Math (80 scored Qs)", percent: 67 },
      { topic: "Texas TRELA, Intermediary & Promulgated Forms (40 scored Qs)", percent: 33 },
    ],
    highFailTopics: [
      "Independent split scoring: you must score 70% on BOTH National (56/80) AND State (28/40)—a high national score cannot rescue a 68% state score.",
      "Intermediary brokerage (written consent specifying compensation in bold/underlined print) and IABS delivery at first substantive dialogue.",
      "TREC mandatory promulgated forms (One to Four Family Resale, Option Period 5:00 p.m. termination rule) and advertising rules (broker name ≥50% font size).",
      "TREC 3-attempt rule: failing one section three times triggers 30 hours of additional qualifying education (60 hours if both portions fail).",
    ],
    examDayNote:
      "Pearson VUE administers Texas's two-part exam ($58): 80 scored + 5 pretest National questions (150 min) and 40 scored + 10 pretest State questions (90 min). Unscored pretest items still consume your exam clock.",
    stateSpecificQuestions: STATE_QUESTIONS["texas-practice-test"],
    faq: [
      {
        q: "Can a high national score offset a weak Texas state score?",
        a: "No. Texas splits its Pearson VUE exam into an 80-scored-question National section (150 min) and a 40-scored-question State section (90 min), plus 15 pretest items. You must pass EACH portion independently at 70% (56/80 and 28/40).",
      },
      {
        q: "What is the penalty for failing the Texas real estate exam three times?",
        a: "Under TREC Rule 535.57, three failed attempts require additional qualifying education before retesting: 30 hours if you failed one portion, or 60 hours if you failed both portions.",
      },
      {
        q: "Which Texas-specific rules trip up TREC exam candidates most often?",
        a: "TREC quarterly topic reports highlight intermediary brokerage rules, IABS notice timing, promulgated contract forms (especially the Option Period), advertising compliance, and Texas community property vs. separate property.",
      },
    ],
  },
  {
    slug: "california-practice-test",
    stateCode: "CA",
    stateName: "California",
    agency: "California Department of Real Estate (DRE)",
    testingVendor: "CA DRE (Self-Administered)",
    officialQuestions: "150 Qs",
    examFormat: "Single Integrated State Exam (Salesperson; Broker is 200 Qs)",
    timeLimitLabel: "3 hours",
    passingScore: "70% (105/150)",
    passPercentNum: 70,
    examFee: "$100",
    reviewedDate: "Dec 2026",
    seoTitle: "Free California Real Estate Exam Practice Test (DRE 2026)",
    seoDescription:
      "Practice California DRE salesperson exam questions free with zero signup. Focuses on Practice & Disclosures (25%), Agency (17%), TDS/NHD, Prop 13, and trust fund rules.",
    keywords: [
      "california real estate exam practice test",
      "free california real estate practice exam",
      "ca dre practice test",
      "california salesperson exam prep",
    ],
    topicWeights: [
      { topic: "Practice of Real Estate & Disclosures (TDS / NHD / Fair Housing)", percent: 25 },
      { topic: "Laws of Agency & Fiduciary Duties", percent: 17 },
      { topic: "Property Ownership, Land Use & Regulations", percent: 15 },
      { topic: "Property Valuation & Financial Analysis", percent: 14 },
      { topic: "Contracts, Financing & Transfer of Property", percent: 29 },
    ],
    highFailTopics: [
      "Practice & Disclosures (25%) + Agency (17%) equal 42% of the entire CA DRE exam—mastering TDS rescission (3 days personal / 5 days mail or electronic) and NHD zones delivers the highest ROI.",
      "California trust fund handling: 3-business-day deposit deadline and $200 maximum broker commingling buffer (10 CCR § 2835).",
      "Deed of Trust nonjudicial foreclosure timelines (3-month NOD wait + 20-day Notice of Sale, reinstate up to 5 business days before sale, zero post-sale redemption).",
      "Dense paragraph-long DRE scenario questions where two answers sound right—spot the exact California statutory exception (e.g., 3-year death disclosure rule).",
    ],
    examDayNote:
      "The California DRE administers its own 150-question, 3-hour computerized exam requiring 70% (105/150) to pass. Each exam attempt—including retakes—carries a $100 fee.",
    stateSpecificQuestions: STATE_QUESTIONS["california-practice-test"],
    faq: [
      {
        q: "Which two DRE categories make up over 40% of the California real estate exam?",
        a: "Per official CA DRE exam weights, Practice of Real Estate & Disclosures (25%) and Laws of Agency & Fiduciary Duties (17%) combine for 42% of the 150-question exam—making disclosures, trust funds, and agency rules your highest-ROI study topics.",
      },
      {
        q: "Why do California candidates say the real DRE exam feels harder than basic prep apps?",
        a: "The CA DRE rarely asks one-line vocabulary definitions; instead it uses paragraph-long transaction scenarios with subtle wording distinctions where you must identify the most legally accurate California exception under a 3-hour clock.",
      },
      {
        q: "What score and fee apply to the California Salesperson exam?",
        a: "You need 70% (105 correct out of 150 questions) to pass the single CA DRE Salesperson exam, and every attempt (including retakes) costs $100.",
      },
    ],
  },
  {
    slug: "new-york-practice-test",
    stateCode: "NY",
    stateName: "New York",
    agency: "New York Department of State (NY DOS)",
    testingVendor: "NY DOS (Self-Administered)",
    officialQuestions: "~75 Qs (undisclosed)",
    examFormat: "Single 90-Minute Exam Based on 77-Hour NY Curriculum",
    timeLimitLabel: "1.5 hours",
    passingScore: "Pass / Fail (~70% est.)",
    passPercentNum: 70,
    examFee: "$15",
    reviewedDate: "Dec 2026",
    seoTitle: "Free New York Real Estate Exam Practice Test (NY DOS 2026)",
    seoDescription:
      "Practice New York DOS salesperson exam questions free with zero signup. Covers co-ops vs. condos, RPL § 443 agency disclosure, 2024 PCDA flood rules, Mansion Tax, and NY license law.",
    keywords: [
      "new york real estate exam practice test",
      "free ny real estate practice exam",
      "ny dos real estate practice test",
      "new york salesperson exam prep",
    ],
    topicWeights: [
      { topic: "NY License Law, RPL § 443 Agency & Disclosures", percent: 30 },
      { topic: "Cooperatives, Condominiums & Property Ownership", percent: 25 },
      { topic: "Contracts, Leases, Financing & NY Closing Costs", percent: 25 },
      { topic: "Fair Housing (NY Executive Law § 296) & Valuation", percent: 20 },
    ],
    highFailTopics: [
      "Cooperatives vs. Condominiums: co-op buyers receive corporate shares + a proprietary lease (personal property), whereas condo buyers receive a deed (real property).",
      "2024 PCDA update (RPL § 462): New York eliminated the old $500 seller opt-out credit—non-exempt residential sellers must now deliver the Property Condition Disclosure Statement with expanded flood questions.",
      "Strict NY prohibitions: net listings are illegal (19 NYCRR § 175.19), unlicensed referral kickbacks are illegal (RPL § 442), and attorneys—not salespersons—draft formal NY sales contracts.",
      "NY wording traps: 'client vs. customer' agency definitions, void vs. voidable contracts, and EXCEPT / must vs. may reversals.",
    ],
    examDayNote:
      "NY DOS self-administers a 90-minute computerized multiple-choice exam ($15 fee) covering the 77-hour curriculum and reports results strictly as Pass or Fail without disclosing exact question counts or numeric cutoffs.",
    stateSpecificQuestions: STATE_QUESTIONS["new-york-practice-test"],
    faq: [
      {
        q: "Does the NY DOS disclose the exact question count or numeric passing score?",
        a: "No. The New York Department of State confirms a 90-minute multiple-choice exam based on the 77-hour curriculum ($15 fee) and reports results strictly as Pass/Fail; prep programs commonly simulate 75 questions at a ~70% benchmark.",
      },
      {
        q: "Why do generic national practice tests mislead New York real estate examinees?",
        a: "National banks omit New York's heavy testing of cooperatives vs. condominiums, NY RPL § 443 agency disclosure, the 2024 PCDA elimination of the $500 credit, NY Mansion Tax, and expanded NY Human Rights Law protected classes.",
      },
      {
        q: "What wording traps appear most often on New York DOS exam questions?",
        a: "Watch closely for EXCEPT/NOT reversals, mandatory vs. permissive verbs ('must' vs. 'may'), timing rules ('first substantive contact'), and the legal distinction between void and voidable contracts.",
      },
    ],
  },
  {
    slug: "georgia-practice-test",
    stateCode: "GA",
    stateName: "Georgia",
    agency: "Georgia Real Estate Commission (GREC)",
    testingVendor: "PSI Services",
    officialQuestions: "Two-Part (80 Nat + GA State)",
    examFormat: "Two-Part PSI Exam (National + Georgia State Law)",
    timeLimitLabel: "4 hours",
    passingScore: "75% scaled",
    passPercentNum: 75,
    examFee: "$121 (PSI)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Georgia Real Estate Exam Practice Test (GREC / PSI 2026)",
    seoDescription:
      "Free Georgia GREC real estate practice exam with instant explanations and zero login. Covers BRRETA agency, security deeds, transfer & intangible taxes, and GREC Ch. 520-1 rules.",
    keywords: [
      "georgia real estate exam practice test",
      "free georgia real estate practice exam",
      "grec practice test",
      "georgia psi real estate exam",
    ],
    topicWeights: [
      { topic: "PSI National Real Estate Principles & Math (80 scored Qs)", percent: 60 },
      { topic: "Georgia BRRETA, GREC Rules (Ch. 520-1) & Closing Taxes", percent: 40 },
    ],
    highFailTopics: [
      "BRRETA (O.C.G.A. § 10-6A) replaces generic common-law agency: memorize 'client' (written brokerage engagement) vs. 'customer' (ministerial acts) and Designated Agency.",
      "Georgia is a title-theory Security Deed state and an attorney-closing state (closing supervision and deed preparation must be performed by a licensed GA attorney).",
      "Georgia closing tax math: Transfer Tax ($1.00 per $1,000 of net consideration) vs. Intangible Recording Tax ($1.50 per $500 on long-term loans > 3 years).",
      "GREC compliance traps: O.C.G.A. § 43-40-25 unfair trade practices (mandatory fixed expiration dates), Rule 520-1-.08 trust accounts, and 25-hour 1st-year post-licensing.",
    ],
    examDayNote:
      "PSI Services administers Georgia's two-part exam (including 1–10 unidentified pretest items that still consume your timer). Arrive 30 minutes early with an unexpired, signed photo ID matching your registration name exactly.",
    stateSpecificQuestions: STATE_QUESTIONS["georgia-practice-test"],
    faq: [
      {
        q: "What Georgia-specific statutes replace generic national agency rules on the PSI exam?",
        a: "Georgia tests BRRETA (Brokerage Relationships in Real Estate Transactions Act), GREC Rules Ch. 520-1 (including Rule 520-1-.08 trust accounts and Rule 520-1-.14 citations), and O.C.G.A. § 43-40-25 violations alongside Georgia transfer and intangible taxes.",
      },
      {
        q: "Do PSI's unscored experimental questions affect your exam timer in Georgia?",
        a: "Yes. PSI includes 1–10 unidentified experimental items that do not count toward your score but still consume your exam clock, so flag time-consuming calculations and keep moving.",
      },
      {
        q: "What PSI test-center rules can forfeit your Georgia exam fee on test day?",
        a: "PSI requires arriving 30 minutes early with a valid, unexpired, signed government photo ID matching your registration name exactly. Personal calculators are prohibited—an on-screen calculator is provided.",
      },
    ],
  },
  {
    slug: "north-carolina-practice-test",
    stateCode: "NC",
    stateName: "North Carolina",
    agency: "North Carolina Real Estate Commission (NCREC)",
    testingVendor: "Pearson VUE",
    officialQuestions: "140 scored (+10 pretest)",
    examFormat: "Two-Part Exam: 80 National (2.5h) + 60 State (2h)",
    timeLimitLabel: "4.5 hours",
    passingScore: "75% each portion",
    passPercentNum: 75,
    examFee: "$58–$64 (Pearson VUE)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free North Carolina Real Estate Exam Practice Test (NCREC 2026)",
    seoDescription:
      "Free North Carolina NCREC Provisional Broker practice test with zero signup. Drills Form 2-T Due Diligence vs. Earnest Money, Designated Dual Agency, Oral Buyer Agency, and RPOADS.",
    keywords: [
      "north carolina real estate exam practice test",
      "free nc real estate practice exam",
      "ncrec practice test",
      "north carolina provisional broker exam",
    ],
    topicWeights: [
      { topic: "National Real Estate Principles & Math (80 scored Qs)", percent: 57 },
      { topic: "NC Ch. 93A, Form 2-T Due Diligence & NCREC Rules (60 scored Qs)", percent: 43 },
    ],
    highFailTopics: [
      "Form 2-T #1 trap: Due Diligence Fee (paid directly to seller, generally nonrefundable) vs. Earnest Money Deposit (held in escrow, refunded on timely termination before 5:00 p.m. on Due Diligence Date).",
      "North Carolina's unique agency rules: temporary non-exclusive Oral Buyer Agency (must be written before presenting an offer), WWREA at first substantial contact, and BIC restriction in Designated Dual Agency.",
      "RPOADS vs. Broker Duty: even if a seller checks 'No Representation' on every line, N.C.G.S. § 93A-6 requires brokers to independently discover and disclose material facts.",
      "Connor Act (pure race recording), Provisional Broker 90-hour Postlicensing (three 30-hr courses in 18 months), and NC excise tax ($1 per $500).",
    ],
    examDayNote:
      "North Carolina licenses entry-level agents as Provisional Brokers. Pearson VUE administers 80 scored National (+5 pretest, 2.5 hrs) and 60 scored State (+5 pretest, 2 hrs) questions; you must pass EACH section independently at 75%.",
    stateSpecificQuestions: STATE_QUESTIONS["north-carolina-practice-test"],
    faq: [
      {
        q: "How is the North Carolina real estate exam structured for entry-level applicants?",
        a: "North Carolina licenses entry-level agents as Provisional Brokers. The Pearson VUE exam has 80 scored National questions (2.5 hrs) and 60 scored State questions (2 hrs)—plus 5 pretest items per section—and requires 75% on each portion independently.",
      },
      {
        q: "What is the #1 Form 2-T trap on the North Carolina state portion?",
        a: "Confusing the Due Diligence Fee (paid directly to the seller for the unrestricted right to inspect and terminate, generally nonrefundable) with the Earnest Money Deposit (held in escrow and refundable upon timely termination before the Due Diligence deadline).",
      },
      {
        q: "Does Designated Dual Agency eliminate firm-level dual agency in North Carolina?",
        a: "No. Even when different agents in the same firm are designated to represent buyer and seller, the firm itself remains a dual agent requiring informed written consent—and a BIC cannot be designated if a provisional broker under their supervision represents the other side.",
      },
    ],
  },
];

export const STATE_EXAM_MAP: Record<string, StateExamSpec> = Object.fromEntries(
  REAL_ESTATE_STATES.map((s) => [s.slug, s])
);

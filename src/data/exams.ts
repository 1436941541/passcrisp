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
  enableDomainFilter?: boolean;
  hardNumbers?: { number: string; rule: string; statute: string }[];
  recentUpdates?: { title: string; summary: string }[];
  officialLinks?: { label: string; href: string }[];
  /** 上线时间（ISO），供全站最新考试槽位排序 */
  publishedAt: string;
  /** 最近核验日期（展示于 Quick Specs 表），默认 December 18, 2026 */
  verifiedDate?: string;
  /** 官方考纲权重出处（展示于 Quick Specs 表） */
  weightSource?: string;
  /** 是否在 Exam Structure 卡片附带 Vocabulary Quiz 内链 */
  showVocabLink?: boolean;
  /** recentUpdates 区块标题与导语 */
  recentUpdatesHeading?: string;
  recentUpdatesIntro?: string;
  /** llms.txt 标题与描述（留空则自动按州名/机构派生） */
  llmsTitle?: string;
  llmsDescription?: string;
}

export const REAL_ESTATE_STATES: StateExamSpec[] = [
  {
    slug: "florida-practice-test",
    publishedAt: "2026-12-10T12:00:00+08:00",
    verifiedDate: "December 18, 2026",
    weightSource: "DBPR / FREC Candidate Information Booklet (19 official exam areas)",
    llmsTitle: "Florida Real Estate Exam Practice Test (FREC / DBPR)",
    llmsDescription: "Chapter 475 & FREC Rule 61J2 state-law drill, 100-question 75% blueprint specs, and watermark-free print sheet.",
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
    publishedAt: "2026-12-10T12:01:00+08:00",
    verifiedDate: "December 18, 2026",
    weightSource: "TREC / Pearson VUE Candidate Handbook (80 National + 40 State scored separately)",
    llmsTitle: "Texas Real Estate Exam Practice Test (TREC)",
    llmsDescription: "Occupations Code Ch. 1101 & TREC Rules state-law drill, 80 National + 40 State blueprint specs, and watermark-free print sheet.",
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
    publishedAt: "2026-12-10T12:02:00+08:00",
    verifiedDate: "December 18, 2026",
    weightSource: "CA DRE RE 425 Salesperson Exam Content (approximate official percentages)",
    llmsTitle: "California Real Estate Exam Practice Test (DRE)",
    llmsDescription: "CA DRE RE 425 & Business & Professions Code state-law drill, 150-question 70% blueprint specs, and watermark-free print sheet.",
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
    publishedAt: "2026-12-10T12:03:00+08:00",
    verifiedDate: "December 18, 2026",
    weightSource: "Estimated from NY DOS 77-hour pre-licensing curriculum (NY DOS does not publish official exam percentage weights or numeric pass cutoff)",
    llmsTitle: "New York Real Estate Exam Practice Test (NY DOS)",
    llmsDescription: "NY Real Property Law Art. 12-A state-law drill, 90-minute 77-hour curriculum specs (noting NY DOS does not publish official weights), and print sheet.",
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
    publishedAt: "2026-12-10T12:04:00+08:00",
    verifiedDate: "December 18, 2026",
    weightSource: "GREC / PSI Georgia Real Estate Candidate Information Bulletin (National + GA State)",
    llmsTitle: "Georgia Real Estate Exam Practice Test (GREC / PSI)",
    llmsDescription: "O.C.G.A. Title 43 Ch. 40 & BRRETA state-law drill, PSI blueprint specs, and watermark-free print sheet.",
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
    publishedAt: "2026-12-10T12:05:00+08:00",
    verifiedDate: "December 18, 2026",
    weightSource: "NCREC / Pearson VUE Broker Examination Handbook (80 National + 60 State scored separately)",
    llmsTitle: "North Carolina Real Estate Exam Practice Test (NCREC)",
    llmsDescription: "N.C.G.S. Ch. 93A & 21 NCAC 58A state-law drill, 80 National + 60 State 75% blueprint specs, and watermark-free print sheet.",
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
  {
    slug: "pennsylvania-practice-test",
    publishedAt: "2026-12-19T18:30:00+08:00",
    verifiedDate: "December 19, 2026",
    weightSource: "PA State Real Estate Commission / Pearson VUE Content Outline 093901 (State outline 03/2026, 40 scored items across 5 domains)",
    showVocabLink: true,
    recentUpdatesHeading: "Beyond the 03/2026 Exam Outline — Recent Pennsylvania Practice Updates",
    recentUpdatesIntro: "Recent statutory enactments for licensee awareness. Pearson VUE has not publicly confirmed whether late-2026 enactments are yet tested on live exam forms.",
    llmsTitle: "Pennsylvania Real Estate Exam Practice Test (PA Real Estate Commission / Pearson VUE)",
    llmsDescription: "48 PA state-law questions (63 P.S. RELRA, 49 Pa. Code Ch. 35, 68 Pa. C.S. Ch. 73) + 20 national drills, 5-domain PA blueprint filter, 80 National (150m) + 40 State (60m) + 10–20 pretest specs ($52 combined), PA hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "PA",
    stateName: "Pennsylvania",
    agency: "Pennsylvania State Real Estate Commission (BPOA / DOS)",
    testingVendor: "Pearson VUE (not PSI)",
    officialQuestions: "120 scored (+10–20 pretest)",
    examFormat: "Two-Part Exam: 80 National (150m) + 40 State (60m), scored separately",
    timeLimitLabel: "3.5 hrs (150m + 60m)",
    passingScore: "75% each portion",
    passPercentNum: 75,
    examFee: "$52 combined",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Pennsylvania Real Estate Exam Practice Test",
    seoDescription:
      "Practice 48 Pennsylvania state-law real estate questions plus 20 national drills free with no signup. Aligned to PA Real Estate Commission & Pearson VUE.",
    keywords: [
      "pennsylvania real estate exam practice test",
      "pennsylvania real estate exam practice test free",
      "pa real estate exam practice test quizlet",
      "pa real estate license practice test",
      "pearson vue pa real estate exam practice test",
    ],
    enableDomainFilter: true,
    topicWeights: [
      { topic: "IV. Regulations Governing Activities of Licensees (11 Qs)", percent: 27.5 },
      { topic: "III. Agency and Disclosure (10 Qs)", percent: 25 },
      { topic: "II. Licensure & Qualifications (8 Qs)", percent: 20 },
      { topic: "V. Miscellaneous: Disclosures, Contracts, PHRA & Leases (6 Qs)", percent: 15 },
      { topic: "I. Real Estate Commission & Recovery Fund (5 Qs)", percent: 12.5 },
    ],
    highFailTopics: [
      "Unscored pretest shock (40 vs. 50 questions): Pearson VUE embeds 5–10 unscored pretest items into the PA State portion (and 5–10 into National). Seeing 45–50 questions on the state screen is normal—treat every item as scored.",
      "Written Consumer Notice timing (49 Pa. Code § 35.336): Must be delivered at the initial interview and covers 5 business relationships (Seller Agent, Buyer Agent, Dual Agent with written consent, Designated Agent where the supervising broker becomes a dual agent, and Transaction Licensee).",
      "Real Estate Recovery Fund limits (63 P.S. §§ 455.802–803): $10 one-time initial fee; payouts capped at $20,000 per claim and $100,000 aggregate per licensee (excluding punitive damages, interest, and attorney fees), triggering automatic suspension until repaid.",
      "Escrow deposit deadline & disputes (49 Pa. Code §§ 35.321, 35.324, 35.326): Deposit earnest money by end of the next business day after receipt; brokers cannot unilaterally release disputed escrow funds without mutual written consent or a court order.",
      "Advertising & self-dealing disclosure (49 Pa. Code §§ 35.288, 35.304–35.305): Every ad must include the employing broker's business name and phone in equal prominence; licensees selling or leasing personal property without a broker must disclose licensed status in ads and prior to contract.",
    ],
    examDayNote:
      "Pearson VUE—not PSI—administers the Pennsylvania Salesperson exam across 210 total minutes (150 min National + 60 min State). Both portions require a 75% scaled score independently; passing one part locks it in so you only retake the failed section. Booking both portions in one transaction costs $52 combined, whereas booking separately costs $52 National + $49 State ($101 total). Passing scores remain valid for 3 years to apply for licensure (initial DOS fees total $107 including the $10 Recovery Fund fee, plus $22 PATCH background check).",
    officialLinks: [
      {
        label: "Pearson VUE Pennsylvania Real Estate Exams",
        href: "https://www.pearsonvue.com/us/en/pa/realestate.html",
      },
      {
        label: "PA State Real Estate Commission (BPOA / DOS)",
        href: "https://www.pa.gov/agencies/dos/department-and-offices/bpoa/boards-commissions/real-estate-commission.html",
      },
    ],
    hardNumbers: [
      {
        number: "75 hours (5 credits)",
        rule: "Pre-licensing education required (age 18+, high school diploma/equivalent; JD or real estate degree may qualify for waiver)",
        statute: "63 P.S. § 455.521; Pearson VUE 093900",
      },
      {
        number: "$52 combined ($52 / $49)",
        rule: "Pearson VUE exam fee when booked in one transaction; separate bookings cost $52 National + $49 State with no retroactive discount",
        statute: "Pearson VUE Handbook 093900 (rev 10/2026)",
      },
      {
        number: "$20,000 / $100,000",
        rule: "Real Estate Recovery Fund payout caps per claim / aggregate per licensee ($10 one-time initial fee; excludes punitive damages & attorney fees)",
        statute: "63 P.S. §§ 455.802–803",
      },
      {
        number: "End of next business day",
        rule: "Deadline for employing broker to deposit earnest money into a brokerage escrow account after receipt",
        statute: "49 Pa. Code § 35.324",
      },
      {
        number: "3 years",
        rule: "Broker transaction record retention period AND passing exam score validity window to submit a license application",
        statute: "49 Pa. Code § 35.286; Pearson VUE 093900",
      },
      {
        number: "5 years",
        rule: "Minimum wait before applying to reinstate a revoked license; also the inactive re-exam threshold and course-to-exam window",
        statute: "63 P.S. § 455.501; Pearson VUE 093900",
      },
      {
        number: "May 31 (even years)",
        rule: "Biennial PA license renewal deadline ($96 renewal fee + 14 hours CE; first-time licensees exempt from CE on initial renewal)",
        statute: "63 P.S. § 455.404a; 49 Pa. Code § 35.382",
      },
      {
        number: "1 to 4 dwelling units",
        rule: "Residential transfers covered by the Pennsylvania Real Estate Seller Disclosure Law (RESDL)",
        statute: "68 Pa. C.S. Ch. 73",
      },
    ],
    recentUpdates: [
      {
        title: "Act 52 of 2024 (Real Estate Wholesaling · Effective Jan 2025)",
        summary:
          "Signed July 8, 2024 (P.L. 545, No. 52). Brings 1–4 unit residential wholesaling under RELRA licensure, requires written wholesale disclosure, and grants consumers a 30-day cancellation right (or prior to conveyance, whichever comes first) with full refund within 10 business days.",
      },
      {
        title: "Acts 64 & 67 of 2026 (Rental Parking & Application Fees · Reported Effective Dec 21, 2026)",
        summary:
          "Per Pennsylvania Association of Realtors (PAR) legislative updates, Act 64 requires leases to disclose parking availability and fees, while Act 67 ties rental application fees to reasonable actual processing costs.",
      },
      {
        title: "Act 99 of 2026 (AI Advertising Disclosure) & Oct 2026 Telemarketer DNC Update",
        summary:
          "Reported by PAR for licensee marketing compliance (Telemarketer Registration Act update effective Oct 18, 2026; Act 99 reported effective Dec 21, 2026). Pearson VUE has not publicly confirmed whether these late-2026 enactments are live on the 03/2026 exam outline.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["pennsylvania-practice-test"],
    faq: [
      {
        q: "Why did my Pennsylvania state real estate exam have 50 questions instead of 40?",
        a: "Pearson VUE embeds 5 to 10 unscored pretest questions on the Pennsylvania state portion alongside the 40 scored questions (and 5–10 pretest items on the 80-question national portion). Because pretest items are unmarked, answer every question carefully and pace yourself for the full 60-minute state clock.",
      },
      {
        q: "Is the Pennsylvania real estate exam administered by Pearson VUE or PSI?",
        a: "Pearson VUE administers the Pennsylvania Salesperson and Broker exams on behalf of the PA State Real Estate Commission (BPOA / DOS). Do not buy PSI-branded prep packages that mislabel Pennsylvania as a PSI state.",
      },
      {
        q: "Why does booking both portions together save money on the PA exam?",
        a: "Pearson VUE charges $52 when you schedule the National and Pennsylvania State portions in a single combined transaction. If you book them in separate transactions, you pay $52 for National plus $49 for State ($101 total), and Pearson VUE does not refund the difference afterward.",
      },
      {
        q: "Why do candidates warn against relying solely on Quizlet decks or ChatGPT for PA state law?",
        a: "Crowd-sourced Quizlet sets and general AI chats often confuse Pennsylvania's RELRA rules with other states' statutes—misstating escrow deadlines, Recovery Fund caps, or agency roles. PassCrisp ties all 48 PA state-law questions directly to 63 P.S. and 49 Pa. Code citations and lets you filter by the 5 official state blueprint domains.",
      },
    ],
  },
  {
    slug: "ohio-practice-test",
    publishedAt: "2026-12-20T18:30:00+08:00",
    verifiedDate: "December 20, 2026",
    weightSource: "ODRE / PSI Ohio Real Estate Salesperson Examination Content Outline (40 scored state items across 4 domains)",
    showVocabLink: true,
    recentUpdatesHeading: "HB 238 (Effective April 9, 2025) & Recent Ohio Licensing Updates",
    recentUpdatesIntro: "Key Ohio statutory and exam-process updates verified against ORC Chapter 4735 and ODRE guidance so you do not study outdated 120-hour rules.",
    llmsTitle: "Ohio Real Estate Exam Practice Test (ODRE / PSI)",
    llmsDescription: "48 Ohio state-law questions (ORC Ch. 4735, ORC § 4112.02(H), ORC § 5302.30, OAC 1301:5) + 20 national drills, 4-domain ODRE/PSI blueprint filter, 80 National (120m) + 40 State (60m) 70% specs, HB 238 100-hour & Broker reform updates, 8-item Ohio hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "OH",
    stateName: "Ohio",
    agency: "Ohio Division of Real Estate and Professional Licensing (ODRE)",
    testingVendor: "PSI Services",
    officialQuestions: "120 scored (+ pretest)",
    examFormat: "Two-Part Exam: 80 National (120m) + 40 State (60m), scored separately",
    timeLimitLabel: "3 hrs (120m + 60m)",
    passingScore: "70% each portion",
    passPercentNum: 70,
    examFee: "$81 ODRE app (+ PSI)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Ohio Real Estate Exam Practice Test",
    seoDescription:
      "Practice 48 Ohio state-law real estate questions (ORC 4735 & HB 238) plus 20 national drills free with no signup. Aligned to ODRE & PSI blueprints.",
    keywords: [
      "ohio real estate exam practice test",
      "ohio real estate exam practice test free",
      "ohio real estate license practice test",
      "ohio real estate exam practice questions",
      "ohio real estate broker exam practice test",
    ],
    enableDomainFilter: true,
    topicWeights: [
      { topic: "III. License Law & Rules of the Commission (16 Qs)", percent: 40 },
      { topic: "IV. Brokerage Relationships & Agency Law (14 Qs)", percent: 35 },
      { topic: "II. Licensing Requirements (6 Qs)", percent: 15 },
      { topic: "I. State Governance of the Real Estate Profession (4 Qs)", percent: 10 },
    ],
    highFailTopics: [
      "HB 238 100-hour pre-licensing rule (ORC § 4735.09, effective April 9, 2025): Outdated guides still quote 120 hours. Salesperson education is now 100 hours—Principles (40h), Ohio Law (40h), Finance (10h, down from 20h), and Appraisal (10h, down from 20h)—at an associate-degree or higher institution.",
      "Written agency agreement vs. Agency Disclosure Statement (ORC §§ 4735.55–4735.58): Written agency agreements are required before marketing/showing a residential listing or submitting a buyer offer (or residential lease > 18 months). The separate Agency Disclosure Statement has strict transaction delivery timing (prior to presenting a written offer to the seller).",
      "Real Estate Recovery Fund limits (ORC § 4735.12): Aggregate liability is capped at $40,000 per licensee (no separate per-transaction cap; claims prorate if combined judgments exceed $40,000). If the July 1 balance drops below $250,000, ODRE levies up to $10/license year at renewal.",
      "Ohio Fair Housing adds 2 protected classes (ORC § 4112.02(H)): Beyond the 7 federal classes, Ohio explicitly protects ancestry and military status (9 protected classes total), enforced by the Ohio Civil Rights Commission (OCRC).",
      "Residential Property Disclosure rescission cutoff (ORC § 5302.30): If a seller delivers the form or an amendment after contract signing, the buyer's 3-business-day written rescission right expires at the earliest of closing, 30 days after seller acceptance, or 3 business days after receipt.",
    ],
    examDayNote:
      "PSI Services administers the Ohio Salesperson exam across 180 total minutes (120 min for 80 scored National questions + 60 min for 40 scored Ohio State questions). You must earn at least 70% on each portion separately (56/80 National and 28/40 State); PSI may also include unmarked unscored pretest or warm-up items. Passing scores stay valid during your 12-month eligibility window from the initial PSI Bulletin label date. If you fail only one portion, you cannot book the retake directly on PSI first—you must submit an online Retake Application and fee to ODRE and wait for ODRE to re-authorize PSI. Confirm current PSI exam fees, ID rules, and calculator policies in the official ODRE / PSI Candidate Information Bulletin before test day.",
    officialLinks: [
      {
        label: "ODRE / PSI Candidate Information Bulletin",
        href: "https://com.ohio.gov/divisions-and-programs/real-estate-and-professional-licensing/salespersons-and-brokers/guides-and-resources/salesperson-and-broker-candidate-information-bulletin",
      },
      {
        label: "Ohio Revised Code Chapter 4735",
        href: "https://codes.ohio.gov/ohio-revised-code/chapter-4735",
      },
    ],
    hardNumbers: [
      {
        number: "100 hours (HB 238)",
        rule: "Salesperson pre-licensing education effective April 9, 2025: Principles (40h), Ohio Law (40h), Finance (10h), Appraisal (10h) at an associate-degree+ institution",
        statute: "ORC § 4735.09 (HB 238)",
      },
      {
        number: "5 members",
        rule: "Ohio Real Estate Commission composition (appointed by the Governor with Ohio Senate advice and consent)",
        statute: "ORC § 4735.03",
      },
      {
        number: "$40,000 / $250,000",
        rule: "Real Estate Recovery Fund aggregate cap per licensee ($40,000) and July 1 minimum balance ($250,000; up to $10/yr renewal assessment if below)",
        statute: "ORC § 4735.12",
      },
      {
        number: "9 protected classes",
        rule: "Ohio Fair Housing protected classes: the 7 federal classes plus ancestry and military status (enforced by OCRC)",
        statute: "ORC § 4112.02(H)",
      },
      {
        number: "3 business days / 30 days",
        rule: "Buyer's statutory rescission window for a late or amended Residential Property Disclosure Form (expires at earliest of closing, 30 days post-acceptance, or 3 business days post-receipt)",
        statute: "ORC § 5302.30",
      },
      {
        number: "3 years",
        rule: "Minimum brokerage retention period for listings, offers, earnest money receipts, trust account ledgers, and closing records",
        statute: "ORC § 4735.18(A)(24); OAC 1301:5-5-09",
      },
      {
        number: "20 hrs / 30 hrs CE",
        rule: "20 hours Post-Licensing due within 12 months of licensure; 30 hours CE every 3 years by birthday (incl. 3h Core Law, 3h Civil Rights, 3h Ethics)",
        statute: "ORC § 4735.141; ODRE",
      },
      {
        number: "2 yrs + 20 transactions",
        rule: "Ohio Broker experience minimum within past 5 years (plus four 30-hour business courses; HB 238 eliminated the 90-college-credit mandate; $135 ODRE application fee)",
        statute: "ORC § 4735.07 (HB 238)",
      },
    ],
    recentUpdates: [
      {
        title: "HB 238 Salesperson Pre-Licensing Cut: 120 Hours → 100 Hours (Effective April 9, 2025)",
        summary:
          "Amended ORC § 4735.09 to reduce Real Estate Finance and Appraisal from 20 hours each to 10 hours each while keeping Principles & Practices (40h) and Ohio Real Estate Law (40h) unchanged. Earlier 20-hour courses completed within the 10-year validity window remain accepted.",
      },
      {
        title: "HB 238 Broker Licensing Reform & Exam Structure (75 National + 40 State, 75% Pass)",
        summary:
          "Eliminated Ohio's prior 90-college-credit mandate for broker applicants. Applicants still complete four 30-hour business courses (Financial Management, Business Law, HR/Personnel Management, Business Economics), hold 2 years active salesperson experience within the past 5 years, and verify 20 closed transactions (qualifying 1+ year leases count as 0.5 each).",
      },
      {
        title: "ODRE Online Retake Workflow & 12-Month Eligibility Window",
        summary:
          "Candidates have 12 months from their initial PSI Candidate Information Bulletin label date to pass both portions. Passing one portion locks it in for that window, but retaking a failed portion requires submitting an online Retake Application to ODRE before PSI allows re-scheduling.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["ohio-practice-test"],
    faq: [
      {
        q: "Did Ohio reduce its real estate pre-licensing requirement from 120 hours to 100 hours?",
        a: "Yes. Under House Bill 238 (effective April 9, 2025, amending ORC § 4735.09), Ohio cut salesperson pre-licensing from 120 hours to 100 hours by reducing Real Estate Finance and Appraisal from 20 hours each to 10 hours each (Principles & Practices and Ohio Law remain 40 hours each). Many older online guides still cite the outdated 120-hour rule.",
      },
      {
        q: "If I pass the National portion but fail the Ohio State portion, can I reschedule directly on PSI?",
        a: "No. While your passing National score stays valid within your 12-month eligibility window, you cannot book the State retake directly through PSI first. You must submit an online Retake Application and fee to ODRE (paper applications are not accepted) and wait for ODRE to notify PSI before scheduling.",
      },
      {
        q: "How does the Ohio Real Estate Broker exam differ from the Salesperson exam?",
        a: "The Ohio Salesperson exam has 80 scored National + 40 scored State questions with a 70% passing score on each portion ($81 ODRE application fee). The Ohio Broker exam has 75 scored National + 40 scored State questions requiring 75% on each portion ($135 ODRE application fee), plus 2 years active experience within the past 5 years, 20 closed transactions, and four 30-hour business courses (HB 238 removed the old 90-college-credit mandate).",
      },
      {
        q: "Why do candidates pass the National exam yet fail the 40-question Ohio State portion?",
        a: "Generic national prep decks miss Ohio-specific statutory mechanics—especially License Law & Rules (16/40 items) and Brokerage Relationships / Agency Law (14/40 items), which together make up 75% of the state score. Click 'OH State-Law Only (48)' above and use the 4-domain blueprint capsules to drill ORC Chapter 4735, ORC § 4112.02(H), ORC § 5302.30, and OAC 1301:5 directly.",
      },
    ],
  },
  {
    slug: "washington-practice-test",
    publishedAt: "2026-12-21T18:35:00+08:00",
    verifiedDate: "December 21, 2026",
    weightSource: "WA DOL / PSI Broker State Examination Content Areas (30 scored state items; approximate weights—confirm latest percentages in your PSI CIB)",
    showVocabLink: true,
    recentUpdatesHeading: "SB 5191 Agency Law (2024) & 2027 Washington REET Threshold Updates",
    recentUpdatesIntro: "Key Washington statutory and tax updates verified against RCW Chapter 18.86 (SB 5191) and WA Department of Revenue (REET) guidance. Always confirm exact live exam-form cutovers in your PSI Candidate Information Bulletin.",
    llmsTitle: "Washington Real Estate Exam Practice Test (WA DOL / PSI)",
    llmsDescription: "48 Washington state-law questions (RCW 18.85, SB 5191 / RCW 18.86, Form 17 / RCW 64.06, WA REET / RCW 82.45, WAC 308-124C/E) + 20 national drills, 4-domain WA state filter, 100 National + 30 State independent 70 scaled score specs, SB 5191 & 2027-01-01 REET threshold updates, 8-item WA hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "WA",
    stateName: "Washington",
    agency: "Washington State Department of Licensing (WA DOL)",
    testingVendor: "PSI Services",
    officialQuestions: "130 scored (+ pretest)",
    examFormat: "Two-Part Broker Exam: 100 National + 30 WA State, scored separately",
    timeLimitLabel: "3.5–4 hrs (confirm PSI CIB)",
    passingScore: "70 scaled each",
    passPercentNum: 70,
    examFee: "$210 exam / $233 lic",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Washington Real Estate Exam Practice Test",
    seoDescription:
      "Practice 48 Washington state-law real estate questions (SB 5191, Form 17, REET) plus 20 national drills free with no signup. Aligned to WA DOL & PSI specs.",
    keywords: [
      "washington real estate exam practice test",
      "wa real estate exam practice test",
      "washington real estate license practice test",
      "washington real estate exam practice questions",
      "real estate license wa practice test",
    ],
    enableDomainFilter: true,
    topicWeights: [
      { topic: "I. Statutes & Rules Governing Licensee Activity", percent: 43 },
      { topic: "II. Licensing Requirements", percent: 27 },
      { topic: "III. General Rules (REET, Community Property & Supervision)", percent: 15 },
      { topic: "IV. Brokerage Relationships & Agency (SB 5191 / RCW 18.86)", percent: 15 },
    ],
    highFailTopics: [
      "SB 5191 agency law overhaul (RCW 18.86, effective Jan 1, 2024): Written Brokerage Services Agreements are required for buyers as well as sellers (60-day default if unspecified); 'dual agent' is renamed 'limited dual agent' requiring separately initialed consent; and RCW 18.86.110 makes broker duties strictly statutory, NOT common-law fiduciary.",
      "Banking Day vs. Business Day traps (WAC 308-124E-105 & 308-124C): Cash earnest money has NO delayed-deposit exception and must be deposited by the next banking day (excluding weekends/holidays), whereas transaction contracts go to the designated/managing broker within 2 business days and new-broker (<2 yrs) files require supervisory review within 5 business days.",
      "Form 17 Seller Disclosure misconceptions (RCW 64.06): Listing a home 'as-is' does NOT waive Form 17; the seller has 5 business days after mutual acceptance to deliver it, the buyer has 3 business days to rescind in writing (silence = acceptance), and disclosures reflect actual knowledge only—never a warranty.",
      "Graduated WA REET math & 2027 threshold shift (RCW 82.45.060): State REET is marginal/tiered (1.10% / 1.28% / 2.75% / 3.00%), NOT a flat cliff rate on the entire price, and real estate is exempt from WA's 7% capital gains tax. Agricultural and timberland pay a flat 1.28%.",
      "Entry-level 'Broker' terminology & 90-hour first renewal CE (WAC 308-124A-785): Washington has no 'salesperson' license—entry level is Broker (90h pre-licensing), and your first 2-year renewal requires 90 hours of CE (dropping to 30 hours for subsequent renewals), which older blogs frequently misstate as 30 hours.",
    ],
    examDayNote:
      "PSI Services administers the Washington Real Estate Broker exam with 100 scored National questions and 30 scored Washington State questions (plus unmarked unscored pretest items). You must achieve a scaled score of at least 70 independently on EACH portion (75 each for Managing Broker)—an average of 70 across both parts does not pass. Under WAC 308-124A-760 and WA DOL rules, passing one portion stays valid for 6 months (no extensions) to pass the other; pre-licensing course completion is valid for 2 years; and passing both portions gives you 1 year to apply for licensure (fingerprints via IdentoGo are taken after passing). Because prep guides conflict on total testing time (210 min / 3.5 hrs vs. 240 min / 4 hrs split 150m + 90m), confirm the exact current timing, ID rules (2 unexpired signed IDs, 1 with photo), and $210 exam fee in your PSI Candidate Information Bulletin before exam day.",
    officialLinks: [
      {
        label: "WA DOL Broker Exam Official Page",
        href: "https://dol.wa.gov/professional-licenses/real-estate-brokers/exam-real-estate-brokers",
      },
      {
        label: "RCW Chapter 18.86 (SB 5191 Agency Law)",
        href: "https://app.leg.wa.gov/rcw/default.aspx?cite=18.86",
      },
      {
        label: "WA DOR Real Estate Excise Tax (REET)",
        href: "https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax",
      },
    ],
    hardNumbers: [
      {
        number: "Next banking day",
        rule: "Deadline to deposit earnest money / trust funds into the firm's trust bank account (excludes weekends & legal holidays; cash has no delayed-deposit exception)",
        statute: "WAC 308-124E-105",
      },
      {
        number: "2 / 5 business days",
        rule: "Affiliated brokers deliver contracts to the designated/managing broker within 2 business days of mutual acceptance; brokers licensed < 2 years require supervisory review within 5 business days",
        statute: "WAC 308-124C-140; WAC 308-124C-125",
      },
      {
        number: "5 / 3 business days",
        rule: "Form 17 Seller Disclosure delivery within 5 business days after mutual acceptance; buyer has 3 business days from delivery to rescind via separately signed written notice",
        statute: "RCW 64.06.030",
      },
      {
        number: "$10,000 pooled trust",
        rule: "Sales trust funds of $10,000 or less must be held in a pooled interest-bearing housing trust fund account (net interest to the state); funds > $10,000 require written disclosure of separate-account option",
        statute: "RCW 18.85.285; WAC 308-124E-110",
      },
      {
        number: "3 years",
        rule: "Minimum retention period for brokerage transaction folders, brokerage service agreements, and monthly three-way trust reconciliations for WA DOL inspection",
        statute: "WAC 308-124C-110",
      },
      {
        number: "60-day default",
        rule: "Statutory default term for a written buyer Brokerage Services Agreement under SB 5191 if no custom expiration date is specified",
        statute: "RCW 18.86.020",
      },
      {
        number: "6 mos / 1 yr / 2 yrs",
        rule: "6 months to pass the remaining exam portion (no extensions); 1 year after passing both portions to apply for licensure; 2-year validity for 90-hour pre-licensing education",
        statute: "WAC 308-124A-760; WA DOL",
      },
      {
        number: "90h / 30h CE",
        rule: "Broker licenses renew every 2 years: 90 hours of CE required for the FIRST active renewal, dropping to 30 hours for each subsequent renewal ($233 on-time; $273 late)",
        statute: "WAC 308-124A-785; RCW 18.85.211",
      },
    ],
    recentUpdates: [
      {
        title: "SB 5191 Agency Law Reforms — RCW Chapter 18.86 (Effective January 1, 2024)",
        summary:
          "Enacted as Chapter 318, Laws of 2023, SB 5191 mandates written Brokerage Services Agreements for buyers as soon as reasonably practical (60-day default if unspecified), renames 'dual agent' to 'limited dual agent' requiring separately initialed consent under RCW 18.86.020(2)(b)(iv), replaces the agency pamphlet with 'Real Estate Brokerage in Washington,' and requires written disclosure of firm-to-firm compensation offers.",
      },
      {
        title: "2027 Washington State REET Threshold Adjustment — RCW 82.45.060 (Effective January 1, 2027)",
        summary:
          "Under WA DOR's statutory 4-year inflation adjustment, graduated state REET brackets shift on January 1, 2027: 1.10% up to $551,000 (up from $525,000 through Dec 31, 2026), 1.28% from $551,000.01–$1,551,000 (was $1,525,000), 2.75% from $1,551,000.01–$3,051,000 (was $3,025,000), and 3.00% above $3,051,000. Because PSI has not publicly announced the exact date live exam forms switch to 2027 thresholds, candidates testing around the transition should know both sets of figures.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["washington-practice-test"],
    faq: [
      {
        q: "Does the $29.99 PSI Online Store Washington Broker Practice Test include Washington state-law questions?",
        a: "No. Despite its title, the PSI Online Store's Washington Real Estate Broker Practice Test covers only the National portion and contains zero Washington state-law questions. Use 'WA State-Law Only (48)' above to drill RCW 18.85, RCW 18.86 (SB 5191), Form 17, trust account deadlines, and REET directly for $0.",
      },
      {
        q: "How does Washington's 6-month retake rule work if I pass one portion and fail the other?",
        a: "Under WAC 308-124A-760, you must score at least 70 scaled independently on both National (100 Qs) and State (30 Qs). If you pass one part, you have exactly 6 months—with no extensions—to pass the other part, paying $210 per retake. If 6 months elapse without passing the second part, your passing score expires and you must retake both portions.",
      },
      {
        q: "What changed under Washington SB 5191 (RCW 18.86) that shows up on the state exam?",
        a: "Effective January 1, 2024, SB 5191 requires written Brokerage Services Agreements for buyers (not just sellers), renames dual agency to 'limited dual agent' with separately initialed consent, introduces the 'Real Estate Brokerage in Washington' pamphlet, and reinforces that WA broker duties are statutory rather than common-law fiduciary.",
      },
      {
        q: "What is the difference between a Washington Broker and Managing Broker license?",
        a: "Washington does not issue a 'salesperson' license. The entry-level license is a Real Estate Broker (90 hours pre-licensing, 70 scaled passing score on each portion, practicing under a Managing Broker's supervision). A Managing Broker holds supervisory authority over a firm or branch office and must earn a 75 scaled score on each portion of the Managing Broker exam ($330 license fee vs. $233 for Broker).",
      },
    ],
  },
  {
    slug: "illinois-practice-test",
    publishedAt: "2026-12-22T18:45:00+08:00",
    verifiedDate: "December 22, 2026",
    weightSource: "IDFPR / PSI Illinois Real Estate Candidate Information Booklet (June 24, 2026; 40 scored state items across 4 domains)",
    showVocabLink: true,
    recentUpdatesHeading: "2025–2026 Illinois Licensing, Fee & PSI Rule Updates",
    recentUpdatesIntro: "Key Illinois statutory, fee, and exam-process updates verified against 68 Ill. Adm. Code 1450.130, IDFPR DRE guidance, and the June 24, 2026 PSI Candidate Information Booklet.",
    llmsTitle: "Illinois Real Estate Exam Practice Test (IDFPR / PSI)",
    llmsDescription: "48 Illinois state-law questions (225 ILCS 454, 68 Ill. Adm. Code 1450, 765 ILCS 77, 775 ILCS 5, 420 ILCS 46, 35 ILCS 200/31-10) + 20 national drills, 4-domain 6/24/2026 PSI blueprint filter, 100 National (150m, 70% = scaled 75) + 40 IL State (90m, 75%) specs, $150 fee & 2026 Endorsement updates, 8-item IL hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "IL",
    stateName: "Illinois",
    agency: "Illinois Department of Financial and Professional Regulation (IDFPR / DRE)",
    testingVendor: "PSI Services LLC",
    officialQuestions: "140 scored (100+40)",
    examFormat: "Two-Part Exam: 100 National (150m) + 40 IL State (90m) — Independently Scored",
    timeLimitLabel: "4 hrs (150m + 90m)",
    passingScore: "70% Nat / 75% State",
    passPercentNum: 75,
    examFee: "$58",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Illinois Real Estate Exam Practice Test (IDFPR 2026)",
    seoDescription:
      "Free Illinois IDFPR / PSI real estate broker practice test with 48 statute-cited IL state questions, 20 national drills, 4-domain filters, and zero login.",
    keywords: [
      "illinois real estate exam practice test",
      "illinois real estate exam practice test free",
      "illinois real estate license practice test",
      "illinois real estate exam practice questions",
      "illinois real estate broker exam sample questions",
    ],
    topicWeights: [
      { topic: "Illinois Real Estate License Act — 225 ILCS 454 (16/40 Qs)", percent: 40 },
      { topic: "Additional Illinois Laws & Regulations (10/40 Qs)", percent: 25 },
      { topic: "Disclosures & Agency Relationships (10/40 Qs)", percent: 25 },
      { topic: "Licensing Requirements (4/40 Qs)", percent: 10 },
    ],
    highFailTopics: [
      "Independent split scoring (70% National / 75% State): passing the 100-question National portion (70/100, equivalent to the previously reported scaled score of 75) cannot rescue a 29/40 (72.5%) Illinois State score—you must score at least 30/40 on State.",
      "4-attempt cliff within the 2-year pre-licensing window: Illinois Broker candidates get a maximum of 4 attempts to pass before being required to retake the entire 75-hour pre-license curriculum (60h Topics + 15h Interactive).",
      "Designated Agency vs. Dual Agency & prohibited facilitator status: Illinois allows different designated agents within the same firm without creating dual agency (225 ILCS 454/15-50), prohibits transactional brokers/facilitators (225 ILCS 454/15-10), and enforces Chicago Bar Ass'n v. Quinlan & Tyson limits on contract drafting.",
      "Illinois-specific statutory traps: next-business-day escrow deposits (68 Ill. Adm. Code 1450.750), 1–4 unit Residential Real Property Disclosure Act (765 ILCS 77), Radon Awareness Act (420 ILCS 46), $0.50/$500 Illinois STATE transfer tax (35 ILCS 200/31-10), and expanded Illinois Human Rights Act protected classes (775 ILCS 5, including source of income and immigration status).",
    ],
    examDayNote:
      "Per the June 24, 2026 PSI Illinois Candidate Information Booklet, the Broker exam has 140 scored items (100 National in 150 min + 40 IL State in 90 min = 240 min total, plus unscored experimental questions) and costs $58 per attempt (non-refundable, 1-year validity, 2-day cancellation notice). Warning: the $15 PSI Online Store IL/SD practice test contains 100 national questions only—0 Illinois state-law questions and no explanations. Criminal background disclosure is required on the IDFPR CORE application; confirm whether Live Scan fingerprinting applies to your application category on IDFPR CORE.",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "IDFPR Division of Real Estate",
        href: "https://idfpr.illinois.gov/dre.html",
      },
      {
        label: "PSI Illinois Real Estate Exam Portal (ILREP)",
        href: "https://test-takers.psiexams.com/ilrep",
      },
      {
        label: "Illinois Real Estate License Act of 2000 (225 ILCS 454)",
        href: "https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=1364&ChapterID=24",
      },
    ],
    hardNumbers: [
      {
        number: "Next business day",
        rule: "Deadline for sponsoring brokers to deposit escrow/earnest money following contract or lease acceptance (or receipt per contract terms); next banking day after weekends/holidays",
        statute: "68 Ill. Adm. Code 1450.750",
      },
      {
        number: "$0.50 / $500",
        rule: "Illinois STATE real estate transfer tax rate ($1.00 per $1,000 of value); county transfer tax (commonly $0.25/$500) and municipal taxes (e.g., Chicago) are separate",
        statute: "35 ILCS 200/31-10",
      },
      {
        number: "1–4 units",
        rule: "Residential dwellings covered by the Residential Real Property Disclosure Act (includes condos, co-ops, and 2–4 unit buildings; 3-business-day termination if delivered post-signing with material defect)",
        statute: "765 ILCS 77/5; 765 ILCS 77/40",
      },
      {
        number: "4 attempts / 2 yrs",
        rule: "Maximum Broker exam attempts within the 2-year pre-license validity period before retaking all 75 hours (Broker Endorsement candidates have unlimited attempts during their 2-year window)",
        statute: "PSI IL Booklet (6/24/2026) p.3",
      },
      {
        number: "75h / 45h / 12h",
        rule: "75 hours Broker pre-licensing (60h Topics + 15h Interactive); 45 hours post-licensing for FIRST renewal (three 15h courses); 12 hours CE for each subsequent renewal",
        statute: "225 ILCS 454/5-27, 5-50, 5-70",
      },
      {
        number: "$58 exam / $150 app",
        rule: "PSI Broker exam fee is $58 per sitting (1-year validity, 2-day reschedule notice); IDFPR initial Broker license application fee is $150 (effective July 7, 2025; renewal $200)",
        statute: "PSI IL Booklet p.3; 68 Ill. Adm. Code 1450.130",
      },
      {
        number: "April 30 (even yrs)",
        rule: "Biennial expiration date for Illinois Real Estate Broker licenses (Managing Broker licenses expire April 30 of odd-numbered years)",
        statute: "225 ILCS 454/5-50",
      },
      {
        number: "5 years (2 yrs on-site)",
        rule: "Minimum retention period for escrow and transaction records; the most recent 2 years must be readily accessible at the office or electronically for IDFPR inspection, with monthly 3-way escrow reconciliation within 10 days of bank statement",
        statute: "68 Ill. Adm. Code 1450.750(i), 1450.755",
      },
    ],
    recentUpdates: [
      {
        title: "IDFPR Broker Fee Increase to $150 — 68 Ill. Adm. Code 1450.130 (Effective July 7, 2025)",
        summary:
          "Many older online guides still quote outdated $121 or $125 Illinois license fees. Under 68 Ill. Adm. Code 1450.130 (effective July 7, 2025), the IDFPR initial Broker license application fee is $150 (renewal $200, late fee $75 within 2 years), Managing Broker initial is $175 (renewal $250), and Residential Leasing Agent initial is $100 (renewal $150)—paid separately from the $58 PSI exam fee.",
      },
      {
        title: "Endorsement Replaces Reciprocity (Effective Jan 1, 2026) & PSI 70% = Scaled 75 Clarification",
        summary:
          "Effective January 1, 2026, IDFPR replaced Illinois's legacy state-by-state Reciprocity process with the Endorsement process for out-of-state Brokers and Managing Brokers (with unlimited exam attempts during the 2-year endorsement eligibility window per the June 24, 2026 PSI Booklet, p.3). The same PSI Booklet (p.11) confirms that the 70% National passing score is equivalent to the previously reported scaled score of 75, while the Illinois State portion remains 75% (30/40) across a 240-minute (4-hour) combined window.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["illinois-practice-test"],
    faq: [
      {
        q: "How many questions are on the Illinois real estate exam and what score do you need to pass?",
        a: "Per the June 24, 2026 PSI Illinois Candidate Information Booklet, the Broker exam has 140 scored questions split into two independently graded portions: 100 National questions (150 minutes, 70% / 70 correct to pass—equivalent to the previously reported scaled score of 75) and 40 Illinois State questions (90 minutes, 75% / 30 correct to pass), plus unscored experimental items.",
      },
      {
        q: "Does the $15 PSI Online Store Illinois practice test include Illinois state-law questions?",
        a: "No. The $15 PSI Online Store sample test for IL/SD contains 100 national-only questions, zero Illinois state-law questions, and no answer explanations. Click 'IL State-Law Only (48)' above to drill 225 ILCS 454, 68 Ill. Adm. Code 1450, 765 ILCS 77, 775 ILCS 5, and 420 ILCS 46 with full statute rationales for $0.",
      },
      {
        q: "What happens if you fail the Illinois real estate exam 4 times?",
        a: "Illinois Broker candidates have up to 4 attempts within their 2-year pre-licensing validity period. If you pass one portion, you only retake the failed portion ($58 per attempt). However, if you fail on your 4th attempt, you must retake and complete the entire 75-hour pre-license curriculum before reapplying to test.",
      },
      {
        q: "Can you take the Illinois real estate exam online, and how did Reciprocity change in 2026?",
        a: "Yes—PSI Services LLC offers both in-person test center appointments and live online remote proctoring for the Illinois Broker exam (schedule at test-takers.psiexams.com/ilrep). For out-of-state licensees, IDFPR replaced Reciprocity with the Endorsement process effective January 1, 2026.",
      },
    ],
  },
  {
    slug: "massachusetts-practice-test",
    publishedAt: "2026-12-23T18:48:00+08:00",
    verifiedDate: "December 23, 2026",
    weightSource: "MA Board of Registration of Real Estate Brokers & Salespersons / PSI Salesperson State Outline (40 scored state items across 9 domains—confirm exact live weights in your current PSI CIB)",
    showVocabLink: true,
    recentUpdatesHeading: "2024–2026 Massachusetts Statutory & Regulatory Updates",
    recentUpdatesIntro: "Active Massachusetts statutory and regulatory changes verified against Mass.gov (M.G.L. c. 112 § 87DDD½, 760 CMR 74.00, and M.G.L. c. 188). PSI exam-bank updates can lag behind new enactments—always verify current testable scope in the official PSI Candidate Information Bulletin.",
    llmsTitle: "Massachusetts Real Estate Exam Practice Test (MA Board / PSI)",
    llmsDescription: "48 Massachusetts state-law questions (M.G.L. c. 112, 254 CMR 3.00, c. 151B, c. 93A, c. 186 § 15B, Title 5, c. 148 § 26F/26F½, c. 64D § 1, c. 188) + 20 national diagnostic drills, 9-domain MA state filter, 80 National (150m) + 40 MA State (90m) independent 70% specs, 2024–2026 rental broker fee & home inspection waiver updates, 8-item MA hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "MA",
    stateName: "Massachusetts",
    agency: "Massachusetts Board of Registration of Real Estate Brokers and Salespersons (DOL)",
    testingVendor: "PSI Services LLC",
    officialQuestions: "120 scored (80+40)",
    examFormat: "Two-Part Exam: 80 National (150m) + 40 MA State (90m) — Independently Scored",
    timeLimitLabel: "4 hrs (150m + 90m)",
    passingScore: "70% (56/80 & 28/40)",
    passPercentNum: 70,
    examFee: "$85 initial ($54 retake)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Massachusetts Real Estate Exam Practice Test (MA PSI 2026)",
    seoDescription:
      "Free Massachusetts Board / PSI real estate practice test with 48 statute-cited MA state questions, 20 national drills, 9-domain filters, and zero login.",
    keywords: [
      "massachusetts real estate exam practice test",
      "massachusetts real estate exam practice test free",
      "mass real estate exam practice test",
      "massachusetts real estate license practice test",
      "massachusetts real estate exam practice questions",
    ],
    topicWeights: [
      { topic: "Requirements Governing Licensees — 254 CMR 3.00 & c. 112 (12/40 Qs)", percent: 30 },
      { topic: "Massachusetts Fair Housing Law — M.G.L. c. 151B (6/40 Qs)", percent: 15 },
      { topic: "Consumer Protection Laws — M.G.L. c. 93A (5/40 Qs)", percent: 12.5 },
      { topic: "Landlord-Tenant Law — M.G.L. c. 186 § 15B (4/40 Qs)", percent: 10 },
      { topic: "Requirements for Licensing — 254 CMR 2.00 & 5.00 (3/40 Qs)", percent: 7.5 },
      { topic: "Contracts & Conveyancing (3/40 Qs)", percent: 7.5 },
      { topic: "Environmental & Hazardous Materials — Title 5, Lead, 26F (3/40 Qs)", percent: 7.5 },
      { topic: "Duties and Powers of the Board — M.G.L. c. 13 § 54 (2/40 Qs)", percent: 5 },
      { topic: "Additional Massachusetts Topics — Deed Excise & Homestead (2/40 Qs)", percent: 5 },
    ],
    highFailTopics: [
      "Independent 70% split scoring (56/80 National & 28/40 MA State): passing the 40-question Massachusetts state section cannot rescue a 55/80 National score—both portions must independently reach 70%, and many MA candidates fail the wordy PSI National section more often than the State section.",
      "M.G.L. c. 186, § 15B security deposit deadlines: mixing up the 10-day Statement of Condition, 15-day tenant response, 30-day MA bank receipt, 30-day post-move-out return, 5% (or lower bank rate) annual interest on both security deposits and last month's rent, and treble-damages penalties.",
      "Massachusetts environmental & fire-safety transfer rules: Title 5 septic inspections (within 2 years before transfer, or 3 years with documented annual pumping), pre-1978 Lead Paint Notification & 10-day inspection window, and M.G.L. c. 148 § 26F / § 26F½ (Nicole's Law) local fire-department smoke & CO compliance certificates.",
      "Expanded MA Fair Housing (c. 151B, 15 protected classes incl. source of income/Section 8 & 300-day MCAD filing window), Ch. 93A (30-Day Demand Letter, 4-year SOL, 2x–3x willful damages), and major 2024–2026 enactments (rental broker fee ban, home inspection waiver ban, $1M Homestead).",
    ],
    examDayNote:
      "Per Mass.gov and the PSI Massachusetts Candidate Information Bulletin (CIB), the Salesperson exam has 120 scored items (80 National in 150 min + 40 MA State in 90 min = 240 min total, plus unscored pretest items) and requires 70% independently on each section. Initial Salesperson exam & application fee is $85 ($106 Broker; $54 retake for either, valid 1 year—confirm current fees on Mass.gov/PSI at booking). Practical exam-day notes: education certificates are valid for 2 years (partial-pass credit stays within that 2-year window); PSI online remote proctors enforce strict desk checks (including lifting desk/mouse pads); and after passing, PSI typically transmits results to the Board within 24–48 hours for electronic issuance via eLIPSE (no paper license printed at the test center).",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "MA Board of Registration of Real Estate Brokers & Salespersons (Mass.gov)",
        href: "https://www.mass.gov/orgs/board-of-registration-of-real-estate-brokers-and-salespersons",
      },
      {
        label: "PSI Massachusetts Real Estate Exam Portal",
        href: "https://test-takers.psiexams.com/mare",
      },
      {
        label: "Massachusetts General Laws — Chapter 112 (Real Estate Licensing)",
        href: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXVI/Chapter112",
      },
    ],
    hardNumbers: [
      {
        number: "10d / 15d / 30d / 5% / 3x",
        rule: "Security deposit cap is 1 month's rent in a separate interest-bearing MA bank account: 10d Statement of Condition (15d tenant/15d landlord response), 30d bank receipt, 5% (or lower bank rate) annual interest after 1 yr, 30d return/itemized list after move-out, up to 3x damages + fees for violations",
        statute: "M.G.L. c. 186, § 15B",
      },
      {
        number: "30d letter / 4 yrs / 2x–3x",
        rule: "Consumer Protection Act (§ 9): consumers must send a 30-Day Demand Letter before suing (not required for § 11 business-to-business claims); 4-year statute of limitations; willful/knowing violations trigger 2x–3x damages + attorney's fees",
        statute: "M.G.L. c. 93A, § 9 & § 11; c. 260, § 5A",
      },
      {
        number: "15 classes / 300 days",
        rule: "Massachusetts Fair Housing Law expands beyond federal classes to protect age (40+), ancestry, marital status, sexual orientation, gender identity, veteran/military status, genetic information, and source of income (Section 8/MRVP/RAFT); MCAD complaint window is generally 300 days",
        statute: "M.G.L. c. 151B, § 4 & § 5",
      },
      {
        number: "$2.28 / $500 ($4.56 / $1k)",
        rule: "Statewide Massachusetts deed excise tax rate customarily paid by seller; Barnstable County (Cape Cod) charges a higher combined rate of $6.48/$1,000 ($3.24/$500), and Dukes/Nantucket counties assess separate local Land Bank fees",
        statute: "M.G.L. c. 64D, § 1",
      },
      {
        number: "2 yrs (3 yrs pumped)",
        rule: "Title 5 septic inspection is generally required within 2 years prior to property transfer (valid up to 3 years if pumped annually with documented records; shared systems require inspection every 3 years)",
        statute: "310 CMR 15.000 (Title 5)",
      },
      {
        number: "10 ft / 60 days*",
        rule: "Smoke & CO alarm transfer compliance (Nicole's Law): CO alarms required on every level & within 10 ft of bedroom doors; local fire department Certificate of Compliance is typically valid for 60 days (*verify local municipal rules)",
        statute: "M.G.L. c. 148, § 26F & § 26F½",
      },
      {
        number: "3 years retention",
        rule: "Brokers must retain copies of all escrow deposit/withdrawal checks (3 yrs from issuance) and signed Massachusetts Mandatory Licensee-Consumer Relationship Disclosure forms (3 yrs from notice date)",
        statute: "254 CMR 3.00(10) & (13)",
      },
      {
        number: "$125k / $1M / $2M",
        rule: "Massachusetts Homestead equity protection: $125,000 automatic without recording; $1,000,000 with recorded Declaration of Homestead; up to $2,000,000 aggregate for two qualifying elderly (62+) or disabled co-owners (does not shield mortgages, taxes, or prior liens)",
        statute: "M.G.L. c. 188 (eff. Aug 6, 2024)",
      },
    ],
    recentUpdates: [
      {
        title: "Residential Rental Broker Fee Ban — M.G.L. c. 112, § 87DDD½ (Effective August 1, 2025)",
        summary:
          "Under Ch. 9 of the Acts of 2025 (s. 43), Massachusetts enacted a strict 'whoever hires pays' rule for residential rentals: landlords and their listing brokers may no longer require prospective tenants to pay broker fees for a broker hired by the landlord. Tenants only pay a fee if they independently retain their own broker in writing (with no dual representation). Violations expose landlords to up to 3x fee penalties plus attorney's fees and brokers to Board discipline.",
      },
      {
        title: "Residential Home Inspection Waiver Ban — 760 CMR 74.00 & 74.04 (Effective October 15, 2025)",
        summary:
          "Promulgated under the Affordable Homes Act, 760 CMR 74.00 prohibits residential sellers and agents from conditioning acceptance of an offer on the buyer waiving a home inspection or soliciting a pre-emptive waiver. Narrow exemptions under 760 CMR 74.04 include pre-Oct 15, 2025 contracts, foreclosures, deeds-in-lieu, family/trust/divorce transfers, licensed public auctions, and pre-completion new construction backed by an express 1-year written warranty.",
      },
      {
        title: "Homestead Exemption Doubled to $1,000,000 — M.G.L. c. 188 (Effective August 6, 2024)",
        summary:
          "The Affordable Homes Act doubled declared Homestead protection from $500,000 to $1,000,000 retroactively for existing valid declarations (up to $2,000,000 for two qualifying elderly 62+ or disabled co-owners under § 2), while keeping automatic unrecorded protection at $125,000. Note: PSI exam-bank updates can lag behind recent enactments—always confirm live testable scope in the latest official PSI CIB.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["massachusetts-practice-test"],
    faq: [
      {
        q: "How many questions are on the Massachusetts real estate exam and what score is required to pass?",
        a: "The Massachusetts Salesperson exam administered by PSI has 120 scored questions split into two independently graded portions: 80 National questions (150 minutes, 70% / 56 correct to pass) and 40 Massachusetts State questions (90 minutes, 70% / 28 correct to pass), plus unscored pretest items. You must score at least 70% on both sections separately.",
      },
      {
        q: "Can you take the Massachusetts real estate exam online through PSI?",
        a: "Yes. PSI Services LLC offers both in-person test center appointments and live online remote proctoring (schedule at test-takers.psiexams.com/mare). Expect strict remote-proctor desk checks—proctors routinely require a completely cleared workspace and may ask you to lift desk pads or mousepads during room scans.",
      },
      {
        q: "How much does the Massachusetts real estate exam cost and how long does eLIPSE take to issue a license?",
        a: "Per Mass.gov, the initial fee is $85 for Salesperson candidates ($54 exam + $31 application) and $106 for Broker candidates, with a $54 retake fee valid for 1 year (confirm current PSI fees at booking). Education certificates remain valid for 2 years, and after passing both sections PSI typically transmits scores to the Board within 24–48 hours for electronic licensing via eLIPSE.",
      },
      {
        q: "Are the 2025 Massachusetts rental broker fee ban and home inspection waiver ban tested on the PSI exam?",
        a: "Both laws are active Massachusetts law—M.G.L. c. 112, § 87DDD½ took effect August 1, 2025 and 760 CMR 74.00 took effect October 15, 2025. Because PSI test-bank revisions can lag behind recent enactments, PassCrisp covers these rules in both our 48-question MA bank and the Updates box above while advising candidates to check the current PSI Candidate Information Bulletin before exam day.",
      },
    ],
  },
  {
    slug: "arizona-practice-test",
    publishedAt: "2026-12-24T19:00:00+08:00",
    verifiedDate: "December 24, 2026",
    weightSource: "ADRE / Pearson VUE 2026 Arizona Salesperson State Content Outline (effective Jan 1, 2026; 60 scored state items across 11 domains)",
    showVocabLink: true,
    recentUpdatesHeading: "2026 Arizona Exam Format & Statutory Updates",
    recentUpdatesIntro: "Key 2026 Arizona exam-structure and statutory updates verified against the February 2026 Pearson VUE Candidate Handbook, azre.gov, and A.R.S. Title 32 & Title 33.",
    llmsTitle: "Arizona Real Estate Exam Practice Test (ADRE / Pearson VUE)",
    llmsDescription: "48 Arizona state-law diagnostic questions (A.R.S. Title 32 Ch. 20, Title 33, § 25-214, § 45-576, A.A.C. Title 4 Ch. 28) + 20 national drills, 11-domain 2026 Pearson VUE state filter, 80 General (150m) + 60 AZ State (90m) independent 75% specs, 2026 two-part split & three-exam distinction updates, 8-item AZ hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "AZ",
    stateName: "Arizona",
    agency: "Arizona Department of Real Estate (ADRE)",
    testingVendor: "Pearson VUE",
    officialQuestions: "140 scored (80+60)",
    examFormat: "Two-Part Exam (Eff. Jan 1, 2026): 80 General (+5 pretest, 150m) + 60 AZ State (+5 pretest, 90m) — Independently Scored",
    timeLimitLabel: "4 hrs (150m + 90m)",
    passingScore: "75% each (60/80 & 45/60)",
    passPercentNum: 75,
    examFee: "$75 combo ($70/$60)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Arizona Real Estate Exam Practice Test (ADRE 2026)",
    seoDescription:
      "Free Arizona ADRE / Pearson VUE real estate practice test with 48 statute-cited AZ state questions, 20 national drills, 11-domain filters, and zero login.",
    keywords: [
      "arizona real estate exam practice test",
      "az real estate exam practice test",
      "arizona real estate license practice test",
      "arizona real estate exam practice questions",
      "pearson vue real estate exam arizona practice test",
    ],
    topicWeights: [
      { topic: "Contracts (8/60 Qs)", percent: 13 },
      { topic: "Arizona Agency (6/60 Qs)", percent: 10 },
      { topic: "Licensee Duties and Obligations (6/60 Qs)", percent: 10 },
      { topic: "Licensee Competencies and Duties (6/60 Qs)", percent: 10 },
      { topic: "Reasonable Skill and Care (6/60 Qs)", percent: 10 },
      { topic: "Arizona Real Estate Regulatory Framework (5/60 Qs)", percent: 8 },
      { topic: "Arizona Consumer Protection Laws (5/60 Qs)", percent: 8 },
      { topic: "Advertising (5/60 Qs)", percent: 8 },
      { topic: "Critical Business Services for a Real Estate Transaction (5/60 Qs)", percent: 8 },
      { topic: "Ownership and Encumbrances (5/60 Qs)", percent: 8 },
      { topic: "Foreclosure, Short Sale & Deed-in-Lieu Process (3/60 Qs)", percent: 5 },
    ],
    highFailTopics: [
      "Independent 75% split scoring (effective Jan 1, 2026): Arizona replaced its legacy 180-question / 5-hour single exam with two separately scored Pearson VUE sections—General (80 scored + 5 pretest, 150 min) and AZ State (60 scored + 5 pretest, 90 min). Passing General cannot rescue a 73% State score, and Pearson VUE's $19.95 official practice test covers General topics only—never Arizona state law.",
      "Three-exam confusion: candidates frequently mix up the 90-hour school final exam (often 180 questions, internal to approved schools), the mandatory 6-hour Contract Writing course exam (25 questions, 80% passing score), and the two-part Pearson VUE ADRE licensing exam (80 General + 60 State at 75% each).",
      "Arizona statutory numbers & rescission traps: A.R.S. § 33-1101 Homestead ($400,000 statutory base indexed annually by CPI since 2024—est. ~$437,600 for 2026—on equity, 18-month sale-proceeds shield) vs. $18,000 probate Homestead Allowance (§ 14-2402); Public Report rescission periods (7 calendar days unsubdivided land, 6 months uninspected lot—not homes, 10 calendar days timeshare, 3 years undelivered); and Deed of Trust non-judicial sale (earliest 91st day, no statutory redemption).",
      "Water rights, anti-deficiency & licensee duties: Prior Appropriation ('first in time, first in right') for surface water vs. 1980 Groundwater Management Act (AMAs, Assured vs. Adequate Water Supply), Arizona anti-deficiency protection on qualifying residential parcels (≤ 2.5 acres, 1–2 family dwelling), A.R.S. § 32-2156 stigmatized property shield, mandatory 'owner/agent' ads, and immediate trust-fund deposit under A.R.S. § 32-2151.",
    ],
    examDayNote:
      "Per the February 2026 Pearson VUE Arizona Real Estate Candidate Handbook and ADRE, the Salesperson exam has 140 scored items (80 General + 5 pretest in 150 min; 60 AZ State + 5 pretest in 90 min; 240 min total, timed separately) administered in person only at authorized Arizona Pearson VUE test centers (no PSI, no OnVUE online proctoring). Each section requires 75% independently. Official exam fees are $70 General alone, $60 State alone, or $75 for a same-day back-to-back combo (confirm current live fees and the 24-hour retake scheduling wait on Pearson VUE at booking). Only silent, handheld, non-printing calculators without alphabetic (A–Z) keys are permitted; scratch materials are provided on site. After passing both portions, apply to ADRE within 1 year (A.R.S. § 32-2125.01) with your 90-hour pre-licensing certificate (valid 10 years), 6-hour Contract Writing certificate (valid 2 years), AZDPS Level 1 Non-IVP Fingerprint Clearance Card ($67 state fee, excluding third-party fingerprinting service fees), and $60 ADRE initial license fee ($50 license + $10 Recovery Fund).",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "Arizona Department of Real Estate (ADRE — Salesperson License)",
        href: "https://azre.gov/about/services/salesperson-license",
      },
      {
        label: "Pearson VUE Arizona Real Estate Exam Portal & Handbook",
        href: "https://www.pearsonvue.com/us/en/az/realestate.html",
      },
      {
        label: "Arizona Revised Statutes — Title 32, Ch. 20 (Real Estate)",
        href: "https://www.azleg.gov/arsDetail/?title=32",
      },
    ],
    hardNumbers: [
      {
        number: "$400k base (~$437.6k est. 2026)",
        rule: "Automatic Homestead Exemption protects primary-residence equity (not market value); $400,000 statutory base indexed annually by CPI since Jan 1, 2024 (~$437,600 est. 2026); shields cash sale proceeds for 18 months; subordinate to mortgages, tax liens & mechanic's liens. Distinct from the $18,000 probate Homestead Allowance (§ 14-2402)",
        statute: "A.R.S. § 33-1101, § 33-1102 & § 14-2402",
      },
      {
        number: "7d / 6m / 10d / 3 yrs",
        rule: "Public Report rescission windows: 7 calendar days for unsubdivided land (does not apply to standard subdivisions); 6 months if buyer never inspected unimproved lot before signing (not new or resale homes); 10 calendar days for timeshares; 3 years to rescind if a required Public Report was never delivered",
        statute: "A.R.S. § 32-2183, § 32-2195.04 & § 32-2197.03",
      },
      {
        number: "91st day / 5 PM / 0 redemption",
        rule: "Non-judicial Deed of Trust foreclosure: Trustee's Sale cannot occur before the 91st day after recording Notice of Trustee's Sale (90 full days minimum); borrower may reinstate until 5:00 PM on the last business day before sale; no statutory right of redemption after a completed non-judicial trustee's sale",
        statute: "A.R.S. § 33-807(D), § 33-811(E) & § 33-813",
      },
      {
        number: "$30,000 / $90,000 (5yr / 2yr)",
        rule: "Arizona Real Estate Recovery Fund caps payouts at $30,000 per transaction and $90,000 aggregate per licensee; underlying civil lawsuit must start within 5 years of accrual, and Recovery Fund claim must be filed within 2 years after final judgment/appeals",
        statute: "A.R.S. § 32-2186(B) & § 32-2188",
      },
      {
        number: "Immediately / 5 years",
        rule: "Brokers must immediately (on receipt) place earnest money into a neutral Arizona escrow depository or federally insured Arizona trust account unless all parties agree otherwise in writing; salespersons deliver funds promptly to their designated broker; transaction & trust records must be retained for 5 years",
        statute: "A.R.S. § 32-2151 & § 32-2151.01",
      },
      {
        number: "90h + 6h / 1 yr / 24h CE",
        rule: "Pre-licensing requires 90 hours (certificate valid 10 years) plus 6 hours of Contract Writing (valid 2 years, 25-question school exam at 80%); apply to ADRE within 1 year of passing both exams; renew every 2 years with 24 hours of continuing education",
        statute: "A.R.S. § 32-2124, § 32-2125.01 & § 32-2130",
      },
      {
        number: "30 days notice",
        rule: "Property management agreements may include an automatic renewal clause only if the broker sends the owner a reminder notice at least 30 days prior to the renewal date",
        statute: "A.R.S. § 32-2173(A)(2)(a)",
      },
      {
        number: "$60 ADRE / $67 AZDPS*",
        rule: "Baseline state fees: $60 ADRE original salesperson license ($50 license + $10 Recovery Fund) and $67 AZDPS Level 1 Non-IVP Fingerprint Clearance Card (*excludes third-party fingerprinting service fees; verify live fees on azre.gov and azdps.gov)",
        statute: "ADRE Fee Schedule & AZDPS",
      },
    ],
    recentUpdates: [
      {
        title: "January 1, 2026 Split into Two Independently Scored Pearson VUE Exams",
        summary:
          "Effective January 1, 2026, ADRE and Pearson VUE retired the legacy 180-scored-question (5-hour) single exam and adopted two separately timed exams: General (80 scored + 5 pretest, 150 min) and Arizona State (60 scored + 5 pretest, 90 min). Each requires 75% independently, and Pearson VUE's $19.95 official practice test covers General topics only (no Arizona state-law bank).",
      },
      {
        title: "Three-Exam Distinction — School Final vs. Contract Writing vs. Pearson VUE",
        summary:
          "Before ADRE issues an original salesperson license, candidates must clear three separate assessments: (1) their approved school's 90-hour final exam (often 180 questions), (2) the 6-hour Arizona Contract Writing course exam (25 questions, 80% pass), and (3) both Pearson VUE ADRE licensing exams (80 General + 60 State, 75% each).",
      },
      {
        title: "Homestead Exemption CPI Indexing — A.R.S. § 33-1101",
        summary:
          "Arizona's statutory Homestead Exemption base of $400,000 adjusts automatically each January 1 by the Consumer Price Index (rounded to the nearest $100), putting the estimated 2026 cap near $437,600. Know both the $400,000 statutory base and the annual CPI adjustment rule, and never confuse it with the $18,000 probate Homestead Allowance under A.R.S. § 14-2402.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["arizona-practice-test"],
    faq: [
      {
        q: "How many questions are on the 2026 Arizona real estate exam and what score is required to pass?",
        a: "Effective January 1, 2026, the Pearson VUE Arizona Salesperson exam has 140 scored questions (plus 10 unscored pretest items = 150 total) split into two independently timed exams: General (80 scored + 5 pretest, 150 minutes) and Arizona State (60 scored + 5 pretest, 90 minutes). You must score at least 75% on both portions separately (60/80 General and 45/60 State).",
      },
      {
        q: "Can you take the Arizona real estate exam online, and how much does Pearson VUE charge?",
        a: "No. Arizona requires in-person testing at an authorized Arizona Pearson VUE test center—OnVUE online proctoring and PSI are not used. Official fees are $70 for General alone, $60 for State alone, or $75 when scheduled together as a same-day combo (confirm live fees and the 24-hour retake scheduling wait on Pearson VUE when booking).",
      },
      {
        q: "Does Pearson VUE's $19.95 official practice test cover Arizona state law?",
        a: "No. Pearson VUE explicitly states that its $19.95 paid practice test covers General (national) real estate concepts only and does not include Arizona state-specific statutes. PassCrisp fills that gap with 48 free, statute-cited Arizona state-law diagnostic questions plus 20 national drills (68 total) with zero signup.",
      },
      {
        q: "What is the difference between the 90-hour school final, the 6-hour Contract Writing test, and the ADRE exam?",
        a: "Your pre-licensing school administers its own 90-hour final exam (often 180 questions) and the separate 6-hour Contract Writing course exam (25 questions, 80% required to pass). Only after passing your school exams do you sit for the two-part Pearson VUE ADRE licensing exam (80 General + 60 State, 75% each), after which you have 1 year to submit your ADRE application, $60 fee, and AZDPS Level 1 Non-IVP Fingerprint Clearance Card.",
      },
    ],
  },
  {
    slug: "michigan-practice-test",
    publishedAt: "2026-12-24T19:16:00+08:00",
    verifiedDate: "December 24, 2026",
    weightSource: "MI LARA / PSI Michigan Real Estate Salesperson Examination Content Outline (35 scored state items across 5 domains)",
    showVocabLink: true,
    recentUpdatesHeading: "2024–2026 Michigan Licensing, CE & Practice Updates",
    recentUpdatesIntro: "Key Michigan licensing, CE, and practice updates verified against 2023 PA 246 (MCL 339.2504a), LARA General Rules (eff. June 4, 2025), MCL 339.2517, and Michigan Treasury guidance. Always verify live exam-day rules in your current PSI Candidate Information Bulletin.",
    llmsTitle: "Michigan Real Estate Exam Practice Test (MI LARA / PSI)",
    llmsDescription: "48 Michigan state-law diagnostic questions (MCL 339.2501–339.2518, MCL 339.602, R. 339.22313, MCL 565.951–565.966, MCL 559.184, MCL 207.525/207.504, MCL 211.27a/211.7cc, MCL 37.2502, MCL 554.602/609, MCL 286.473) + 20 national drills, 5-domain PSI state filter, 115-question combined 70% (80/115) 180-minute specs ($79 PSI / $88 MiPLUS), 2024–2026 CE & practice updates, 8-item MI hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "MI",
    stateName: "Michigan",
    agency: "Michigan Department of Licensing and Regulatory Affairs (LARA — BPL & Board of Real Estate Brokers and Salespersons)",
    testingVendor: "PSI Services LLC",
    officialQuestions: "115 scored (80+35)",
    examFormat: "Single Combined Exam: 80 National + 35 MI State (115 scored + 1–10 unscored pretest items)",
    timeLimitLabel: "180 min (3 hrs)",
    passingScore: "70% (80/115)",
    passPercentNum: 70,
    examFee: "$79 PSI ($88 MiPLUS)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Michigan Real Estate Exam Practice Test (MI PSI 2026)",
    seoDescription:
      "Free Michigan LARA / PSI real estate practice test with 48 statute-cited MI state questions, 20 national drills, 5-domain filters, and zero login.",
    keywords: [
      "michigan real estate exam practice test",
      "michigan real estate exam practice test free",
      "michigan real estate license practice test",
      "michigan real estate exam practice questions",
      "michigan real estate exam sample questions",
      "psi real estate exam michigan practice test",
    ],
    topicWeights: [
      { topic: "Additional State Topics — Transfer Tax, Fair Housing, Condo, Landlord-Tenant (12/35 Qs)", percent: 34.3 },
      { topic: "Statutory Requirements Governing Licensees — Art. 25 & Trust Accounts (10/35 Qs)", percent: 28.6 },
      { topic: "Licensing Requirements — 40h Pre-License, MiPLUS, CE & Renewal (5/35 Qs)", percent: 14.3 },
      { topic: "Contractual Relationships — Agency Disclosure, Designated/Dual Agency & SPA (5/35 Qs)", percent: 14.3 },
      { topic: "Duties & Powers of the Department & Real Estate Board (3/35 Qs)", percent: 8.6 },
    ],
    highFailTopics: [
      "Combined 80/115 scoring vs. legal-wording traps: PSI grades the 80 National and 35 Michigan State items as one combined 115-question exam requiring 80 correct (70%)—not separate section cutoffs. Candidates scoring 90%+ on definition drills still miss by 2–4 questions on PSI's MUST/EXCEPT scenario wording; aim for 80%+ on unfamiliar scenario drills before paying another $79 retake fee.",
      "Occupational Code Art. 25 & Trust Accounts (MCL 339.2501–2518): brokers must deposit earnest money into a non-interest-bearing demand trust account within 2 banking days after notice of acceptance by all parties (R. 339.22313) and retain records for 3 years. Michigan has NO Real Estate Recovery Fund, LARA complaints must be filed within 18 months, and administrative fines reach up to $10,000 (MCL 339.602).",
      "Seller Disclosure (72h / 120h), New Condo (9 days) & Security Deposit (1.5x / 30 days): under MCL 565.954 (1–4 units), late Seller Disclosure delivery after a binding purchase agreement gives the buyer 72 hours (in person) or 120 hours (registered mail) to terminate before deed transfer. New condo buyers have 9 business days to withdraw (MCL 559.184), and residential security deposits cap at 1.5 months' rent with 30-day itemized return (MCL 554.602, 554.609).",
      "Transfer Tax ($4.30/$500 rounded UP), Proposal A & Elliott-Larsen Fair Housing: State transfer tax is $3.75/$500 (MCL 207.525) plus $0.55/$500 standard county tax (MCL 207.504; up to $0.75/$500 only in counties ≥2M population), totaling $4.30/$500 rounded UP to the next $500 increment. Proposal A (MCL 211.27a, practical MI property-tax topic not separately named in PSI's 5-domain table) caps Taxable Value growth at 5% or CPI (1.027 / 2.7% for 2026) until non-exempt transfer uncapping; Elliott-Larsen (MCL 37.2502) adds age, marital status, sexual orientation, and gender identity/expression to housing (height and weight apply to employment, not housing).",
    ],
    examDayNote:
      "Per LARA guidance and the PSI Michigan Candidate Information Bulletin, Salesperson candidates complete 40 hours of LARA-approved pre-licensing education (including at least 4 hours of civil rights and fair housing), apply through MiPLUS ($88, covering the 3-year license fee), and book the 180-minute PSI exam ($79 per attempt; unlimited retakes with no waiting period; 1-year validity on application payment, exam eligibility, and passing scores). Michigan does NOT require upfront fingerprinting before testing (Live Scan is only triggered by MiPLUS disclosure review) and offers NO interstate license reciprocity. PSI allows a silent, battery-operated, non-programmable handheld calculator without paper tape or an alphabetic keyboard at test centers (and provides an on-screen calculator); confirm current calculator and remote-proctoring rules in your latest PSI Candidate Information Bulletin before exam day. Note: neither LARA nor PSI publishes an official statewide exam pass rate—online percentages (~53%–65%) are third-party estimates.",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "Michigan LARA Real Estate Licensing",
        href: "https://www.michigan.gov/realestate",
      },
      {
        label: "PSI Michigan Real Estate Exam Portal (MIRE)",
        href: "https://test-takers.psiexams.com/mire",
      },
      {
        label: "Michigan Occupational Code Art. 25 (MCL 339.2501+)",
        href: "https://legislature.mi.gov/Laws/MCL?objectName=mcl-299-1980-25",
      },
      {
        label: "Michigan Treasury — State Real Estate Transfer Tax (SRETT)",
        href: "https://www.michigan.gov/taxes/business-taxes/misc/state-real-estate-transfer-tax-srett",
      },
    ],
    hardNumbers: [
      {
        number: "2 banking days / 3 yrs",
        rule: "Deadline for a Michigan broker to deposit earnest money into a non-interest-bearing demand trust account after notice of acceptance by all parties; trust records must be retained at least 3 years",
        statute: "MCL 339.2512; R. 339.22313",
      },
      {
        number: "72 hrs / 120 hrs",
        rule: "Buyer rescission window if the 1–4 unit Seller Disclosure Statement is delivered AFTER a binding purchase agreement (72 hours in person; 120 hours by registered mail; terminates at deed transfer)",
        statute: "MCL 565.954 (PA 92 of 1993)",
      },
      {
        number: "9 business days",
        rule: "Withdrawal right for a buyer purchasing a new condominium unit directly from a developer after receiving all required condominium disclosure documents",
        statute: "MCL 559.184 (Condominium Act)",
      },
      {
        number: "$4.30 / $500 (round UP)",
        rule: "Combined standard Michigan real estate transfer tax: $3.75/$500 State (SRETT) + $0.55/$500 County (0.86% total; counties ≥2M population may charge up to $0.75/$500). Assessed per $500 or fraction thereof, rounded UP",
        statute: "MCL 207.525; MCL 207.504",
      },
      {
        number: "5% or CPI (1.027) / 18 mills",
        rule: "Proposal A caps annual Taxable Value growth at the lesser of 5% or CPI (2026 inflation multiplier: 1.027 = 2.7%) until a non-exempt transfer triggers uncapping; Principal Residence Exemption (Form 2368) exempts up to 18 mills of local school operating tax (deadlines: June 1 summer / Nov 1 winter); Property Transfer Affidavit due within 45 days",
        statute: "MCL 211.27a; MCL 211.7cc",
      },
      {
        number: "1.5 months / 30 days",
        rule: "Maximum residential security deposit in Michigan (1.5 months' rent); landlord must return deposit or mail itemized damages list within 30 days after lease termination and forwarding address",
        statute: "MCL 554.602; MCL 554.609",
      },
      {
        number: "40h / 18h CE / $88+$79",
        rule: "40-hour pre-licensing course (incl. ≥4h civil rights/fair housing); $88 MiPLUS application (3-year license) + $79/attempt PSI exam; 3-year renewal ($78, Oct 31 cycle) requires 18h CE (2023 PA 246 / LARA Rules: ≥2h legal + ≥1h fair housing annually + 9h elective; retain proof 4 years)",
        statute: "MCL 339.2504; MCL 339.2504a",
      },
      {
        number: "18 mos / $10,000 / $0 Fund",
        rule: "Deadline to file a LARA disciplinary complaint (18 months from violation or transaction completion, whichever is later); max administrative fine $10,000 (plus suspension, revocation, censure, or restitution); Michigan has NO Real Estate Recovery Fund",
        statute: "MCL 339.2512; MCL 339.602(e)",
      },
    ],
    recentUpdates: [
      {
        title: "Updated 18-Hour Continuing Education Mandate — 2023 PA 246 & 2025 LARA General Rules",
        summary:
          "Under 2023 PA 246 (MCL 339.2504a, effective February 13, 2024) and LARA's updated General Rules (effective June 4, 2025), Michigan's 3-year renewal cycle ($78 fee; Oct 31 cycle expiration) requires 18 hours of CE including at least 2 hours of legal education AND at least 1 hour of fair housing per license year (9 mandatory hours + 9 elective hours). Licensees must retain CE completion certificates for 4 years because LARA does not store individual CE records.",
      },
      {
        title: "Aug 2024 NAR Written Buyer Agreement, 2026 Proposal A Cap (1.027) & Pass-Rate Transparency",
        summary:
          "Michigan law already requires a written Service Provision Agreement to create agency (MCL 339.2517), and the August 2024 NAR settlement further requires REALTOR®-affiliated agents to sign a written buyer agreement before touring homes. For 2026 Michigan property-tax drills, the Proposal A inflation multiplier is 1.027 (2.7% cap). Note also that neither LARA nor PSI publishes an official statewide exam pass rate—online percentages (~53%–65%) are third-party estimates.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["michigan-practice-test"],
    faq: [
      {
        q: "How many questions are on the Michigan real estate exam, and is it scored combined or separately?",
        a: "The Michigan PSI Salesperson exam has 115 scored questions (80 National + 35 Michigan State) plus 1–10 unscored pretest items across 180 minutes. PSI grades it as one combined 115-question exam requiring 70% overall (80 correct out of 115)—not two separate passing scores. Even so, aim for at least 80% on both national and Michigan state-law practice drills to build a safe margin.",
      },
      {
        q: "Does Michigan require fingerprinting or offer real estate license reciprocity?",
        a: "Michigan does NOT require upfront fingerprinting before scheduling your PSI exam; criminal background disclosures are reviewed through MiPLUS, and Live Scan fingerprints are only required if triggered by your disclosure (an optional $45 Good Moral Character pre-determination is available). Michigan also has NO interstate real estate license reciprocity—out-of-state licensees must apply through LARA and meet Michigan education and exam rules.",
      },
      {
        q: "How much does the Michigan real estate exam cost to retake, and can you bring a calculator?",
        a: "You pay $88 to LARA via MiPLUS (which includes your 3-year license fee) and $79 per attempt to PSI, with unlimited retakes and no mandatory waiting period (application payment, PSI eligibility, and passing scores each stay valid for 1 year). PSI allows a silent, battery-operated, non-programmable calculator with no paper tape or alphabetic keyboard at test centers (and provides an on-screen calculator); confirm exact rules in your current PSI Candidate Information Bulletin.",
      },
      {
        q: "What are Michigan's updated continuing education (CE) rules, and what is the official pass rate?",
        a: "Under 2023 PA 246 (MCL 339.2504a) and LARA's 2025 General Rules, Michigan's 3-year renewal cycle ($78 fee) requires 18 hours of CE: at least 2 hours of legal education and 1 hour of fair housing per license year, plus 9 elective hours, with certificates kept by the licensee for 4 years. Neither LARA nor PSI publishes an official Michigan real estate exam pass rate—online percentages (~53%–65%) are third-party estimates.",
      },
    ],
  },
  {
    slug: "virginia-practice-test",
    publishedAt: "2026-12-25T18:50:00+08:00",
    verifiedDate: "December 25, 2026",
    weightSource:
      "VA DPOR / PSI Virginia Real Estate Salesperson Examination Content Outline (40 scored state items across 6 domains, CIB rev. Feb 18, 2026)",
    showVocabLink: true,
    recentUpdatesHeading: "2026 Virginia VREB Regulatory & DPOR Fee Updates",
    recentUpdatesIntro:
      "Key Virginia regulatory and fee changes verified against 18VAC135-20 (effective April 1, 2026), 2026 HB30 Item 356 (effective July 1, 2026), and DPOR guidance. Note: the current PSI Services LLC Virginia Candidate Information Bulletin was revised February 18, 2026—before these April and July changes—so always verify live exam-day testing scope on PSI and DPOR.",
    llmsTitle: "Virginia Real Estate Exam Practice Test (VA DPOR / PSI)",
    llmsDescription:
      "48 Virginia state-law diagnostic questions (Va. Code Title 54.1 Ch. 21, § 55.1-700+ RPDA, § 55.1-2312 Resale Disclosure Act, § 55.1-1226 VRLTA, § 36-96.3 Fair Housing, § 54.1-2116 Recovery Fund, and April 1, 2026 18VAC135-20 rules) + 20 national drills, 6-domain PSI state filter, 120-question split-scored specs (70% Nat / 75% VA, $60 PSI / $244.50 DPOR), 8-item VA hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "VA",
    stateName: "Virginia",
    agency: "Virginia Real Estate Board (DPOR / VREB)",
    testingVendor: "PSI Services LLC",
    officialQuestions: "120 scored (80+40)",
    examFormat:
      "Two-Part Exam: 80 National (105m, 56/80) + 40 VA State (45m, 30/40) + 1–10 unscored pretest items",
    timeLimitLabel: "150 min (105+45)",
    passingScore: "70% Nat / 75% VA",
    passPercentNum: 75,
    examFee: "$60 PSI ($244.50 DPOR)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Virginia Real Estate Exam Practice Test (VA PSI 2026)",
    seoDescription:
      "Free Virginia DPOR / PSI real estate practice test with 48 statute-cited VA state questions, 20 national drills, 6-domain filters, and zero login.",
    keywords: [
      "virginia real estate exam practice test",
      "virginia real estate exam practice test quizlet",
      "virginia real estate license practice test",
      "virginia real estate exam practice questions",
      "psi virginia real estate exam practice test",
    ],
    topicWeights: [
      { topic: "Agency Definitions and Relationships (12/40 Qs)", percent: 30 },
      { topic: "Disclosure Requirements (10/40 Qs)", percent: 25 },
      { topic: "Licensing (8/40 Qs)", percent: 20 },
      { topic: "Virginia Fair Housing Law & Regulations (4/40 Qs)", percent: 10 },
      { topic: "Specific Acts Pertaining to Real Estate Practice (4/40 Qs)", percent: 10 },
      { topic: "Escrow Accounts (2/40 Qs)", percent: 5 },
    ],
    highFailTopics: [
      "Split 70% / 75% scoring & PSI two-close-options traps: PSI grades the 80 National items (56/80 = 70%) and 40 Virginia State items (30/40 = 75%) independently—an 85% National score cannot rescue a 29/40 State score. Candidates who memorize definition quizzes still miss by 2–3 questions on PSI's MUST/EXCEPT/FIRST scenario wording; aim for 85%+ on unfamiliar state-law drills before booking.",
      "Agency definitions & written 90-day default (Va. Code § 54.1-2130, § 54.1-2137): Virginia requires a written brokerage agreement to establish a client relationship (standard agent, limited service agent, or statutory independent contractor). If a written brokerage agreement omits a definite termination date, Virginia law automatically terminates it 90 days after the agreement date.",
      "Caveat emptor disclosures, Resale Disclosure cancellation & VRLTA deposits: under the Virginia Residential Property Disclosure Act (Va. Code § 55.1-700 et seq.), owners make no representations regarding property condition on the DPOR disclosure statement—yet licensees MUST still disclose actually known material adverse physical defects (§ 54.1-2131). Under the Resale Disclosure Act (§ 55.1-2312), buyers have a default 3-day cancellation window (extendable by contract up to 7 days, or anytime before settlement if undelivered). Under VRLTA (§ 55.1-1226), residential security deposits cap at 2 months' periodic rent with a 45-day return/itemization deadline.",
      "Escrow 5-banking-day deposit, 15-day dispute notice & 12 Fair Housing classes: brokers must deposit earnest money into a federally insured escrow account by the end of the 5th business banking day after contract ratification (unless agreed otherwise in writing) and wait 15 calendar days after written notice before disbursing disputed funds if no written protest arrives (§ 54.1-2108.2; 18VAC135-20-180). Virginia Fair Housing Law (§ 36-96.3) expands federal protections to 12 classes by adding elderliness (55+), sexual orientation, gender identity, military status, and source of funds.",
    ],
    examDayNote:
      "Virginia Salesperson applicants must be at least 18, hold a high school diploma or equivalent, and complete a 60-hour VREB-approved pre-licensing course before booking with PSI ($60 per attempt). The exam contains 120 scored questions (80 National in 105 minutes, 56/80 to pass; 40 Virginia State in 45 minutes, 30/40 to pass) plus 1–10 unscored experimental items within the 150-minute clock. Both portions are scored separately: if you pass one portion, your passing score remains valid for 1 year from your first exam date and you only retake the failed portion. The exam is closed-book and personal calculators are prohibited. Effective October 14, 2025, PSI online proctoring no longer supports Windows 10 or macOS Ventura (13.x). In-state PSI centers (Charlottesville, Richmond, Roanoke, Vienna, Virginia Beach) offer electronic fingerprinting ($52), whereas out-of-state centers in Johnson City, TN and Salisbury, MD do not. Always confirm current ID and retake-booking rules in the live PSI Virginia Candidate Information Bulletin before exam day.",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "Virginia DPOR Real Estate Board",
        href: "https://www.dpor.virginia.gov/boards/real-estate",
      },
      {
        label: "PSI Virginia Real Estate Exam Portal (VARE)",
        href: "https://test-takers.psiexams.com/vare",
      },
      {
        label: "Code of Virginia Title 54.1, Chapter 21",
        href: "https://law.lis.virginia.gov/vacode/title54.1/chapter21/",
      },
      {
        label: "VREB Licensing Regulations (18VAC135-20)",
        href: "https://law.lis.virginia.gov/admincode/title18/agency135/chapter20/",
      },
    ],
    hardNumbers: [
      {
        number: "30/40 (75%) / 56/80 (70%)",
        rule: "Independent passing scores on the 120-question PSI Salesperson exam (40 VA State in 45 min; 80 National in 105 min; plus 1–10 unscored pretest items). Passing either portion remains valid for 1 year from the first exam date",
        statute: "VA DPOR / PSI VA CIB (rev. Feb 18, 2026)",
      },
      {
        number: "5 banking days / 15 days",
        rule: "Deadline for a broker to deposit earnest money into escrow after contract ratification (end of 5th business banking day unless agreed otherwise in writing); 15-calendar-day written protest window after broker notice before disbursing disputed escrow funds",
        statute: "Va. Code § 54.1-2108.2; 18VAC135-20-180",
      },
      {
        number: "90 days",
        rule: "Automatic default termination period for a written Virginia brokerage agreement if no definite expiration date is stated in the contract",
        statute: "Va. Code § 54.1-2137",
      },
      {
        number: "3 days (up to 7)",
        rule: "Buyer's statutory penalty-free cancellation window under the Virginia Resale Disclosure Act (POA/condo/co-op): default 3 calendar days from ratification or receipt of resale certificate (contractually extendable up to 7 days; anytime before settlement if never delivered)",
        statute: "Va. Code § 55.1-2312",
      },
      {
        number: "2 months / 45 days",
        rule: "Maximum residential security deposit under VRLTA (2 months' periodic rent); landlord must return deposit and itemized deductions within 45 days after tenancy termination and delivery of possession",
        statute: "Va. Code § 55.1-1226",
      },
      {
        number: "$20k / $50k / $100k",
        rule: "Virginia Real Estate Transaction Recovery Fund payout caps: $20,000 per individual claimant, $50,000 total per transaction across all claimants, and $100,000 aggregate per licensee per biennial license period",
        statute: "Va. Code § 54.1-2116",
      },
      {
        number: "60h / 30h PLE / 16h CE",
        rule: "Salesperson education cycle: 60-hour pre-licensing course; 30-hour Post-License Education (PLE) within the first year of licensure; 16-hour Continuing Education (11 mandatory + 5 elective) every 2-year renewal (24h CE for brokers)",
        statute: "Va. Code § 54.1-2105; 18VAC135-20",
      },
      {
        number: "$244.50 / $114.50 / $60",
        rule: "Verified 2026 direct fees: $244.50 initial Salesperson application ($210 base + $20 Recovery Fund + $14.50 2-year HB30 tech fee), $114.50 2-year renewal ($100 + $14.50 tech fee), $60/attempt PSI exam, and $52 in-state PSI fingerprinting",
        statute: "18VAC135-20-15; 2026 HB30 Item 356",
      },
    ],
    recentUpdates: [
      {
        title: "April 1, 2026 Streamlined VREB Regulations (18VAC135-20)",
        summary:
          "Effective April 1, 2026, VREB overhauled 18VAC135-20 with four major operational changes: (1) 18VAC135-20-190 eliminated the distinction between online and print ads and ended the 'one-click-away' rule—every advertisement (including social media posts and videos) must directly display the firm's licensed name and office contact info; (2) 18VAC135-20-335 removed the ban on per-transaction pay for unlicensed assistants (licensed tasks remain strictly prohibited); (3) principal brokers must complete a comprehensive self-audit within 90 days before brokerage license expiration, while the rigid 3-day escrow non-compliance self-report clock was removed (the duty to self-report remains); and (4) licensees must take reasonable steps to verify a seller's or landlord's identity to combat property fraud.",
      },
      {
        title: "July 1, 2026 DPOR Technology Fee ($244.50 Total) & Revised RPDS",
        summary:
          "Under 18VAC135-20-15 (effective April 1, 2026), the initial Salesperson license fee is $230 ($210 application + $20 Transaction Recovery Fund). Effective July 1, 2026 through June 30, 2030, 2026 House Bill 30 (Item 356) adds a $7.25/year DPOR technology fee ($14.50 for a 2-year license), bringing the total initial Salesperson application to $244.50 (Form A490-0225SLIC) and 2-year renewal to $114.50 ($100 + $14.50). DPOR also issued a revised Residential Property Disclosure Statement effective July 1, 2026—check DPOR directly for the latest disclosure form and any subsequent VREB amendments.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["virginia-practice-test"],
    faq: [
      {
        q: "How many questions are on the 2026 Virginia real estate exam, and do I have to retake both sections if I fail one?",
        a: "The PSI Virginia Salesperson exam has 120 scored questions—80 National (105 minutes, 56/80 or 70% to pass) and 40 Virginia State (45 minutes, 30/40 or 75% to pass)—plus 1–10 unscored experimental items within 150 total minutes. Both portions are scored separately: if you pass one portion, that passing score stays valid for 1 year from your first exam date and you only retake the failed portion.",
      },
      {
        q: "How much does it cost to take the Virginia real estate exam and apply for a license in 2026?",
        a: "Budget $356.50 in direct official fees (excluding your 60-hour pre-licensing course): $60 per attempt to PSI, $52 for electronic fingerprinting at an in-state PSI center, and $244.50 to DPOR for the initial Salesperson application ($210 base fee + $20 Transaction Recovery Fund assessment + $14.50 two-year technology fee effective July 1, 2026 under HB30).",
      },
      {
        q: "Do 2026 Virginia practice tests cover the April 1, 2026 VREB regulation changes?",
        a: "Most free sites still use 2024–2025 material and miss the April 1, 2026 18VAC135-20 overhaul (ending the 'one-click-away' ad rule under 18VAC135-20-190, allowing per-transaction pay for unlicensed assistants under 18VAC135-20-335, and adding the 90-day broker self-audit). Because the PSI Candidate Information Bulletin was revised February 18, 2026, PassCrisp flags these April and July 2026 updates clearly so you know both baseline statutes and current VREB rules.",
      },
      {
        q: "Can I take the Virginia PSI real estate exam online or bring a calculator?",
        a: "PSI offers online proctoring, but effective October 14, 2025, Windows 10 and macOS Ventura (13.x) are no longer supported. The exam is closed-book and personal calculators are prohibited at test centers. If you test in person, note that Virginia PSI centers provide $52 electronic fingerprinting, whereas out-of-state centers in Johnson City, TN and Salisbury, MD do not.",
      },
    ],
  },
  {
    slug: "colorado-practice-test",
    publishedAt: "2026-12-25T19:20:00+08:00",
    verifiedDate: "December 25, 2026",
    weightSource:
      "CO DORA / PSI Colorado Real Estate Broker Examination Content Outline (74 scored state items across 8 domains; PassCrisp's 48 CO questions are scaled proportionally to these 8 official weights)",
    showVocabLink: true,
    recentUpdatesHeading: "2026 Colorado HB26-1426 & CREC Standard Form Updates",
    recentUpdatesIntro:
      "Key Colorado statutory and CREC form changes verified against HB26-1426 (effective August 12, 2026) and DORA's 2026 forms advisory (mandatory January 1, 2026). Note: PSI's published Colorado Candidate Information Bulletin predates these 2026 changes—always verify live exam testing scope on DORA and PSI.",
    llmsTitle: "Colorado Real Estate Exam Practice Test (CO DORA / PSI)",
    llmsDescription:
      "48 Colorado state-law diagnostic questions scaled proportionally across all 8 PSI state domains (C.R.S. Title 12 Art. 10, HB26-1426, Rule F / 4 CCR 725-1, Public Trustee C.R.S. § 38-38, Documentary Fee § 39-13-102, Fair Housing § 24-34-502, and 2026 CREC forms) + 20 national drills, 154-question split-scored specs (75% Nat / 72% CO), 8-item CO hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "CO",
    stateName: "Colorado",
    agency: "Colorado Division of Real Estate (DORA / CREC)",
    testingVendor: "PSI Services LLC",
    officialQuestions: "154 scored (80+74)",
    examFormat:
      "Two-Part Exam: 80 National (120m, 60/80) + 74 CO State (110m, 53/74) + 5–10 unscored pretest items (this free drill is a 68-question scaled set: 48 CO + 20 National)",
    timeLimitLabel: "230 min (120+110)",
    passingScore: "75% Nat / 72% CO",
    passPercentNum: 72,
    examFee: "$44.95 / $49*",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Colorado Real Estate Exam Practice Test (CO PSI 2026)",
    seoDescription:
      "Free Colorado DORA / PSI real estate practice test with 48 statute-cited CO broker questions, 20 national drills, 8-domain filters, and zero login.",
    keywords: [
      "colorado real estate exam practice test",
      "colorado real estate exam practice test free",
      "colorado real estate license practice test",
      "colorado real estate exam practice questions",
      "colorado real estate exam test prep",
    ],
    topicWeights: [
      { topic: "Colorado Forms and Contracts (23/74 Qs)", percent: 31.1 },
      { topic: "Licensee Activities & Conduct (11/74 Qs)", percent: 14.9 },
      { topic: "Brokerage Relationships (11/74 Qs)", percent: 14.9 },
      { topic: "Closing and Settlement (10/74 Qs)", percent: 13.5 },
      { topic: "Additional Colorado Topics (7/74 Qs)", percent: 9.5 },
      { topic: "Licensing Requirements (5/74 Qs)", percent: 6.8 },
      { topic: "Record Keeping & Trust Accounts (5/74 Qs)", percent: 6.8 },
      { topic: "Real Estate Commission Powers (2/74 Qs)", percent: 2.7 },
    ],
    highFailTopics: [
      "Split 75% / 72% scoring & PSI wording traps: PSI scores the 80 National items (60/80 = 75%) and 74 Colorado State items (53/74 ≈ 71.6%, commonly cited as 72%) independently—a strong National score cannot rescue a 52/74 State score. Candidates regularly report that the 74-question Colorado portion is much harder than the National portion because distractors hinge on exact C.R.S. definitions and CREC contract deadlines.",
      "CREC Forms & Contracts (31.1%) + Brokerage Relationships (14.9%) = 46% of the state exam: under the 1957 Conway-Bogue decision and Commission Rule F (4 CCR 725-1, Rule 7.1), Colorado brokers must use Commission-approved standard forms (CBS1, Listing Contracts, Counterproposal, Amend/Extend, Closing Instructions) when applicable and cannot charge a separate preparation fee. Under HB26-1426 (effective August 12, 2026; amending C.R.S. § 12-10-403 and § 12-10-408), brokers can no longer rely on an unsigned disclosure alone to default into Transaction-Brokerage—a signed written agreement specifying compensation is required before providing brokerage services.",
      "Math-heavy Closing & Settlement (13.5%): Colorado's state exam heavily tests 365-day calendar prorations (property taxes in arrears, rents, interest—with the buyer owning the day of closing), buyer cash-to-close and seller net settlement worksheets, the $0.01/$100 documentary fee over $500 (C.R.S. § 39-13-102), and Colorado property-tax mill levy math.",
      "Trust Accounts, 4-Year Retention & Unique CO Rules: keep Commission rules distinct—3 business days to deposit sales earnest money after receipt or mutual execution, whichever is later (4 CCR 725-1, Rules 5.7 / 5.12), 5 business days for property management funds (Rules 5.14 / 5.15), and 4-year retention for transaction and trust records (Rule 6.20; C.R.S. § 12-10-217). Also master Public Trustee non-agricultural foreclosure timelines (110–125 calendar days; 15-calendar-day Notice of Intent to Cure filing deadline under C.R.S. § 38-38-104) and prior-appropriation water rights.",
    ],
    examDayNote:
      "Colorado has no 'Salesperson' license—every entry-level licensee starts as a Broker (practicing as an Associate Broker under an Employing Broker, with 2 years of active experience required to upgrade to Independent or Employing Broker). Before testing, you must complete 168 hours of DORA-approved pre-licensing education (48h CO Law & Practice, 48h CO Contracts & Regulations, 32h Practical Applications, 24h Closings, 8h Current Legal Issues, 8h Trust Accounts & Record Keeping) and bring all 6 REC-33 course completion certificates to in-person testing (4 CCR 725-1, Rule 2.2.D). PSI administers 154 scored questions across 230 minutes (80 National in 120 min, 60/80 to pass; 74 CO State in 110 min, 53/74 to pass) plus 5–10 unscored pretest items that still count against your exam clock. Portions are scored independently, passing scores stay valid for 1 year, and there is no official retake limit (Rule 2.2.E; cancel or reschedule at least 2 days ahead). *Fee note: older PSI bulletins list $44.95 initial / $42.50 retake while several 2026 providers cite $49 / $48—verify the live checkout fee on PSI's CORE portal before booking; DORA's online broker application fee is $83 (plus CBI fingerprinting and mandatory E&O insurance). Neither DORA nor PSI publishes an official statewide exam pass rate—online percentages are third-party estimates.",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "Colorado Division of Real Estate (DORA)",
        href: "https://dre.colorado.gov/",
      },
      {
        label: "PSI Colorado Real Estate Exam Portal (CORE)",
        href: "https://test-takers.psiexams.com/core",
      },
      {
        label: "Colorado Real Estate Manual & Position Statements",
        href: "https://dre.colorado.gov/real-estate-manual-and-position-statements",
      },
      {
        label: "Colorado General Assembly — HB26-1426",
        href: "https://leg.colorado.gov/bills/hb26-1426",
      },
    ],
    hardNumbers: [
      {
        number: "60/80 (75%) / 53/74 (72%)",
        rule: "Independent passing scores on PSI's 154-scored-question Broker exam (80 National in 120 min; 74 CO State in 110 min; plus 5–10 unscored pretest items). Passing either portion stays valid for 1 year with no official retake limit",
        statute: "CO DORA / PSI CIB; 4 CCR 725-1, Rule 2.2.E",
      },
      {
        number: "168 hrs / 6 REC-33s / $83",
        rule: "Mandatory pre-licensing education across 6 statutory subjects (48+48+32+24+8+8 hrs); bring all 6 REC-33 completion certificates to test center; $83 DORA initial online broker application fee (confirm live PSI fee of $44.95 vs. $49 at checkout)",
        statute: "C.R.S. § 12-10-203; 4 CCR 725-1, Rule 2.2.D",
      },
      {
        number: "3 bus. d / 5 bus. d / 4 yrs",
        rule: "Trust-fund deposit deadlines: sales earnest money within 3 business days after receipt or mutual execution, whichever is later (Rules 5.7 / 5.12); property management funds within 5 business days (Rules 5.14 / 5.15); retain transaction and trust records for 4 years (Rule 6.20)",
        statute: "4 CCR 725-1, Rules 5.7, 5.12, 5.14, 5.15, 6.20",
      },
      {
        number: "110–125 days / 15 days",
        rule: "Non-agricultural Public Trustee foreclosure sale must be set 110–125 calendar days after NED recording (215–230 days for agricultural property). Owner/lienholder must file written Notice of Intent to Cure at least 15 calendar days before the first scheduled sale date (cure payment due by noon the day before sale)",
        statute: "C.R.S. § 38-38-104; § 38-38-108",
      },
      {
        number: "$0.01 / $100 (> $500)",
        rule: "Colorado state documentary fee assessed on recorded deeds where total consideration exceeds $500 ($0.01 per $100, or $0.10 per $1,000; transfers ≤ $500 are exempt). No statewide transfer tax, though some mountain resort towns levy local transfer taxes",
        statute: "C.R.S. § 39-13-102",
      },
      {
        number: "24 hrs CE (12h ACU) / 3 yrs",
        rule: "Active brokers must complete 24 hours of CE per 3-year cycle ending Dec 31: three distinct yearly 4-hour Annual Commission Update (ACU) courses (12h mandatory) plus 12h electives, retaining CE certificates for 4 years. Newly licensed brokers are exempt during their initial partial license year",
        statute: "C.R.S. § 12-10-213; 4 CCR 725-1, Ch. 4",
      },
      {
        number: "CO Fair Housing Additions",
        rule: "Beyond the 7 federal Fair Housing classes, Colorado explicitly protects creed, ancestry, marital status, sexual orientation, gender identity, gender expression, veteran or military status, and lawful source of income (with narrow statutory small-landlord exemptions)",
        statute: "C.R.S. § 24-34-502",
      },
      {
        number: "2 yrs exp. / Mandatory E&O",
        rule: "All active Colorado brokers must maintain continuous Errors & Omissions (E&O) insurance (any lapse forces inactive status). Associate Brokers need 2 years of active experience to upgrade to Independent or Employing Broker (plus 24h Brokerage Administration for Employing Broker)",
        statute: "C.R.S. § 12-10-203; § 12-10-204",
      },
    ],
    recentUpdates: [
      {
        title: "HB26-1426 (Effective August 12, 2026) — Mandatory Signed Written Agreements for All Brokerage Relationships",
        summary:
          "Effective August 12, 2026, HB26-1426 amended Colorado brokerage law (including C.R.S. § 12-10-403 and § 12-10-408) to end 'default' Transaction-Brokerage established merely by delivering an unsigned Brokerage Disclosure form. Brokers must now secure a signed written agreement (such as an Exclusive Right to Buy or Sell contract) that explicitly discloses the exact compensation amount or rate before providing real estate brokerage services. HB26-1426 also streamlined Affiliated Business Arrangement (AfBA) disclosures so only the client receiving the referral must sign.",
      },
      {
        title: "2026 CREC Standard Forms Overhaul (21 Revised + 2 New Manufactured Home Forms)",
        summary:
          "Mandatory starting January 1, 2026, the Colorado Real Estate Commission revised 21 existing forms and added 2 new forms (Manufactured Home Contract Extension or Termination of Contract, and Agreement to Revive Contract – Manufactured Home). Key exam-relevant updates include tying Seller's Property Disclosure (SPD) accuracy to the contractual SPD delivery date rather than contract execution date, capping security deposits at 2 months with mutual indemnification in the Post-Closing Occupancy Agreement, adding unified Dates and Deadlines tables to Extension/Termination and Revive forms, and moving full form titles and adoption dates into page headers.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["colorado-practice-test"],
    faq: [
      {
        q: "How many questions are on the Colorado real estate exam, and is this free test full-length?",
        a: "The official PSI Colorado Broker exam has 154 scored questions—80 National (120 minutes, 60/80 or 75% to pass) and 74 Colorado State (110 minutes, 53/74 or ~71.6% to pass)—plus 5–10 unscored pretest items within the 230-minute clock. PassCrisp's free simulator here is a 68-question scaled diagnostic bank (48 Colorado state-law questions proportionally aligned to all 8 PSI state domains + 20 national drills), so you can drill high-weight state law fast with zero signup and watermark-free printing.",
      },
      {
        q: "How much does the Colorado real estate exam cost, and what other licensing fees should I expect?",
        a: "Older PSI bulletins list $44.95 for an initial attempt ($42.50 per retake portion), while several 2026 Colorado prep providers cite $49 initial / $48 retake—confirm the live fee at PSI's CORE checkout before booking. After passing both portions, budget $83 for your online DORA Broker application plus CBI fingerprint background check, mandatory E&O insurance, and ongoing brokerage/MLS/association dues (often $2,000+ annually once active).",
      },
      {
        q: "How did HB26-1426 and the 2026 CREC forms change what Colorado candidates need to study?",
        a: "Effective August 12, 2026, HB26-1426 (amending C.R.S. § 12-10-403 and § 12-10-408) requires a signed written brokerage agreement with explicit compensation disclosure before performing brokerage services—even as a Transaction-Broker. Separately, 21 revised and 2 new Manufactured Home CREC forms took mandatory effect January 1, 2026 (including the 2-month deposit cap on Post-Closing Occupancy and SPD delivery-date accuracy). Because PSI's bulletin updates lag legislative enactments, study both baseline C.R.S. rules and the 2026 changes flagged above.",
      },
      {
        q: "Is there a retake limit on the Colorado real estate exam, and what is the official pass rate?",
        a: "Under 4 CCR 725-1, Rule 2.2.E, there is no official cap on retake attempts—you can retest as soon as the next day, and you only retake the portion you failed (passing scores stay valid for 1 year). Rescheduling or canceling requires at least 2 days' notice. Neither DORA nor PSI publishes an official statewide exam pass rate; pass-rate percentages quoted on prep blogs are third-party estimates.",
      },
    ],
  },
  {
    slug: "tennessee-practice-test",
    publishedAt: "2026-12-26T18:10:00+08:00",
    verifiedDate: "December 26, 2026",
    weightSource:
      "TREC / PSI Tennessee Real Estate Candidate Information Bulletin (Updated 7/1/2025, p. 14 — 40 scored Affiliate Broker state items across 9 domains; PassCrisp's 40 TN state-law questions match these 9 official item counts 1:1)",
    showVocabLink: true,
    recentUpdatesHeading: "Verified 2025–2026 Tennessee Exam Rules & Common Myth Corrections",
    recentUpdatesIntro:
      "Cross-checked directly against PSI's July 1, 2025 Tennessee Candidate Information Bulletin, T.C.A. Title 62 Ch. 13, and TREC Rule 1260-02 to correct outdated prep-site fees and forum myths.",
    llmsTitle: "Tennessee Real Estate Exam Practice Test (TREC / PSI)",
    llmsDescription:
      "40 Tennessee state-law questions mapped 1:1 to all 9 official PSI Affiliate Broker state domains (T.C.A. Title 62 Ch. 13, Rule 1260-02-.12 advertising, Rule 1260-02-.09 trust funds, T.C.A. § 62-13-401 Facilitator, § 62-13-208 $15k/$30k Recovery Account, and § 66-32-114 timeshare rescission) + 20 national drills, 120-question 70% independent scoring specs ($63 PSI fee, 60h+30h split), 8-item TN hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "TN",
    stateName: "Tennessee",
    agency: "Tennessee Real Estate Commission (TREC)",
    testingVendor: "PSI Services LLC",
    officialQuestions: "120 scored (80+40)",
    examFormat:
      "Two-Part Affiliate Broker Exam: 80 National (160m, 56/80) + 40 TN State (80m, 28/40) + 5–10 unscored experimental items (this free bank is a 60-question set: a full 40-question TN state-law blueprint + 20 National drills)",
    timeLimitLabel: "240 min (160+80)",
    passingScore: "70% each (56/80, 28/40)",
    passPercentNum: 70,
    examFee: "$63 ($37 Nat / $26 TN)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Tennessee Real Estate Exam Practice Test (TN PSI 2026)",
    seoDescription:
      "Free Tennessee TREC / PSI real estate practice test with 40 1:1 blueprint-matched TN state-law questions, 20 national drills, 9-domain filters, no login.",
    keywords: [
      "tennessee real estate exam practice test",
      "tennessee real estate exam practice test free",
      "tn real estate exam practice test free",
      "tennessee real estate license practice test",
      "tennessee real estate exam practice questions",
    ],
    topicWeights: [
      { topic: "Advertising and Marketing (7/40 Qs)", percent: 17.5 },
      { topic: "Agency and Disclosure Issues (6/40 Qs)", percent: 15.0 },
      { topic: "Broker/Affiliate Relationships (5/40 Qs)", percent: 12.5 },
      { topic: "Duties and Powers of Real Estate Commission (4/40 Qs)", percent: 10.0 },
      { topic: "Licensing Requirements (4/40 Qs)", percent: 10.0 },
      { topic: "Handling of Documents and Record Keeping (4/40 Qs)", percent: 10.0 },
      { topic: "Handling of Trust/Escrow Funds (4/40 Qs)", percent: 10.0 },
      { topic: "Other Improper Activities and Consumer Protection (3/40 Qs)", percent: 7.5 },
      { topic: "Special Areas of Practice (3/40 Qs)", percent: 7.5 },
    ],
    highFailTopics: [
      "Advertising & Marketing (#1 State Weight — 7 of 40 Qs, 17.5%): under TREC Rule 1260-02-.12(3)(b), every advertisement—including social media posts, team ads, yard signs, and an affiliate broker's own personal property—must be under the principal broker's supervision and conspicuously include the firm name and firm telephone number as registered with TREC. Listing only your name, cell phone, or license number violates the rule.",
      "Default Facilitator Status & Material Fact Disclosure (6 of 40 Qs, 15.0%): under T.C.A. § 62-13-401, a Tennessee licensee working with a party without a bilateral written agency agreement is automatically a Facilitator (non-agent), not a fiduciary agent. Regardless of agency or facilitator status, T.C.A. § 62-13-403(2) requires disclosing known adverse material facts to all parties—overriding any client request to keep a defect quiet.",
      "Broker/Affiliate Supervision, Trust Deposits & 3-Year Records (13 of 40 Qs combined): affiliate brokers may receive compensation only through their supervising principal broker (T.C.A. § 62-13-312(b)(11)). Under Rule 1260-02-.09 and T.C.A. § 62-13-312(b)(6), earnest money must be deposited promptly (not under a mythical '3-day rule') into a separate escrow/trust account, and full transaction records must be retained for 3 years (Rule 1260-02-.40).",
      "Separate 70% Scoring & Statutory Hard-Number Myths: PSI scores the 80 National items (56/80) and 40 Tennessee State items (28/40) independently—a high National score never offsets a 27/40 State score. Ignore outdated prep blogs and forum posts claiming a $39 exam fee, $50k/$100k recovery caps, or a 6-month post-exam application window: verified Tennessee law sets the Recovery Account at $15,000 per transaction / $30,000 per licensee (T.C.A. § 62-13-208) and gives 1 year from passing to apply (T.C.A. § 62-13-304).",
    ],
    examDayNote:
      "Tennessee's entry-level license is Affiliate Broker (distinct from Broker, which requires 36 months active experience—or 24 months with a real estate degree—plus 120 hours of education and a 125-question, 75%-passing exam). You need only 60 hours of Real Estate Principles & Fundamentals to sit for the PSI exam (T.C.A. § 62-13-303(b)(2)); the remaining 30-hour Course for New Affiliates is required before license issuance, not before testing. PSI administers 120 scored questions across 240 minutes (80 National in 160 min, 56/80 to pass; 40 TN State in 80 min, 28/40 to pass) plus 5–10 unscored experimental questions that count against your exam clock. Fees are $63 full exam ($37 National only / $26 State only, valid 1 year), $91 TREC initial application via CORE within 1 year of passing, ~$35 IdentoGO fingerprinting, and mandatory E&O insurance (T.C.A. § 62-13-112). You cannot schedule a retake on the same day you fail, must wait 30 days after two failed attempts on the same portion, and must cancel at least 2 days ahead to keep your fee. Score-retention note: the July 1, 2025 PSI Candidate Information Bulletin (p. 10) states a passed section remains valid for 2 retakes or 1 year, while TREC's online FAQ cites 2 retakes or 6 months—verify your active window in PSI/CORE if splitting retakes.",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "Tennessee Real Estate Commission (TREC)",
        href: "https://www.tn.gov/commerce/regboards/trec.html",
      },
      {
        label: "PSI Tennessee Real Estate Exam Portal",
        href: "https://test-takers.psiexams.com/tnre",
      },
      {
        label: "Official PSI TN Candidate Information Bulletin (PDF, 7/1/2025)",
        href: "https://test-takers.psiexams.com/api/content/bulletin/511",
      },
      {
        label: "TREC Pre-Licensing & Exam FAQs",
        href: "https://support.commerce.tn.gov/hc/en-us/articles/115008332068-Pre-Licensing-Requirements-Exam-FAQs",
      },
    ],
    hardNumbers: [
      {
        number: "56/80 & 28/40 (70%)",
        rule: "Independent Affiliate Broker passing scores across 120 scored items (160m National + 80m TN State = 240m total) plus 5–10 unscored experimental items that count against exam time",
        statute: "PSI TN CIB (Updated 7/1/2025), pp. 9, 11",
      },
      {
        number: "60 hrs + 30 hrs (90h)",
        rule: "Only 60 hours (Real Estate Principles) are required before booking PSI; the remaining 30-hour Course for New Affiliates must be completed before TREC issues the license",
        statute: "T.C.A. § 62-13-303(b)(2); PSI TN CIB, p. 2",
      },
      {
        number: "$63 / $91 / 1 year",
        rule: "Official PSI exam fee is $63 full ($37 National / $26 State), valid 1 year; TREC initial license application is $91 via CORE within 12 months of passing (plus ~$35 IdentoGO fingerprints & mandatory E&O)",
        statute: "PSI TN CIB, p. 3; T.C.A. § 62-13-304; § 62-13-112",
      },
      {
        number: "Promptly / 3 years",
        rule: "Earnest money must be deposited promptly (no fixed '3-day' statute) into a separate escrow/trust account; brokerage must retain transaction and escrow records for 3 years",
        statute: "Rule 1260-02-.09; Rule 1260-02-.40; T.C.A. § 62-13-312(b)(6)",
      },
      {
        number: "$15,000 / $30,000",
        rule: "TREC Real Estate Education and Recovery Account maximum payouts: $15,000 per transaction (regardless of claimants or parcels) and $30,000 cumulative per licensee ($500,000 minimum balance; up to $30 special assessment)",
        statute: "T.C.A. § 62-13-208",
      },
      {
        number: "10 days / 15 days",
        rule: "Tennessee Time-Share Act mutual rescission window: 10 calendar days if the purchaser made an on-site inspection prior to signing, or 15 calendar days if no on-site inspection occurred",
        statute: "T.C.A. § 66-32-114",
      },
      {
        number: "16 hrs CE / 2 yrs",
        rule: "Biennial renewal requires 16 hours of TREC-approved continuing education (including the TREC Core course) and a $75 renewal fee; late penalties are $50/month (first 120 days) and $100/month (days 121–365)",
        statute: "T.C.A. § 62-13-303(h); TREC Fee Schedule",
      },
      {
        number: "9 members / $0 cash",
        rule: "TREC has 9 members (7 licensees with ≥5 years experience + 2 public members). Cash rebates, cash gifts, or cash prizes by licensees to transaction parties are strictly prohibited with no de minimis exemption",
        statute: "T.C.A. § 62-13-201; § 62-13-302(b)",
      },
    ],
    recentUpdates: [
      {
        title: "Five Outdated Numbers & Forum Myths Corrected (PSI 7/1/2025 CIB & T.C.A.)",
        summary:
          "Multiple prep sites and forum threads still circulate five errors that cost Tennessee candidates points and money: (1) the PSI Affiliate Broker exam fee is $63 ($37 National / $26 State), not the legacy $39 still shown on outdated guides; (2) TREC Recovery Account caps under T.C.A. § 62-13-208 are $15,000 per transaction / $30,000 per licensee, not '$50k/$100k'; (3) Rule 1260-02-.09 requires earnest money to be deposited promptly rather than under a mythical '3-day rule'; (4) T.C.A. § 62-13-304 gives 1 year (not 6 months) after passing to apply for licensure; and (5) only 60 hours are required before sitting for PSI—the final 30 hours are completed before licensure.",
      },
      {
        title: "Official Retake Window Discrepancy & 2025–2026 TREC CORE Focus",
        summary:
          "If you pass one portion and fail the other, you retake only the failed portion (waiting until the next day to reschedule, and 30 days after two failed attempts on the same section). Note an official documentation discrepancy: PSI's July 1, 2025 Candidate Information Bulletin (p. 10) lists single-section score validity as 2 retakes or 1 year, whereas TREC's online FAQ lists 2 retakes or 6 months—confirm your exact expiration date in PSI/CORE. Meanwhile, TREC's 2025–2026 CORE curriculum emphasizes team and social media advertising compliance (Rule 1260-02-.12), termination of affiliation, electronic records, and disputed earnest money release/interpleader.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["tennessee-practice-test"],
    faq: [
      {
        q: "How many questions are on the Tennessee real estate exam, and how does this free test compare?",
        a: "The official PSI Tennessee Affiliate Broker exam has 120 scored questions—80 National (160 minutes, 56/80 or 70% to pass) and 40 Tennessee State (80 minutes, 28/40 or 70% to pass)—plus 5–10 unscored experimental items inside the 240-minute clock. PassCrisp's free simulator here gives you 60 questions: a full 40-question Tennessee state-law set mapped 1:1 to all 9 official PSI state domains plus 20 national scenario and math drills. Use the 'TN State-Law Only (40)' button to test your 28/40 (70%) state readiness independently.",
      },
      {
        q: "How much does the Tennessee real estate exam cost in 2026, and what other fees apply?",
        a: "Per PSI's July 1, 2025 Tennessee Candidate Information Bulletin, the official PSI exam fee is $63 for the full exam ($37 National only, $26 State only; non-refundable and valid for 1 year)—not the outdated $39 listed on older sites. Once you pass both portions, budget $91 for TREC's initial license application via CORE, roughly $35 for IdentoGO electronic fingerprinting, and mandatory Errors & Omissions (E&O) insurance before license issuance.",
      },
      {
        q: "Do I have to finish all 90 pre-licensing hours before taking the Tennessee PSI exam?",
        a: "No. Under T.C.A. § 62-13-303(b)(2) and the PSI bulletin, you only need to complete the 60-hour Real Estate Principles & Fundamentals course to qualify for the PSI exam (your school submits eligibility electronically). You must complete the remaining 30-hour Course for New Affiliates before TREC will issue your license, and you have 1 year from passing to submit your CORE application.",
      },
      {
        q: "What happens if I pass one section of the Tennessee exam and fail the other?",
        a: "National and Tennessee State sections are scored independently—you only retake the section you failed ($37 National or $26 State). You cannot book a retake on the same day you fail, and after two failed attempts on the same section you must wait 30 days. Note that PSI's July 1, 2025 bulletin states a passed section stays valid for 2 retakes or 1 year, while TREC's online FAQ cites 2 retakes or 6 months—check your PSI/CORE account before letting 6 months lapse.",
      },
    ],
  },
  {
    slug: "alabama-practice-test",
    publishedAt: "2026-12-26T18:30:00+08:00",
    verifiedDate: "December 26, 2026",
    weightSource:
      "Pearson VUE Alabama Real Estate Candidate Handbook (#093300, Outlines pp. 09–10 — 40 scored Salesperson state items across 10 domains; PassCrisp's 40 AL state-law questions match these 10 official item counts 1:1)",
    showVocabLink: true,
    recentUpdatesHeading: "Verified 2025–2026 Alabama Law Updates (Act 2025-59 & Act 2025-380)",
    recentUpdatesIntro:
      "Cross-checked directly against Pearson VUE's official Alabama Candidate Handbook (#093300), Ala. Code Title 34 Ch. 27, and AREC Rules 790-X-3 to cover Alabama's 2025 RECAD overhaul and correct outdated prep-site myths.",
    llmsTitle: "Alabama Real Estate Exam Practice Test (AREC / Pearson VUE)",
    llmsDescription:
      "40 Alabama state-law questions mapped 1:1 to all 10 official Pearson VUE Salesperson state domains (Ala. Code Title 34 Ch. 27, Act 2025-59 & Act 2025-380 RECAD transaction facilitator / Designated Single Agency / $5,000 max fine, Rule 790-X-3-.03 trust funds, Rule 790-X-3-.04 Estimated Closing Statement, § 34-27-31 $25k/$50k Recovery Fund) + 20 national drills, 120-question 70-scaled full-retake specs ($73 fee, in-person only, no OnVUE), 8-item AL hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "AL",
    stateName: "Alabama",
    agency: "Alabama Real Estate Commission (AREC)",
    testingVendor: "Pearson VUE",
    officialQuestions: "120 scored (80+40)",
    examFormat:
      "Two-Part Exam: 80 General (2.5 hrs) + 40 AL State (1 hr) + 10–15 unscored pretest items; in-person Pearson VUE test centers only (no OnVUE) (this free bank is a 60-question set: a full 40-question AL state-law blueprint + 20 National drills)",
    timeLimitLabel: "3.5 hrs (2.5h+1h)",
    passingScore: "70 scaled score",
    passPercentNum: 70,
    examFee: "$73",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Alabama Real Estate Exam Practice Test (AREC 2026)",
    seoDescription:
      "Free Alabama AREC / Pearson VUE real estate practice test with 40 1:1 blueprint-matched AL state-law questions, 20 national drills, Act 2025-380 updates.",
    keywords: [
      "alabama real estate exam practice test",
      "alabama real estate exam practice test free",
      "alabama real estate license practice test",
      "alabama real estate exam practice questions",
      "alabama real estate license law practice test",
    ],
    topicWeights: [
      { topic: "Violations Which May Result in Disciplinary Actions (15/40 Qs)", percent: 37.5 },
      { topic: "Licensing Requirements (7/40 Qs)", percent: 17.5 },
      { topic: "Broker Licenses, Company Licenses & Place of Business (5/40 Qs)", percent: 12.5 },
      { topic: "RECAD — Agency & Disclosure Act (3/40 Qs)", percent: 7.5 },
      { topic: "License Status (2/40 Qs)", percent: 5.0 },
      { topic: "Recovery Fund (2/40 Qs)", percent: 5.0 },
      { topic: "Disciplinary Actions and Process (2/40 Qs)", percent: 5.0 },
      { topic: "Trust Funds (2/40 Qs)", percent: 5.0 },
      { topic: "Purpose of License Law & Role of Commission (1/40 Qs)", percent: 2.5 },
      { topic: "Estimated Closing Statement (1/40 Qs)", percent: 2.5 },
    ],
    highFailTopics: [
      "Disciplinary Violations (#1 State Weight — 15 of 40 Qs, 37.5%) & $5,000 Max Fine: over one-third of the Alabama state portion tests Ala. Code § 34-27-36 violations—concealing known health/safety defects, inducing breach of contract, blind advertising without company name (Rule 790-X-3-.16), net listings, missing expiration dates, undisclosed rebates, paying unlicensed persons, and failing to report convictions within 10 days. Under Act 2025-380 (HB 382, eff. Oct 1, 2025), AREC's maximum administrative fine doubled from $2,500 to $5,000 per violation.",
      "2025 RECAD Overhaul — Act 2025-59 & Act 2025-380 (Ala. Code § 34-27-82): ignore outdated flashcard decks still drilling 'transaction broker' or 'Limited Consensual Dual Agency.' Effective October 1, 2025 (Act 2025-380), Alabama replaced transaction broker with transaction facilitator (default non-agent customer role), replaced Limited Consensual Dual Agency with Dual Agency and Designated Single Agency, and eliminated subagency. Separately, Act 2025-59 (eff. Apr 18, 2025) prohibits requiring a buyer to sign a written brokerage agreement merely to tour a home—though a written brokerage agreement is still required before submitting an offer or listing.",
      "Trust Funds, 3-Year Records, Estimated Closing Statements & $25k/$50k Recovery Fund: under Rule 790-X-3-.03, salespersons must turn over trust funds to their qualifying broker immediately, and checks without contract holding instructions must be deposited upon binding contract in a separate, federally insured Alabama account. Brokers must retain trust/transaction records for 3 years (§ 34-27-36(b)(8)c), deliver a signed Estimated Closing Statement with every written single-family residential offer or counteroffer (Rule 790-X-3-.04), and know Recovery Fund caps of $25,000 per transaction / $50,000 per licensee (§ 34-27-31).",
      "Scaled Score of 70 & All-or-Nothing Full Retake Rule: unlike split-retake states (such as Texas or Tennessee), Pearson VUE's official Alabama Candidate Handbook (#093300) mandates that candidates who fail either the General (80) or State (40) portion must retake the ENTIRE 120-question exam ($73 per attempt) within their 6-month authorization period. Zeroing out 2–3 small-weight domains (1–2 questions each) can trigger a full retake.",
    ],
    examDayNote:
      "Pearson VUE administers the Alabama Salesperson exam in-person at authorized test centers only (AREC does not offer OnVUE online proctoring). The exam has 120 scored multiple-choice questions—80 General (2.5 hours) and 40 Alabama State (1 hour)—plus 10–15 unidentified, unscored pretest items inside the 3.5-hour (210-minute) clock. Passing requires a scaled score of 70 (passing candidates see PASS without a numerical score), and failing either section requires retaking the entire exam ($73 fee, effective August 1, 2025) within 6 months of completing your 60-hour pre-license course. Passing exam results remain valid for 90 days to submit your temporary license application ($210 active / $180 inactive; verify current AREC fee schedule) and Fieldprint fingerprints. Arrive 30 minutes early with two valid, unexpired signed IDs (primary government-issued photo ID), cancel or reschedule at least 48 hours ahead to keep your fee, and use the built-in on-screen calculator (personal calculators are prohibited). Note that Pearson VUE's own $19.95 paid practice test covers General topics only—state-specific Alabama tests are not sold by Pearson VUE.",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "Alabama Real Estate Commission (AREC)",
        href: "https://arec.alabama.gov/",
      },
      {
        label: "AREC Statutory Changes (Acts 2025-59 & 2025-380)",
        href: "https://arec.alabama.gov/pages/laws/StatutoryChanges.aspx",
      },
      {
        label: "Pearson VUE Alabama Real Estate Exam Portal",
        href: "https://www.pearsonvue.com/us/en/al/realestate.html",
      },
      {
        label: "Official Pearson VUE AL Candidate Handbook (PDF #093300)",
        href: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093300.pdf",
      },
    ],
    hardNumbers: [
      {
        number: "70 Scaled / Full Retake",
        rule: "Scaled score of 70 required across 120 scored items (80 General / 2.5h + 40 AL State / 1h = 3.5h) + 10–15 unscored pretest items; failing either portion requires retaking the entire exam",
        statute: "Pearson VUE AL Handbook (#093300)",
      },
      {
        number: "60 hrs / 6 mos / 90 days",
        rule: "Complete 60-hour pre-license course (min. 70% school exam), pass Pearson VUE within 6 months of course completion (unlimited attempts inside 6 months), and submit license application within 90 days of passing",
        statute: "Ala. Code § 34-27-32; Pearson VUE #093300",
      },
      {
        number: "30 hrs Post-License (6m/12m)",
        rule: "Temporary salesperson licensees must complete the 30-hour post-license course within 6 months to keep an active license (drops to inactive after 6 months) and within 12 months total or the temporary license lapses",
        statute: "Ala. Code § 34-27-33",
      },
      {
        number: "$73 / $210 Active ($180 Inactive)",
        rule: "Pearson VUE exam fee is $73 (eff. Aug 1, 2025; $53 Reciprocal); AREC temporary license application is $210 active ($150 license + $30 Research & Education + $30 Recovery Fund) or $180 inactive—verify current AREC fee schedule",
        statute: "Pearson VUE #093300; AREC Fee Schedule",
      },
      {
        number: "$5,000 Max Fine (eff. 10/2025)",
        rule: "Act 2025-380 (HB 382, eff. Oct 1, 2025) doubled AREC's maximum administrative fine per license-law violation from $2,500 to $5,000",
        statute: "Ala. Code § 34-27-36 (Act 2025-380)",
      },
      {
        number: "$25,000 / $50,000",
        rule: "Alabama Real Estate Recovery Fund payout caps: $25,000 maximum per single transaction (regardless of claimants) and $50,000 aggregate per licensee ($500,000 minimum balance; $30 initial fee)",
        statute: "Ala. Code § 34-27-31",
      },
      {
        number: "Immediate / 3 Years / ECS",
        rule: "Salespersons deliver trust funds to qualifying broker immediately; checks without contract holding terms deposit upon binding contract; retain trust/transaction records 3 years; deliver signed Estimated Closing Statement with every written single-family offer or counteroffer",
        statute: "Rule 790-X-3-.03; § 34-27-36(b)(8)c; Rule 790-X-3-.04",
      },
      {
        number: "9 Members / 15 Days / 15h CE",
        rule: "AREC has 9 Governor-appointed members (consumer member must be AL resident ≥10 yrs & unlicensed ≥10 yrs); accused licensees receive ≥15 days' hearing notice; active renewal requires 15 hours CE every 2 years (by Sept 30 of even years, incl. 3h Risk Management)",
        statute: "Ala. Code §§ 34-27-7, 34-27-37, 34-27-35",
      },
    ],
    recentUpdates: [
      {
        title: "Act 2025-59 (HB 230) & Act 2025-380 (HB 382) — RECAD, Teams & $5,000 Fine Cap",
        summary:
          "Effective April 18, 2025, Act 2025-59 amended Ala. Code § 34-27-82 so licensees may not require a buyer to sign a written brokerage agreement merely to tour a home (written agreements remain required before presenting an offer or listing). Effective October 1, 2025, Act 2025-380 replaced 'transaction broker' with 'transaction facilitator,' replaced 'Limited Consensual Dual Agency' with Dual Agency and Designated Single Agency, eliminated subagency, defined statutory Real Estate Teams, doubled AREC's maximum fine from $2,500 to $5,000, and moved bounced AREC payments to an administrative process.",
      },
      {
        title: "Five Outdated Prep-Site Myths Corrected (Pearson VUE #093300 & AREC)",
        summary:
          "Multiple prep blogs and flashcard decks still circulate five errors on Alabama's exam: (1) the official Pearson VUE Salesperson/Broker exam fee is $73 (effective August 1, 2025), not $70 or $77; (2) passing requires a scaled score of 70, not a fixed raw 70%; (3) failing either section requires retaking the entire 120-question exam (no single-section retake); (4) AREC does not offer Pearson VUE OnVUE online proctoring—testing is in-person at test centers only; and (5) Pearson VUE's $19.95 paid practice test covers General questions only, with zero Alabama state-law items.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["alabama-practice-test"],
    faq: [
      {
        q: "How many questions are on the Alabama real estate exam, and what happens if I fail one section?",
        a: "The official Pearson VUE Alabama Salesperson exam has 120 scored questions—80 General (2.5 hours) and 40 Alabama State (1 hour)—plus 10–15 unscored pretest items inside a 3.5-hour clock. Passing requires a scaled score of 70, and under Pearson VUE Handbook #093300, failing either part requires retaking the entire exam within your 6-month authorization period. PassCrisp gives you 60 free questions (40 AL state-law matched 1:1 to all 10 official AREC domains + 20 national drills) with zero login.",
      },
      {
        q: "How did Act 2025-59 and Act 2025-380 change Alabama RECAD and license law?",
        a: "Act 2025-59 (effective April 18, 2025) amended Ala. Code § 34-27-82 so licensees cannot require a buyer to sign a written brokerage agreement just to tour a property (written agreements remain required before presenting an offer or listing). Act 2025-380 (effective October 1, 2025) replaced 'transaction broker' with 'transaction facilitator,' replaced 'Limited Consensual Dual Agency' with Dual Agency and Designated Single Agency, eliminated subagency, set statutory Real Estate Team rules, and doubled AREC's maximum fine from $2,500 to $5,000.",
      },
      {
        q: "What are the Alabama real estate exam fees and key licensing deadlines?",
        a: "The Pearson VUE exam fee is $73 per attempt ($53 for reciprocal exams, effective August 1, 2025). After completing your 60-hour pre-license course, you have 6 months to pass the exam and 90 days after passing to submit your temporary license application ($210 active: $150 license + $30 Research & Education + $30 Recovery Fund; $180 inactive—verify current AREC fees). Once issued, you must finish the 30-hour post-license course within 6 months to stay active (and within 12 months total before the temporary license lapses).",
      },
      {
        q: "Can I take the Alabama real estate exam online via OnVUE, and does Pearson VUE sell an Alabama state practice test?",
        a: "No to both. AREC requires candidates to test in-person at authorized Pearson VUE test centers (OnVUE online proctoring is not offered for Alabama real estate). Furthermore, Pearson VUE explicitly states that its $19.95 paid practice test covers General real estate topics only—state-specific Alabama practice tests are not sold by Pearson VUE.",
      },
    ],
  },
  {
    slug: "indiana-practice-test",
    publishedAt: "2026-12-26T18:45:00+08:00",
    verifiedDate: "December 26, 2026",
    weightSource:
      "Pearson VUE Indiana Real Estate Content Outlines (#091501, eff. 02/2025 — 50 scored Broker state items across 5 domains; PassCrisp's 50 IN state-law questions match these 5 official item counts 1:1)",
    showVocabLink: true,
    recentUpdatesHeading: "Verified 2024–2026 Indiana Law & Exam Updates (HEA 1068, MyLicense One & Managing Broker)",
    recentUpdatesIntro:
      "Cross-checked directly against Pearson VUE's official Indiana Candidate Handbook (#091500), Content Outlines (#091501), IPLA notices, and Indiana Code Title 25 Art. 34.1 / Title 32 Art. 21 / 876 IAC.",
    llmsTitle: "Indiana Real Estate Exam Practice Test (IREC / Pearson VUE)",
    llmsDescription:
      "50 Indiana state-law questions mapped 1:1 to all 5 official Pearson VUE #091501 Broker state domains (IC 25-34.1, HEA 1068 IC 25-34.1-12 written agency agreements, IC 25-34.1-10 Limited Agency, 876 IAC 8-2-2 2-banking-day earnest money, 876 IAC 8-2-3 5-year closing records, IC 32-21-5 State Form 46234, IC 32-21-6 psychologically impacted property, 876 IAC 8-1-7 unlicensed assistants, 2026 MyLicense One & ReIN-ManagingBroker updates) + 20 national drills, 145 total / 130 scored (80+50) 240-min Scaled 75 specs ($58 ReIN-Broker fee), 8-item IN hard-number cheat sheet, and watermark-free print sheet.",
    stateCode: "IN",
    stateName: "Indiana",
    agency: "Indiana Real Estate Commission (IREC / IPLA)",
    testingVendor: "Pearson VUE",
    officialQuestions: "130 scored (80+50)",
    examFormat:
      "Two-Part Broker Exam (ReIN-Broker): 80 National (+5 pretest) & 50 IN State (+5–10 pretest) across 240 combined minutes (145 total per Handbook #091500; this free bank is a 70-question set: a full 50-question 1:1 IN state-law blueprint + 20 National drills)",
    timeLimitLabel: "4 hours (240 min)",
    passingScore: "75 scaled each",
    passPercentNum: 75,
    examFee: "$58 (ReIN-Broker)",
    reviewedDate: "Dec 2026",
    seoTitle: "Free Indiana Real Estate Exam Practice Test (IREC 2026)",
    seoDescription:
      "Free Indiana IREC / Pearson VUE broker practice test with 50 1:1 state-law questions, 20 national drills, HEA 1068 & 2026 rules. No signup.",
    keywords: [
      "indiana real estate exam practice test",
      "indiana real estate exam practice test free",
      "indiana real estate license practice test",
      "indiana real estate exam practice questions",
      "how many questions are on the indiana real estate exam",
    ],
    topicWeights: [
      { topic: "Statutes & Rules Governing Licensees (17/50 Qs)", percent: 34 },
      { topic: "Statutory & Regulatory Requirements (12/50 Qs)", percent: 24 },
      { topic: "Licensing (9/50 Qs)", percent: 18 },
      { topic: "Real Estate Office Procedures (7/50 Qs)", percent: 14 },
      { topic: "The Indiana Real Estate Commission (5/50 Qs)", percent: 10 },
    ],
    highFailTopics: [
      "2025–2026 Pearson VUE ReIN-Broker Split & Domain Shift: Indiana switched from PSI to Pearson VUE in March 2025 and licenses entry-level practitioners as Brokers (there is no separate Indiana Salesperson license). You must earn an independent scaled score of 75 on both the 80-scored National section and the 50-scored State section (876 IAC 6-6-3) within 240 combined minutes. Under Outline #091501 (02/2025), Statutes & Rules Governing Licensees is 17/50 (34%), Statutory & Regulatory Requirements dropped from 18 to 12/50 (24%), and Real Estate Office Procedures rose from 4 to 7/50 (14%).",
      "HEA 1068 Written Agency Agreements & Limited Agency (IC 25-34.1-12, IC 25-34.1-10): since July 1, 2024, HEA 1068 requires written buyer and seller agency agreements (residential and commercial, excluding leases) with a definite date of expiration—never 'until the buyer buys a home'—and a copy delivered to the client within 3 business days. Indiana calls dual agency Limited Agency, requiring informed written consent from both parties and a written brokerage office agency policy.",
      "2-Banking-Day Earnest Money Deposit & 5-Year Closing Records (876 IAC 8-2-2, 876 IAC 8-2-3): ignore prep decks claiming '72 hours' or '5 business days.' Under 876 IAC 8-2-2, the listing broker must deposit earnest money into a federally insured escrow account (or deliver per the contract) within 2 banking days after final acceptance. Disputed earnest money may be released per certified-mail notice if no lawsuit or written release occurs within 60 days (876 IAC 8-1-13), and closing statements must be retained for at least 5 years (876 IAC 8-2-3).",
      "Seller's Disclosure Form 46234 (2-Business-Day Cancel) & Psychologically Impacted Property (IC 32-21-5, IC 32-21-6): for non-exempt 1–4 unit residential sales (selling 'as-is' is NOT exempt), the seller—not the broker—completes State Form 46234 based on actual knowledge (not a warranty) before offer acceptance. Late delivery or defect amendments give the buyer 2 business days to cancel in writing with full earnest money refund. Deaths or felonies are psychologically impacted facts (IC 32-21-6-5, -6) that need not be volunteered unless asked directly (no intentional misrepresentation), whereas uncertified meth-lab contamination is a physical hazard that must be disclosed.",
    ],
    examDayNote:
      "Pearson VUE administers Indiana's entry-level Broker exam (ReIN-Broker, $58 per attempt; ReIN-BrokerEnd Endorsement and Instructor exams are $55) under Candidate Handbook #091500 and Content Outline #091501 (effective March 2025). Handbook #091500 lists 145 total questions across 240 combined minutes (4 hours), comprising 80 scored (+5 pretest) National items and 50 scored (+5–10 pretest) Indiana State items—130 scored items total. Both sections require an independent scaled score of 75 (876 IAC 6-6-3); passing candidates see Pass without a numerical score, while failing score reports list broad section diagnostics without missed-question detail. Candidates must complete 90 hours of pre-licensing education and pass both sections within 1 year of course completion. Schedule, reschedule, or cancel at least 48 hours ahead per Handbook #091500 (Pearson VUE's portal notes appointments may open 1 calendar day ahead subject to seat availability; walk-ins are not accepted). Indiana has NO reciprocity agreements with other states—out-of-state licensees apply through Endorsement equivalency review. Verify current retake waiting rules in Pearson VUE Handbook #091500, and note that Pearson VUE's $19.95 paid practice exam covers National topics only, with zero Indiana state-law questions.",
    enableDomainFilter: true,
    officialLinks: [
      {
        label: "Indiana Professional Licensing Agency (IPLA) — Real Estate",
        href: "https://www.in.gov/pla/professions/real-estate-home/real-estate-licensing-information/",
      },
      {
        label: "Pearson VUE Indiana Real Estate Exam Portal",
        href: "https://www.pearsonvue.com/us/en/in/realestate.html",
      },
      {
        label: "Indiana Code Title 25, Article 34.1 (Real Estate Brokers)",
        href: "https://iga.in.gov/laws/2026/ic/titles/25#25-34.1",
      },
      {
        label: "Indiana Administrative Code Title 876 (IREC Rules)",
        href: "https://iar.iga.in.gov/code/2025/876",
      },
    ],
    hardNumbers: [
      {
        number: "75 Scaled / 130 Scored",
        rule: "Independent scaled score of 75 required on both National (80 scored + 5 pretest) and IN State (50 scored + 5–10 pretest) inside 240 combined minutes (145 total per #091500; scaled 75 is not a fixed raw 75% count)",
        statute: "876 IAC 6-6-3; Pearson VUE #091500 & #091501",
      },
      {
        number: "90 hrs / 1 Year",
        rule: "Complete 90-hour approved pre-licensing broker course and pass both National and Indiana State exam sections within 1 year of course completion",
        statute: "IC 25-34.1-3-4.1; Pearson VUE #091500",
      },
      {
        number: "$58 / $55 / $60 App",
        rule: "Pearson VUE exam fee is $58 for ReIN-Broker ($55 for ReIN-BrokerEnd / Instructor); initial broker license application fee is $60 per State Form 44176 (verify current IPLA fee schedule before submitting)",
        statute: "Pearson VUE #091500; State Form 44176 (R16/4-23)",
      },
      {
        number: "2 Banking Days / 60d / 5 Yrs",
        rule: "Deposit earnest money within 2 banking days after final acceptance (not '72 hours'); release disputed earnest money after 60 days following certified-mail notice if no lawsuit/release; retain closing statements at least 5 years",
        statute: "IC 25-34.1-4-5; 876 IAC 8-2-2, 8-1-13, 8-2-3",
      },
      {
        number: "3 Business Days (HEA 1068)",
        rule: "Deliver a copy of the signed written buyer or seller agency agreement (with a definite expiration date; leases excluded) to the client within 3 business days while retaining the original at the brokerage",
        statute: "IC 25-34.1-12 (HEA 1068, eff. July 1, 2024)",
      },
      {
        number: "2 Business Days (Form 46234)",
        rule: "Buyer's written cancellation window (with full earnest money refund) if Seller's Residential Real Estate Sales Disclosure (State Form 46234, 1–4 units) is delivered after offer acceptance or amended to reveal a defect",
        statute: "IC 32-21-5",
      },
      {
        number: "30h Post / 12h Annual CE",
        rule: "New brokers complete 30 hours Post-Licensing within 2 years of issuance; active/unassigned brokers complete 12 hours CE annually (July 1–June 30, no carryover; 36h per 3-year cycle, next renewal June 30, 2029; Managing Brokers include 4h management CE/yr)",
        statute: "IC 25-34.1-9-11; 876 IAC 7-4 & 7-5",
      },
      {
        number: "3–8 Yrs vs. 9+ Yrs Expired",
        rule: "Reinstating a broker license expired 3–8 years requires $120 + 36h CE + retaking State exam only (ReIN-BrokerEnd); expired 9+ years requires $120 + 90h pre-licensing + retaking both sections (under 3 yrs: $60 renewal; verify any late fee in MyLicense One)",
        statute: "IPLA Reinstatement Guidelines",
      },
    ],
    recentUpdates: [
      {
        title: "HEA 1068, MyLicense One Migration (Mar 2026) & Managing Broker Exam (Dec 2026)",
        summary:
          "Effective July 1, 2024, HEA 1068 (IC 25-34.1-12) mandated written buyer and seller agency agreements with a definite expiration date for residential and commercial sales (excluding leases), with a copy delivered within 3 business days. Effective March 19, 2026, IPLA moved broker license status changes and brokerage reassignments from INBiz to MyLicense One. Effective December 1, 2026, IREC launched a standalone Managing Broker examination (ReIN-ManagingBroker), separating it from the entry-level ReIN-Broker exam.",
      },
      {
        title: "Five Outdated Prep-Site Myths Corrected (Pearson VUE #091500 & #091501)",
        summary:
          "Multiple Indiana prep sites still circulate five errors: (1) Indiana moved from PSI to Pearson VUE in March 2025 with 80 National + 50 State scored questions (not PSI's old 75/60 & 50/38 counts); (2) the ReIN-Broker exam fee is $58 (not $55, which applies to ReIN-BrokerEnd and Instructor exams); (3) Indiana issues an entry-level Broker license—there is no Salesperson license; (4) earnest money must be deposited within 2 banking days of final acceptance (876 IAC 8-2-2), not '72 hours'; and (5) IPLA does not publish an official first-time pass rate with period/denominator, and Pearson VUE's $19.95 paid practice test covers National questions only.",
      },
    ],
    stateSpecificQuestions: STATE_QUESTIONS["indiana-practice-test"],
    faq: [
      {
        q: "How many questions are on the Indiana real estate exam, and what score is required to pass?",
        a: "Per Pearson VUE Candidate Handbook #091500 and Content Outline #091501 (effective March 2025), the Indiana ReIN-Broker exam has 145 total questions across 240 combined minutes: 80 scored (+5 pretest) National questions and 50 scored (+5–10 pretest) Indiana State questions (130 scored items total). Under 876 IAC 6-6-3, you need an independent scaled score of 75 on each section—scaled 75 is not a fixed raw 75% correct count. PassCrisp gives you 70 free questions here (50 Indiana state-law questions matched 1:1 to all 5 official #091501 domains plus 20 national drills) with zero login.",
      },
      {
        q: "How much does the Indiana real estate broker exam cost, and how long do I have to pass?",
        a: "Pearson VUE charges $58 per attempt for the full ReIN-Broker exam ($55 for ReIN-BrokerEnd Endorsement or Instructor exams). After finishing your 90-hour pre-licensing course, you must pass both the National and Indiana State sections within 1 year of course completion. Once you pass, Indiana's initial broker license application fee is $60 per State Form 44176 (verify current fees on IPLA's MyLicense One portal before filing).",
      },
      {
        q: "What changed in Indiana real estate law and licensing exams between 2024 and 2026?",
        a: "Four verified updates affect candidates: (1) March 2025: IPLA switched exam administration from PSI to Pearson VUE, shifting state domain weights (Statutory & Regulatory Requirements dropped from 18 to 12 items; Office Procedures rose from 4 to 7); (2) July 1, 2024 (HEA 1068 / IC 25-34.1-12): written buyer and seller agency agreements with a definite expiration date became mandatory for residential and commercial sales (excluding leases), with a copy due within 3 business days; (3) March 19, 2026: broker status changes and reassignments moved from INBiz to MyLicense One; and (4) December 1, 2026: IREC launched a standalone Managing Broker exam (ReIN-ManagingBroker).",
      },
      {
        q: "If I pass one section of the Indiana exam and fail the other, do I retake both? Does Indiana have reciprocity?",
        a: "National and Indiana State portions are scored independently, so candidates who pass one section generally retake only the failed portion within their 1-year pre-licensing pass window (verify exact retake scheduling rules in Pearson VUE Handbook #091500 and your Pearson VUE account). Indiana has NO reciprocity agreements with any state—out-of-state brokers must apply for individual Endorsement equivalency review and pass the Indiana State exam (ReIN-BrokerEnd). Note also that Pearson VUE's $19.95 paid practice exam covers National questions only.",
      },
    ],
  },
];

export const STATE_EXAM_MAP: Record<string, StateExamSpec> = Object.fromEntries(
  REAL_ESTATE_STATES.map((s) => [s.slug, s])
);

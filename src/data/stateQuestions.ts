import { PA_STATE_QUESTIONS } from "./paQuestions";
import { OH_STATE_QUESTIONS } from "./ohQuestions";
import { WA_STATE_QUESTIONS } from "./waQuestions";
import { IL_STATE_QUESTIONS } from "./ilQuestions";
import { MA_STATE_QUESTIONS } from "./maQuestions";
import { AZ_STATE_QUESTIONS } from "./azQuestions";
import { MI_STATE_QUESTIONS } from "./miQuestions";
import { VA_STATE_QUESTIONS } from "./vaQuestions";
import { CO_STATE_QUESTIONS } from "./coQuestions";
import { TN_STATE_QUESTIONS } from "./tnQuestions";
import { AL_STATE_QUESTIONS } from "./alQuestions";
import { IN_STATE_QUESTIONS } from "./inQuestions";

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  statuteRef?: string;
}

// 20 High-Rigor National Real Estate Principles & Math Questions
// Designed around Pearson VUE (2025) & PSI (2026) scenario & wording-trap patterns.
export const NATIONAL_RE_QUESTIONS: QuizQuestion[] = [
  {
    id: "nat-1",
    topic: "Agency & Fiduciary Duties",
    question:
      "A seller instructs a listing agent not to disclose a known, chronic roof leak that is concealed by freshly painted drywall. What is the agent legally required to do?",
    options: [
      "Obey the client's lawful instruction under the duty of obedience",
      "Disclose the material latent defect to prospective buyers or decline/withdraw from the listing",
      "Remain silent unless a buyer explicitly asks about the roof",
      "Disclose the leak only after a purchase contract is signed",
    ],
    correctIndex: 1,
    explanation:
      "The fiduciary duty of obedience applies only to lawful instructions. Concealing a known material latent defect is fraudulent misrepresentation; a licensee must disclose known material defects to all parties.",
    statuteRef: "Common Law Agency & Material Defect Disclosure",
  },
  {
    id: "nat-2",
    topic: "Fair Housing Act",
    question:
      "Which of the following is NOT a protected class under the Federal Fair Housing Act (Title VIII of the Civil Rights Act of 1968, as amended)?",
    options: [
      "Familial status (families with children under 18)",
      "Disability (physical or mental impairment)",
      "Source of income (e.g., housing vouchers)",
      "National origin",
    ],
    correctIndex: 2,
    explanation:
      "The seven federal protected classes are race, color, religion, national origin, sex, familial status, and disability. Source of income is protected in many states/cities, but NOT under the federal Fair Housing Act.",
    statuteRef: "42 U.S.C. § 3604 (Federal Fair Housing Act)",
  },
  {
    id: "nat-3",
    topic: "Real Estate Math — Acreage",
    question:
      "How many acres are contained in the legal description: 'The N 1/2 of the SW 1/4 of the SE 1/4 of Section 14'?",
    options: ["10 acres", "20 acres", "40 acres", "80 acres"],
    correctIndex: 1,
    explanation:
      "One full section equals 640 acres. Divide 640 by each denominator in sequence: 640 ÷ 4 (SE 1/4) = 160; 160 ÷ 4 (SW 1/4) = 40; 40 ÷ 2 (N 1/2) = 20 acres.",
    statuteRef: "Rectangular Survey System (640 acres/section)",
  },
  {
    id: "nat-4",
    topic: "Real Estate Math — Cap Rate",
    question:
      "An apartment building generates $120,000 in annual Net Operating Income (NOI) and recently sold for $1,500,000. What was the capitalization rate (Cap Rate)?",
    options: ["6.5%", "7.5%", "8.0%", "12.5%"],
    correctIndex: 2,
    explanation:
      "Cap Rate = NOI ÷ Purchase Price (or Value). $120,000 ÷ $1,500,000 = 0.08, or 8.0%. Remember the IRV triangle: Income = Rate × Value.",
    statuteRef: "Income Capitalization Formula (IRV)",
  },
  {
    id: "nat-5",
    topic: "Real Estate Math — Commission & Net to Seller",
    question:
      "A seller wants to net $376,000 after paying a 6% brokerage commission (ignoring other closing costs). What minimum sale price is required?",
    options: ["$398,560", "$400,000", "$402,000", "$410,000"],
    correctIndex: 1,
    explanation:
      "Never add 6% directly to $376,000. If commission is 6%, the seller nets 94% (1.00 - 0.06). Sale Price = $376,000 ÷ 0.94 = $400,000.",
    statuteRef: "Seller Net-to-Gross Formula",
  },
  {
    id: "nat-6",
    topic: "Real Estate Math — Proration (360-Day Year)",
    question:
      "Annual property taxes of $3,600 are paid in arrears. Closing is scheduled for April 15, with the seller responsible for the day of closing. Using a 360-day banker's year (30 days/month), what is the seller's tax debit?",
    options: ["$900", "$1,040", "$1,050", "$1,200"],
    correctIndex: 2,
    explanation:
      "Using a 360-day year: $3,600 ÷ 12 = $300/month ($10/day). Jan + Feb + Mar = 3 full months ($900) + 15 days in April ($150) = $1,050 debit to seller, credit to buyer.",
    statuteRef: "Closing Proration (360-Day Statutory Year)",
  },
  {
    id: "nat-7",
    topic: "Real Estate Math — LTV & Discount Points",
    question:
      "A buyer purchases a home for $500,000 with an 80% Loan-to-Value (LTV) mortgage and pays 2 discount points at closing. How much do the discount points cost?",
    options: ["$4,000", "$8,000", "$10,000", "$16,000"],
    correctIndex: 1,
    explanation:
      "Discount points are ALWAYS calculated on the loan amount, never the purchase price. Loan = $500,000 × 80% = $400,000. Two points (2%) of $400,000 = $8,000.",
    statuteRef: "Loan-to-Value & Discount Points (1 pt = 1% of loan)",
  },
  {
    id: "nat-8",
    topic: "Real Estate Math — GRM",
    question:
      "A fourplex rents for $1,500 per unit per month and sells for $720,000. What is its Gross Rent Multiplier (GRM)?",
    options: ["100", "120", "140", "480"],
    correctIndex: 1,
    explanation:
      "Monthly gross rent = 4 units × $1,500 = $6,000/month. GRM = Sale Price ÷ Monthly Gross Rent = $720,000 ÷ $6,000 = 120.",
    statuteRef: "Gross Rent Multiplier (Residential 1–4 Units)",
  },
  {
    id: "nat-9",
    topic: "Real Estate Math — Square Footage",
    question:
      "A rectangular commercial lot measures 217.8 feet wide by 400 feet deep. How many acres is the parcel?",
    options: ["1.5 acres", "2.0 acres", "2.5 acres", "4.0 acres"],
    correctIndex: 1,
    explanation:
      "Area = 217.8 × 400 = 87,120 sq ft. Divide by 43,560 sq ft/acre: 87,120 ÷ 43,560 = 2.0 acres. Always memorize 43,560 sq ft per acre.",
    statuteRef: "Area Conversion (43,560 sq ft = 1 acre)",
  },
  {
    id: "nat-10",
    topic: "Property Ownership & Estates",
    question:
      "Two unmarried siblings purchase a vacation home as joint tenants with right of survivorship. One sibling later writes a will leaving their 50% share to a charity and passes away. Who owns the property?",
    options: [
      "The surviving sibling owns 100% automatically by right of survivorship",
      "The surviving sibling and the charity own 50% each as tenants in common",
      "The property escheats to the state until probate resolves the conflict",
      "The charity owns 50% as a joint tenant with the surviving sibling",
    ],
    correctIndex: 0,
    explanation:
      "Right of survivorship in a joint tenancy overrides a will. Upon death, the deceased joint tenant's interest passes immediately to the surviving joint tenant(s) outside of probate.",
    statuteRef: "Joint Tenancy & Right of Survivorship (TTIP Unities)",
  },
  {
    id: "nat-11",
    topic: "Contracts — Void vs. Voidable",
    question:
      "Which of the following real estate contracts is VOID from inception rather than merely voidable?",
    options: [
      "A purchase agreement signed by a 17-year-old minor",
      "A contract induced by a seller's fraudulent misrepresentation",
      "A written agreement to split real estate commissions with an unlicensed friend",
      "A lease signed under duress",
    ],
    correctIndex: 2,
    explanation:
      "A contract for an illegal purpose (such as paying real estate commission to an unlicensed person) is VOID (no legal effect). Contracts involving minors, fraud, or duress are generally voidable by the injured party.",
    statuteRef: "Contract Validity — Essential Elements",
  },
  {
    id: "nat-12",
    topic: "Contracts — Statute of Frauds",
    question:
      "Under the Statute of Frauds in most jurisdictions, which agreement is generally enforceable even if made orally?",
    options: [
      "A contract for the sale of a vacant residential lot",
      "A 3-year commercial office lease",
      "A 6-month residential apartment lease",
      "An option contract to purchase real property",
    ],
    correctIndex: 2,
    explanation:
      "The Statute of Frauds requires contracts transferring real property interests and leases longer than 1 year to be in writing. Leases of 1 year or less are generally enforceable orally.",
    statuteRef: "Statute of Frauds",
  },
  {
    id: "nat-13",
    topic: "Financing — RESPA & TRID",
    question:
      "Under the TILA-RESPA Integrated Disclosure (TRID) rule, how many business days prior to consummation must the borrower receive the Closing Disclosure (CD) for a covered residential mortgage?",
    options: ["1 business day", "3 business days", "5 business days", "7 business days"],
    correctIndex: 1,
    explanation:
      "Under TRID (Know Before You Owe), lenders must provide the Loan Estimate (LE) within 3 business days of application and ensure the borrower receives the Closing Disclosure (CD) at least 3 business days before consummation.",
    statuteRef: "12 CFR § 1026.19(f) (TRID Rule)",
  },
  {
    id: "nat-14",
    topic: "Financing — Clauses",
    question:
      "Which mortgage clause allows a lender to demand immediate payment of the entire remaining loan balance if the borrower transfers title to the property without lender consent?",
    options: [
      "Defeasance clause",
      "Alienation (due-on-sale) clause",
      "Subordination clause",
      "Exculpatory clause",
    ],
    correctIndex: 1,
    explanation:
      "An alienation (due-on-sale) clause prevents unauthorized loan assumption by calling the balance due upon transfer. Defeasance defeats the lien upon full repayment; subordination lowers lien priority.",
    statuteRef: "Mortgage Covenants & Clauses",
  },
  {
    id: "nat-15",
    topic: "Valuation & Appraisal",
    question:
      "An appraiser is valuing a 15-year-old single-family home in a suburban neighborhood with many recent sales. Which appraisal approach carries the greatest weight?",
    options: [
      "Cost approach",
      "Income capitalization approach",
      "Sales comparison (market data) approach",
      "Gross rent multiplier approach",
    ],
    correctIndex: 2,
    explanation:
      "The sales comparison approach is most reliable for residential single-family homes and vacant land. Cost approach fits special-purpose/new buildings (schools, churches); income approach fits commercial rentals.",
    statuteRef: "USPAP Appraisal Approaches",
  },
  {
    id: "nat-16",
    topic: "Valuation — Comparable Adjustments",
    question:
      "In a Comparative Market Analysis (CMA), a comparable property sold for $420,000 and has a 2-car garage worth $15,000 that the subject property lacks. How should the appraiser adjust the comparable?",
    options: [
      "Add $15,000 to the subject property",
      "Subtract $15,000 from the subject property",
      "Subtract $15,000 from the comparable's sale price",
      "Add $15,000 to the comparable's sale price",
    ],
    correctIndex: 2,
    explanation:
      "Never adjust the subject property—ALWAYS adjust the comparable (CBS: Comparable Better = Subtract; CIA: Comparable Inferior = Add). Because the comparable is superior by $15,000, subtract $15,000 from $420,000 → $405,000.",
    statuteRef: "Sales Comparison Adjustment Rules (CBS / CIA)",
  },
  {
    id: "nat-17",
    topic: "Title & Deeds",
    question:
      "Which deed provides the grantee with the HIGHEST level of title protection, warranting title back to the property's origin?",
    options: [
      "Quitclaim deed",
      "Bargain and sale deed without covenants",
      "Special warranty deed",
      "General warranty deed",
    ],
    correctIndex: 3,
    explanation:
      "A general warranty deed warrants title against all defects throughout the property's entire history. A special warranty deed covers only the grantor's period of ownership; a quitclaim deed makes zero warranties.",
    statuteRef: "Deed Covenants & Warranties",
  },
  {
    id: "nat-18",
    topic: "Land Use & Encumbrances",
    question:
      "A homeowner wants to build a detached garage 3 feet from the side lot line, but local zoning requires a 10-foot setback. Because the lot has an unusual steep ravine on the other side, the owner should apply for a:",
    options: [
      "Nonconforming use permit",
      "Area variance",
      "Spot zoning amendment",
      "Lis pendens",
    ],
    correctIndex: 1,
    explanation:
      "A variance grants relief from strict zoning rules (like setbacks) due to unique physical hardship of the parcel, not self-created financial inconvenience.",
    statuteRef: "Public Land Use Controls — Zoning",
  },
  {
    id: "nat-19",
    topic: "Environmental Hazards",
    question:
      "Under the federal Residential Lead-Based Paint Hazard Reduction Act (1992), sellers and landlords of target housing built before 1978 must do all of the following EXCEPT:",
    options: [
      "Provide the EPA pamphlet 'Protect Your Family from Lead in Your Home'",
      "Disclose any known lead-based paint or hazards and provide existing reports",
      "Allow buyers a 10-day opportunity to conduct a lead inspection (unless waived)",
      "Pay to remove and abate all lead-based paint before closing",
    ],
    correctIndex: 3,
    explanation:
      "Federal law requires disclosure, the EPA pamphlet, and a 10-day inspection opportunity for buyers—it does NOT require the seller to test for or abate lead-based paint.",
    statuteRef: "42 U.S.C. § 4852d (Lead-Based Paint Disclosure)",
  },
  {
    id: "nat-20",
    topic: "Antitrust Law",
    question:
      "Two competing managing brokers agree at a local association luncheon that neither firm will accept listings for less than a 6% commission. This conversation violates the Sherman Antitrust Act as:",
    options: [
      "Market allocation",
      "Price fixing",
      "Tie-in arrangement",
      "Group boycotting",
    ],
    correctIndex: 1,
    explanation:
      "Competitors agreeing to set, maintain, or standardize commission rates or fee floors is illegal price fixing under the Sherman Antitrust Act. Commissions are always negotiable between broker and client.",
    statuteRef: "15 U.S.C. § 1 (Sherman Antitrust Act)",
  },
];

// State-specific question banks (10–12 verified high-fail questions per state)
export const STATE_QUESTIONS: Record<string, QuizQuestion[]> = {
  "florida-practice-test": [
    {
      id: "fl-1",
      topic: "FL Agency Law (F.S. 475.278)",
      question:
        "Under Florida Statute 475.278, if a Florida residential real estate licensee does not obtain a signed written disclosure establishing another brokerage relationship, the licensee is legally presumed to be operating as a:",
      options: [
        "Single agent for the seller",
        "Transaction broker",
        "Disclosed dual agent",
        "No brokerage relationship facilitator",
      ],
      correctIndex: 1,
      explanation:
        "Florida presumes all licensees operate as transaction brokers (providing limited representation) unless a single-agent or no-brokerage relationship is established in writing. Dual agency is illegal in Florida.",
      statuteRef: "F.S. § 475.278(1)(b)",
    },
    {
      id: "fl-2",
      topic: "FL Escrow Delivery (F.A.C. 61J2-14.009)",
      question:
        "A Florida sales associate receives an earnest money check from a buyer on Tuesday morning. By when must the sales associate deliver the check to their employing broker, and by when must the broker deposit it into escrow?",
      options: [
        "Associate: end of next business day (Wednesday); Broker: end of 3rd business day after receipt",
        "Associate: within 3 business days; Broker: within 5 business days",
        "Associate: within 24 hours; Broker: within 10 calendar days",
        "Associate: immediately upon closing; Broker: within 7 business days",
      ],
      correctIndex: 0,
      explanation:
        "Under F.A.C. 61J2-14.009 and 14.010, a sales associate must deliver escrow funds to their broker by the end of the next business day, and the broker must deposit them by the end of the 3rd business day following receipt (excluding weekends/legal holidays).",
      statuteRef: "F.A.C. 61J2-14.009 & 61J2-14.010",
    },
    {
      id: "fl-3",
      topic: "FL Escrow Disputes (F.S. 475.25)",
      question:
        "When a Florida broker receives conflicting demands for earnest money held in escrow, within how many business days must the broker notify FREC in writing?",
      options: ["3 business days", "5 business days", "15 business days", "30 calendar days"],
      correctIndex: 2,
      explanation:
        "A broker must notify FREC in writing within 15 business days of receiving conflicting demands (or having good-faith doubt) and institute one of the four statutory settlement procedures (mediation, arbitration, litigation/interpleader, or EDO) within 30 business days.",
      statuteRef: "F.S. § 475.25(1)(d)",
    },
    {
      id: "fl-4",
      topic: "FL Real Estate Financing",
      question:
        "Florida is a lien-theory state. Which security instrument is standard in Florida residential real estate financing?",
      options: [
        "Deed of trust with a third-party trustee",
        "Mortgage and promissory note",
        "Security deed transferring legal title to the lender",
        "Land contract only",
      ],
      correctIndex: 1,
      explanation:
        "Florida uses mortgages (lien theory: borrower retains legal title and lender holds a lien) and requires judicial foreclosure. Florida does NOT use deeds of trust—a classic trap from generic national prep tools.",
      statuteRef: "F.S. Ch. 697 (Instruments Deemed Mortgages)",
    },
    {
      id: "fl-5",
      topic: "FL Homestead Protection",
      question:
        "Under the Florida Constitution, what is the maximum acreage protected from forced sale by general creditors for a primary residence located INSIDE a municipality?",
      options: ["1/4 acre", "1/2 acre", "1 acre", "160 acres"],
      correctIndex: 1,
      explanation:
        "Florida Homestead protects up to 1/2 acre of contiguous land inside a municipality and up to 160 acres outside a municipality from forced sale by general creditors (exceptions: property taxes, mortgages, HOA/mechanic's liens).",
      statuteRef: "Fla. Const. Art. X, § 4",
    },
    {
      id: "fl-6",
      topic: "FL Documentary Stamp Tax — Math",
      question:
        "Outside Miami-Dade County, a Florida home sells for $400,000. What is the state documentary stamp tax on the deed (at $0.70 per $100 or fraction thereof)?",
      options: ["$1,400", "$2,400", "$2,800", "$3,200"],
      correctIndex: 2,
      explanation:
        "In 66 of Florida's 67 counties, deed doc stamps are $0.70 per $100 (or fraction). $400,000 ÷ 100 = 4,000 × $0.70 = $2,800. (In Miami-Dade County, single-family residential rate is $0.60 per $100.)",
      statuteRef: "F.S. § 201.02 (Florida Doc Stamps)",
    },
    {
      id: "fl-7",
      topic: "FL Licensing & Post-Licensing",
      question:
        "What happens if a newly licensed Florida sales associate fails to complete the required 45-hour post-licensing education before their initial license expiration date?",
      options: [
        "The license becomes involuntary inactive for up to 2 years",
        "The license becomes null and void automatically",
        "FREC grants an automatic 90-day grace period",
        "The associate only pays a $100 late fee and takes 14 hours of CE",
      ],
      correctIndex: 1,
      explanation:
        "Failure to complete the 45-hour post-licensing course before the first renewal deadline renders an initial Florida sales associate license NULL AND VOID—the individual must restart pre-licensing and retake the state exam.",
      statuteRef: "F.S. § 475.17(3)(a)",
    },
    {
      id: "fl-8",
      topic: "FL FREC Composition",
      question:
        "How many members serve on the Florida Real Estate Commission (FREC), and how are they appointed?",
      options: [
        "5 members elected by Florida brokers",
        "7 members appointed by the Governor and confirmed by the Florida Senate",
        "9 members appointed by the DBPR Secretary",
        "12 members appointed by the Florida Realtors Association",
      ],
      correctIndex: 1,
      explanation:
        "FREC consists of 7 members appointed by the Governor and confirmed by the Senate: 4 active brokers (5+ yrs), 1 active broker or sales associate (2+ yrs), and 2 consumer members (never licensed), with at least 1 member age 60+.",
      statuteRef: "F.S. § 475.02",
    },
    {
      id: "fl-9",
      topic: "FL Real Estate Recovery Fund",
      question:
        "What are the statutory maximum payouts from the Florida Real Estate Recovery Fund per single transaction and aggregate per licensee?",
      options: [
        "$25,000 per transaction / $75,000 aggregate",
        "$50,000 per transaction / $150,000 aggregate",
        "$100,000 per transaction / $300,000 aggregate",
        "$50,000 per transaction / $250,000 aggregate",
      ],
      correctIndex: 1,
      explanation:
        "The Florida Real Estate Recovery Fund pays actual compensatory damages up to $50,000 per transaction and $150,000 aggregate against a single licensee. A payout automatically suspends the licensee's license until repaid with interest.",
      statuteRef: "F.S. § 475.484",
    },
    {
      id: "fl-10",
      topic: "FL Condominium Rescission",
      question:
        "Under Florida law, how many calendar days does a buyer have to cancel a contract to purchase a NEW condominium unit from a developer after receiving the required condo documents?",
      options: ["3 business days", "7 calendar days", "15 calendar days", "30 calendar days"],
      correctIndex: 2,
      explanation:
        "Buyers of a NEW condo from a developer have 15 calendar days to rescind after signing and receiving condo documents. Buyers of a RESALE condo from an individual owner have 3 business days.",
      statuteRef: "F.S. § 718.503",
    },
    {
      id: "fl-11",
      topic: "FL Trust Account Commingling",
      question:
        "How much of a broker's own personal funds may a Florida broker maintain in a residential sales escrow account to cover bank service charges without violating commingling rules?",
      options: ["$0 (strictly prohibited)", "Up to $1,000", "Up to $5,000", "Up to $10,000"],
      correctIndex: 1,
      explanation:
        "Under F.A.C. 61J2-14.010, a Florida broker may keep up to $1,000 of personal/brokerage funds in a sales escrow account (and up to $5,000 in a property management escrow account).",
      statuteRef: "F.A.C. 61J2-14.010(2)",
    },
    {
      id: "fl-12",
      topic: "FL Exam Review Rule",
      question:
        "If a Florida real estate candidate fails the Pearson VUE exam and schedules an official Exam Review/Playback, what restriction applies to retaking the exam?",
      options: [
        "No restriction—retakes are allowed the next day",
        "A mandatory 21-day exclusion period before self-scheduling a retake",
        "A 60-day waiting period and 14 hours of remedial coursework",
        "The candidate loses the right to retake for 6 months",
      ],
      correctIndex: 1,
      explanation:
        "Scheduling a Pearson VUE Exam Review in Florida triggers a 21-day exclusion period before you can schedule a retake. If you skip the review, you can rebook as soon as the next available test slot.",
      statuteRef: "DBPR / Pearson VUE FL Candidate Handbook",
    },
  ],

  "texas-practice-test": [
    {
      id: "tx-1",
      topic: "TX Intermediary Brokerage (TRELA)",
      question:
        "In Texas, when may a sponsoring broker act as an Intermediary representing both the buyer and seller in the same transaction?",
      options: [
        "Whenever both parties verbally consent at showing",
        "Only with written consent from both parties that states who will pay the broker, in conspicuous bold or underlined print",
        "Automatically whenever two agents in the same brokerage work on the same deal",
        "Never—intermediary brokerage is prohibited in Texas",
      ],
      correctIndex: 1,
      explanation:
        "Under TRELA § 1101.559, intermediary status requires written consent from both parties specifying the source of compensation in conspicuous bold or underlined print. The broker may then act without appointments (neutral) or appoint two different sponsored associates.",
      statuteRef: "Tex. Occ. Code § 1101.559 (TRELA)",
    },
    {
      id: "tx-2",
      topic: "TX IABS Notice (TRELA § 1101.558)",
      question:
        "When must a Texas license holder provide the Information About Brokerage Services (IABS) notice to a prospective buyer or seller?",
      options: [
        "Only after a purchase offer is accepted",
        "At the first substantive communication about a specific real property",
        "Only when acting as an intermediary",
        "Within 3 business days after closing",
      ],
      correctIndex: 1,
      explanation:
        "Texas law requires providing the IABS notice at the first substantive dialogue about a specific property (exceptions include open houses, written transactions already represented by another broker, or residential leases ≤ 1 year with no sale contemplated).",
      statuteRef: "Tex. Occ. Code § 1101.558",
    },
    {
      id: "tx-3",
      topic: "TX Promulgated Contract Forms",
      question:
        "Under TREC rules, when a Texas real estate agent prepares a contract for a standard 1–4 family resale home, which contract form must they use?",
      options: [
        "Any attorney-style form downloaded online",
        "The mandatory TREC-promulgated One to Four Family Residential Contract (Resale), unless an exception applies",
        "A brokerage's custom boilerplate contract",
        "An oral memorandum confirmed by email",
      ],
      correctIndex: 1,
      explanation:
        "Licensees must use TREC-promulgated forms whenever available (exceptions: transactions where the licensee acts as a principal, federal agency forms, forms prepared by a Texas attorney for that transaction, or property owner-provided forms).",
      statuteRef: "22 TAC § 537.11 (TREC Rules)",
    },
    {
      id: "tx-4",
      topic: "TX 3-Attempt Exam Rule",
      question:
        "What happens if a Texas real estate exam applicant fails the State portion three times while having already passed the National portion?",
      options: [
        "They must retake both portions immediately",
        "They must complete 30 additional hours of qualifying real estate education before retaking the State portion",
        "They must wait 1 full year before reapplying",
        "They can retake a fourth time by paying double the $58 exam fee",
      ],
      correctIndex: 1,
      explanation:
        "Under TREC's 3-attempt rule, failing one portion three times requires 30 additional hours of qualifying education; failing both portions three times requires 60 hours.",
      statuteRef: "22 TAC § 535.57 (TREC Exam Rule)",
    },
    {
      id: "tx-5",
      topic: "TX Option Period & Option Fee",
      question:
        "In the TREC One to Four Family Residential Contract, what does the buyer's Option Fee purchase?",
      options: [
        "A refundable deposit applied strictly to property taxes",
        "The unrestricted right to terminate the contract for any reason during the negotiated option period",
        "The right to move into the home before closing",
        "A waiver of the seller's disclosure notice",
      ],
      correctIndex: 1,
      explanation:
        "The Option Fee gives the buyer an unrestricted right to terminate for any reason within the option period (delivering notice by 5:00 p.m. local time on the final day). Unlike earnest money, the option fee is nonrefundable if the buyer terminates.",
      statuteRef: "TREC 20-18 Paragraph 5",
    },
    {
      id: "tx-6",
      topic: "TX Community Property",
      question:
        "Texas is a community property state. If a married spouse inherits a ranch solely in their own name during the marriage, how is the ranch classified?",
      options: [
        "Community property owned 50/50",
        "Separate property of the inheriting spouse",
        "Tenancy by the entirety",
        "Joint tenancy with right of survivorship automatically",
      ],
      correctIndex: 1,
      explanation:
        "In Texas, property owned before marriage OR acquired during marriage by gift, devise, or descent (inheritance) is separate property. However, income generated from separate property during marriage is generally community property.",
      statuteRef: "Tex. Fam. Code § 3.001",
    },
    {
      id: "tx-7",
      topic: "TX Homestead Acreage",
      question:
        "Under the Texas Constitution, what is the maximum urban homestead protected from forced sale by general creditors?",
      options: ["1/2 acre", "5 acres", "10 acres", "200 acres"],
      correctIndex: 2,
      explanation:
        "Texas protects up to 10 contiguous acres for an urban homestead (single or family), and up to 100 acres (single) or 200 acres (family) for a rural homestead.",
      statuteRef: "Tex. Const. Art. XVI, § 51",
    },
    {
      id: "tx-8",
      topic: "TX Real Estate Recovery Trust Account",
      question:
        "What are the statutory payout limits from the Texas Real Estate Recovery Trust Account (updated effective Jan 1, 2024)?",
      options: [
        "$50,000 per transaction / $100,000 per license holder",
        "$125,000 per transaction / $250,000 per license holder",
        "$25,000 per transaction / $75,000 per license holder",
        "$200,000 per transaction / $500,000 per license holder",
      ],
      correctIndex: 1,
      explanation:
        "Effective January 1, 2024 (SB 1577), Texas increased the Real Estate Recovery Trust Account limits from $50k/$100k to $125,000 per transaction and $250,000 aggregate per license holder.",
      statuteRef: "Tex. Occ. Code § 1101.610",
    },
    {
      id: "tx-9",
      topic: "TX Advertising Compliance",
      question:
        "When a Texas sales agent runs social media ads for a listing, what MUST appear clearly in the advertisement under TREC Rule 535.155?",
      options: [
        "Only the agent's first name and phone number",
        "The sponsoring broker's name (at least half the size of the largest contact info) and a clear identifier that the advertiser is a real estate broker/agent",
        "The seller's personal phone number",
        "The exact commission percentage charged",
      ],
      correctIndex: 1,
      explanation:
        "TREC advertising rules require the broker's name in a clear, conspicuous manner (at least 50% the font size of the largest contact info) and prohibit misleading team names that imply the team is an independent brokerage.",
      statuteRef: "22 TAC § 535.155",
    },
    {
      id: "tx-10",
      topic: "TX Exam Passing Requirement",
      question:
        "How is the Texas Pearson VUE Sales Agent licensing exam scored?",
      options: [
        "Combined 70% overall across all 120 scored questions",
        "Independent 70% passing score on BOTH National (56/80) AND State (28/40) portions",
        "75% combined with no section minimums",
        "Pass/Fail with no published score threshold",
      ],
      correctIndex: 1,
      explanation:
        "Texas requires passing each section independently at 70%: at least 56/80 on the National portion (150 min) and 28/40 on the State portion (90 min). Unscored pretest items (5 National + 10 State) do not count.",
      statuteRef: "TREC / Pearson VUE TX Candidate Handbook",
    },
  ],

  "california-practice-test": [
    {
      id: "ca-1",
      topic: "CA Disclosures (25% Weight)",
      question:
        "In California, a seller of a 1–4 unit residential property must deliver a Transfer Disclosure Statement (TDS). If the TDS is delivered in person AFTER the buyer's offer is executed, how many days does the buyer have to rescind?",
      options: ["1 day", "3 days", "5 days", "10 days"],
      correctIndex: 1,
      explanation:
        "Under Cal. Civ. Code § 1102.3, a buyer has 3 days after personal delivery (or 5 days after delivery by mail or electronic means) of a late TDS or material amendment to terminate the contract.",
      statuteRef: "Cal. Civ. Code § 1102.3",
    },
    {
      id: "ca-2",
      topic: "CA Agency Disclosure (17% Weight)",
      question:
        "Under California Civil Code § 2079.14, when must a listing agent provide the statutory 'Disclosure Regarding Real Estate Agency Relationship' form to the seller?",
      options: [
        "Prior to entering into the listing agreement",
        "At the close of escrow",
        "Only if dual agency occurs",
        "Within 7 days after accepting an offer",
      ],
      correctIndex: 0,
      explanation:
        "California follows the 'Disclose, Elect, Confirm' sequence: the listing agent must give the agency disclosure form to the seller BEFORE signing the listing agreement; the selling agent gives it to the buyer as soon as practicable prior to execution of the offer.",
      statuteRef: "Cal. Civ. Code § 2079.14",
    },
    {
      id: "ca-3",
      topic: "CA Trust Fund Handling",
      question:
        "Unless written instructions from the principal direct otherwise, within how many business days must a California broker deposit client trust funds into a neutral escrow, the principal's hands, or a trust account?",
      options: ["1 business day", "3 business days", "5 business days", "10 calendar days"],
      correctIndex: 1,
      explanation:
        "Under B&P Code § 10145 and Commissioner's Regulation 2832, trust funds must be placed into a trust account, neutral escrow, or the hands of the principal within 3 business days following receipt by the broker or salesperson.",
      statuteRef: "Cal. B&P Code § 10145 / 10 CCR § 2832",
    },
    {
      id: "ca-4",
      topic: "CA Natural Hazard Disclosure (NHD)",
      question:
        "Which of the following is one of the six statutory natural hazard zones disclosed on the California Natural Hazard Disclosure Statement (NHD)?",
      options: [
        "Radon gas accumulation zone",
        "Alquist-Priolo Earthquake Fault Zone",
        "Historic preservation district",
        "Airport noise contour only",
      ],
      correctIndex: 1,
      explanation:
        "The 6 statutory CA NHD zones are: Special Flood Hazard Area (FEMA), Area of Potential Flooding (dam failure), Very High Fire Hazard Severity Zone, Wildland Fire Area (SRA), Alquist-Priolo Earthquake Fault Zone, and Seismic Hazard Zone.",
      statuteRef: "Cal. Civ. Code § 1103",
    },
    {
      id: "ca-5",
      topic: "CA Proposition 13 Property Taxes",
      question:
        "Under California's Proposition 13, the general base property tax rate is capped at what percentage of assessed value, with maximum annual inflation reassessment capped at what rate?",
      options: [
        "1% base rate; 2% max annual inflation increase",
        "2% base rate; 3% max annual increase",
        "1.5% base rate; 5% max annual increase",
        "0.75% base rate; tied directly to CPI with no cap",
      ],
      correctIndex: 0,
      explanation:
        "Proposition 13 caps the general property tax at 1% of assessed value (plus voter-approved local bonds/Mello-Roos) and limits annual assessed-value growth to 2% per year until a change in ownership or new construction occurs.",
      statuteRef: "Cal. Const. Art. XIII A (Prop 13)",
    },
    {
      id: "ca-6",
      topic: "CA Trust Deeds & Nonjudicial Foreclosure",
      question:
        "California primarily uses Deeds of Trust. In a nonjudicial trustee's sale foreclosure, how long is the minimum reinstatement period after recording the Notice of Default (NOD)?",
      options: [
        "30 days",
        "Until 5 business days before the scheduled trustee's sale (minimum ~3 months + 20 days)",
        "1 full year statutory redemption after the sale",
        "There is no reinstatement right in California",
      ],
      correctIndex: 1,
      explanation:
        "After recording the NOD, the trustee must wait at least 3 months before publishing a Notice of Sale (at least 20 days before sale). The borrower may reinstate up to 5 business days prior to the sale; there is NO post-sale redemption right after a nonjudicial trustee's sale.",
      statuteRef: "Cal. Civ. Code § 2924c",
    },
    {
      id: "ca-7",
      topic: "CA Dual Agency Restrictions",
      question:
        "In a lawful California disclosed dual agency transaction, which piece of information is the dual agent strictly PROHIBITED from sharing without express written permission?",
      options: [
        "Known roof leaks disclosed on the TDS",
        "The property's square footage and zoning",
        "That the seller will accept less than the listing price or the buyer will pay more than the offered price",
        "The date of the home inspection",
      ],
      correctIndex: 2,
      explanation:
        "Under Cal. Civ. Code § 2079.21, a dual agent may NEVER disclose to the buyer that the seller will accept less, nor to the seller that the buyer will pay more, without express written consent from the respective party.",
      statuteRef: "Cal. Civ. Code § 2079.21",
    },
    {
      id: "ca-8",
      topic: "CA Broker Commingling Buffer",
      question:
        "How much of a California broker's own funds may remain in a trust account strictly to cover bank service fees without constituting commingling?",
      options: ["$0", "Up to $200", "Up to $1,000", "Up to $5,000"],
      correctIndex: 1,
      explanation:
        "California DRE Regulation 2835 permits a broker to keep up to $200 of personal funds in a trust account solely to cover bank service charges (contrast with Florida's $1,000).",
      statuteRef: "10 CCR § 2835",
    },
    {
      id: "ca-9",
      topic: "CA Death on Property Disclosure",
      question:
        "In California, a peaceful death occurred inside a home 2 years ago. Must the seller disclose this fact to prospective buyers?",
      options: [
        "No—deaths never have to be disclosed in California",
        "Yes—any death on the property within the past 3 years is a material fact requiring disclosure (except HIV/AIDS cause)",
        "Only if the death occurred within the last 6 months",
        "Only if the buyer asks in writing",
      ],
      correctIndex: 1,
      explanation:
        "Under Cal. Civ. Code § 1710.2, deaths occurring on the property within 3 years prior to the offer must be disclosed (never disclose HIV/AIDS). After 3 years, no affirmative disclosure is required, though direct buyer questions must be answered truthfully.",
      statuteRef: "Cal. Civ. Code § 1710.2",
    },
    {
      id: "ca-10",
      topic: "CA DRE Exam Format",
      question:
        "What are the official California DRE Salesperson exam question count, passing score, and per-attempt exam fee?",
      options: [
        "100 questions · 75% passing · $50 fee",
        "150 questions · 70% passing (105/150) · $100 fee",
        "120 questions · 70% passing · $58 fee",
        "200 questions · 75% passing · $100 fee",
      ],
      correctIndex: 1,
      explanation:
        "The California DRE Salesperson exam is a single 150-question, 3-hour exam requiring 70% (105 correct) to pass, with a $100 fee per attempt. (The Broker exam is 200 questions and requires 75%.)",
      statuteRef: "California DRE Licensing Exam Guide",
    },
  ],

  "new-york-practice-test": [
    {
      id: "ny-1",
      topic: "NY Cooperatives vs. Condominiums",
      question:
        "When a buyer purchases a residential cooperative (co-op) apartment in New York, what legal interest do they receive at closing?",
      options: [
        "Fee simple title conveyed by a bargain and sale deed",
        "Shares of stock in the cooperative corporation plus a proprietary lease (personal property)",
        "A life estate in the building's common elements",
        "An undivided tenancy in common deed",
      ],
      correctIndex: 1,
      explanation:
        "In a NY co-op, the corporation owns the real property; the buyer receives shares of corporate stock and a proprietary lease—legally classified as personal property, not real property. Condo buyers receive a deed to real property.",
      statuteRef: "NY Real Property Law — Co-op vs. Condo",
    },
    {
      id: "ny-2",
      topic: "NY Agency Disclosure (RPL § 443)",
      question:
        "Under New York Real Property Law § 443, when must a real estate licensee present the New York State Disclosure Form for Buyer and Seller in a 1–4 family residential transaction?",
      options: [
        "At the first substantive contact with the prospective buyer or seller",
        "Only after an attorney approves the contract",
        "Within 3 days after closing",
        "Only when representing a buyer",
      ],
      correctIndex: 0,
      explanation:
        "NY RPL § 443 requires presenting the Agency Disclosure Form at first substantive contact (when specific financial or motivational details are discussed—not merely greeting visitors at an open house).",
      statuteRef: "NY RPL § 443",
    },
    {
      id: "ny-3",
      topic: "NY Net Listings",
      question:
        "A New York homeowner asks a broker to list their house on a 'net listing' basis, allowing the broker to keep everything above $600,000 as commission. How does New York law treat net listings?",
      options: [
        "Permitted if disclosed in writing",
        "Strictly illegal in New York",
        "Permitted only for commercial properties over $1 million",
        "Permitted if the broker caps profit at 10%",
      ],
      correctIndex: 1,
      explanation:
        "Net listings are strictly illegal in New York (19 NYCRR § 175.19) because they create an inherent conflict of interest between the broker's financial gain and fiduciary duty to the seller.",
      statuteRef: "19 NYCRR § 175.19",
    },
    {
      id: "ny-4",
      topic: "NY Property Condition Disclosure Act (PCDA)",
      question:
        "Following New York's March 2024 amendment to the Property Condition Disclosure Act (PCDA), what happened to the seller's previous $500 opt-out credit option?",
      options: [
        "The opt-out credit increased to $1,000",
        "The $500 credit opt-out was eliminated—sellers of non-exempt 1–4 family homes must now complete and deliver the PCDS (including expanded flood disclosures)",
        "The PCDS became optional for all residential sales",
        "Only buyers in NYC receive the PCDS",
      ],
      correctIndex: 1,
      explanation:
        "Effective March 20, 2024, New York eliminated the $500 credit opt-out under RPL § 462. Non-exempt residential sellers must now deliver the completed Property Condition Disclosure Statement, including expanded flood-risk questions.",
      statuteRef: "NY RPL § 462 (2024 PCDA Amendment)",
    },
    {
      id: "ny-5",
      topic: "NY Dual Agency with Designated Sales Agents",
      question:
        "When a New York brokerage practices Dual Agency with Designated Sales Agents, who remains the dual agent?",
      options: [
        "Only the designated buyer's agent",
        "Neither the broker nor the agents",
        "The sponsoring broker remains a dual agent, while each designated agent owes full fiduciary duties to their respective assigned client",
        "The New York Department of State",
      ],
      correctIndex: 2,
      explanation:
        "With informed written consent of both parties, a NY broker may appoint separate designated sales agents for buyer and seller; the broker supervises as a dual agent while each designated agent advocates for their assigned client.",
      statuteRef: "NY RPL § 443",
    },
    {
      id: "ny-6",
      topic: "NY Mansion Tax",
      question:
        "In New York State, at what residential purchase price threshold does the base 1% New York 'Mansion Tax' begin to apply, and who customarily pays it?",
      options: [
        "$500,000, paid by the seller",
        "$1,000,000 or more, paid by the buyer",
        "$2,000,000 or more, split 50/50",
        "$5,000,000 or more, paid by the brokerage",
      ],
      correctIndex: 1,
      explanation:
        "New York's Mansion Tax applies to residential purchases of $1,000,000 or more (starting at 1% statewide, with progressive tiers up to 3.9% in NYC) and is statutorily paid by the buyer (unless contractually shifted).",
      statuteRef: "NY Tax Law § 1402-a",
    },
    {
      id: "ny-7",
      topic: "NY License Law — Kickbacks & Splits",
      question:
        "A New York real estate salesperson wants to thank a past client who referred a buyer by sending them a $250 gift card upon closing. Is this lawful?",
      options: [
        "Yes, if the gift card is under $500",
        "No—sharing any part of a real estate commission or paying a referral fee to an unlicensed person is illegal in New York",
        "Yes, if the broker approves it in writing",
        "Yes, as long as it is a gift card rather than cash",
      ],
      correctIndex: 1,
      explanation:
        "Under NY RPL § 442, licensees are strictly prohibited from splitting commissions or paying referral fees/gifts tied to a transaction to anyone who does not hold a valid real estate license.",
      statuteRef: "NY RPL § 442",
    },
    {
      id: "ny-8",
      topic: "NY Real Estate Practice — Attorneys",
      question:
        "In a standard New York residential home purchase, who legally drafts the formal Contract of Sale?",
      options: [
        "The listing real estate salesperson",
        "A licensed New York real estate attorney (salespersons may not practice law)",
        "The mortgage loan officer",
        "The title insurance clerk",
      ],
      correctIndex: 1,
      explanation:
        "New York is an attorney-closing state; drafting custom legal contract language is the unauthorized practice of law. Licensees may only fill in approved binder/pre-printed forms where permitted and must advise clients to retain attorneys.",
      statuteRef: "NY Judiciary Law § 478 / DOS Rules",
    },
    {
      id: "ny-9",
      topic: "NY Pre-Licensing & Exam Format",
      question:
        "What are the official New York DOS Salesperson exam time limit, fee, and score reporting format?",
      options: [
        "3.5 hours · $58 fee · numeric 75% score",
        "90 minutes · $15 fee · Pass/Fail only (exact question count and cutoff undisclosed)",
        "2 hours · $100 fee · 70% score",
        "4 hours · $45 fee · separate national and state scores",
      ],
      correctIndex: 1,
      explanation:
        "NY DOS administers its own 90-minute multiple-choice exam ($15 fee) based on the 77-hour salesperson curriculum and reports results strictly as Pass or Fail without publishing an official question count or numeric cutoff.",
      statuteRef: "NY DOS Division of Licensing Services",
    },
    {
      id: "ny-10",
      topic: "NY Fair Housing — Protected Classes",
      question:
        "How does the New York State Human Rights Law differ from the Federal Fair Housing Act?",
      options: [
        "It covers fewer classes than federal law",
        "It adds extra protected classes including age, marital status, sexual orientation, gender identity, military status, and lawful source of income",
        "It applies only inside New York City",
        "It exempts all landlords with fewer than 20 units",
      ],
      correctIndex: 1,
      explanation:
        "NY Executive Law § 296 significantly expands federal protections by adding age, creed, sexual orientation, gender identity/expression, military status, marital status, domestic violence victim status, and lawful source of income.",
      statuteRef: "NY Executive Law § 296",
    },
  ],

  "georgia-practice-test": [
    {
      id: "ga-1",
      topic: "GA BRRETA Agency Law",
      question:
        "Under Georgia's Brokerage Relationships in Real Estate Transactions Act (BRRETA), what is the key difference between a 'client' and a 'customer'?",
      options: [
        "There is no legal difference in Georgia",
        "A client has entered into a written brokerage engagement with the broker; a customer receives ministerial acts without an agency relationship",
        "A customer pays commission while a client does not",
        "Only sellers can be clients under BRRETA",
      ],
      correctIndex: 1,
      explanation:
        "Under BRRETA (O.C.G.A. § 10-6A-3), a client is represented under a written brokerage engagement, whereas a customer has no agency agreement and receives only ministerial acts plus honest disclosure of material facts.",
      statuteRef: "O.C.G.A. § 10-6A-3 (BRRETA)",
    },
    {
      id: "ga-2",
      topic: "GA Security Deeds",
      question:
        "Which primary security instrument is customarily used in Georgia real estate financing, transferring legal title to the lender until the loan is repaid?",
      options: [
        "Standard lien-theory mortgage",
        "Security deed (Deed to Secure Debt)",
        "Installment contract only",
        "Quitclaim security instrument",
      ],
      correctIndex: 1,
      explanation:
        "Georgia is a title-theory state that uses a Security Deed (Deed to Secure Debt), conveying legal title to the lender (grantee) while the borrower retains equitable title and possession—enabling faster nonjudicial foreclosure under power of sale.",
      statuteRef: "O.C.G.A. § 44-14-60",
    },
    {
      id: "ga-3",
      topic: "GA Transfer Tax — Math",
      question:
        "A Georgia home sells for $300,000 with a new $240,000 conventional loan (no assumed debt). At Georgia's transfer tax rate of $1.00 per $1,000 (or $0.10 per $100) of taxable consideration, what is the Georgia Real Estate Transfer Tax?",
      options: ["$240", "$300", "$600", "$900"],
      correctIndex: 1,
      explanation:
        "Georgia Real Estate Transfer Tax is $1.00 per $1,000 (or fraction of $100) of net consideration (sale price minus any assumed existing liens). Since there is no assumed lien: $300,000 ÷ 1,000 × $1 = $300.",
      statuteRef: "O.C.G.A. § 48-6-1",
    },
    {
      id: "ga-4",
      topic: "GA Intangible Recording Tax — Math",
      question:
        "On a new long-term Georgia real estate loan (maturity > 3 years) of $240,000, what is the Georgia Intangible Recording Tax ($1.50 per $500 or fraction thereof)?",
      options: ["$240", "$360", "$720", "$1,440"],
      correctIndex: 2,
      explanation:
        "Georgia Intangible Recording Tax applies to long-term notes (>3 years) at $1.50 per $500 ($3.00 per $1,000). $240,000 ÷ 500 = 480 × $1.50 = $720.",
      statuteRef: "O.C.G.A. § 48-6-61",
    },
    {
      id: "ga-5",
      topic: "GA GREC Trust Accounts (Rule 520-1-.08)",
      question:
        "Under GREC Rule 520-1-.08, where must a Georgia broker maintain an escrow/trust account, and how must earnest money be handled?",
      options: [
        "In any out-of-state bank without notifying GREC",
        "In a federally insured depository in Georgia (registered with GREC), depositing trust funds promptly per the contract without commingling",
        "In the sales associate's personal checking account until closing",
        "In a high-yield stock brokerage account",
      ],
      correctIndex: 1,
      explanation:
        "GREC Rule 520-1-.08 requires brokers to register trust accounts with GREC, hold funds in federally insured accounts, keep exact ledger records, and never commingle personal funds beyond bank fee minimums.",
      statuteRef: "GREC Rule 520-1-.08",
    },
    {
      id: "ga-6",
      topic: "GA License Law Violations (O.C.G.A. § 43-40-25)",
      question:
        "Which of the following is an unfair trade practice under O.C.G.A. § 43-40-25 in Georgia?",
      options: [
        "Disclosing an adverse material fact about a property to a customer",
        "Failing to include a fixed expiration date in a written brokerage engagement",
        "Using a state-approved closing attorney",
        "Recommending a buyer hire a licensed home inspector",
      ],
      correctIndex: 1,
      explanation:
        "Georgia law prohibits automatic renewal clauses and requires every written brokerage engagement to contain a definite termination/expiration date. Omitting an expiration date is an explicit statutory violation.",
      statuteRef: "O.C.G.A. § 43-40-25(b)(14)",
    },
    {
      id: "ga-7",
      topic: "GA Post-Licensing Requirement",
      question:
        "How many hours of post-licensing education must a newly licensed Georgia salesperson complete within their first year of licensure?",
      options: ["15 hours", "25 hours", "45 hours", "60 hours"],
      correctIndex: 1,
      explanation:
        "Georgia requires new salespersons to complete a 25-hour approved post-license course within 1 year of initial licensure (or the license lapses). Thereafter, 36 hours of CE are required every 4-year renewal cycle.",
      statuteRef: "O.C.G.A. § 43-40-8(d)",
    },
    {
      id: "ga-8",
      topic: "GA Designated Agency (BRRETA)",
      question:
        "Under BRRETA, when a Georgia broker assigns one affiliated licensee to exclusively represent the seller and another affiliated licensee in the same firm to exclusively represent the buyer, this is called:",
      options: [
        "Undisclosed dual agency",
        "Designated agency",
        "Transaction brokerage",
        "Subagency",
      ],
      correctIndex: 1,
      explanation:
        "Georgia BRRETA authorizes Designated Agency (O.C.G.A. § 10-6A-13), allowing a broker to assign different affiliated licensees to represent buyer and seller exclusively without creating dual agency for the individual agents.",
      statuteRef: "O.C.G.A. § 10-6A-13",
    },
    {
      id: "ga-9",
      topic: "GA Attorney Closing State",
      question:
        "In Georgia, who is legally required to supervise the closing of a real estate transaction and disburse closing funds?",
      options: [
        "The listing broker",
        "A licensed Georgia attorney",
        "A notary public",
        "The buyer's mortgage broker",
      ],
      correctIndex: 1,
      explanation:
        "Under Georgia Supreme Court rulings, conducting a real estate closing—including deed preparation, title certification, and closing supervision—constitutes the practice of law and must be performed by a licensed Georgia attorney.",
      statuteRef: "Georgia Supreme Court Formal Advisory Opinion 00-3",
    },
    {
      id: "ga-10",
      topic: "GA GREC Citations (Rule 520-1-.14)",
      question:
        "Under GREC Rule 520-1-.14, what is the maximum monetary fine GREC may impose per violation via an administrative citation without a full contested hearing?",
      options: ["$100", "$1,000", "$5,000", "$10,000"],
      correctIndex: 1,
      explanation:
        "GREC may issue citations for minor technical violations (such as advertising or recordkeeping errors) carrying fines up to $1,000 per violation (or up to $5,000 aggregate for multiple violations in a formal hearing).",
      statuteRef: "O.C.G.A. § 43-40-25.2 / GREC Rule 520-1-.14",
    },
  ],

  "north-carolina-practice-test": [
    {
      id: "nc-1",
      topic: "NC Form 2-T Due Diligence Fee vs. EMD",
      question:
        "Under the North Carolina Offer to Purchase and Contract (Form 2-T), a buyer pays a $5,000 Due Diligence Fee and a $5,000 Earnest Money Deposit, then lawfully terminates for any reason BEFORE the Due Diligence Period expires. What happens to each payment?",
      options: [
        "Both $5,000 payments are refunded to the buyer",
        "The seller keeps the $5,000 Due Diligence Fee; the buyer receives a refund of the $5,000 Earnest Money Deposit",
        "The seller keeps both payments",
        "The escrow agent splits both payments 50/50",
      ],
      correctIndex: 1,
      explanation:
        "This is the #1 North Carolina exam trap: the Due Diligence Fee is paid directly to the seller for the unrestricted right to inspect/terminate and is generally nonrefundable (unless seller breaches). The Earnest Money Deposit is held in escrow and refunded if the buyer terminates timely before 5:00 p.m. on the Due Diligence Date.",
      statuteRef: "NCBA/NCR Form 2-T",
    },
    {
      id: "nc-2",
      topic: "NC Oral Buyer Agency",
      question:
        "Under NCREC Rule 58A .0104, is an oral buyer agency agreement permitted in North Carolina?",
      options: [
        "No—all buyer agency agreements must be in writing from day one",
        "Yes, temporarily (non-exclusive only), but it MUST be reduced to writing before presenting an offer to purchase",
        "Yes, even after closing as long as the buyer agrees",
        "Only for commercial properties",
      ],
      correctIndex: 1,
      explanation:
        "North Carolina uniquely permits non-exclusive oral buyer agency during property search, provided it is put into writing before the buyer makes an offer. Listing agreements, however, must ALWAYS be in writing from the start.",
      statuteRef: "21 NCAC 58A .0104(a)",
    },
    {
      id: "nc-3",
      topic: "NC Designated Dual Agency",
      question:
        "In North Carolina, if a Broker-in-Charge (BIC) designates one provisional broker to represent the seller and another broker in the firm to represent the buyer, which statement is TRUE?",
      options: [
        "The firm is no longer a dual agent",
        "The firm remains a dual agent, and a BIC may NOT be designated to represent one party if the other party is represented by a provisional broker under their supervision",
        "Written consent is not required for designated dual agency",
        "Designated dual agency is prohibited for provisional brokers",
      ],
      correctIndex: 1,
      explanation:
        "Under NCREC rules, the firm itself always remains a dual agent requiring prior written consent. Critically, a BIC cannot be designated for one side while a provisional broker they supervise represents the opposing side.",
      statuteRef: "21 NCAC 58A .0104(d)–(j)",
    },
    {
      id: "nc-4",
      topic: "NC RPOADS vs. Broker Duty to Disclose",
      question:
        "A North Carolina seller checks 'No Representation' on every line of the Residential Property and Owners' Association Disclosure Statement (RPOADS), even though the listing broker observes active foundation cracking in the crawlspace. What must the listing broker do?",
      options: [
        "Respect the seller's 'No Representation' election and say nothing",
        "Independently disclose the known material defect to prospective buyers regardless of how the seller filled out RPOADS",
        "Wait until the buyer's inspector finds it during due diligence",
        "Disclose it only to the Broker-in-Charge",
      ],
      correctIndex: 1,
      explanation:
        "While NC sellers may legally select 'No Representation' on RPOADS, N.C.G.S. § 93A-6 imposes an independent statutory duty on brokers to discover and disclose all material facts they know or reasonably should know.",
      statuteRef: "N.C.G.S. § 93A-6(a)(1) & Ch. 47E",
    },
    {
      id: "nc-5",
      topic: "NC Provisional Broker Supervision",
      question:
        "When an entry-level North Carolina real estate candidate passes the NCREC exam, what license status do they receive and what is required to remove 'Provisional' status?",
      options: [
        "Full Broker immediately upon passing",
        "Provisional Broker (must work under a BIC) and must complete 90 hours of Postlicensing education (three 30-hour courses) within 18 months",
        "Salesperson license requiring 45 hours within 2 years",
        "Provisional Broker requiring 15 hours within 1 year",
      ],
      correctIndex: 1,
      explanation:
        "North Carolina is a 'broker-only' state: new licensees start as Provisional Brokers under a Broker-in-Charge (BIC) and must complete three 30-hour Postlicensing courses (90 hours total) within 18 months of initial licensure.",
      statuteRef: "21 NCAC 58A .1902",
    },
    {
      id: "nc-6",
      topic: "NC Working With Real Estate Agents (WWREA)",
      question:
        "When must a North Carolina broker review the 'Working With Real Estate Agents' (WWREA) disclosure brochure with a prospective buyer or seller?",
      options: [
        "At first substantial contact (before confidential information is shared)",
        "Only after signing a listing agreement",
        "At closing",
        "Only when dual agency is requested",
      ],
      correctIndex: 0,
      explanation:
        "Under 21 NCAC 58A .0104(c), brokers must provide and review the WWREA disclosure at first substantial contact—before a consumer shares confidential info like motivation, max price, or urgency.",
      statuteRef: "21 NCAC 58A .0104(c)",
    },
    {
      id: "nc-7",
      topic: "NC Trust Money Deposit Deadline",
      question:
        "Under NCREC rules, when a broker receives an earnest money check in connection with a sales contract, by when must it be deposited into a trust/escrow account?",
      options: [
        "Within 24 hours of receipt",
        "No later than 3 banking days following acceptance of the contract (cash must be deposited within 3 banking days of receipt)",
        "Within 10 calendar days of closing",
        "At the end of the Due Diligence Period",
      ],
      correctIndex: 1,
      explanation:
        "Under 21 NCAC 58A .0116, earnest money checks/drafts must be deposited within 3 banking days following contract acceptance; cash must ALWAYS be deposited within 3 banking days of receipt.",
      statuteRef: "21 NCAC 58A .0116",
    },
    {
      id: "nc-8",
      topic: "NC Connor Act (Pure Race Recording)",
      question:
        "North Carolina's Connor Act makes NC a 'pure race' recording jurisdiction. If a seller fraudulently deeds the same lot to Buyer A on Monday (unrecorded) and to Buyer B on Tuesday, who wins title if Buyer B records first on Tuesday afternoon?",
      options: [
        "Buyer A, because their deed was signed earlier",
        "Buyer B (assuming valuable consideration), because in a pure race state the first bona fide purchaser for value to record wins—even with notice",
        "Neither—both deeds are void",
        "They become tenants in common",
      ],
      correctIndex: 1,
      explanation:
        "Under North Carolina's Connor Act (N.C.G.S. § 47-18), priority goes to the first purchaser for value (or lienholder) who wins the race to the Register of Deeds office.",
      statuteRef: "N.C.G.S. § 47-18 (Connor Act)",
    },
    {
      id: "nc-9",
      topic: "NC Excise Tax (Revenue Stamps) — Math",
      question:
        "A North Carolina home sells for $350,000. At North Carolina's excise tax rate of $1.00 per $500 (or fraction thereof) of consideration, how much excise tax does the seller pay at closing?",
      options: ["$350", "$700", "$1,050", "$1,400"],
      correctIndex: 1,
      explanation:
        "NC excise tax is $1 per $500 ($2 per $1,000) of the sale price, paid by the seller: $350,000 ÷ 500 × $1 = $700.",
      statuteRef: "N.C.G.S. § 105-228.30",
    },
    {
      id: "nc-10",
      topic: "NC Exam Scoring Structure",
      question:
        "What is the official Pearson VUE North Carolina Provisional Broker exam structure and passing threshold?",
      options: [
        "100 integrated questions · 70% combined",
        "80 scored National + 60 scored State questions (+10 pretest) · 75% required on EACH portion independently",
        "150 single exam · 70% passing",
        "80 National + 40 State · 70% each",
      ],
      correctIndex: 1,
      explanation:
        "NC requires 75% on BOTH the 80-scored-question National section (2.5 hrs) and the 60-scored-question State section (2 hrs) independently (plus 5 unscored pretest items per section).",
      statuteRef: "NCREC / Pearson VUE NC Booklet",
    },
  ],
  "pennsylvania-practice-test": PA_STATE_QUESTIONS,
  "ohio-practice-test": OH_STATE_QUESTIONS,
  "washington-practice-test": WA_STATE_QUESTIONS,
  "illinois-practice-test": IL_STATE_QUESTIONS,
  "massachusetts-practice-test": MA_STATE_QUESTIONS,
  "arizona-practice-test": AZ_STATE_QUESTIONS,
  "michigan-practice-test": MI_STATE_QUESTIONS,
  "virginia-practice-test": VA_STATE_QUESTIONS,
  "colorado-practice-test": CO_STATE_QUESTIONS,
  "tennessee-practice-test": TN_STATE_QUESTIONS,
  "alabama-practice-test": AL_STATE_QUESTIONS,
  "indiana-practice-test": IN_STATE_QUESTIONS,
};

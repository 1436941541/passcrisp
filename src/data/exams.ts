export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference: string;
}

export interface TopicWeight {
  topic: string;
  percent: number;
}

export interface RealEstateStateExam {
  slug: string; // e.g. "florida-practice-test"
  stateCode: string;
  stateName: string;
  agency: string;
  testingVendor: string;
  officialQuestions: number;
  timeLimitLabel: string;
  timeLimitMinutes: number;
  passingScore: string;
  examFee: string;
  reviewedDate: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  topicWeights: TopicWeight[];
  stateSpecificQuestions: QuizQuestion[];
  faq: { q: string; a: string }[];
}

// Verified national core real estate questions (property law, contracts, agency, and verified math)
export const NATIONAL_RE_QUESTIONS: QuizQuestion[] = [
  {
    id: "nat-1",
    topic: "Property Ownership",
    question: "Which form of co-ownership includes the right of survivorship and requires the four unities of time, title, interest, and possession?",
    options: [
      "Tenancy in common",
      "Joint tenancy",
      "Severalty",
      "Estate for years",
    ],
    correctIndex: 1,
    explanation:
      "Joint tenancy requires the four unities (PITT: Possession, Interest, Time, Title). When one joint tenant dies, their share passes automatically to the surviving joint tenants rather than through a will.",
    reference: "National Real Estate Principles — Estates & Co-Ownership",
  },
  {
    id: "nat-2",
    topic: "Agency & Fiduciary Duties",
    question: "Which acronym summarizes the six common-law fiduciary duties an agent owes to a principal?",
    options: ["PITT", "OLD CAR", "PETE", "MARIA"],
    correctIndex: 1,
    explanation:
      "OLD CAR stands for Obedience, Loyalty, Disclosure, Confidentiality, Accounting, and Reasonable care/diligence.",
    reference: "Law of Agency — Fiduciary Duties",
  },
  {
    id: "nat-3",
    topic: "Real Estate Math",
    question: "A home sells for $400,000 with a 6% total commission split equally between the listing and buyer brokerages. If the buyer's agent receives 70% of their brokerage's share, how much does the buyer's agent earn?",
    options: ["$8,400", "$12,000", "$16,800", "$24,000"],
    correctIndex: 0,
    explanation:
      "Total commission = $400,000 × 0.06 = $24,000. Buyer brokerage share (50%) = $12,000. Buyer's agent share (70%) = $12,000 × 0.70 = $8,400.",
    reference: "Real Estate Math — Commission Splits",
  },
  {
    id: "nat-4",
    topic: "Contracts",
    question: "Under the Statute of Frauds, which type of real estate agreement must generally be in writing to be enforceable in court?",
    options: [
      "A month-to-month verbal tenancy",
      "A purchase and sale contract for real property",
      "A 6-month residential lease",
      "An informal repair estimate",
    ],
    correctIndex: 1,
    explanation:
      "The Statute of Frauds requires contracts transferring an interest in real estate (and leases longer than one year in most states) to be in writing and signed by the party to be charged.",
    reference: "Contract Law — Statute of Frauds",
  },
  {
    id: "nat-5",
    topic: "Financing & Mortgages",
    question: "A buyer purchases a $300,000 property with a 20% down payment and pays 2 discount points on the loan. How much do the discount points cost?",
    options: ["$6,000", "$4,800", "$2,400", "$1,200"],
    correctIndex: 1,
    explanation:
      "Loan amount = $300,000 × 80% = $240,000. Each discount point equals 1% of the loan amount, so 2 points = $240,000 × 0.02 = $4,800.",
    reference: "Real Estate Math — Loan Discount Points",
  },
  {
    id: "nat-6",
    topic: "Fair Housing",
    question: "Which federal law prohibits discrimination in housing based on race, color, religion, national origin, sex, disability, or familial status?",
    options: [
      "RESPA (Real Estate Settlement Procedures Act)",
      "TILA (Truth in Lending Act)",
      "The Fair Housing Act (Title VIII of the Civil Rights Act of 1968, as amended)",
      "CERCLA (Superfund)",
    ],
    correctIndex: 2,
    explanation:
      "The Fair Housing Act of 1968 (amended in 1974 to add sex and in 1988 to add disability and familial status) establishes the seven federally protected classes.",
    reference: "42 U.S.C. § 3601 — Federal Fair Housing Act",
  },
  {
    id: "nat-7",
    topic: "Valuation & Appraisal",
    question: "An apartment building generates $60,000 in annual Net Operating Income (NOI). Using an 8% capitalization rate, what is its estimated value?",
    options: ["$480,000", "$650,000", "$750,000", "$800,000"],
    correctIndex: 2,
    explanation:
      "Using the IRV formula (Value = NOI ÷ Cap Rate): $60,000 ÷ 0.08 = $750,000.",
    reference: "Appraisal Math — Income Capitalization Approach",
  },
  {
    id: "nat-8",
    topic: "Land Use & Encumbrances",
    question: "What is the right of a government to take private property for public use upon paying just compensation?",
    options: ["Escheat", "Eminent domain", "Police power", "Adverse possession"],
    correctIndex: 1,
    explanation:
      "Eminent domain is the constitutional power of government to acquire private property for public use (via condemnation proceedings) with just compensation under the Fifth Amendment.",
    reference: "Government Powers — PETE (Police Power, Eminent Domain, Taxation, Escheat)",
  },
  {
    id: "nat-9",
    topic: "Title & Deeds",
    question: "Which deed provides the buyer with the greatest legal protection and includes covenants of seisin, quiet enjoyment, and warranty forever?",
    options: [
      "Quitclaim deed",
      "Bargain and sale deed without covenants",
      "General warranty deed",
      "Sheriff's deed",
    ],
    correctIndex: 2,
    explanation:
      "A general warranty deed warrants clear title against defects arising both before and during the grantor's period of ownership, making it the strongest deed for a buyer.",
    reference: "Transfer of Title — Types of Deeds",
  },
  {
    id: "nat-10",
    topic: "Real Estate Math",
    question: "How many square feet are in 1.5 acres of land?",
    options: ["43,560 sq ft", "54,450 sq ft", "65,340 sq ft", "87,120 sq ft"],
    correctIndex: 2,
    explanation:
      "One acre equals 43,560 square feet. Therefore, 1.5 × 43,560 = 65,340 square feet.",
    reference: "Real Estate Math — Land Area Conversions",
  },
];

export const REAL_ESTATE_STATES: RealEstateStateExam[] = [
  {
    slug: "florida-practice-test",
    stateCode: "FL",
    stateName: "Florida",
    agency: "Florida Real Estate Commission (FREC / DBPR)",
    testingVendor: "Pearson VUE",
    officialQuestions: 100,
    timeLimitLabel: "3.5 hours",
    timeLimitMinutes: 210,
    passingScore: "75% (75/100)",
    examFee: "$36.75 (Pearson VUE)",
    reviewedDate: "December 2026",
    seoTitle: "Free Florida Real Estate Exam Practice Test (2026 FREC Blueprint)",
    seoDescription:
      "Practice for the 100-question Florida real estate sales associate exam free with no signup. Includes FREC Chapter 475 law explanations, timed simulation, and 19-area blueprint weights.",
    keywords: [
      "florida real estate exam practice test",
      "free florida real estate practice exam",
      "frec practice test",
    ],
    topicWeights: [
      { topic: "Real Estate Brokerage Activities & Procedures (FREC)", percent: 12 },
      { topic: "Violations of License Law, Penalties & Procedures", percent: 10 },
      { topic: "Real Estate Contracts & Closings", percent: 12 },
      { topic: "Property Rights, Estates & Homestead", percent: 8 },
      { topic: "Real Estate Finance & Calculations", percent: 14 },
    ],
    stateSpecificQuestions: [
      {
        id: "fl-1",
        topic: "Florida License Law (Ch. 475)",
        question: "Under Florida law, when must a sales associate deliver an earnest money deposit to their employing broker?",
        options: [
          "By the end of the next business day",
          "Within 3 business days",
          "Within 5 calendar days",
          "Within 10 business days",
        ],
        correctIndex: 0,
        explanation:
          "Florida Rule 61J2-14.009 requires a sales associate to deliver escrow funds to their broker no later than the end of the next business day. The broker then has until the end of the 3rd business day to deposit them.",
        reference: "F.A.C. 61J2-14.009 & F.S. Ch. 475",
      },
      {
        id: "fl-2",
        topic: "Florida Brokerage Relationships",
        question: "What is the presumed brokerage relationship in a Florida residential real estate transaction unless another relationship is established in writing?",
        options: [
          "Single agent",
          "Dual agent",
          "Transaction broker",
          "No brokerage relationship",
        ],
        correctIndex: 2,
        explanation:
          "Under F.S. 475.278, Florida law presumes all licensees operate as Transaction Brokers providing limited representation unless a Single Agent or No Brokerage Relationship is agreed upon in writing. Dual agency is illegal in Florida.",
        reference: "Florida Statutes § 475.278",
      },
      {
        id: "fl-3",
        topic: "Florida Homestead Exemption",
        question: "Under the Florida Constitution, what is the maximum homestead acreage protected from forced sale by creditors inside a municipality?",
        options: ["1/4 acre", "1/2 acre", "5 acres", "160 acres"],
        correctIndex: 1,
        explanation:
          "Florida homestead protection covers up to 1/2 acre of contiguous land within a municipality and up to 160 contiguous acres outside a municipality.",
        reference: "Florida Constitution, Art. X, § 4",
      },
      {
        id: "fl-4",
        topic: "Florida Escrow Disputes",
        question: "Within how many business days must a Florida broker notify FREC in writing after receiving conflicting demands for escrow funds?",
        options: ["3 business days", "5 business days", "15 business days", "30 calendar days"],
        correctIndex: 2,
        explanation:
          "A Florida broker must notify FREC in writing within 15 business days of the last party's demand and institute one of the four settlement procedures (mediation, arbitration, litigation, or EDO) within 30 business days.",
        reference: "Florida Statutes § 475.25(1)(d)",
      },
      {
        id: "fl-5",
        topic: "Florida Post-Licensing",
        question: "How many hours of post-licensing education must a new Florida sales associate complete before their first license renewal?",
        options: ["14 hours", "45 hours", "60 hours", "63 hours"],
        correctIndex: 1,
        explanation:
          "New Florida sales associates must complete a 45-hour post-licensing course prior to the initial expiration date, or their license becomes null and void.",
        reference: "Florida Statutes § 475.17(3)",
      },
    ],
    faq: [
      {
        q: "How many questions are on the Florida real estate exam?",
        a: "The Florida Sales Associate exam has 100 scored multiple-choice questions (45 real estate law, 45 principles & practices, 10 math) with a 3.5-hour time limit and a 75% passing score.",
      },
      {
        q: "Do I need to create an account to use PassCrisp?",
        a: "No. Both Study Mode (with Florida Statute citations) and timed Exam Mode are 100% free with zero signup.",
      },
    ],
  },
  {
    slug: "texas-practice-test",
    stateCode: "TX",
    stateName: "Texas",
    agency: "Texas Real Estate Commission (TREC)",
    testingVendor: "Pearson VUE",
    officialQuestions: 125,
    timeLimitLabel: "4 hours",
    timeLimitMinutes: 240,
    passingScore: "70% National & 70% State",
    examFee: "$43 (Pearson VUE)",
    reviewedDate: "December 2026",
    seoTitle: "Free Texas Real Estate Exam Practice Test (2026 TREC Blueprint)",
    seoDescription:
      "Free Texas real estate sales agent practice exam aligned to the 125-question TREC blueprint. Includes TRELA rules, IABS disclosures, and instant explanations—no signup.",
    keywords: ["texas real estate exam practice test", "trec practice test free", "texas real estate license exam"],
    topicWeights: [
      { topic: "National Principles & Law (85 Qs)", percent: 68 },
      { topic: "Texas Commission Duties & Licensing (TRELA)", percent: 10 },
      { topic: "Texas Agency & Intermediary (IABS)", percent: 12 },
      { topic: "TREC Promulgated Contracts & Addenda", percent: 10 },
    ],
    stateSpecificQuestions: [
      {
        id: "tx-1",
        topic: "Texas Agency (IABS)",
        question: "When must a Texas license holder provide the Information About Brokerage Services (IABS) notice?",
        options: [
          "Only at closing",
          "At the first substantive communication about a specific real property",
          "Within 3 days after signing a lease",
          "Only when representing a commercial buyer",
        ],
        correctIndex: 1,
        explanation:
          "Under TRELA § 1101.558, license holders must provide the IABS form at the first substantive communication regarding a specific real property.",
        reference: "Texas Occupations Code § 1101.558 (TRELA)",
      },
      {
        id: "tx-2",
        topic: "Texas Intermediary",
        question: "In Texas, what is required before a broker may act as an Intermediary representing both buyer and seller in the same transaction?",
        options: [
          "Verbal consent from the seller only",
          "Written consent from both parties stating the source of expected compensation",
          "Approval from TREC in advance",
          "At least 5 years of broker experience",
        ],
        correctIndex: 1,
        explanation:
          "Texas replaces dual agency with Intermediary brokerage, which requires written consent from both buyer and seller specifying how the broker will be compensated.",
        reference: "Texas Occupations Code § 1101.559",
      },
      {
        id: "tx-3",
        topic: "TREC Contracts",
        question: "Under the TREC One to Four Family Residential Contract, what does the Option Fee purchase for the buyer?",
        options: [
          "Title insurance coverage",
          "The unrestricted right to terminate the contract within the agreed option period",
          "A reduced mortgage interest rate",
          "Waiver of the seller's disclosure notice",
        ],
        correctIndex: 1,
        explanation:
          "Paying the Option Fee within the required deadline grants the buyer an unrestricted right to terminate the contract for any reason during the option period.",
        reference: "TREC 20-17 One to Four Family Contract",
      },
    ],
    faq: [
      {
        q: "How is the Texas TREC exam scored?",
        a: "The Texas Sales Agent exam has 85 National questions and 40 State questions (125 total). You must pass both sections independently (at least 70% on each).",
      },
      {
        q: "How many pre-licensing hours does Texas require?",
        a: "Texas requires 180 classroom hours of qualifying real estate education before taking the TREC exam.",
      },
    ],
  },
  {
    slug: "california-practice-test",
    stateCode: "CA",
    stateName: "California",
    agency: "California Department of Real Estate (DRE)",
    testingVendor: "CA DRE (eLicensing)",
    officialQuestions: 150,
    timeLimitLabel: "3 hours",
    timeLimitMinutes: 180,
    passingScore: "70% (105/150)",
    examFee: "$100 (Salesperson Exam)",
    reviewedDate: "December 2026",
    seoTitle: "Free California Real Estate Exam Practice Test (2026 DRE Blueprint)",
    seoDescription:
      "Prepare for the 150-question California DRE salesperson exam free online. Covers Practice of Real Estate, Disclosures, Financing, and Transfer Disclosure Statements with explanations.",
    keywords: ["california real estate exam practice test", "ca dre practice exam free", "california salesperson test"],
    topicWeights: [
      { topic: "Practice of Real Estate & Disclosures", percent: 25 },
      { topic: "Laws of Agency & Fiduciary Duties", percent: 17 },
      { topic: "Property Ownership & Land Use Controls", percent: 15 },
      { topic: "Contracts & Financing", percent: 21 },
      { topic: "Valuation & Transfer of Property", percent: 22 },
    ],
    stateSpecificQuestions: [
      {
        id: "ca-1",
        topic: "California Disclosures (TDS)",
        question: "In California, which disclosure form is generally required from the seller of a 1-to-4-unit residential property to disclose known material defects?",
        options: [
          "Transfer Disclosure Statement (TDS)",
          "HUD-1 Settlement Statement",
          "Uniform Residential Appraisal Report",
          "Notice of Cessation",
        ],
        correctIndex: 0,
        explanation:
          "California Civil Code § 1102 requires sellers of most 1–4 unit residential properties to deliver a statutory Transfer Disclosure Statement (TDS) alongside the agent's visual inspection disclosure.",
        reference: "California Civil Code § 1102",
      },
      {
        id: "ca-2",
        topic: "California Trust Funds",
        question: "Unless instructed otherwise in writing by the principal, within how many business days must a California broker deposit trust funds into a neutral escrow or trust account?",
        options: ["1 business day", "3 business days", "7 calendar days", "10 business days"],
        correctIndex: 1,
        explanation:
          "Under CA Business & Professions Code § 10145 and Commissioner's Regulation 2832, trust funds must be placed into escrow, with the principal, or into a trust account within 3 business days following receipt.",
        reference: "CA B&P Code § 10145 / Reg. 2832",
      },
      {
        id: "ca-3",
        topic: "California Property Tax (Prop 13)",
        question: "Under California Proposition 13, what is the maximum annual percentage increase allowed on a property's assessed value (absent new construction or change of ownership)?",
        options: ["1%", "2%", "3%", "5%"],
        correctIndex: 1,
        explanation:
          "Proposition 13 caps the base general property tax rate at 1% of assessed value and limits annual inflationary reassessment increases to a maximum of 2%.",
        reference: "California Constitution, Art. XIII A (Prop 13)",
      },
    ],
    faq: [
      {
        q: "How many questions are on the California DRE salesperson exam?",
        a: "The California Salesperson exam consists of 150 multiple-choice questions to be completed in 3 hours, requiring 70% (105 correct) to pass.",
      },
    ],
  },
  {
    slug: "new-york-practice-test",
    stateCode: "NY",
    stateName: "New York",
    agency: "New York Department of State (NY DOS)",
    testingVendor: "eAccessNY",
    officialQuestions: 75,
    timeLimitLabel: "1.5 hours",
    timeLimitMinutes: 90,
    passingScore: "70% (53/75)",
    examFee: "$15 (NY DOS)",
    reviewedDate: "December 2026",
    seoTitle: "Free New York Real Estate Exam Practice Test (2026 NY DOS)",
    seoDescription:
      "Free 75-question New York real estate salesperson practice exam with instant explanations covering NY Agency Disclosure, Fair Housing, Co-ops, and License Law.",
    keywords: ["new york real estate exam practice test", "ny dos real estate exam", "ny salesperson practice test"],
    topicWeights: [
      { topic: "License Law & Agency Disclosure", percent: 24 },
      { topic: "Estates, Deeds & Co-ops/Condos", percent: 22 },
      { topic: "Contracts, Leases & Financing", percent: 26 },
      { topic: "Fair Housing, Valuation & Math", percent: 28 },
    ],
    stateSpecificQuestions: [
      {
        id: "ny-1",
        topic: "New York Agency Law",
        question: "Under New York Real Property Law § 443, when must a licensee present the New York State Agency Disclosure Form?",
        options: [
          "At the first substantive contact with a prospective buyer or seller",
          "Only after an offer is accepted",
          "Only on commercial leases",
          "Within 48 hours of closing",
        ],
        correctIndex: 0,
        explanation:
          "NY RPL § 443 requires residential real estate licensees to provide the Agency Disclosure Form at the first substantive contact with a consumer.",
        reference: "NY Real Property Law § 443",
      },
      {
        id: "ny-2",
        topic: "New York Co-ops vs Condos",
        question: "What does a buyer actually receive when purchasing a cooperative (co-op) apartment in New York?",
        options: [
          "A fee simple deed to the unit",
          "Shares of stock in the cooperative corporation and a proprietary lease",
          "A life estate deed",
          "A land trust certificate",
        ],
        correctIndex: 1,
        explanation:
          "A co-op is personal property: buyers purchase shares in the corporation that owns the building and receive a proprietary lease granting occupancy rights.",
        reference: "NY Real Estate Practice — Cooperatives",
      },
    ],
    faq: [
      {
        q: "What is the passing score on the New York real estate exam?",
        a: "New York's salesperson exam has 75 multiple-choice questions, a 90-minute time limit, and requires 70% to pass.",
      },
    ],
  },
  {
    slug: "georgia-practice-test",
    stateCode: "GA",
    stateName: "Georgia",
    agency: "Georgia Real Estate Commission (GREC)",
    testingVendor: "PSI",
    officialQuestions: 152,
    timeLimitLabel: "4 hours",
    timeLimitMinutes: 240,
    passingScore: "72% overall",
    examFee: "$119 (PSI)",
    reviewedDate: "December 2026",
    seoTitle: "Free Georgia Real Estate Exam Practice Test (2026 GREC / PSI)",
    seoDescription:
      "Practice for the Georgia GREC real estate exam free online with BRRETA brokerage rules, security deeds, and national real estate math explanations.",
    keywords: ["georgia real estate exam practice test", "grec practice test", "psi georgia real estate exam"],
    topicWeights: [
      { topic: "National Real Estate Principles (100 Qs)", percent: 66 },
      { topic: "Georgia BRRETA & GREC License Law (52 Qs)", percent: 34 },
    ],
    stateSpecificQuestions: [
      {
        id: "ga-1",
        topic: "Georgia Agency (BRRETA)",
        question: "Under Georgia's BRRETA statute, what is the difference between a 'client' and a 'customer'?",
        options: [
          "They are legally identical",
          "A client has entered into a written brokerage engagement; a customer has not",
          "A customer always pays a higher commission",
          "Only sellers can be clients",
        ],
        correctIndex: 1,
        explanation:
          "Under Georgia's Brokerage Relationships in Real Estate Transactions Act (BRRETA), a client has a written brokerage engagement with the broker, whereas a customer receives only ministerial acts.",
        reference: "O.C.G.A. § 10-6A-3 (BRRETA)",
      },
      {
        id: "ga-2",
        topic: "Georgia Financing",
        question: "Which security instrument is most commonly used in Georgia real estate financing, transferring legal title to the lender until the debt is repaid?",
        options: ["Land contract", "Security deed (deed to secure debt)", "Quitclaim deed", "Sheriff's deed"],
        correctIndex: 1,
        explanation:
          "Georgia is a title-theory state that primarily uses a Security Deed (Deed to Secure Debt), allowing non-judicial foreclosure under a power-of-sale clause.",
        reference: "Georgia Real Estate Finance — Security Deeds",
      },
    ],
    faq: [
      {
        q: "How many questions are on the Georgia PSI real estate exam?",
        a: "Georgia's exam includes 100 national questions and 52 Georgia state-specific questions (152 total) over 4 hours.",
      },
    ],
  },
  {
    slug: "north-carolina-practice-test",
    stateCode: "NC",
    stateName: "North Carolina",
    agency: "North Carolina Real Estate Commission (NCREC)",
    testingVendor: "Pearson VUE",
    officialQuestions: 120,
    timeLimitLabel: "3.5 hours",
    timeLimitMinutes: 210,
    passingScore: "75% National & 75% State",
    examFee: "$55 (Pearson VUE)",
    reviewedDate: "December 2026",
    seoTitle: "Free North Carolina Real Estate Exam Practice Test (2026 NCREC)",
    seoDescription:
      "Free North Carolina provisional broker practice exam aligned to NCREC rules: Working With Real Estate Agents disclosure, due diligence fees, and national principles.",
    keywords: ["north carolina real estate exam practice test", "ncrec practice exam", "nc broker exam free"],
    topicWeights: [
      { topic: "National Broker Principles (80 Qs)", percent: 67 },
      { topic: "NC License Law, Due Diligence & Agency (40 Qs)", percent: 33 },
    ],
    stateSpecificQuestions: [
      {
        id: "nc-1",
        topic: "North Carolina Contracts",
        question: "In a standard North Carolina Offer to Purchase and Contract, to whom is the Due Diligence Fee paid directly?",
        options: [
          "Held in the listing broker's trust account",
          "Paid directly to the seller and generally non-refundable if the buyer terminates",
          "Paid to NCREC",
          "Held by the county clerk",
        ],
        correctIndex: 1,
        explanation:
          "Unlike earnest money (held in escrow), the North Carolina Due Diligence Fee is paid directly to the seller as compensation for taking the property off the market during the due diligence period.",
        reference: "NCBA/NCR Form 2-T & NCREC Guidelines",
      },
    ],
    faq: [
      {
        q: "Does North Carolina have a salesperson license?",
        a: "No. North Carolina is an all-broker state—new licensees start as Provisional Brokers after passing both sections of the NCREC exam.",
      },
    ],
  },
  {
    slug: "illinois-practice-test",
    stateCode: "IL",
    stateName: "Illinois",
    agency: "Illinois IDFPR",
    testingVendor: "PSI",
    officialQuestions: 140,
    timeLimitLabel: "4 hours",
    timeLimitMinutes: 240,
    passingScore: "75% National & 75% State",
    examFee: "$58 (PSI)",
    reviewedDate: "December 2026",
    seoTitle: "Free Illinois Real Estate Exam Practice Test (2026 IDFPR / PSI)",
    seoDescription:
      "Practice for the Illinois Real Estate Broker Exam free with IDFPR Real Estate License Act rules, designated agency, and timed practice tests.",
    keywords: ["illinois real estate exam practice test", "idfpr real estate exam", "illinois broker practice test"],
    topicWeights: [
      { topic: "National Principles (100 Qs)", percent: 71 },
      { topic: "Illinois License Act of 2000 (40 Qs)", percent: 29 },
    ],
    stateSpecificQuestions: [
      {
        id: "il-1",
        topic: "Illinois Designated Agency",
        question: "Under the Illinois Real Estate License Act, what is the default agency relationship assumed when a broker works with a consumer?",
        options: [
          "No agency unless signed",
          "Designated agency (presumed agency unless disclosed otherwise in writing)",
          "Universal subagency",
          "Transaction brokerage only",
        ],
        correctIndex: 1,
        explanation:
          "Under 225 ILCS 454/15-10, an Illinois licensee is presumed to be the designated agent of the consumer with whom they are working unless there is a written agreement stating otherwise.",
        reference: "225 ILCS 454 (Illinois Real Estate License Act)",
      },
    ],
    faq: [
      {
        q: "What score is required to pass the Illinois broker exam?",
        a: "Candidates must score at least 75% on both the 100-question National portion and the 40-question Illinois State portion.",
      },
    ],
  },
  {
    slug: "pennsylvania-practice-test",
    stateCode: "PA",
    stateName: "Pennsylvania",
    agency: "Pennsylvania State Real Estate Commission (SREC)",
    testingVendor: "PSI",
    officialQuestions: 110,
    timeLimitLabel: "3 hours",
    timeLimitMinutes: 180,
    passingScore: "75% National & 75% State",
    examFee: "$49 (PSI)",
    reviewedDate: "December 2026",
    seoTitle: "Free Pennsylvania Real Estate Exam Practice Test (2026 PA SREC)",
    seoDescription:
      "Free Pennsylvania real estate salesperson exam practice with RELRA rules, Consumer Notice timing, and instant answer explanations.",
    keywords: ["pennsylvania real estate exam practice test", "pa srec practice test", "pa real estate license exam"],
    topicWeights: [
      { topic: "National Portion (80 Qs)", percent: 73 },
      { topic: "PA RELRA & SREC Regulations (30 Qs)", percent: 27 },
    ],
    stateSpecificQuestions: [
      {
        id: "pa-1",
        topic: "Pennsylvania RELRA",
        question: "Under Pennsylvania RELRA, when must a licensee provide the Consumer Notice?",
        options: [
          "At the initial interview before discussing financial qualifications or confidential motivation",
          "At the closing table",
          "Only when listing commercial buildings",
          "Within 7 days of an accepted offer",
        ],
        correctIndex: 0,
        explanation:
          "Pennsylvania's RELRA mandates presenting the Consumer Notice at the initial interview prior to obtaining confidential information from a consumer.",
        reference: "63 P.S. § 455.608 (PA RELRA)",
      },
    ],
    faq: [
      {
        q: "How many questions are on the Pennsylvania salesperson exam?",
        a: "The PA PSI exam has 80 national questions and 30 Pennsylvania state questions, requiring 75% on each portion.",
      },
    ],
  },
  {
    slug: "ohio-practice-test",
    stateCode: "OH",
    stateName: "Ohio",
    agency: "Ohio Division of Real Estate & Professional Licensing",
    testingVendor: "PSI",
    officialQuestions: 120,
    timeLimitLabel: "3 hours",
    timeLimitMinutes: 180,
    passingScore: "70% National & 70% State",
    examFee: "$63 (PSI)",
    reviewedDate: "December 2026",
    seoTitle: "Free Ohio Real Estate Exam Practice Test (2026 PSI Blueprint)",
    seoDescription:
      "Free Ohio real estate salesperson practice exam with Ohio Revised Code Chapter 4735 explanations, agency disclosure, and timed simulations.",
    keywords: ["ohio real estate exam practice test", "ohio psi real estate exam", "ohio salesperson practice test"],
    topicWeights: [
      { topic: "National Principles (80 Qs)", percent: 67 },
      { topic: "Ohio Revised Code Ch. 4735 (40 Qs)", percent: 33 },
    ],
    stateSpecificQuestions: [
      {
        id: "oh-1",
        topic: "Ohio Agency Law (ORC 4735)",
        question: "Which two agency disclosure forms are required in Ohio residential real estate transactions?",
        options: [
          "Consumer Guide to Agency Relationships & Agency Disclosure Statement",
          "IABS & TREC 20-17",
          "TDS & NHD",
          "FREC Notice & HUD-1",
        ],
        correctIndex: 0,
        explanation:
          "Ohio Revised Code § 4735.56 and § 4735.57 require both the Consumer Guide to Agency Relationships (at first contact) and the Agency Disclosure Statement (prior to preparing an offer).",
        reference: "ORC §§ 4735.56–4735.57",
      },
    ],
    faq: [
      {
        q: "What is the passing score for the Ohio real estate exam?",
        a: "Salesperson applicants must pass both the 80-question National section and 40-question State section with at least 70% on each.",
      },
    ],
  },
  {
    slug: "arizona-practice-test",
    stateCode: "AZ",
    stateName: "Arizona",
    agency: "Arizona Department of Real Estate (ADRE)",
    testingVendor: "Pearson VUE",
    officialQuestions: 180,
    timeLimitLabel: "5 hours",
    timeLimitMinutes: 300,
    passingScore: "75% (135/180)",
    examFee: "$75 (Pearson VUE)",
    reviewedDate: "December 2026",
    seoTitle: "Free Arizona Real Estate Exam Practice Test (2026 ADRE Blueprint)",
    seoDescription:
      "Prepare for the 180-question Arizona ADRE salesperson exam free online. Covers Arizona statutes, water rights, public reports, and national principles.",
    keywords: ["arizona real estate exam practice test", "adre practice exam", "arizona salesperson test"],
    topicWeights: [
      { topic: "Arizona Statutes & Commissioner's Rules", percent: 32 },
      { topic: "Contracts, Agency & Disclosures", percent: 28 },
      { topic: "Property Ownership, Water Rights & Subdivisions", percent: 20 },
      { topic: "Financing, Valuation & Math", percent: 20 },
    ],
    stateSpecificQuestions: [
      {
        id: "az-1",
        topic: "Arizona Subdivisions (Public Report)",
        question: "In Arizona, what is the minimum number of lots that legally defines a 'subdivision' requiring an ADRE Public Report before sale?",
        options: ["2 or more lots", "4 or more lots", "6 or more lots", "10 or more lots"],
        correctIndex: 2,
        explanation:
          "Under A.R.S. § 32-2101, dividing improved or unimproved land into 6 or more lots, parcels, or fractional interests constitutes a subdivision in Arizona.",
        reference: "A.R.S. § 32-2101(57)",
      },
    ],
    faq: [
      {
        q: "How many questions are on the Arizona real estate salesperson exam?",
        a: "Arizona's exam has 180 scored questions (plus up to 15 unscored pretest items), a 5-hour time limit, and requires 75% to pass.",
      },
    ],
  },
];

export const STATE_EXAM_MAP: Record<string, RealEstateStateExam> = Object.fromEntries(
  REAL_ESTATE_STATES.map((s) => [s.slug, s])
);

// Public-domain USCIS Civics Questions (2025/2026 128-question blueprint & 65/20 exemption)
export const USCIS_CIVICS_QUESTIONS: QuizQuestion[] = [
  {
    id: "civ-1",
    topic: "Principles of American Government",
    question: "What is the supreme law of the land?",
    options: [
      "The Declaration of Independence",
      "The U.S. Constitution",
      "The Federalist Papers",
      "The Bill of Rights alone",
    ],
    correctIndex: 1,
    explanation:
      "The U.S. Constitution is the supreme law of the United States. It sets up the government, defines it, and protects basic rights of Americans.",
    reference: "Official USCIS Civics Test (Public Domain)",
  },
  {
    id: "civ-2",
    topic: "Principles of American Government",
    question: "What do we call the first ten amendments to the Constitution?",
    options: [
      "The Articles of Confederation",
      "The Bill of Rights",
      "The Preamble",
      "The Federal Statutes",
    ],
    correctIndex: 1,
    explanation:
      "The first ten amendments to the U.S. Constitution are called the Bill of Rights, ratified in 1791 to guarantee fundamental liberties.",
    reference: "Official USCIS Civics Test — 65/20 Eligible",
  },
  {
    id: "civ-3",
    topic: "System of Government",
    question: "How many U.S. Senators are there?",
    options: ["50", "100", "435", "538"],
    correctIndex: 1,
    explanation:
      "There are 100 U.S. Senators—two elected from each of the 50 states regardless of population.",
    reference: "U.S. Constitution, Art. I, § 3 / USCIS Civics",
  },
  {
    id: "civ-4",
    topic: "System of Government",
    question: "We elect a U.S. Representative for how many years?",
    options: ["2 years", "4 years", "6 years", "8 years"],
    correctIndex: 0,
    explanation:
      "Members of the U.S. House of Representatives serve 2-year terms; Senators serve 6-year terms; the President serves 4-year terms.",
    reference: "Official USCIS Civics Test",
  },
  {
    id: "civ-5",
    topic: "System of Government",
    question: "Who vetoes bills?",
    options: ["The Speaker of the House", "The Chief Justice", "The President", "The Senate Majority Leader"],
    correctIndex: 2,
    explanation:
      "The President has the constitutional power to sign bills into law or veto bills passed by Congress.",
    reference: "U.S. Constitution, Art. I, § 7 / USCIS Civics",
  },
  {
    id: "civ-6",
    topic: "Rights & Responsibilities",
    question: "When is the last day you can typically send in federal income tax forms?",
    options: ["January 15", "March 31", "April 15", "July 4"],
    correctIndex: 2,
    explanation:
      "April 15 is the standard annual deadline to file federal income tax returns with the IRS.",
    reference: "Official USCIS Civics Test — 65/20 Eligible",
  },
  {
    id: "civ-7",
    topic: "American History",
    question: "Who wrote the Declaration of Independence?",
    options: ["George Washington", "Thomas Jefferson", "John Adams", "Benjamin Franklin"],
    correctIndex: 1,
    explanation:
      "Thomas Jefferson was the principal author of the Declaration of Independence, adopted on July 4, 1776.",
    reference: "Official USCIS Civics Test — 65/20 Eligible",
  },
  {
    id: "civ-8",
    topic: "American History",
    question: "What did the Emancipation Proclamation do?",
    options: [
      "Ended World War I",
      "Freed enslaved people in the Confederate states",
      "Gave women the right to vote",
      "Created the Supreme Court",
    ],
    correctIndex: 1,
    explanation:
      "Issued by President Abraham Lincoln in 1863, the Emancipation Proclamation declared enslaved people in the Confederate states to be free.",
    reference: "Official USCIS Civics Test",
  },
  {
    id: "civ-9",
    topic: "American History",
    question: "Which amendment to the Constitution gave women the right to vote?",
    options: ["13th Amendment", "15th Amendment", "19th Amendment", "26th Amendment"],
    correctIndex: 2,
    explanation:
      "Ratified in 1920, the 19th Amendment prohibits denying the right to vote on the basis of sex.",
    reference: "U.S. Constitution, 19th Amendment / USCIS Civics",
  },
  {
    id: "civ-10",
    topic: "Integrated Civics",
    question: "Why does the U.S. flag have 13 stripes?",
    options: [
      "For the 13 original colonies",
      "For the 13 constitutional amendments",
      "For the 13 Founding Fathers",
      "For the 13 branches of government",
    ],
    correctIndex: 0,
    explanation:
      "The 13 stripes represent the 13 original colonies; the 50 stars represent the 50 states.",
    reference: "Official USCIS Civics Test — 65/20 Eligible",
  },
  {
    id: "civ-11",
    topic: "2025/2026 Test Rule",
    question: "For applicants filing Form N-400 on or after October 20, 2025 under the 2025 Civics Test, how many questions must you answer correctly out of 20 to pass?",
    options: ["6 out of 10", "10 out of 20", "12 out of 20", "15 out of 20"],
    correctIndex: 2,
    explanation:
      "Under the 2025 USCIS Civics Test (128-question bank), officers ask up to 20 questions and applicants must answer at least 12 correctly (60%) to pass.",
    reference: "USCIS 2025 Naturalization Civics Test Policy",
  },
  {
    id: "civ-12",
    topic: "System of Government",
    question: "What stops one branch of government from becoming too powerful?",
    options: [
      "Checks and balances / separation of powers",
      "The Electoral College",
      "State governors",
      "Political parties",
    ],
    correctIndex: 0,
    explanation:
      "Checks and balances and separation of powers divide authority across the Legislative, Executive, and Judicial branches.",
    reference: "Official USCIS Civics Test — 65/20 Eligible",
  },
];

export const USCIS_65_20_QUESTIONS = USCIS_CIVICS_QUESTIONS.filter((q) =>
  q.reference.includes("65/20") || ["civ-1", "civ-3", "civ-5"].includes(q.id)
);

import type { QuizQuestion } from "./stateQuestions";

// 48 Original Washington State-Law Real Estate Questions
// Aligned to WA DOL / PSI Real Estate Broker State Examination Content Areas (30 scored items)
// Covers all 4 Washington State content domains:
//   I.   Statutes & Rules Governing Licensee Activity (20 Qs — ~43% weight)
//   II.  Licensing Requirements (12 Qs — ~27% weight)
//   III. General Rules (8 Qs — ~15% weight)
//   IV.  Brokerage Relationships & Agency (8 Qs — ~15% weight)
export const WA_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN I: Statutes & Rules Governing Licensee Activity (20 Qs)
  // =========================================================================
  {
    id: "wa-1",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A Washington broker receives a buyer's $5,000 earnest money check on Friday afternoon with no written instruction to hold the check until mutual acceptance. By when must the funds be deposited into the firm's real estate trust bank account?",
    options: [
      "Not later than the next banking day following receipt (Monday, excluding legal holidays)",
      "Within 2 business days after mutual acceptance",
      "Within 3 business days after the buyer signs the purchase agreement",
      "Within 5 calendar days of receipt",
    ],
    correctIndex: 0,
    explanation:
      "Under WAC 308-124E-105, earnest money and trust funds must be deposited in the firm's real estate trust bank account not later than the next banking day following receipt (excluding Saturdays, Sundays, and legal holidays) unless a written agreement authorizes holding a check.",
    statuteRef: "WAC 308-124E-105",
  },
  {
    id: "wa-2",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A buyer hands a Washington broker $3,000 in cash as earnest money and asks the broker in writing to hold the cash in the office safe until the seller accepts the offer next week. What must the broker do?",
    options: [
      "Hold the cash in the locked office safe because the buyer gave written instructions",
      "Deposit the cash into the firm's trust bank account not later than the next banking day—cash has no delayed-deposit exception",
      "Convert the cash to a personal check and hold it for up to 5 business days",
      "Deliver the cash directly to the seller's listing broker to hold until closing",
    ],
    correctIndex: 1,
    explanation:
      "While a purchase agreement may allow holding a non-cash check or promissory note pending mutual acceptance, WAC 308-124E-105 does not allow delayed deposit of cash—cash trust funds must be deposited by the next banking day following receipt.",
    statuteRef: "WAC 308-124E-105",
  },
  {
    id: "wa-3",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A Washington real estate firm holds a $7,500 residential earnest money deposit. Which type of trust account is required under RCW 18.85.285 and WAC 308-124E-110, and where does the interest go?",
    options: [
      "A non-interest-bearing operating account; no interest is generated",
      "A separate individual trust account with interest paid to the buyer",
      "A pooled interest-bearing housing trust fund account, with net interest remitted to the Washington State Treasurer / Department of Commerce",
      "An interest-bearing brokerage account with interest retained by the designated broker",
    ],
    correctIndex: 2,
    explanation:
      "Under RCW 18.85.285 and WAC 308-124E-110, sales trust funds of $10,000 or less must be deposited in a pooled interest-bearing trust account (housing trust fund account), whose net interest is remitted to the state after reasonable bank service fees.",
    statuteRef: "RCW 18.85.285; WAC 308-124E-110",
  },
  {
    id: "wa-4",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A buyer deposits $25,000 in earnest money with a Washington real estate firm. What must the firm provide regarding interest on this deposit?",
    options: [
      "Automatic placement into the pooled housing trust fund with no buyer option",
      "Mandatory transfer of the funds to the Washington Department of Licensing",
      "A verbal notice that the firm will keep the interest to offset escrow costs",
      "A written disclosure giving the depositing party the option to place the funds in a separate interest-bearing trust account (with interest to the party) or in the pooled account if all parties agree in writing",
    ],
    correctIndex: 3,
    explanation:
      "For trust funds exceeding $10,000, RCW 18.85.285 and WAC 308-124E-110 require written disclosure allowing the depositing party to choose an individual interest-bearing account (interest paid to the party) rather than the pooled housing trust fund account.",
    statuteRef: "RCW 18.85.285; WAC 308-124E-110",
  },
  {
    id: "wa-5",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "How frequently must a Washington real estate firm reconcile its trust account bank statement, check register, and individual client ledger balances (three-way reconciliation)?",
    options: [
      "Monthly",
      "Weekly",
      "Quarterly",
      "Annually before license renewal",
    ],
    correctIndex: 0,
    explanation:
      "Washington trust account rules (WAC 308-124E) require a monthly three-way reconciliation comparing the bank statement, check register/journal, and the sum of all individual client ledger balances.",
    statuteRef: "WAC 308-124E-105",
  },
  {
    id: "wa-6",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "Under WAC 308-124C-140, within how many days of mutual acceptance must an affiliated Washington broker deliver transaction documents and brokerage service contracts to the designated or delegated managing broker?",
    options: [
      "Next banking day",
      "2 business days",
      "5 business days",
      "10 calendar days",
    ],
    correctIndex: 1,
    explanation:
      "WAC 308-124C-140 requires brokers to deliver transaction documents and brokerage service agreements to the designated broker (or delegated managing broker) within 2 business days of mutual acceptance. Do not confuse this with the 1-banking-day deposit rule.",
    statuteRef: "WAC 308-124C-140",
  },
  {
    id: "wa-7",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A Washington broker has been licensed for 14 months and submits a newly signed residential purchase and sale agreement. Within how many business days must the managing or designated broker complete the mandatory supervisory review?",
    options: [
      "2 business days",
      "3 business days",
      "5 business days",
      "10 business days",
    ],
    correctIndex: 2,
    explanation:
      "Under WAC 308-124C-125, transactions involving brokers licensed for less than 2 years require heightened supervision, including review of transaction documents by the designated or delegated managing broker within 5 business days.",
    statuteRef: "WAC 308-124C-125",
  },
  {
    id: "wa-8",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "How long must a Washington real estate firm retain transaction folders, brokerage service agreements, earnest money records, and trust account reconciliations for Department of Licensing inspection?",
    options: [
      "1 year",
      "2 years",
      "5 years",
      "3 years",
    ],
    correctIndex: 3,
    explanation:
      "Under WAC 308-124C-110, all required real estate brokerage transaction records and trust account books must be retained and made available for WA DOL inspection for a minimum of 3 years.",
    statuteRef: "WAC 308-124C-110",
  },
  {
    id: "wa-9",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "In a standard non-exempt Washington 1–4 unit residential sale, by when must the seller deliver the completed Seller Disclosure Statement (Form 17) unless the parties agree otherwise in writing?",
    options: [
      "Not later than 5 business days after mutual acceptance",
      "Within 2 business days after mutual acceptance",
      "At least 10 calendar days before closing",
      "Only if the buyer submits a written request after the home inspection",
    ],
    correctIndex: 0,
    explanation:
      "Under RCW 64.06.030, unless waived by the buyer or otherwise agreed in writing, the seller must deliver the completed, signed, and dated Seller Disclosure Statement (Form 17) not later than 5 business days after mutual acceptance.",
    statuteRef: "RCW 64.06.030",
  },
  {
    id: "wa-10",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A Washington homebuyer receives the seller's Form 17 disclosure statement on Tuesday and discovers a disclosed septic issue. Unless otherwise agreed in writing, how long does the buyer have to rescind the contract and recover earnest money?",
    options: [
      "24 hours from receipt, orally or in writing",
      "3 business days from delivery by delivering a separately signed written notice of rescission",
      "5 business days from delivery, with silence treated as automatic cancellation",
      "7 calendar days from receipt, provided the buyer pays a cancellation fee",
    ],
    correctIndex: 1,
    explanation:
      "Under RCW 64.06.030, the buyer has 3 business days from delivery of Form 17 to rescind by delivering a separately signed written rescission notice. If the buyer stays silent past 3 business days, Form 17 is deemed approved and accepted.",
    statuteRef: "RCW 64.06.030",
  },
  {
    id: "wa-11",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A Washington homeowner lists an older house 'as-is' and tells the listing broker they do not want to complete Form 17. Which statement is legally accurate under RCW 64.06?",
    options: [
      "Selling a home 'as-is' automatically exempts the seller from providing Form 17",
      "The listing broker may fill out and sign Form 17 on the seller's behalf",
      "Selling 'as-is' does NOT waive the seller's statutory duty to deliver Form 17 unless the transaction qualifies for a statutory exemption or the buyer expressly waives receipt",
      "Form 17 is optional whenever the buyer conducts a professional home inspection",
    ],
    correctIndex: 2,
    explanation:
      "Under RCW 64.06, an 'as-is' clause does not eliminate the seller's obligation to deliver Form 17. Furthermore, Form 17 is solely the seller's disclosure based on actual knowledge—never filled out by the broker.",
    statuteRef: "RCW 64.06.020; RCW 64.06.030",
  },
  {
    id: "wa-12",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "Which statement accurately describes the legal effect of a seller's answers on Washington's Form 17 Seller Disclosure Statement?",
    options: [
      "Form 17 constitutes a 1-year statutory warranty of the property's physical condition",
      "Form 17 makes the listing broker strictly liable for unknown structural defects",
      "Form 17 legally replaces the need for a buyer's independent home inspection",
      "Form 17 reflects only the seller's actual knowledge at the time of signing, is not a warranty, and does not obligate the seller to inspect for hidden defects",
    ],
    correctIndex: 3,
    explanation:
      "RCW 64.06.020 expressly states that Form 17 disclosures are made solely on the seller's actual knowledge, are not warranties of any kind, and are not a substitute for independent inspections or expert advice.",
    statuteRef: "RCW 64.06.020",
  },
  {
    id: "wa-13",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "Which real property transfer in Washington uses Form 17C rather than the standard improved residential Form 17?",
    options: [
      "Unimproved residential real property (vacant residential land)",
      "A 4-unit residential apartment building",
      "A multi-tenant commercial retail plaza",
      "A foreclosure transfer by a deed of trust trustee",
    ],
    correctIndex: 0,
    explanation:
      "RCW Chapter 64.06 provides separate statutory disclosure forms: Form 17 for improved residential property (1–4 units), Form 17C for unimproved residential land, and a commercial seller disclosure form for commercial real estate.",
    statuteRef: "RCW 64.06.015; RCW 64.06.020",
  },
  {
    id: "wa-14",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A Washington broker places a social media advertisement for a listing using only the broker's personal team name and phone number, omitting the licensed firm's name. Under WAC 308-124C, this advertisement is:",
    options: [
      "Permissible as long as the broker's license number appears in the profile bio",
      "A violation because all real estate advertising must clearly include the firm's licensed name (or assumed name registered with WA DOL)",
      "Permissible for social media posts if the firm's name is on the yard sign",
      "Permissible if the seller gives written consent",
    ],
    correctIndex: 1,
    explanation:
      "Washington advertising rules (RCW 18.85.361; WAC 308-124C) prohibit blind ads: every advertisement—including digital and social media posts—must clearly display the real estate firm's licensed name or DOL-registered assumed name.",
    statuteRef: "RCW 18.85.361; WAC 308-124C-105",
  },
  {
    id: "wa-15",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "Under RCW 18.85.361, which of the following actions is grounds for disciplinary action by the Washington Department of Licensing Director?",
    options: [
      "Advising a buyer to consult a real estate attorney regarding title exceptions",
      "Depositing a buyer's check on the next banking day",
      "Commingling personal or firm operating funds with client earnest money in the trust account",
      "Sharing a commission between two licensed Washington real estate firms",
    ],
    correctIndex: 2,
    explanation:
      "RCW 18.85.361 explicitly lists commingling or failing to properly account for trust funds as a serious disciplinary violation subject to license suspension, revocation, or monetary fines.",
    statuteRef: "RCW 18.85.361",
  },
  {
    id: "wa-16",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A Washington broker leaves Firm A to join Firm B. What happens to the active listing agreements that the broker signed while affiliated with Firm A?",
    options: [
      "The listings automatically transfer with the broker to Firm B",
      "The broker may take the listings to Firm B if the MLS updates the agent ID",
      "The listings automatically terminate upon the broker's license transfer",
      "The listings remain the property of Firm A because brokerage service agreements are between the client and the real estate firm, not the individual broker",
    ],
    correctIndex: 3,
    explanation:
      "Under RCW 18.85 and RCW 18.86, brokerage service agreements belong to the real estate firm. A departing broker cannot take active listings to a new firm unless the original firm's designated broker agrees in writing to release them.",
    statuteRef: "RCW 18.85.101; RCW 18.86.020",
  },
  {
    id: "wa-17",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "An unlicensed assistant at a Washington brokerage is asked to help during a busy weekend. Which task is the unlicensed assistant legally permitted to perform?",
    options: [
      "Prepare and distribute marketing flyers approved by the broker and schedule inspection appointments",
      "Negotiate a minor repair addendum over the phone with the buyer's broker",
      "Host an open house alone and explain financing options to visitors",
      "Calculate and quote a buyer's closing costs and commission rebate terms",
    ],
    correctIndex: 0,
    explanation:
      "Under RCW 18.85.101, unlicensed assistants may perform clerical and administrative support (such as scheduling appointments or preparing broker-approved flyers) but may never solicit clients, negotiate terms, or give real estate advice.",
    statuteRef: "RCW 18.85.101",
  },
  {
    id: "wa-18",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "A Washington broker receives a written offer that is $40,000 below the seller's asking price. The seller previously mentioned verbally that they would 'never take a lowball offer.' What must the broker do under RCW 18.86.030?",
    options: [
      "Reject the offer immediately to save the seller's time",
      "Present the written offer to the seller in a timely manner unless the seller has expressly waived presentation in writing",
      "Hold the offer for 5 business days to see if a higher offer arrives",
      "Counter the offer at asking price on the seller's behalf",
    ],
    correctIndex: 1,
    explanation:
      "RCW 18.86.030(1)(c) requires a broker to present all written offers, written notices, and other written communications to and from either party in a timely manner—a duty that cannot be casually ignored based on an informal verbal remark.",
    statuteRef: "RCW 18.86.030",
  },
  {
    id: "wa-19",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "Who may legally pay a real estate sales commission directly to an affiliated Washington broker after a transaction closes?",
    options: [
      "The closing escrow company directly, if the designated broker is out of town",
      "The buyer or seller directly at the closing table",
      "Only the real estate firm with which the broker is licensed (or through which the broker was licensed when earned)",
      "Any cooperating Washington brokerage firm involved in the transaction",
    ],
    correctIndex: 2,
    explanation:
      "Under RCW 18.85.101 and RCW 18.85.361, an affiliated broker may accept real estate compensation only through their licensed real estate firm—never directly from a client, escrow agent, or another brokerage.",
    statuteRef: "RCW 18.85.101; RCW 18.85.361",
  },
  {
    id: "wa-20",
    topic: "Licensee Activity & Trust Accounts",
    question:
      "If a Washington broker knows of a material defect in a home's foundation that is hidden behind finished basement paneling and not readily ascertainable to a buyer, what is the broker's statutory duty?",
    options: [
      "Keep the defect confidential if representing the seller",
      "Disclose only if the defect exceeds $10,000 in estimated repair costs",
      "Wait until the buyer's inspector asks about the foundation",
      "Disclose the existing material fact to all parties because disclosure of known, non-apparent material facts is a non-waivable statutory duty",
    ],
    correctIndex: 3,
    explanation:
      "Under RCW 18.86.030(1)(d), every broker owes a mandatory, non-waivable duty to all parties to disclose all existing material facts known by the broker and not apparent or readily ascertainable to a party.",
    statuteRef: "RCW 18.86.030",
  },

  // =========================================================================
  // DOMAIN II: Licensing Requirements (12 Qs)
  // =========================================================================
  {
    id: "wa-21",
    topic: "Licensing Requirements",
    question:
      "What is the official title of the entry-level real estate license in Washington State, and what pre-licensing education is required?",
    options: [
      "Broker; 90 hours of approved courses (60h Real Estate Fundamentals + 30h Real Estate Practices)",
      "Salesperson; 60 hours of approved courses",
      "Associate Broker; 120 hours of approved courses",
      "Provisional Broker; 75 hours of approved courses",
    ],
    correctIndex: 0,
    explanation:
      "Washington does not issue a 'salesperson' license. The entry-level license is a Real Estate Broker license, requiring 90 hours of WA DOL-approved education: 60 hours of Real Estate Fundamentals and 30 hours of Real Estate Practices.",
    statuteRef: "RCW 18.85.101; WA DOL",
  },
  {
    id: "wa-22",
    topic: "Licensing Requirements",
    question:
      "A Washington Broker exam candidate passes the National portion on January 10 with a scaled score of 74 but fails the Washington State portion with a 66. Under WAC 308-124A-760, what happens if the candidate does not pass the State portion by July 10?",
    options: [
      "The candidate can apply for a 90-day extension from PSI",
      "The passing National score expires after 6 months, and the candidate must retake BOTH the National and State portions and pay the exam fee again",
      "The National score stays valid for 1 full year as long as the candidate retakes State once",
      "The candidate only loses the State exam fee while keeping the National pass indefinitely",
    ],
    correctIndex: 1,
    explanation:
      "Under WAC 308-124A-760 and WA DOL rules, passing one portion stays valid for exactly 6 months (no extensions). If you do not pass the remaining portion within 6 months, both scores expire and you must retake the entire exam.",
    statuteRef: "WAC 308-124A-760; WA DOL",
  },
  {
    id: "wa-23",
    topic: "Licensing Requirements",
    question:
      "What minimum passing score is required on the Washington PSI Real Estate Broker exam versus the Managing Broker exam under WAC 308-124A-760?",
    options: [
      "70% combined average for Broker; 75% combined average for Managing Broker",
      "Scaled score of 75 on National and 70 on State for both license levels",
      "Scaled score of 70 on EACH portion separately for Broker; scaled score of 75 on EACH portion for Managing Broker",
      "Raw score of 70% on National and 80% on State for Broker",
    ],
    correctIndex: 2,
    explanation:
      "WAC 308-124A-760 requires a minimum scaled score of 70 independently on both the National and State portions for a Broker license (and 75 on each portion for Managing Broker). A high score on one portion cannot offset a failing score on the other.",
    statuteRef: "WAC 308-124A-760",
  },
  {
    id: "wa-24",
    topic: "Licensing Requirements",
    question:
      "After completing the 90-hour pre-licensing education in Washington, how long is a candidate's exam eligibility valid, and how long after passing both exam portions do they have to apply for their license?",
    options: [
      "1 year to take the exam; 6 months to apply for the license",
      "6 months from course completion; 1 year to apply",
      "3 years from course completion; 2 years to apply",
      "2 years from course completion to pass the exam; 1 year after passing both portions to submit the license application",
    ],
    correctIndex: 3,
    explanation:
      "Per WA DOL rules, pre-licensing course completion remains valid for 2 years for exam approval, and once both exam portions are passed, exam results remain valid for 1 year to submit the license application.",
    statuteRef: "WA DOL; WAC 308-124A",
  },
  {
    id: "wa-25",
    topic: "Licensing Requirements",
    question:
      "A newly licensed Washington Real Estate Broker is approaching their first 2-year license renewal. How many hours of continuing education (CE) are required for the FIRST renewal versus SUBSEQUENT renewals?",
    options: [
      "90 hours for first renewal; 30 hours for each subsequent 2-year renewal",
      "30 hours for first renewal; 30 hours for subsequent renewals",
      "60 hours for first renewal; 15 hours for subsequent renewals",
      "45 hours for first renewal; 30 hours for subsequent renewals",
    ],
    correctIndex: 0,
    explanation:
      "Under WAC 308-124A-785 and RCW 18.85.211, Washington brokers renew every 2 years and must complete 90 hours of CE for their first active renewal (including Advanced Practices, Real Estate Law, Core, and electives), dropping to 30 hours for each subsequent renewal.",
    statuteRef: "WAC 308-124A-785; RCW 18.85.211",
  },
  {
    id: "wa-26",
    topic: "Licensing Requirements",
    question:
      "When should a Washington Broker exam applicant complete fingerprint background screening (IdentoGo) under WA DOL procedures?",
    options: [
      "Before enrolling in the 90-hour pre-licensing course",
      "After passing the real estate exam (results typically transmit to WA DOL in up to 14 business days)",
      "Only after completing the first 2-year license renewal",
      "At the PSI testing center immediately before starting the State portion",
    ],
    correctIndex: 1,
    explanation:
      "WA DOL instructs applicants to pass the exam first and then complete fingerprint background checks (via IdentoGo in-state; transmission to DOL can take up to about 14 business days) before license issuance.",
    statuteRef: "WA DOL; RCW 18.85.171",
  },
  {
    id: "wa-27",
    topic: "Licensing Requirements",
    question:
      "An active real estate licensee in good standing in Oregon for the past 3 years wants to obtain a Washington Broker license by reciprocity. Which exam requirement applies?",
    options: [
      "No exam is required because Washington grants full automatic reciprocity",
      "Both the 100-question National portion and 30-question State portion must be retaken",
      "Only the Washington State portion is required (with an official license history showing active good standing within the past 6 months), and it must be passed within 6 months of approval",
      "Only a 30-hour Washington law course is required with no PSI exam",
    ],
    correctIndex: 2,
    explanation:
      "Under WA DOL reciprocity rules, applicants who held an active license in good standing in another state within the past 6 months submit an official License History and take only the Washington State exam portion within 6 months of approval.",
    statuteRef: "WA DOL Reciprocity; WAC 308-124A",
  },
  {
    id: "wa-28",
    topic: "Licensing Requirements",
    question:
      "What are the official WA DOL fees for taking (or retaking) the Washington Real Estate Broker exam and for initial Broker license issuance?",
    options: [
      "$75 exam fee and $150 initial license fee",
      "$250 combined exam and license fee",
      "$110 exam fee and $200 initial license fee",
      "$210 exam/retake fee and $233 initial Broker license fee (which includes the mandatory $20 research fee)",
    ],
    correctIndex: 3,
    explanation:
      "Per the official WA DOL real estate fee schedule, the Broker examination (and retake) fee is $210 per attempt, and initial Broker license issuance (as well as on-time renewal) is $233, which includes a mandatory $20 research fee.",
    statuteRef: "WA DOL Fee Schedule; WAC 308-124A-775",
  },
  {
    id: "wa-29",
    topic: "Licensing Requirements",
    question:
      "What identification must a candidate bring to a PSI testing center for the Washington Real Estate Broker exam?",
    options: [
      "Two unexpired forms of valid identification—both displaying the candidate's name and signature, with at least one containing a recent photograph",
      "One unexpired government photo ID only",
      "A photocopy of a driver's license and a utility bill",
      "A pre-licensing school certificate and one credit card without signature",
    ],
    correctIndex: 0,
    explanation:
      "WA DOL and PSI require 2 unexpired forms of valid ID on exam day: both must include your name and signature, and at least one must include a recent photograph matching your exam registration name.",
    statuteRef: "WA DOL; PSI Exam Rules",
  },
  {
    id: "wa-30",
    topic: "Licensing Requirements",
    question:
      "Which of the following describes a key distinction between a Washington Real Estate Broker and a Managing Broker?",
    options: [
      "A Broker may operate an independent brokerage firm immediately upon licensure without supervision",
      "A Broker must practice under the supervision of a Managing Broker / Designated Broker, whereas a Managing Broker may supervise other brokers and manage a firm",
      "A Managing Broker does not need continuing education after 5 years",
      "Only a Managing Broker may show residential properties to buyers",
    ],
    correctIndex: 1,
    explanation:
      "Under RCW 18.85.101, an entry-level Broker must affiliate with a licensed firm and work under a Managing Broker's supervision. A Managing Broker license authorizes supervisory and firm management responsibilities (and requires a 75 scaled score on the Managing Broker exam).",
    statuteRef: "RCW 18.85.101; WAC 308-124A-760",
  },
  {
    id: "wa-31",
    topic: "Licensing Requirements",
    question:
      "A Washington Real Estate Broker fails to renew their license by the expiration date. How does the late renewal fee compare to the on-time $233 renewal fee?",
    options: [
      "There is no late fee during the first 6 months",
      "Late renewal automatically requires retaking the 90-hour pre-licensing course",
      "Late renewal costs $273 (an additional $40 late penalty), and restoring a cancelled license carries a $100 reinstatement fee plus renewal fee",
      "Late renewal doubles the fee to $466",
    ],
    correctIndex: 2,
    explanation:
      "Per the WA DOL real estate fee schedule, on-time Broker renewal is $233, late renewal is $273, and license reinstatement is $100 in addition to the renewal fee.",
    statuteRef: "WA DOL Fee Schedule",
  },
  {
    id: "wa-32",
    topic: "Licensing Requirements",
    question:
      "A candidate buys the $29.99 'Washington Real Estate Broker Practice Test' from the PSI Online Store expecting to drill RCW 18.86 and WA trust account deadlines. What is the critical limitation of that store product?",
    options: [
      "It covers only Managing Broker questions and no entry-level Broker topics",
      "It is valid only for candidates taking the exam by reciprocity",
      "It expires after a single 60-minute attempt",
      "It covers ONLY the National Salesperson/Broker portion and does NOT include the 30-question Washington State-law portion",
    ],
    correctIndex: 3,
    explanation:
      "The PSI Online Store's Washington Real Estate Broker Practice Test explicitly covers only the National portion (general real estate principles) and contains zero Washington State-law questions—a frequent trap reported by WA exam candidates.",
    statuteRef: "PSI Online Store / WA DOL Blueprint",
  },

  // =========================================================================
  // DOMAIN III: General Rules (REET, Community Property, Supervision) (8 Qs)
  // =========================================================================
  {
    id: "wa-33",
    topic: "General Rules & WA REET",
    question:
      "Under Washington's graduated Real Estate Excise Tax (REET, RCW 82.45.060), how is the state REET calculated on a standard residential home sale of $800,000?",
    options: [
      "It is tiered (marginal): 1.10% applies to the portion up to the first bracket threshold ($525,000 through Dec 31, 2026; $551,000 starting Jan 1, 2027), and 1.28% applies only to the portion above that threshold",
      "A flat 1.28% is applied to the entire $800,000 sale price",
      "It is calculated at 7% on the seller's net capital gain only",
      "The buyer is statutorily required to pay the entire state REET",
    ],
    correctIndex: 0,
    explanation:
      "Washington state REET is a graduated (tiered/marginal) tax on the full selling price, not a cliff rate on the entire price, and is customarily/statutorily the seller's obligation. Under RCW 82.45.060, each dollar is taxed only at the rate of the bracket it falls into.",
    statuteRef: "RCW 82.45.060; WA DOR",
  },
  {
    id: "wa-34",
    topic: "General Rules & WA REET",
    question:
      "Effective January 1, 2027, WA Department of Revenue adjusts the state REET bracket thresholds for inflation. What is the updated first-tier (1.10%) ceiling starting January 1, 2027, compared to the 2023–2026 ceiling?",
    options: [
      "Unchanged at $500,000",
      "Increases from $525,000 (through Dec 31, 2026) to $551,000 (starting Jan 1, 2027)",
      "Increases from $525,000 to $600,000",
      "Decreases from $551,000 to $525,000",
    ],
    correctIndex: 1,
    explanation:
      "Under RCW 82.45.060's 4-year inflation adjustment, WA DOR raises the state REET thresholds on Jan 1, 2027: 1.10% up to $551,000 (was $525,000), 1.28% up to $1,551,000 (was $1,525,000), 2.75% up to $3,051,000 (was $3,025,000), and 3.00% above $3,051,000.",
    statuteRef: "RCW 82.45.060; WA DOR",
  },
  {
    id: "wa-35",
    topic: "General Rules & WA REET",
    question:
      "How does Washington state REET treat a qualifying sale of agricultural land or timberland compared to a standard residential sale?",
    options: [
      "Agricultural land and timberland are completely exempt from state REET",
      "They are taxed at the top 3.00% rate regardless of price",
      "They are excluded from the graduated tiers and taxed at a flat 1.28% state REET rate on the entire selling price",
      "They pay only local REET with 0% state REET",
    ],
    correctIndex: 2,
    explanation:
      "Under RCW 82.45.060 and WA DOR guidance, sales of qualifying agricultural land and timberland do not use the 4-tier graduated schedule; instead, they are taxed at a flat 1.28% state REET rate.",
    statuteRef: "RCW 82.45.060; WA DOR",
  },
  {
    id: "wa-36",
    topic: "General Rules & WA REET",
    question:
      "In addition to the state graduated REET and applicable local REET (often 0.25%–0.50%), what flat state technology fee applies to each Washington REET affidavit filing?",
    options: [
      "$0—no technology fee applies to taxable sales",
      "$25.00 flat state recording surcharge",
      "$50.00 WA DOL real estate research fee",
      "$5.00 state technology fee per transaction (plus a $5.00 processing fee on exempt affidavits, $10 minimum)",
    ],
    correctIndex: 3,
    explanation:
      "WA DOR assesses a $5.00 state technology fee on all real estate excise tax transactions (with an additional $5.00 processing fee on exempt transfers where no tax is due, making $10.00 the minimum fee).",
    statuteRef: "RCW 82.45.180; WA DOR",
  },
  {
    id: "wa-37",
    topic: "General Rules & WA REET",
    question:
      "If Washington Real Estate Excise Tax (REET) is not paid within 1, 2, or 3 months after the date of sale, what delinquent penalty schedule applies under WA DOR rules?",
    options: [
      "5% after 1 month, 10% after 2 months, and 20% after 3 months (plus statutory interest)",
      "A flat 2% penalty regardless of how late the payment is",
      "10% immediately on day 1 after closing",
      "1% per month capped at 12%",
    ],
    correctIndex: 0,
    explanation:
      "Under RCW 82.45.100 and WA DOR rules, delinquent REET incurs escalating penalties of 5% if unpaid after 1 month, 10% after 2 months, and 20% after 3 months, in addition to accrued interest.",
    statuteRef: "RCW 82.45.100; WA DOR",
  },
  {
    id: "wa-38",
    topic: "General Rules & WA REET",
    question:
      "Washington is a community property state. When a married couple acquires a home during marriage using earnings from either spouse, what is required to convey or encumber that community real property?",
    options: [
      "Only the spouse whose name appears on the deed must sign",
      "Both spouses (or registered domestic partners) must join in executing the deed or real estate contract",
      "Either spouse may sell the home alone if they pay 50% of proceeds to the other",
      "Community property rules apply only to investment properties, not primary residences",
    ],
    correctIndex: 1,
    explanation:
      "Under Washington community property law (RCW 26.16.030), neither spouse may sell, convey, or encumber community real estate without the other spouse joining in the execution of the deed or instrument.",
    statuteRef: "RCW 26.16.030",
  },
  {
    id: "wa-39",
    topic: "General Rules & WA REET",
    question:
      "A Washington real estate firm operates a branch office in another city. Who must be appointed to supervise the branch office's real estate brokerage activities?",
    options: [
      "Any affiliated broker with at least 6 months of experience",
      "An unlicensed office administrator registered with the county",
      "A licensed Managing Broker delegated supervisory authority by the firm's Designated Broker",
      "No separate supervisor is needed as long as the main office is within 100 miles",
    ],
    correctIndex: 2,
    explanation:
      "Under RCW 18.85 and WAC 308-124C, a firm's Designated Broker holds overall supervisory responsibility and must delegate branch office supervision to a licensed Managing Broker.",
    statuteRef: "RCW 18.85.275; WAC 308-124C-125",
  },
  {
    id: "wa-40",
    topic: "General Rules & WA REET",
    question:
      "Under Washington's real estate excise tax rules, how does Washington's 7% state capital gains tax interact with the sale of residential or commercial real estate?",
    options: [
      "All real estate profits above $250,000 pay both REET and the 7% state capital gains tax",
      "Only commercial real estate pays the 7% state capital gains tax",
      "Sellers may choose to pay either REET or the 7% capital gains tax, whichever is lower",
      "Real estate sales are exempt from Washington's 7% long-term capital gains tax; property transfers are instead subject to state and local REET on the selling price",
    ],
    correctIndex: 3,
    explanation:
      "Washington's 7% state capital gains tax explicitly exempts real estate transfers. Instead, real property sales are subject to Washington's graduated state REET (RCW 82.45) plus applicable local REET.",
    statuteRef: "RCW 82.45.060; WA DOR",
  },

  // =========================================================================
  // DOMAIN IV: Brokerage Relationships & Agency (SB 5191 / RCW 18.86) (8 Qs)
  // =========================================================================
  {
    id: "wa-41",
    topic: "Brokerage Relationships & Agency",
    question:
      "Under Washington's SB 5191 agency law reforms (RCW 18.86.020, effective January 1, 2024), when must a real estate firm enter into a written Brokerage Services Agreement with a residential buyer?",
    options: [
      "Before, or as soon as reasonably practical after, a broker commences rendering real estate brokerage services to the buyer",
      "Only at the moment the buyer submits a written purchase offer",
      "Only if the buyer asks the broker to act as a limited dual agent",
      "Written buyer agreements are optional in Washington and only listing agreements must be in writing",
    ],
    correctIndex: 0,
    explanation:
      "SB 5191 (Ch. 318, Laws of 2023, amending RCW 18.86.020) requires a firm to enter into a written Brokerage Services Agreement with a buyer (as well as a seller) before or as soon as reasonably practical after commencing brokerage services (with narrow commercial exceptions).",
    statuteRef: "RCW 18.86.020 (SB 5191)",
  },
  {
    id: "wa-42",
    topic: "Brokerage Relationships & Agency",
    question:
      "Which term replaced 'dual agent' in Washington's RCW Chapter 18.86 under SB 5191, and how must a buyer or seller consent to this arrangement in the Brokerage Services Agreement?",
    options: [
      "'Transaction broker'; verbal consent is sufficient",
      "'Limited dual agent'; consent must be in writing and SEPARATELY INITIALED by the principal with an acknowledgment of the limitations in RCW 18.86.060",
      "'Facilitator'; consent is implied whenever two brokers work at the same firm",
      "'Designated neutral agent'; consent is signed only at closing",
    ],
    correctIndex: 1,
    explanation:
      "SB 5191 renamed 'dual agent' to 'limited dual agent' and requires under RCW 18.86.020(2)(b)(iv) that the principal's consent be separately initialed in the written Brokerage Services Agreement alongside an acknowledgment that the broker cannot advocate terms favoring one party to the detriment of the other.",
    statuteRef: "RCW 18.86.020; RCW 18.86.060",
  },
  {
    id: "wa-43",
    topic: "Brokerage Relationships & Agency",
    question:
      "How does RCW 18.86.110 define the legal nature of a Washington real estate broker's duties to clients and customers?",
    options: [
      "Washington brokers owe full common-law fiduciary duties that supersede RCW 18.86",
      "Brokers owe common-law fiduciary duties to sellers and statutory duties only to buyers",
      "RCW Chapter 18.86 supersedes common-law fiduciary duties—a broker's duties in Washington are strictly statutory, not common-law fiduciary duties",
      "Brokers owe no statutory duties unless a commission is paid by that party",
    ],
    correctIndex: 2,
    explanation:
      "RCW 18.86.110 explicitly states that Chapter 18.86 supersedes common-law fiduciary duties of an agent to a principal. On the WA exam, remember: Washington agency duties are STATUTORY, not common-law fiduciary.",
    statuteRef: "RCW 18.86.110",
  },
  {
    id: "wa-44",
    topic: "Brokerage Relationships & Agency",
    question:
      "Under RCW 18.86.020 (SB 5191), what happens if a written Brokerage Services Agreement with a buyer does NOT specify a custom term length, and what required elements must the agreement contain?",
    options: [
      "It defaults to 180 days; compensation terms can be decided orally at closing",
      "It only needs to state the buyer's name and maximum purchase price",
      "It is automatically void unless signed for at least 1 year",
      "It must state the term (60-day statutory default if none specified for buyers), appointed broker, exclusive vs. non-exclusive status, compensation terms, and whether the buyer consents to limited dual agency",
    ],
    correctIndex: 3,
    explanation:
      "Under RCW 18.86.020, a written Brokerage Services Agreement must specify the term (with a 60-day default for buyer agreements if not otherwise stated), the appointed broker, whether the relationship is exclusive or non-exclusive, compensation terms (including whether the buyer consents to touring properties where no other party offers compensation), and separately initialed limited dual agency consent.",
    statuteRef: "RCW 18.86.020 (SB 5191)",
  },
  {
    id: "wa-45",
    topic: "Brokerage Relationships & Agency",
    question:
      "Under SB 5191 (RCW 18.86.030 & 18.86.120), what statutory pamphlet must a Washington broker provide to a party, and when must it be delivered?",
    options: [
      "The updated 'Real Estate Brokerage in Washington' pamphlet, provided before the party signs a brokerage services agreement, signs an offer, consents to limited dual agency, or waives any rights under RCW 18.86",
      "The federal RESPA booklet, delivered within 30 days after closing",
      "The legacy 'Law of Real Estate Agency' pamphlet, delivered only to first-time homebuyers",
      "No pamphlet is required if the buyer already works with an attorney",
    ],
    correctIndex: 0,
    explanation:
      "SB 5191 replaced the old agency pamphlet with 'Real Estate Brokerage in Washington' (RCW 18.86.120). Brokers must provide it before a party signs a services agreement, signs an offer, consents to limited dual agency, or waives any rights under the chapter.",
    statuteRef: "RCW 18.86.030; RCW 18.86.120",
  },
  {
    id: "wa-46",
    topic: "Brokerage Relationships & Agency",
    question:
      "Broker A represents the seller and Broker B represents the buyer in the SAME Washington real estate firm. Under RCW 18.86.020 and 18.86.060, who is a limited dual agent in this transaction?",
    options: [
      "Both Broker A and Broker B automatically become limited dual agents",
      "Neither Broker A nor Broker B is a limited dual agent; each represents only their appointed client, while the firm's Designated Broker and any supervising Managing Broker are limited dual agents",
      "Only Broker B (the buyer's broker) becomes a limited dual agent",
      "The transaction is illegal in Washington because one firm cannot represent both sides",
    ],
    correctIndex: 1,
    explanation:
      "In Washington, when different brokers within the same firm are appointed to represent the seller and the buyer, each broker represents only their own client; only the firm's Designated Broker and any Managing Broker supervising both brokers act as limited dual agents (requiring written consent in the services agreement).",
    statuteRef: "RCW 18.86.020; RCW 18.86.060",
  },
  {
    id: "wa-47",
    topic: "Brokerage Relationships & Agency",
    question:
      "A Washington broker is acting as a consented limited dual agent for both buyer and seller. The seller privately tells the broker they would accept $20,000 less than list price if needed. What must the limited dual agent do?",
    options: [
      "Share the seller's bottom line with the buyer to help close the deal quickly",
      "Resign immediately because hearing a bottom-line price voids limited dual agency",
      "Keep the seller's confidential pricing motivation strictly confidential—a limited dual agent may not disclose confidential information from either party without consent, even after the agency ends",
      "Disclose the seller's motivation only if the buyer asks directly",
    ],
    correctIndex: 2,
    explanation:
      "Under RCW 18.86.060, a limited dual agent must take no action adverse or detrimental to either party and must not disclose confidential information (such as price flexibility or negotiating motivation) from or about either party unless authorized or subpoenaed—an obligation continuing after agency terminates.",
    statuteRef: "RCW 18.86.060",
  },
  {
    id: "wa-48",
    topic: "Brokerage Relationships & Agency",
    question:
      "Under RCW 18.86 (SB 5191), if a seller's real estate firm offers compensation to another brokerage firm representing a buyer, what rule governs disclosure and payment?",
    options: [
      "Firm-to-firm commission sharing is prohibited in Washington",
      "Compensation disclosure is required only on commercial transactions over $1,000,000",
      "If the seller pays the buyer's firm, the buyer's broker automatically becomes a seller's subagent",
      "Any compensation terms offered by a firm to another firm must be disclosed in writing, and paying compensation alone does NOT create an agency relationship",
    ],
    correctIndex: 3,
    explanation:
      "RCW 18.86 expressly permits firm-to-firm compensation sharing, requires written disclosure of compensation terms to each party before signing an offer, and confirms under RCW 18.86.080 that payment of compensation does not by itself establish an agency relationship.",
    statuteRef: "RCW 18.86.020; RCW 18.86.080",
  },
];

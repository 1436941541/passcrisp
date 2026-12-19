import type { QuizQuestion } from "./stateQuestions";

// 48 Original Pennsylvania State-Law Real Estate Questions
// Aligned to PA State Real Estate Commission / Pearson VUE Content Outline 093901 (03/2026)
// Covers all 5 official PA State domains:
//   I.   Real Estate Commission & Recovery Fund (6 Qs)
//   II.  PA Licensure & Qualifications (10 Qs)
//   III. Agency & Consumer Notice (12 Qs)
//   IV.  Licensee Regulations & Escrow (13 Qs)
//   V.   PA Disclosures, Contracts & Fair Housing (7 Qs)
export const PA_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN I: Real Estate Commission & Recovery Fund (6 Qs)
  // =========================================================================
  {
    id: "pa-1",
    topic: "Real Estate Commission & Recovery Fund",
    question:
      "A Pennsylvania homeowner wins a final civil judgment against a licensed salesperson for fraud in a residential transaction, including $18,000 in actual damages, $6,000 in attorney fees, and $10,000 in punitive damages. After exhausting collection efforts, what is the maximum amount the homeowner may recover from the Pennsylvania Real Estate Recovery Fund?",
    options: ["$18,000", "$20,000", "$24,000", "$34,000"],
    correctIndex: 0,
    explanation:
      "Under 63 P.S. § 455.803, the Pennsylvania Real Estate Recovery Fund reimburses only actual damages up to $20,000 per claim ($100,000 aggregate per licensee). Punitive damages, interest, and attorney fees are excluded, so recovery is limited to the $18,000 actual loss.",
    statuteRef: "63 P.S. § 455.803 (RELRA)",
  },
  {
    id: "pa-2",
    topic: "Real Estate Commission & Recovery Fund",
    question:
      "Four separate clients obtain final fraud judgments of $35,000 each in actual damages against the same Pennsylvania broker. What is the maximum total amount the Real Estate Recovery Fund can pay out across all four claims combined?",
    options: ["$20,000", "$80,000", "$100,000", "$140,000"],
    correctIndex: 1,
    explanation:
      "Each individual claim is capped at $20,000, and the aggregate cap per licensee is $100,000. Four claims × $20,000 per-claim cap = $80,000 total (below the $100,000 per-licensee aggregate ceiling).",
    statuteRef: "63 P.S. § 455.803(d)",
  },
  {
    id: "pa-3",
    topic: "Real Estate Commission & Recovery Fund",
    question:
      "What happens to a Pennsylvania licensee's license immediately after the Real Estate Recovery Fund pays a claim on the licensee's behalf?",
    options: [
      "The licensee is placed on 90-day probation while continuing to practice",
      "The license is automatically suspended as of the effective date of the payment order until the licensee repays the full amount plus statutory interest",
      "The license remains active as long as the employing broker signs a surety bond",
      "The licensee is permanently barred from ever reapplying in Pennsylvania",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.803(f), payment from the Recovery Fund automatically suspends the licensee's license until the licensee repays the fund in full with statutory interest. Bankruptcy discharge does not relieve this repayment obligation.",
    statuteRef: "63 P.S. § 455.803(f)",
  },
  {
    id: "pa-4",
    topic: "Real Estate Commission & Recovery Fund",
    question:
      "Within what timeframe must an aggrieved person file an application for payment from the Pennsylvania Real Estate Recovery Fund after all judicial proceedings, including appeals, have become final?",
    options: ["90 days", "6 months", "1 year", "3 years"],
    correctIndex: 2,
    explanation:
      "Under 63 P.S. § 455.803(a)–(b), the aggrieved party (who may not be the spouse of the debtor) must apply to the Commission within 1 year after termination of all proceedings, including reviews and appeals, and show all reasonable collection efforts were exhausted.",
    statuteRef: "63 P.S. § 455.803(b)",
  },
  {
    id: "pa-5",
    topic: "Real Estate Commission & Recovery Fund",
    question:
      "How much is the one-time statutory fee each new Pennsylvania real estate licensee must pay into the Real Estate Recovery Fund at initial licensure?",
    options: ["$10", "$25", "$50", "$100"],
    correctIndex: 0,
    explanation:
      "Under 63 P.S. § 455.802, every applicant for an initial license pays a one-time $10 fee into the Real Estate Recovery Fund (in addition to DOS application and license fees).",
    statuteRef: "63 P.S. § 455.802",
  },
  {
    id: "pa-6",
    topic: "Real Estate Commission & Recovery Fund",
    question:
      "After an administrative hearing, the Pennsylvania State Real Estate Commission revokes a broker's license for commingling escrow funds. How long must the individual wait before applying to the Commission for license reinstatement?",
    options: [
      "1 year",
      "2 years",
      "3 years",
      "At least 5 years, and the applicant must meet all current licensing requirements including examination",
    ],
    correctIndex: 3,
    explanation:
      "Under RELRA (63 P.S. § 455.501(c)), a person whose license has been revoked cannot apply for reinstatement until at least 5 years after the date of revocation, and must satisfy all current qualification and exam requirements.",
    statuteRef: "63 P.S. § 455.501(c)",
  },

  // =========================================================================
  // DOMAIN II: PA Licensure & Qualifications (10 Qs)
  // =========================================================================
  {
    id: "pa-7",
    topic: "PA Licensure & Qualifications",
    question:
      "Which combination accurately reflects the minimum age and pre-licensing education required to qualify for a Pennsylvania Real Estate Salesperson license?",
    options: [
      "Age 18, high school diploma or equivalent, and 75 hours (5 credits) of Commission-approved real estate courses",
      "Age 21, college degree, and 60 hours of real estate courses",
      "Age 18 and 120 hours of pre-licensing courses",
      "Age 19 and 75 hours of pre-licensing courses plus 1 year of experience",
    ],
    correctIndex: 0,
    explanation:
      "Pennsylvania Salesperson applicants must be at least 18 years old, hold a high school diploma or equivalent, and complete 75 hours (5 credits) of approved basic real estate education (Fundamentals + Practice). A JD or real estate degree may qualify for an education waiver.",
    statuteRef: "63 P.S. § 455.521; Pearson VUE Handbook 093900",
  },
  {
    id: "pa-8",
    topic: "PA Licensure & Qualifications",
    question:
      "A candidate passes both the National and Pennsylvania State portions of the Pearson VUE Salesperson exam on June 10, 2026. How long do those passing exam scores remain valid for submitting a license application to the PA State Real Estate Commission?",
    options: ["6 months", "1 year", "3 years", "5 years"],
    correctIndex: 2,
    explanation:
      "Per the Pearson VUE PA Candidate Handbook (093900), passing examination results are valid for 3 years from the date of passing. (Note: the 5-year window applies to taking the exam after completing pre-licensing education or remaining inactive.)",
    statuteRef: "Pearson VUE PA Handbook 093900",
  },
  {
    id: "pa-9",
    topic: "PA Licensure & Qualifications",
    question:
      "A salesperson passes the National portion of the PA Pearson VUE exam with 82% but scores 71% on the PA State portion. What must the candidate do next?",
    options: [
      "Nothing—their combined average exceeds 75%",
      "Retake both the National and State portions together",
      "Retake ONLY the PA State portion (75% required), because a passing score on one portion is retained and cannot be retaken",
      "Wait 60 days before re-registering for the State portion",
    ],
    correctIndex: 2,
    explanation:
      "Pennsylvania scores the 80-question National portion and 40-question State portion independently at 75% each. Once you pass one portion, you do not retake it—you only retake the failed portion within your 5-year eligibility window.",
    statuteRef: "Pearson VUE PA Handbook 093900",
  },
  {
    id: "pa-10",
    topic: "PA Licensure & Qualifications",
    question:
      "When do Pennsylvania real estate salesperson and broker licenses expire, and how many hours of continuing education (CE) are generally required per renewal cycle?",
    options: [
      "December 31 of odd-numbered years; 12 hours of CE",
      "May 31 of even-numbered years; 14 hours of CE",
      "June 30 of every year; 7 hours of CE",
      "On the licensee's birthday every 2 years; 14 hours of CE",
    ],
    correctIndex: 1,
    explanation:
      "All Pennsylvania real estate licenses expire on May 31 of even-numbered years. Renewing licensees must complete 14 hours of Commission-approved CE (note: newly licensed salespersons renewing for the first time are exempt from CE for that initial renewal cycle).",
    statuteRef: "63 P.S. § 455.404a; 49 Pa. Code § 35.382",
  },
  {
    id: "pa-11",
    topic: "PA Licensure & Qualifications",
    question:
      "A Pennsylvania salesperson places their license on inactive status in 2020 and wants to reactivate it in 2026 (more than 5 years later). What is required?",
    options: [
      "Only paying the $96 renewal fee",
      "Completing 14 hours of CE and submitting a broker sponsorship form",
      "Retaking and passing the licensing examination before reactivation",
      "Repeating all 75 hours of pre-licensing education and working 1 year as an assistant",
    ],
    correctIndex: 2,
    explanation:
      "Under RELRA (63 P.S. § 455.501(b)), a licensee whose license has been inactive for more than 5 consecutive years must retake and pass the licensing examination before reactivating.",
    statuteRef: "63 P.S. § 455.501(b)",
  },
  {
    id: "pa-12",
    topic: "PA Licensure & Qualifications",
    question:
      "Which of the following individuals is EXEMPT from holding a Pennsylvania real estate license under RELRA?",
    options: [
      "An unlicensed friend who negotiates the sale of a neighbor's duplex for a flat $500 thank-you fee",
      "A property owner selling their own personally owned single-family home without using an agent",
      "An unlicensed apartment locator who charges landlords $200 per signed lease referral",
      "A residential wholesaler who markets equitable contract interests in 1–4 unit homes for a fee",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.304, an owner selling or leasing their own real estate is exempt from licensure. Receiving any fee or compensation to negotiate, refer leases for pay, or wholesale 1–4 unit residential property (Act 52 of 2024) requires a license.",
    statuteRef: "63 P.S. § 455.304; Act 52 of 2024",
  },
  {
    id: "pa-13",
    topic: "PA Licensure & Qualifications",
    question:
      "What are the minimum requirements to apply for a Pennsylvania Real Estate Broker license?",
    options: [
      "Age 18, 1 year of experience, and 120 education hours",
      "Age 21, high school diploma/equivalent, 3 years of active licensed experience (or equivalent), and 240 hours (16 credits) of approved broker courses",
      "Age 21, 2 years of experience, and 150 education hours",
      "Age 25, bachelor's degree, and 3 years of experience",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.511, Pennsylvania Broker applicants must be at least 21 years old, hold a high school diploma or equivalent, have 3 years of active licensed salesperson (or equivalent) experience, and complete 240 hours (16 credits) of approved broker coursework.",
    statuteRef: "63 P.S. § 455.511",
  },
  {
    id: "pa-14",
    topic: "PA Licensure & Qualifications",
    question:
      "A licensed Pennsylvania salesperson wants to transfer from Brokerage A to Brokerage B. When may the salesperson legally begin practicing for Brokerage B?",
    options: [
      "Immediately after verbally notifying Brokerage A",
      "Only after both the change-of-employer application is properly submitted/processed according to Commission rules and the new employing broker holds authority for the licensee",
      "After waiting a mandatory 30-day cooling-off period",
      "As soon as the salesperson prints new business cards with Brokerage B's logo",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.223, a salesperson may only perform licensed activities for their current employing broker of record and must follow Commission change-of-employer notification procedures before practicing under the new broker.",
    statuteRef: "49 Pa. Code § 35.223",
  },
  {
    id: "pa-15",
    topic: "PA Licensure & Qualifications",
    question:
      "An attorney licensed to practice law in Pennsylvania wants to help a family friend sell a home and charge a 3% real estate brokerage commission as a separate business service. Is the attorney exempt from RELRA licensure?",
    options: [
      "Yes, Pennsylvania attorneys are unconditionally exempt from real estate licensing in all transactions",
      "No—the attorney-at-law exemption applies only to services rendered within the normal scope of legal practice, not acting as a real estate broker for commission",
      "Yes, as long as the commission is under 5%",
      "No, unless the attorney completes 14 hours of CE first",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.304(4), attorneys-at-law are exempt only when rendering legal services in the ordinary course of their law practice—not when operating as a real estate broker charging brokerage commissions.",
    statuteRef: "63 P.S. § 455.304(4)",
  },
  {
    id: "pa-16",
    topic: "PA Licensure & Qualifications",
    question:
      "Which statement is TRUE about booking the Pennsylvania Real Estate Salesperson exam through Pearson VUE?",
    options: [
      "Booking National and State in separate transactions costs the same as booking them together",
      "Booking both National and State in a single combined transaction costs $52 total, whereas booking separately costs $52 National + $49 State ($101)",
      "The exam is administered by PSI for $49 flat",
      "Pearson VUE refunds the $49 difference if you book the second part within 7 days",
    ],
    correctIndex: 1,
    explanation:
      "Per the Pearson VUE PA Handbook (rev 10/2026), scheduling both portions in a single transaction qualifies for the $52 combined fee. Separate bookings cost $52 (National) + $49 (State), and the combined discount is not retroactively refunded.",
    statuteRef: "Pearson VUE PA Handbook 093900 (rev 10/2026)",
  },

  // =========================================================================
  // DOMAIN III: Agency & Consumer Notice (12 Qs)
  // =========================================================================
  {
    id: "pa-17",
    topic: "Agency & Consumer Notice",
    question:
      "When must a Pennsylvania real estate licensee provide the Written Consumer Notice to a prospective buyer or seller?",
    options: [
      "Only after an offer to purchase is accepted",
      "At the initial interview—the first substantive discussion about the consumer's real estate needs or preferences",
      "Within 3 business days after signing a listing agreement",
      "Only if the consumer asks who the licensee represents",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.284 and § 35.336, a licensee must provide the Written Consumer Notice at the initial interview before the consumer discloses confidential financial or motivational information.",
    statuteRef: "49 Pa. Code §§ 35.284, 35.336",
  },
  {
    id: "pa-18",
    topic: "Agency & Consumer Notice",
    question:
      "A prospective buyer calls a Pennsylvania listing agent by phone to discuss their budget, pre-approval amount, and desire to tour a home. Because they are not meeting in person, what must the licensee do regarding the Consumer Notice?",
    options: [
      "Nothing—Consumer Notice applies only to face-to-face meetings",
      "Provide an oral disclosure of the Consumer Notice summary during the phone call and deliver the written Consumer Notice at the first in-person meeting",
      "Refuse to speak with the buyer until a buyer agency contract is notarized",
      "Email the disclosure only after the buyer submits an earnest money check",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.339 (Oral Disclosure), if the initial interview occurs by telephone or electronically where written delivery is not feasible, the licensee must give the required oral disclosure first and provide the written Consumer Notice at the first opportunity/in-person meeting.",
    statuteRef: "49 Pa. Code § 35.339",
  },
  {
    id: "pa-19",
    topic: "Agency & Consumer Notice",
    question:
      "Which of the following is NOT one of the five business relationships listed on Pennsylvania's official Written Consumer Notice?",
    options: [
      "Seller Agent",
      "Buyer Agent",
      "Designated Agent",
      "Subagent with Implied Dual Loyalty",
    ],
    correctIndex: 3,
    explanation:
      "Pennsylvania's Written Consumer Notice (49 Pa. Code § 35.336) defines five specific relationships: Seller Agent, Buyer Agent, Dual Agent, Designated Agent, and Transaction Licensee.",
    statuteRef: "49 Pa. Code § 35.336",
  },
  {
    id: "pa-20",
    topic: "Agency & Consumer Notice",
    question:
      "In a Pennsylvania Designated Agency transaction where Broker M designates Salesperson A to represent the seller and Salesperson B to represent the buyer, what is the agency status of Broker M (the supervising broker)?",
    options: [
      "Transaction Licensee",
      "Dual Agent representing both buyer and seller",
      "Seller's exclusive agent only",
      "Unrepresented third-party facilitator",
    ],
    correctIndex: 1,
    explanation:
      "Under RELRA (63 P.S. § 455.606e) and the PA Consumer Notice, when a broker designates different licensees within the same brokerage to represent opposing parties, the broker and brokerage are Dual Agents and must protect confidential information of both principals.",
    statuteRef: "63 P.S. § 455.606e; 49 Pa. Code § 35.336",
  },
  {
    id: "pa-21",
    topic: "Agency & Consumer Notice",
    question:
      "A Pennsylvania licensee is acting as a Transaction Licensee for a buyer and seller. Which duty does a Transaction Licensee OWE versus NOT owe?",
    options: [
      "Owes full fiduciary loyalty to the buyer, but not the seller",
      "Does NOT owe loyalty or full agency advocacy, but MUST keep price/terms motivation confidential unless authorized and disclose known material defects",
      "Has zero statutory duties and does not need to disclose known material property defects",
      "May disclose the seller's lowest acceptable price to help close the deal faster",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.606f and 49 Pa. Code § 35.336, a Transaction Licensee provides real estate services without acting as an agent or advocate for either party, yet must exercise reasonable skill and care, disclose known material defects, and never disclose that a seller will accept less or a buyer will pay more without consent.",
    statuteRef: "63 P.S. § 455.606f; 49 Pa. Code § 35.336",
  },
  {
    id: "pa-22",
    topic: "Agency & Consumer Notice",
    question:
      "What is legally required before a Pennsylvania licensee may act as a Dual Agent representing both buyer and seller in the same transaction?",
    options: [
      "Verbal permission from the seller only",
      "Informed written consent from BOTH the buyer and the seller",
      "Prior written approval from the PA State Real Estate Commission",
      "Dual agency is strictly illegal in Pennsylvania under all circumstances",
    ],
    correctIndex: 1,
    explanation:
      "Unlike Florida (where dual agency is illegal), Pennsylvania permits Dual Agency under 63 P.S. § 455.606d ONLY with the informed written consent of both the buyer and the seller.",
    statuteRef: "63 P.S. § 455.606d",
  },
  {
    id: "pa-23",
    topic: "Agency & Consumer Notice",
    question:
      "Under Pennsylvania law (49 Pa. Code § 35.292), which duty applies to ALL licensees regardless of whether they act as an agent or a transaction licensee, and CANNOT be waived by contract?",
    options: [
      "Attending the home inspection in person",
      "Disclosing all known material defects in the property that are not readily observable",
      "Guaranteeing the buyer's mortgage approval",
      "Providing a free home warranty to the buyer",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.292 (Duties of licensees generally), every licensee owes baseline duties to all consumers—including honesty, reasonable skill and care, accounting for funds, and disclosing known material defects—and these statutory duties cannot be waived.",
    statuteRef: "49 Pa. Code § 35.292",
  },
  {
    id: "pa-24",
    topic: "Agency & Consumer Notice",
    question:
      "A consumer refuses to sign the acknowledgment line on Pennsylvania's Written Consumer Notice during an initial interview. What should the licensee do?",
    options: [
      "Refuse to show the consumer any properties",
      "Note the consumer's refusal to sign on the form, retain the copy for the brokerage's 3-year records, and proceed with the required disclosures",
      "Discard the form since an unsigned notice has no legal effect",
      "Sign the consumer's initials on their behalf to complete the file",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.284(c) and § 35.286, signing the Consumer Notice merely acknowledges receipt—it is NOT a contract. If a consumer declines to sign, the licensee notes the refusal on the form and retains it for 3 years.",
    statuteRef: "49 Pa. Code §§ 35.284, 35.286",
  },
  {
    id: "pa-25",
    topic: "Agency & Consumer Notice",
    question:
      "In Pennsylvania, does the fact that the seller pays the brokerage commission automatically establish that the buyer's broker is legally acting as the seller's agent?",
    options: [
      "Yes—whoever pays the commission is always the legal principal",
      "No—under RELRA, the payment or source of compensation does NOT determine the agency relationship",
      "Yes, unless the buyer reimburses the seller at closing",
      "Only in commercial transactions exceeding $500,000",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.606a and the PA Consumer Notice, the source of compensation does not create or dictate an agency relationship; agency is established by written agreement and disclosure.",
    statuteRef: "63 P.S. § 455.606a",
  },
  {
    id: "pa-26",
    topic: "Agency & Consumer Notice",
    question:
      "When is a Pennsylvania licensee NOT required to provide the Written Consumer Notice?",
    options: [
      "When meeting a first-time residential homebuyer at a coffee shop",
      "When hosting an open house where visitors only walk through and do not engage in a substantive discussion of their personal real estate needs (provided a sign/notice is displayed as required)",
      "When taking a residential listing from a family member",
      "When negotiating a commercial lease on behalf of a tenant",
    ],
    correctIndex: 1,
    explanation:
      "An open house walkthrough without a substantive discussion of a consumer's specific needs does not yet trigger an initial interview—though licensees must disclose their representation if substantive discussion begins (and commercial tenant representation requires the Consumer Notice under § 35.336).",
    statuteRef: "49 Pa. Code §§ 35.284, 35.336",
  },
  {
    id: "pa-27",
    topic: "Agency & Consumer Notice",
    question:
      "A Pennsylvania buyer's agent learns that their buyer client is willing to pay up to $425,000 for a house listed at $400,000. Without the buyer's express consent, may the agent share this ceiling with the listing agent?",
    options: [
      "Yes, if the seller is paying the buyer broker's compensation",
      "No—the duty of confidentiality prohibits disclosing that a buyer is willing to pay more than the offered price without express consent",
      "Yes, once the property receives multiple offers",
      "Yes, if both agents work for the same brokerage",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.606a and § 455.606c, a licensee must maintain confidential information—including that a buyer will pay more than the offer—unless explicitly authorized by the client, even after the agency relationship ends.",
    statuteRef: "63 P.S. §§ 455.606a, 455.606c",
  },
  {
    id: "pa-28",
    topic: "Agency & Consumer Notice",
    question:
      "A Pennsylvania broker wants to collect a fee from a buyer for locating a property. Under 49 Pa. Code § 35.331, what is required for the brokerage to enforce its right to compensation?",
    options: [
      "A handshake agreement witnessed by the seller",
      "A written agreement signed by the consumer specifying the services to be provided, the fee/commission, and the duration",
      "An MLS printout showing the property's listing price",
      "A signed Consumer Notice alone",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.606a(b) and 49 Pa. Code § 35.331, a licensee cannot recover a fee or commission unless the services and compensation are set forth in a signed written agreement (the Consumer Notice alone is NOT a contract).",
    statuteRef: "63 P.S. § 455.606a(b); 49 Pa. Code § 35.331",
  },

  // =========================================================================
  // DOMAIN IV: Licensee Regulations & Escrow (13 Qs)
  // =========================================================================
  {
    id: "pa-29",
    topic: "Licensee Regulations & Escrow",
    question:
      "A Pennsylvania broker receives a buyer's $10,000 earnest money check on Tuesday at 2:00 p.m. following an accepted Agreement of Sale. Absent a written agreement to the contrary, by when must the broker deposit the check into an escrow account?",
    options: [
      "By the end of the next business day (Wednesday)",
      "Within 3 banking days (Friday)",
      "Within 5 business days",
      "Only after the home inspection contingency is cleared",
    ],
    correctIndex: 0,
    explanation:
      "Under 49 Pa. Code § 35.324, a broker must deposit money belonging to another into an escrow account by the end of the next business day following its receipt in the real estate office (unless the parties agree otherwise in writing, such as holding an unaccepted offer check).",
    statuteRef: "49 Pa. Code § 35.324",
  },
  {
    id: "pa-30",
    topic: "Licensee Regulations & Escrow",
    question:
      "A Pennsylvania real estate transaction falls through after the buyer cancels during financing. Both the buyer and the seller demand the $15,000 earnest money held in the broker's escrow account. What must the broker do?",
    options: [
      "Release the funds to the buyer immediately because the buyer wrote the check",
      "Release the funds to the seller as liquidated damages",
      "Retain the funds in escrow until the parties sign a mutual written release or a court issues an order resolving the dispute",
      "Split the deposit 50/50 between buyer and seller to settle the matter",
    ],
    correctIndex: 2,
    explanation:
      "Under 49 Pa. Code § 35.326, when a dispute arises over entitlement to escrowed funds, a broker may NOT unilaterally disburse the money. The broker must retain the funds in escrow until receipt of a written agreement signed by both parties or a court order.",
    statuteRef: "49 Pa. Code § 35.326",
  },
  {
    id: "pa-31",
    topic: "Licensee Regulations & Escrow",
    question:
      "A Pennsylvania broker expects to hold a large commercial earnest money deposit in escrow for 9 months prior to closing. What does Pennsylvania regulation say about interest-bearing escrow accounts?",
    options: [
      "Escrow accounts may never earn interest in Pennsylvania",
      "The broker is encouraged to place funds expected to be held for more than 6 months into an interest-bearing escrow account, with interest belonging to the parties as agreed—not the broker",
      "The broker must keep all accrued interest to cover administrative costs",
      "Interest-bearing escrow accounts are allowed only for residential security deposits under $1,000",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.325, when escrow money is expected to be held for more than 6 months, the broker is encouraged to deposit it into an interest-bearing escrow account; the broker may not claim the interest unless agreed otherwise in writing.",
    statuteRef: "49 Pa. Code § 35.325",
  },
  {
    id: "pa-32",
    topic: "Licensee Regulations & Escrow",
    question:
      "A Pennsylvania salesperson wants to run an Instagram ad promoting a new listing. What MUST appear in the advertisement to comply with PA State Real Estate Commission rules?",
    options: [
      "Only the salesperson's personal cell phone and license number",
      "The employing broker's registered business name and telephone number, displayed in equal prominence with the salesperson's information",
      "The seller's full legal name and street address",
      "The brokerage's escrow bank routing number",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.305, every advertisement by a licensee must include the business name and telephone number of the employing broker, and the broker's name and phone number must appear in type size at least equal to the salesperson's name/phone.",
    statuteRef: "49 Pa. Code § 35.305",
  },
  {
    id: "pa-33",
    topic: "Licensee Regulations & Escrow",
    question:
      "A licensed Pennsylvania salesperson owns a rental duplex personally and decides to sell it 'For Sale By Owner' without listing it through their employing broker. What disclosure is legally required?",
    options: [
      "None, because owners are exempt when selling their own property",
      "The salesperson must disclose their licensed status in all advertisements and to prospective buyers before entering into an Agreement of Sale",
      "Disclosure is required only if the buyer asks",
      "The salesperson is legally prohibited from selling personally owned property",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.304 and § 35.288, a licensee selling or leasing their own property without a broker must disclose their licensed status in advertisements and prior to signing a contract or lease.",
    statuteRef: "49 Pa. Code §§ 35.288, 35.304",
  },
  {
    id: "pa-34",
    topic: "Licensee Regulations & Escrow",
    question:
      "A cooperating listing broker is so impressed with a buyer's salesperson from another firm that they offer to write a $1,000 bonus check directly to the salesperson at the closing table. May the salesperson accept the check directly?",
    options: [
      "Yes, as long as the bonus is disclosed on the Closing Disclosure",
      "No—a Pennsylvania salesperson may receive compensation ONLY from their own employing broker",
      "Yes, if the bonus is under $1,500",
      "Yes, provided the salesperson reports it on Form 1099",
    ],
    correctIndex: 1,
    explanation:
      "Under RELRA (63 P.S. § 455.604(a)(12), (19)), a salesperson may accept real estate compensation ONLY from their employing broker of record. Any cooperating bonus must be paid to the salesperson's employing broker first.",
    statuteRef: "63 P.S. § 455.604(a)(12), (19)",
  },
  {
    id: "pa-35",
    topic: "Licensee Regulations & Escrow",
    question:
      "How long must a Pennsylvania broker retain copies of transaction documents, escrow records, and Consumer Notices?",
    options: ["1 year", "2 years", "3 years", "7 years"],
    correctIndex: 2,
    explanation:
      "Under 49 Pa. Code § 35.286, a broker must retain copies of all transaction documents, Consumer Notices, and escrow records for 3 years following consummation (or termination/rejection) of the transaction.",
    statuteRef: "49 Pa. Code § 35.286",
  },
  {
    id: "pa-36",
    topic: "Licensee Regulations & Escrow",
    question:
      "Which of the following practices is an illegal 'net listing' or prohibited conduct under Pennsylvania's RELRA?",
    options: [
      "Charging a flat $4,500 brokerage fee agreed in writing",
      "Placing a 'For Sale' sign on a property without the owner's written permission",
      "Offering a comparative market analysis (CMA) to a prospective seller",
      "Holding earnest money in a federally insured Pennsylvania bank escrow account",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.604(a)(8) and 49 Pa. Code § 35.305, placing a 'For Sale' or 'For Rent' sign on any property without the written consent of the owner is a prohibited act subject to Commission discipline.",
    statuteRef: "63 P.S. § 455.604(a)(8)",
  },
  {
    id: "pa-37",
    topic: "Licensee Regulations & Escrow",
    question:
      "A Pennsylvania broker deposits $2,000 of personal office operating funds into the brokerage's escrow account so the balance stays high enough to earn free business checks. What violation has occurred?",
    options: [
      "Steering",
      "Commingling (beyond the nominal amount strictly needed to cover bank service charges)",
      "Blockbusting",
      "No violation—brokers may keep up to $5,000 of personal funds in escrow",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.321 and § 35.325, a broker may NOT commingle personal or business operating funds with client escrow funds (except a minimal amount strictly required to cover bank service charges).",
    statuteRef: "49 Pa. Code §§ 35.321, 35.325",
  },
  {
    id: "pa-38",
    topic: "Licensee Regulations & Escrow",
    question:
      "A Pennsylvania broker opens a branch office in another county. What is required under PA State Real Estate Commission regulations?",
    options: [
      "Nothing—a main office license automatically covers unlimited branch offices",
      "Each branch office must hold its own branch office license and be supervised by a designated broker of record or associate broker",
      "A salesperson with 1 year of experience may manage the branch office without broker supervision",
      "Branch offices do not need to display licenses publicly",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.601 and 49 Pa. Code § 35.243, every branch office must be separately licensed by the Commission and supervised by the broker of record or an associate broker.",
    statuteRef: "63 P.S. § 455.601; 49 Pa. Code § 35.243",
  },
  {
    id: "pa-39",
    topic: "Licensee Regulations & Escrow",
    question:
      "Under Pennsylvania's Act 52 of 2024 governing residential real estate wholesaling (1–4 dwelling units), what statutory cancellation right is granted to a consumer who enters into a wholesale transaction?",
    options: [
      "No cancellation right once signed",
      "3 business days only",
      "Until midnight on the 30th day after signing the contract OR until conveyance/closing, whichever occurs first, with full refund within 10 business days",
      "90 days after closing",
    ],
    correctIndex: 2,
    explanation:
      "Act 52 of 2024 (P.L. 545, No. 52, effective January 2025) brings 1–4 unit residential wholesaling under RELRA licensure, mandates written wholesale disclosure, and gives consumers a cancellation right until the 30th day after signing or conveyance (whichever is earlier), with refunds due within 10 business days.",
    statuteRef: "Act 52 of 2024 (P.L. 545, No. 52)",
  },
  {
    id: "pa-40",
    topic: "Licensee Regulations & Escrow",
    question:
      "A Pennsylvania salesperson receives a cash earnest money deposit from a buyer at 6:00 p.m. on Friday. What must the salesperson do with the cash?",
    options: [
      "Deposit it into the salesperson's personal checking account and write a personal check to the broker on Monday",
      "Promptly deliver the funds to their employing broker for deposit into the brokerage's escrow account",
      "Hold the cash in their car glovebox until closing",
      "Hand the cash directly to the seller to save a bank trip",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.321–35.324, a salesperson may never commingle client funds into a personal account; they must promptly turn over all deposits to their employing broker, who is responsible for depositing them into the escrow account by the end of the next business day.",
    statuteRef: "49 Pa. Code §§ 35.321, 35.324",
  },
  {
    id: "pa-41",
    topic: "Licensee Regulations & Escrow",
    question:
      "May a Pennsylvania licensee offer a 'guaranteed sale' or buy-back program in marketing materials?",
    options: [
      "Yes, without any special conditions",
      "No—offering a guaranteed sale without a bona fide written agreement stating all terms and conditions violates RELRA prohibited conduct rules",
      "Yes, only on properties priced under $250,000",
      "Yes, as long as the promise is made verbally rather than in writing",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.604(a)(2) and 49 Pa. Code § 35.305, making false promises or advertising a guaranteed-sale plan without clearly disclosing all terms and conditions in a bona fide written agreement is prohibited.",
    statuteRef: "63 P.S. § 455.604(a)(2)",
  },

  // =========================================================================
  // DOMAIN V: PA Disclosures, Contracts & Fair Housing (7 Qs)
  // =========================================================================
  {
    id: "pa-42",
    topic: "PA Disclosures, Contracts & Fair Housing",
    question:
      "Which residential property transfers are covered by the Pennsylvania Real Estate Seller Disclosure Law (RESDL)?",
    options: [
      "Single-family homes only",
      "Residential real estate consisting of 1 to 4 dwelling units",
      "All residential and commercial buildings regardless of size",
      "Only homes built before 1978",
    ],
    correctIndex: 1,
    explanation:
      "Under 68 Pa. C.S. Ch. 73 (RESDL), sellers of residential real estate consisting of 1 to 4 dwelling units must complete and deliver a Seller's Property Disclosure Statement disclosing known material defects prior to signing an Agreement of Sale (subject to narrow statutory exemptions such as estate fiduciaries).",
    statuteRef: "68 Pa. C.S. § 7302–7304 (RESDL)",
  },
  {
    id: "pa-43",
    topic: "PA Disclosures, Contracts & Fair Housing",
    question:
      "Which of the following is an additional protected class under the Pennsylvania Human Relations Act (PHRA) that is NOT listed among the seven federal Fair Housing Act protected classes?",
    options: [
      "Race",
      "Age (40 and older) and users/handlers of guide or support animals",
      "National origin",
      "Familial status",
    ],
    correctIndex: 1,
    explanation:
      "In addition to the 7 federal Fair Housing classes, the Pennsylvania Human Relations Act (43 P.S. § 955(h)) explicitly protects age (40+) in housing and protects individuals who use, train, or handle guide or support animals for blindness, deafness, or physical disability.",
    statuteRef: "43 P.S. § 955(h) (PA Human Relations Act)",
  },
  {
    id: "pa-44",
    topic: "PA Disclosures, Contracts & Fair Housing",
    question:
      "Under 49 Pa. Code § 35.333, what MUST be included in a Pennsylvania Agreement of Sale for residential real estate?",
    options: [
      "The listing agent's personal Social Security number",
      "A statement regarding access to a public road (or warning that a highway occupancy permit may be required) and zoning classification (except single-family residential)",
      "A guarantee that property taxes will not rise for 5 years",
      "A copy of the seller's original mortgage note",
    ],
    correctIndex: 1,
    explanation:
      "Under 49 Pa. Code § 35.333, Pennsylvania Agreements of Sale must include required statutory statements—including the Real Estate Recovery Fund notice, zoning classification (unless single-family residential), and a notice regarding access to a public road / highway occupancy permit.",
    statuteRef: "49 Pa. Code § 35.333",
  },
  {
    id: "pa-45",
    topic: "PA Disclosures, Contracts & Fair Housing",
    question:
      "Under Pennsylvania's Landlord and Tenant Act, what is the maximum security deposit a landlord may require during the FIRST year of a residential lease, and during the SECOND year?",
    options: [
      "Up to 2 months' rent in Year 1; reduced to 1 month's rent in Year 2 and beyond",
      "Up to 3 months' rent in Year 1; 2 months' rent in Year 2",
      "1 month's rent maximum in all years",
      "No statutory cap exists in Pennsylvania",
    ],
    correctIndex: 0,
    explanation:
      "Under the Pennsylvania Landlord and Tenant Act (68 P.S. § 250.511a), residential security deposits are capped at 2 months' rent during the first year of a lease and 1 month's rent during the second and subsequent years.",
    statuteRef: "68 P.S. § 250.511a (PA Landlord & Tenant Act)",
  },
  {
    id: "pa-46",
    topic: "PA Disclosures, Contracts & Fair Housing",
    question:
      "A buyer signs a contract to purchase a newly constructed condominium unit in Pennsylvania. Under the Pennsylvania Uniform Condominium Act, how many days does the buyer generally have to cancel the contract after receiving the Public Offering Statement?",
    options: ["3 days", "5 days", "15 days", "30 days"],
    correctIndex: 2,
    explanation:
      "Under the Pennsylvania Uniform Condominium Act (68 Pa. C.S. § 3406), a purchaser of a new condominium unit generally has 15 days after receipt of the Public Offering Statement to cancel the contract without penalty (for resales, the buyer has 5 days after receiving the resale certificate).",
    statuteRef: "68 Pa. C.S. §§ 3406–3407",
  },
  {
    id: "pa-47",
    topic: "PA Disclosures, Contracts & Fair Housing",
    question:
      "Under 49 Pa. Code § 35.331, every written exclusive listing agreement in Pennsylvania MUST contain all of the following EXCEPT:",
    options: [
      "A definite termination date (no automatic renewal clauses)",
      "A statement that the broker's commission is negotiable and not set by law",
      "A statement explaining the Pennsylvania Real Estate Recovery Fund",
      "A mandatory 6% minimum commission rate approved by the Commission",
    ],
    correctIndex: 3,
    explanation:
      "Commission rates are strictly negotiable—never fixed by law or by the Commission. Under 49 Pa. Code § 35.331, written listing agreements must include a definite duration (no automatic renewals), negotiability of commission, and the Real Estate Recovery Fund notice.",
    statuteRef: "49 Pa. Code § 35.331",
  },
  {
    id: "pa-48",
    topic: "PA Disclosures, Contracts & Fair Housing",
    question:
      "A seller's listing agreement in Pennsylvania expires on August 31 without the home selling. Can the broker legally include a clause that automatically renews the exclusive listing for another 90 days unless the seller cancels in writing?",
    options: [
      "Yes, if the clause is printed in bold capital letters",
      "No—Pennsylvania regulations prohibit automatic renewal clauses in exclusive listing agreements",
      "Yes, for commercial properties and single-family homes alike",
      "Yes, as long as the renewal period is under 60 days",
    ],
    correctIndex: 1,
    explanation:
      "Under 63 P.S. § 455.604(a)(10) and 49 Pa. Code § 35.331, every exclusive listing agreement must specify a definite termination date, and automatic renewal clauses are prohibited in Pennsylvania.",
    statuteRef: "63 P.S. § 455.604(a)(10); 49 Pa. Code § 35.331",
  },
];

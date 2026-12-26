import type { QuizQuestion } from "./stateQuestions";

// 40 Original Alabama State-Law Real Estate Questions
// Exact 1:1 match to the Pearson VUE Alabama Real Estate Candidate Handbook (#093300, Outlines pp. 09–10)
// Covers all 10 official Pearson VUE / AREC Salesperson State content domains:
//   1. Violations Which May Result in Disciplinary Actions (15 Qs — 15/40 official, 37.5%)
//   2. Licensing Requirements (7 Qs — 7/40 official, 17.5%)
//   3. Broker Licenses, Company Licenses & Place of Business (5 Qs — 5/40 official, 12.5%)
//   4. RECAD — Real Estate Consumers Agency & Disclosure Act (3 Qs — 3/40 official, 7.5%)
//   5. License Status (2 Qs — 2/40 official, 5.0%)
//   6. Recovery Fund (2 Qs — 2/40 official, 5.0%)
//   7. Disciplinary Actions and Process (2 Qs — 2/40 official, 5.0%)
//   8. Trust Funds (2 Qs — 2/40 official, 5.0%)
//   9. Purpose of License Law & Role of Commission (1 Q — 1/40 official, 2.5%)
//  10. Estimated Closing Statement (1 Q — 1/40 official, 2.5%)
export const AL_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN 1: Violations Which May Result in Disciplinary Actions (15 Qs — 37.5%)
  // =========================================================================
  {
    id: "al-1",
    topic: "Violations & Disciplinary Actions",
    question:
      "An Alabama salesperson knows a listed home's septic system recently failed inspection, causing raw sewage backup. Because Alabama follows caveat emptor for used residential resales, the seller tells the agent to say nothing. What must the agent do under Ala. Code § 34-27-36?",
    options: [
      "Disclose the known health and safety defect—concealing a known material defect affecting health or safety is a license law violation even in a caveat emptor state",
      "Remain silent because Alabama is a caveat emptor state and the seller instructed confidentiality",
      "Wait until the buyer hires an independent septic inspector and disclose only if the inspector asks",
      "Disclose the issue only after the earnest money check clears escrow",
    ],
    correctIndex: 0,
    explanation:
      "Although Alabama follows caveat emptor for used residential resales, licensees are strictly prohibited from making substantial misrepresentations or concealing known material defects that pose a direct health or safety hazard (Ala. Code § 34-27-36(a)(2)–(3)). Client confidentiality never overrides the duty to disclose known health/safety hazards.",
    statuteRef: "Ala. Code § 34-27-36(a)(2)–(3)",
  },
  {
    id: "al-2",
    topic: "Violations & Disciplinary Actions",
    question:
      "A salesperson visits a homeowner whose property is currently under an exclusive right-to-sell listing with another Alabama brokerage and urges the seller to cancel that contract so she can relist it for a lower commission. Which violation under Ala. Code § 34-27-36 has occurred?",
    options: [
      "No violation, because offering a lower commission is protected price competition",
      "Inducing a party to a contract of sale, lease, or listing agreement to break the contract to substitute a new one",
      "A violation only if the seller actually signs a new listing agreement before the first one expires",
      "A minor advertising infraction punishable only by a written warning",
    ],
    correctIndex: 1,
    explanation:
      "Ala. Code § 34-27-36(a)(13) expressly prohibits inducing any party to a contract of sale, lease, or listing agreement to break the contract for the purpose of substituting a new contract—even if the seller ultimately refuses to cancel.",
    statuteRef: "Ala. Code § 34-27-36(a)(13)",
  },
  {
    id: "al-3",
    topic: "Violations & Disciplinary Actions",
    question:
      "An Alabama salesperson runs a Facebook ad for a new listing showing her name, personal cell number, and a link to her personal website, but omits her brokerage company's name. Under AREC Rule 790-X-3-.16 and Ala. Code § 34-27-36, why is this ad non-compliant?",
    options: [
      "Licensees are prohibited from advertising listings on social media",
      "The ad is compliant as long as her individual AREC license number appears in the caption",
      "Every real estate advertisement must clearly and conspicuously display the name of the brokerage company and be conducted under the qualifying broker's supervision",
      "Company name disclosure applies only to print newspapers and yard signs, not digital ads",
    ],
    correctIndex: 2,
    explanation:
      "Under Ala. Code § 34-27-36(a)(12) and AREC Rule 790-X-3-.16, blind advertising is prohibited: all ads—including social media and websites—must conspicuously identify the brokerage company name and be supervised by the qualifying broker.",
    statuteRef: "Ala. Code § 34-27-36(a)(12); Rule 790-X-3-.16",
  },
  {
    id: "al-4",
    topic: "Violations & Disciplinary Actions",
    question:
      "A seller agrees to let an Alabama licensee market his home for 90 days and says, 'Just keep anything you get over $300,000 as your commission.' Why must the licensee refuse this arrangement?",
    options: [
      "It is legal only on commercial properties and unimproved land",
      "Net listings are legal in Alabama only if the seller nets at least $250,000",
      "Net listings are permitted if the qualifying broker initials the margin",
      "Net listings are prohibited under Alabama license law because they create an inherent conflict of interest",
    ],
    correctIndex: 3,
    explanation:
      "Under Ala. Code § 34-27-36(a)(22), accepting a net listing—where the broker's compensation is the difference between a fixed net price to the seller and the actual sale price—is a prohibited violation in Alabama.",
    statuteRef: "Ala. Code § 34-27-36(a)(22)",
  },
  {
    id: "al-5",
    topic: "Violations & Disciplinary Actions",
    question:
      "A salesperson drafts an exclusive listing agreement that states the listing will 'remain in effect until the property is sold' with no definite calendar termination date. How does Alabama license law treat this contract?",
    options: [
      "A disciplinary violation—written listing agreements in Alabama must include a definite expiration date",
      "Valid if the seller writes 'Agreed' next to the clause",
      "Valid, because Alabama automatically implies a 180-day expiration date",
      "Permitted only for open listings, not exclusive right-to-sell listings",
    ],
    correctIndex: 0,
    explanation:
      "Ala. Code § 34-27-36(a)(21) makes failing to include a fixed, definite expiration date in a written listing agreement (or including an automatic renewal clause without proper statutory compliance) a ground for AREC disciplinary action.",
    statuteRef: "Ala. Code § 34-27-36(a)(21)",
  },
  {
    id: "al-6",
    topic: "Violations & Disciplinary Actions",
    question:
      "An Alabama salesperson agrees to list and sell his mother's residential home. What disclosure is required under Ala. Code § 34-27-36?",
    options: [
      "No disclosure is needed because his mother is not a licensed real estate broker",
      "He must disclose in writing his familial relationship and licensee status to prospective buyers before any offer is signed",
      "Disclosure is required only if the salesperson personally holds partial title to the property",
      "He must transfer the listing to an unrelated brokerage before marketing the home",
    ],
    correctIndex: 1,
    explanation:
      "Under Ala. Code § 34-27-36(a)(6)–(7), a licensee must disclose in writing their licensed status and any personal or close family interest (buying, selling, or representing an immediate family member) to all parties so buyers are not misled about potential conflicts of interest.",
    statuteRef: "Ala. Code § 34-27-36(a)(6)–(7)",
  },
  {
    id: "al-7",
    topic: "Violations & Disciplinary Actions",
    question:
      "How long must an Alabama qualifying broker retain copies of transaction records, contracts, listing agreements, and trust fund ledgers under Ala. Code § 34-27-36(b)(8)c?",
    options: ["1 year", "2 years", "3 years", "5 years"],
    correctIndex: 2,
    explanation:
      "Ala. Code § 34-27-36(b)(8)c requires qualifying brokers to maintain complete records of all trust funds and real estate transaction documents for at least 3 years, showing ownership, deposit dates, and withdrawal dates.",
    statuteRef: "Ala. Code § 34-27-36(b)(8)c",
  },
  {
    id: "al-8",
    topic: "Violations & Disciplinary Actions",
    question:
      "An Alabama licensee wants to thank a past client (who is not licensed in real estate) for referring a homebuyer who just closed. May the licensee pay the past client a $300 cash referral fee?",
    options: [
      "Yes, because referral fees under $500 are exempt from Alabama license law",
      "Yes, if the payment is made by check from the qualifying broker's operating account",
      "Yes, as long as the buyer signs a written acknowledgment at closing",
      "No—paying or splitting a commission, fee, or valuable consideration with an unlicensed person for real estate referral services is a violation of Ala. Code § 34-27-36",
    ],
    correctIndex: 3,
    explanation:
      "Under Ala. Code § 34-27-36(a)(19), paying a commission, referral fee, or valuable consideration to an unlicensed person for performing acts requiring a real estate license—including procuring prospects—is strictly prohibited.",
    statuteRef: "Ala. Code § 34-27-36(a)(19)",
  },
  {
    id: "al-9",
    topic: "Violations & Disciplinary Actions",
    question:
      "To boost weekend traffic at a new subdivision, an Alabama salesperson advertises: 'Every buyer who tours this weekend enters a raffle to win a free $2,500 appliance package!' Why is this promotion prohibited?",
    options: [
      "Alabama law prohibits licensees from using lotteries, raffles, or games of chance to induce real estate transactions",
      "The prize value exceeds the $1,000 statutory advertising cap",
      "Appliances cannot be transferred alongside residential real property",
      "It is prohibited only if the builder refuses to co-sign the flyer",
    ],
    correctIndex: 0,
    explanation:
      "Ala. Code § 34-27-36(a)(15) explicitly prohibits offering free lots or conducting lotteries, contests, or games of chance for the purpose of influencing a buyer or prospective buyer to purchase or lease real estate.",
    statuteRef: "Ala. Code § 34-27-36(a)(15)",
  },
  {
    id: "al-10",
    topic: "Violations & Disciplinary Actions",
    question:
      "A listing agent receives a written offer for $285,000 on Monday morning while expecting a stronger $310,000 offer from another buyer later that afternoon. The agent holds the $285,000 offer until Tuesday to present both together. Did the agent violate Alabama license law?",
    options: [
      "No, because waiting 24 hours gives the seller better negotiating leverage",
      "Yes—licensees must promptly present all written offers to the seller unless the seller has given prior written instructions to the contrary",
      "No, because the lower offer was clearly below the seller's asking price",
      "Yes, but only if the first buyer withdraws the offer before Tuesday",
    ],
    correctIndex: 1,
    explanation:
      "Under Ala. Code § 34-27-36(a)(20) and AREC rules, a licensee must promptly present every written offer to the seller as soon as reasonably possible—withholding an offer to wait for another bid violates the licensee's statutory duty.",
    statuteRef: "Ala. Code § 34-27-36(a)(20)",
  },
  {
    id: "al-11",
    topic: "Violations & Disciplinary Actions",
    question:
      "A buyer signs a purchase contract at the agent's office, and the agent promises to email a copy 'once the seller signs next week.' What rule regarding handling of documents did the agent violate?",
    options: [
      "None—copies are only required after both parties execute the contract",
      "Only the qualifying broker is permitted to distribute signed contract copies",
      "Licensees must give a copy of any real estate document to every person signing it at the time of signature",
      "Electronic copies are prohibited in Alabama residential transactions",
    ],
    correctIndex: 2,
    explanation:
      "Ala. Code § 34-27-36(a)(18) requires a licensee to deliver a copy of any listing agreement, offer, contract, or other real estate document to any person signing it at the time their signature is obtained.",
    statuteRef: "Ala. Code § 34-27-36(a)(18)",
  },
  {
    id: "al-12",
    topic: "Violations & Disciplinary Actions",
    question:
      "An Alabama salesperson is convicted of a felony involving fraud in a non-real-estate business dispute. Within what timeframe must the licensee notify the Alabama Real Estate Commission (AREC)?",
    options: [
      "No notice is required because the offense did not involve real estate",
      "Only at the next biennial license renewal on September 30",
      "Within 90 days after completing probation",
      "Within 10 days of the conviction or judgment",
    ],
    correctIndex: 3,
    explanation:
      "Under Ala. Code § 34-27-36(a)(23) and § 34-27-31, licensees must notify AREC in writing within 10 days of a criminal conviction, guilty/nolo contendere plea, or adverse civil judgment/lawsuit disposition involving moral turpitude or real estate conduct.",
    statuteRef: "Ala. Code § 34-27-36(a)(23)",
  },
  {
    id: "al-13",
    topic: "Violations & Disciplinary Actions",
    question:
      "An Alabama salesperson receives a $2,000 bonus check written directly to her by a homebuilder at closing for selling a spec home. May she deposit the check directly into her personal bank account?",
    options: [
      "No—a salesperson may accept compensation for real estate services ONLY through their supervising qualifying broker",
      "Yes, if she reports the $2,000 to her qualifying broker by year-end for 1099 tax filing",
      "Yes, because builder bonuses are separate from brokerage commissions",
      "Yes, provided the buyer consents in writing on the Closing Disclosure",
    ],
    correctIndex: 0,
    explanation:
      "Under Ala. Code § 34-27-36(a)(10) and § 34-27-34, a salesperson or associate broker may never accept a commission, bonus, or valuable consideration directly from anyone other than their qualifying broker.",
    statuteRef: "Ala. Code § 34-27-36(a)(10); § 34-27-34",
  },
  {
    id: "al-14",
    topic: "Violations & Disciplinary Actions",
    question:
      "Under Alabama Act 2025-380 (HB 382, effective October 1, 2025), what is the MAXIMUM administrative fine AREC may levy per violation against a licensee found guilty of violating Alabama license law?",
    options: [
      "$1,000",
      "$5,000",
      "$2,500",
      "$10,000",
    ],
    correctIndex: 1,
    explanation:
      "Act 2025-380 (HB 382), effective October 1, 2025, amended Ala. Code § 34-27-36 to double AREC's maximum administrative fine per violation from $2,500 to $5,000. Watch out for outdated study decks still citing the old $2,500 cap.",
    statuteRef: "Ala. Code § 34-27-36 (Act 2025-380, eff. 10/1/2025)",
  },
  {
    id: "al-15",
    topic: "Violations & Disciplinary Actions",
    question:
      "An Alabama licensee offers a buyer a closing-cost rebate as an inducement to purchase a home through her brokerage. Under Ala. Code § 34-27-36(a)(14) and AREC rules, which statement is accurate?",
    options: [
      "Cash rebates paid 'under the table' after closing are permitted if under $1,000",
      "All price reductions and commission credits are banned in Alabama under every circumstance",
      "Undisclosed rebates or kickbacks to a transaction party are prohibited, and any lawful commission reduction/credit must be fully disclosed to all parties and the lender",
      "Rebates are allowed without lender disclosure as long as the seller agrees",
    ],
    correctIndex: 2,
    explanation:
      "Ala. Code § 34-27-36(a)(14) prohibits secret rebates, kickbacks, or undisclosed inducements. Any lawful brokerage credit or commission adjustment must be transparent, documented in writing, and disclosed to all transaction parties and the mortgage lender.",
    statuteRef: "Ala. Code § 34-27-36(a)(14)",
  },

  // =========================================================================
  // DOMAIN 2: Licensing Requirements (7 Qs — 17.5%)
  // =========================================================================
  {
    id: "al-16",
    topic: "Licensing Requirements",
    question:
      "Which of the following individuals is EXEMPT from holding an Alabama real estate license under Ala. Code § 34-27-2?",
    options: [
      "An unlicensed assistant who negotiates rental terms and collects security deposits for a flat monthly salary",
      "A college student who lists apartments for multiple landlords in exchange for free rent",
      "A friend who receives a $500 fee for finding a buyer for a neighbor's lake house",
      "A homeowner selling her own personal residence without a broker",
    ],
    correctIndex: 3,
    explanation:
      "Under Ala. Code § 34-27-2(b), property owners handling their own real estate are exempt from licensure. Negotiating leases for others, procuring buyers for a fee, or receiving free rent as compensation for listing multiple landlords' properties all require a license.",
    statuteRef: "Ala. Code § 34-27-2(b)",
  },
  {
    id: "al-17",
    topic: "Licensing Requirements",
    question:
      "What are the minimum statutory age and education qualifications to apply for an Alabama temporary salesperson license under Ala. Code § 34-27-32?",
    options: [
      "At least 19 years old, high school diploma or GED, U.S. citizen or lawful permanent resident, and 60 hours of AREC-approved pre-license coursework",
      "At least 18 years old, high school diploma or GED, and 45 hours of pre-license coursework",
      "At least 21 years old, associate degree, and 75 hours of pre-license coursework",
      "At least 19 years old with no high school diploma requirement if the applicant passes the Pearson VUE exam",
    ],
    correctIndex: 0,
    explanation:
      "Ala. Code § 34-27-32 requires salesperson applicants to be at least 19 years old (Alabama's age of majority), hold a high school diploma or GED, be a U.S. citizen or legally present permanent resident, and complete a 60-hour approved pre-license course.",
    statuteRef: "Ala. Code § 34-27-32",
  },
  {
    id: "al-18",
    topic: "Licensing Requirements",
    question:
      "A candidate finishes her 60-hour Alabama pre-license course on March 1 and passes the Pearson VUE exam on May 10. What are her two strict statutory deadlines for passing the exam and submitting her license application?",
    options: [
      "1 year from course completion to pass the exam, and 6 months after passing to apply",
      "6 months from course completion to pass the exam, and 90 days after passing to submit the license application",
      "90 days from course completion to pass the exam, and 1 year after passing to apply",
      "6 months from course completion to pass the exam, and 180 days after passing to apply",
    ],
    correctIndex: 1,
    explanation:
      "Per Ala. Code § 34-27-32 and Pearson VUE Handbook #093300, candidates must pass the exam within 6 months of completing the 60-hour course (or retake the entire 60-hour course), and passing exam results are valid for only 90 days to submit the license application.",
    statuteRef: "Ala. Code § 34-27-32; Pearson VUE #093300",
  },
  {
    id: "al-19",
    topic: "Licensing Requirements",
    question:
      "An Alabama temporary salesperson receives her active temporary license on January 15. What happens if she fails to complete the mandatory 30-hour post-license course within 6 months, and what is her absolute deadline before the temporary license lapses?",
    options: [
      "The license stays active for 12 months, then converts to inactive for another 12 months",
      "The temporary license is permanently revoked at 6 months with no grace period",
      "The license drops to inactive after 6 months; she has 12 months total from issuance to complete the 30-hour course and apply for an original license before the temporary license lapses",
      "She can renew the temporary license indefinitely by paying $150 every 6 months",
    ],
    correctIndex: 2,
    explanation:
      "Under Ala. Code § 34-27-33, a temporary salesperson license remains active for only 6 months unless the 30-hour post-license course is completed and an original license is issued. If unfinished at 6 months, it drops to inactive, and if not completed within 12 months of issuance (whether active or inactive), the temporary license lapses completely.",
    statuteRef: "Ala. Code § 34-27-33",
  },
  {
    id: "al-20",
    topic: "Licensing Requirements",
    question:
      "How many clock hours of continuing education (CE) must an active Alabama salesperson complete for each two-year renewal period ending September 30 of even-numbered years?",
    options: [
      "12 hours every 2 years (no mandatory topic)",
      "30 hours every 2 years",
      "24 hours every 2 years, including 6 hours of agency law",
      "15 hours every 2 years, including the mandatory 3-hour Risk Management course",
    ],
    correctIndex: 3,
    explanation:
      "Under Ala. Code § 34-27-35, active licensees must complete 15 clock hours of AREC-approved continuing education every 2-year license period (October 1–September 30 of even-numbered years), including 3 hours of Commission-required Risk Management plus 12 elective hours.",
    statuteRef: "Ala. Code § 34-27-35",
  },
  {
    id: "al-21",
    topic: "Licensing Requirements",
    question:
      "An active Alabama salesperson wants to upgrade to a Broker license. What experience and education prerequisites are required under Ala. Code § 34-27-32?",
    options: [
      "24 months of active real estate license experience in any state within the 36 months immediately preceding application, plus a 60-hour broker pre-license course",
      "12 months of active salesperson experience within the past 24 months plus a 45-hour broker course",
      "36 months of active Alabama-only experience plus a 90-hour broker course",
      "No experience requirement if the candidate passes the 120-question broker exam",
    ],
    correctIndex: 0,
    explanation:
      "To qualify for an Alabama Broker license under Ala. Code § 34-27-32, an applicant must have held an active real estate license in any state for at least 24 months during the 36 months immediately prior to applying and complete a 60-hour approved broker course.",
    statuteRef: "Ala. Code § 34-27-32",
  },
  {
    id: "al-22",
    topic: "Licensing Requirements",
    question:
      "A licensed Georgia real estate broker wants to co-broker a single commercial property sale in Alabama without obtaining an Alabama reciprocal license. Under Ala. Code § 34-27-3 and Act 2025-380, which condition MUST be satisfied?",
    options: [
      "The out-of-state broker may market the property independently in Alabama as long as they notify AREC after closing",
      "The out-of-state broker must enter into a written co-brokerage agreement with an Alabama qualifying broker, file required documentation with AREC, and cannot conduct independent brokerage activities outside that agreement",
      "Out-of-state co-brokerage is completely illegal in Alabama",
      "The Georgia broker only needs verbal permission from the Alabama seller",
    ],
    correctIndex: 1,
    explanation:
      "Under Ala. Code § 34-27-3 (tightened by Act 2025-380 / HB 382), an out-of-state broker may co-broker in Alabama only through a written co-brokerage agreement with an Alabama qualifying broker and in strict compliance with AREC filing and supervision rules.",
    statuteRef: "Ala. Code § 34-27-3 (Act 2025-380)",
  },

  // =========================================================================
  // DOMAIN 3: Broker Licenses, Company Licenses & Place of Business (5 Qs — 12.5%)
  // =========================================================================
  {
    id: "al-23",
    topic: "Broker & Company Licenses",
    question:
      "A real estate firm opens a second satellite branch office 15 miles away from its main office in Birmingham. What licensing requirement applies to the branch office under Ala. Code § 34-27-34?",
    options: [
      "No separate license is needed as long as it uses the same brokerage name",
      "A salesperson with 5 years of experience may serve as the branch's qualifying broker",
      "The branch office must obtain a separate branch office company license from AREC and operate under a designated qualifying broker",
      "Branch offices are only required to register with the county probate office, not AREC",
    ],
    correctIndex: 2,
    explanation:
      "Under Ala. Code § 34-27-34, each place of business or branch office must hold its own company license from AREC and be supervised by a qualifying broker.",
    statuteRef: "Ala. Code § 34-27-34",
  },
  {
    id: "al-24",
    topic: "Broker & Company Licenses",
    question:
      "May one licensed Alabama broker serve as the qualifying broker for two separate real estate companies at the same time?",
    options: [
      "No—a broker may never be qualifying broker for more than one company",
      "Only if one of the companies handles exclusively residential leases",
      "Yes, with no address or location restriction anywhere in the state",
      "Yes, provided both companies are located at the exact same physical street address (or as permitted under AREC rules with written disclosure/consent)",
    ],
    correctIndex: 3,
    explanation:
      "Under Ala. Code § 34-27-34(a), a broker may serve as qualifying broker for more than one company only if all such companies operate from the same physical location (same street address), ensuring active daily supervision.",
    statuteRef: "Ala. Code § 34-27-34(a)",
  },
  {
    id: "al-25",
    topic: "Broker & Company Licenses",
    question:
      "A sole qualifying broker of an Alabama brokerage suddenly passes away. To keep existing transactions and licensees active while the firm transitions, what is the maximum duration for a temporary qualifying broker?",
    options: [
      "6 months, under a temporary qualifying broker designated to AREC (who may be a licensed salesperson or broker affiliated with the firm if no broker is available)",
      "30 days, with no extensions",
      "12 months automatically without notifying AREC",
      "The company must immediately shut down and cancel all pending listings",
    ],
    correctIndex: 0,
    explanation:
      "Under Ala. Code § 34-27-34 and AREC Rule 790-X-2-.07, upon the death or disability of a qualifying broker, AREC may authorize a temporary qualifying broker for up to 6 months so the company can continue operations while arranging a permanent qualifying broker.",
    statuteRef: "Ala. Code § 34-27-34; Rule 790-X-2-.07",
  },
  {
    id: "al-26",
    topic: "Broker & Company Licenses",
    question:
      "What distinguishes an Associate Broker from a Qualifying Broker under Alabama license law?",
    options: [
      "An associate broker cannot list properties without a qualifying broker co-signing every listing",
      "An associate broker has passed the broker exam and holds a broker license, but works under the supervision of a qualifying broker and is not responsible for company trust accounts or supervising other licensees",
      "An associate broker is exempt from Alabama's 15-hour biennial CE requirement",
      "An associate broker may accept commissions directly from clients without going through the company",
    ],
    correctIndex: 1,
    explanation:
      "Under Ala. Code § 34-27-2 and § 34-27-34, an associate broker holds a broker's license but chooses to affiliate under a qualifying broker. Like a salesperson, an associate broker must receive compensation only through the qualifying broker and does not carry company-wide supervisory liability.",
    statuteRef: "Ala. Code § 34-27-2; § 34-27-34",
  },
  {
    id: "al-27",
    topic: "Broker & Company Licenses",
    question:
      "A newly licensed Alabama broker plans to open a solo brokerage operating out of a spare bedroom in her home. Which rule governs operating a brokerage from a residence?",
    options: [
      "Operating a real estate brokerage from a private residence is strictly illegal in Alabama",
      "It is permitted only if the broker lives in an unincorporated rural county",
      "It is permitted if local zoning allows it, the office is a definite place of business where records are maintained for AREC inspection, and required signage/licensing rules are met",
      "Home-based brokerages are exempt from AREC trust account audits",
    ],
    correctIndex: 2,
    explanation:
      "Under Ala. Code § 34-27-34, a broker may maintain a place of business in a residence provided it complies with local zoning ordinances, maintains a definite office space for required records accessible to AREC inspectors, and holds a valid company license.",
    statuteRef: "Ala. Code § 34-27-34",
  },

  // =========================================================================
  // DOMAIN 4: RECAD — Real Estate Consumers Agency & Disclosure Act (3 Qs — 7.5%)
  // =========================================================================
  {
    id: "al-28",
    topic: "RECAD (Agency & Disclosure)",
    question:
      "Under Alabama Act 2025-59 (HB 230, effective April 18, 2025), a prospective homebuyer asks an Alabama licensee to show her three listed homes this afternoon, but refuses to sign a written buyer brokerage agreement beforehand. What does Alabama's RECAD statute (§ 34-27-82) state?",
    options: [
      "The licensee is legally prohibited from showing any property until a written buyer brokerage agreement is signed",
      "The licensee automatically becomes a single fiduciary agent for the buyer during the tour",
      "The licensee must charge a flat $100 showing fee before unlocking the door",
      "Under Alabama law, a consumer may NOT be required to enter into a written brokerage agreement merely for a licensee to show a property—though the mandatory RECAD disclosure must be given as soon as reasonably possible and a written agreement is required before submitting an offer",
    ],
    correctIndex: 3,
    explanation:
      "Act 2025-59 (HB 230), effective April 18, 2025, amended Ala. Code § 34-27-82 to explicitly provide that a consumer may not be required to enter into a written brokerage agreement for a licensee to show a property. Distinguish this Alabama statutory rule from national MLS policies—and note that RECAD disclosure is still required as soon as reasonably possible, with a written brokerage agreement required before submitting an offer or listing.",
    statuteRef: "Ala. Code § 34-27-82 (Act 2025-59, eff. 4/18/2025)",
  },
  {
    id: "al-29",
    topic: "RECAD (Agency & Disclosure)",
    question:
      "Under Alabama Act 2025-380 (HB 382, effective October 1, 2025), if an Alabama licensee assists a consumer without a signed written agency agreement, what is the licensee's default statutory role?",
    options: [
      "Transaction facilitator (assisting the party as a customer without fiduciary agency advocacy)",
      "Limited consensual dual agent",
      "Sub-agent of the seller",
      "Implied single agent",
    ],
    correctIndex: 0,
    explanation:
      "Act 2025-380 (HB 382, eff. Oct 1, 2025) modernized RECAD (§ 34-27-81 & § 34-27-82) by replacing the old term 'transaction broker' with 'transaction facilitator' and eliminating subagency. Without a written agency agreement, a licensee defaults to a transaction facilitator serving the consumer as a customer with statutory baseline duties (§ 34-27-84), not a fiduciary agent.",
    statuteRef: "Ala. Code §§ 34-27-81, 34-27-82 (Act 2025-380, eff. 10/1/2025)",
  },
  {
    id: "al-30",
    topic: "RECAD (Agency & Disclosure)",
    question:
      "Under Alabama's updated RECAD framework (Act 2025-380, eff. Oct 1, 2025), how can one Alabama brokerage represent both the seller and the buyer in the same in-house transaction WITHOUT triggering Dual Agency?",
    options: [
      "By having the same agent represent both parties verbally under 'Limited Consensual Dual Agency'",
      "Through Designated Single Agency, where the qualifying broker designates different licensees within the same firm to exclusively represent the seller and the buyer separately",
      "By converting both clients into customers without telling them",
      "One brokerage can never represent both sides of the same transaction in Alabama",
    ],
    correctIndex: 1,
    explanation:
      "Act 2025-380 abolished the legacy 'Limited Consensual Dual Agency' label, replacing it with Dual Agency (requiring informed written consent from all parties) and formally authorizing Designated Single Agency—allowing a qualifying broker to assign separate licensees in the same company to represent the buyer and seller exclusively without automatically creating dual agency.",
    statuteRef: "Ala. Code § 34-27-82 (Act 2025-380, eff. 10/1/2025)",
  },

  // =========================================================================
  // DOMAIN 5: License Status (2 Qs — 5.0%)
  // =========================================================================
  {
    id: "al-31",
    topic: "License Status",
    question:
      "An active Alabama salesperson leaves Brokerage A on Tuesday to join Brokerage B. What is the legal status of her license between the moment Brokerage A releases it and the moment AREC processes her transfer to Brokerage B?",
    options: [
      "Active, with a 15-day grace period to keep showing homes",
      "Suspended pending a formal AREC hearing",
      "Inactive—she cannot practice real estate until her new qualifying broker and AREC complete the transfer",
      "Converted to a temporary broker license",
    ],
    correctIndex: 2,
    explanation:
      "Under Ala. Code § 34-27-34 and § 34-27-35, a salesperson cannot practice real estate without an active qualifying broker. When released by a qualifying broker, the license becomes inactive until AREC receives and processes the transfer application with the new qualifying broker.",
    statuteRef: "Ala. Code §§ 34-27-34, 34-27-35",
  },
  {
    id: "al-32",
    topic: "License Status",
    question:
      "An Alabama salesperson places her original license on inactive status for 18 months while caring for a family member. What must she do to reactivate her license before practicing again?",
    options: [
      "Retake the entire 120-question Pearson VUE exam",
      "Complete the 30-hour post-license course a second time",
      "Simply notify her new broker by email—inactive licensees are exempt from CE",
      "Pay the transfer/activation fee, affiliate with an active qualifying broker, and complete any required continuing education (15 hours) for the current/prior renewal period",
    ],
    correctIndex: 3,
    explanation:
      "Under Ala. Code § 34-27-35, an inactive licensee does not need to complete CE while staying inactive, but MUST complete the required 15 hours of continuing education (including Risk Management), pay applicable fees, and affiliate with a qualifying broker before reactivating.",
    statuteRef: "Ala. Code § 34-27-35",
  },

  // =========================================================================
  // DOMAIN 6: Recovery Fund (2 Qs — 5.0%)
  // =========================================================================
  {
    id: "al-33",
    topic: "Recovery Fund",
    question:
      "Three buyers are defrauded by the same Alabama licensee in a SINGLE real estate transaction and obtain an uncollectible court judgment totaling $60,000. What is the maximum total payout from the Alabama Real Estate Recovery Fund for this single transaction under Ala. Code § 34-27-31?",
    options: [
      "$25,000",
      "$15,000",
      "$50,000",
      "$60,000",
    ],
    correctIndex: 0,
    explanation:
      "Under Ala. Code § 34-27-31, the Alabama Real Estate Recovery Fund is capped at $25,000 maximum for any ONE transaction (regardless of the number of claimants or parcels involved) and $50,000 aggregate per licensee across multiple transactions.",
    statuteRef: "Ala. Code § 34-27-31",
  },
  {
    id: "al-34",
    topic: "Recovery Fund",
    question:
      "What happens to an Alabama licensee's license if the Alabama Real Estate Recovery Fund pays out a claim on their behalf, and how is the fund normally funded?",
    options: [
      "The license remains active as long as the licensee pays a $500 surcharge; funded by $100 annual dues",
      "The license is automatically revoked and cannot be reinstated until the licensee repays the full amount plus interest; initially funded by a $30 fee per new active licensee (with a $500,000 minimum balance)",
      "The license is suspended for 30 days only; funded exclusively by state sales tax",
      "Only the qualifying broker's license is affected; funded by Pearson VUE exam fees",
    ],
    correctIndex: 1,
    explanation:
      "Under Ala. Code § 34-27-31, new active licensees pay a $30 Recovery Fund fee (the Commission may assess licensees if the balance drops below $500,000). When a payout is made from the fund, the offending licensee's license is revoked and cannot be reinstated until the fund is repaid in full with interest.",
    statuteRef: "Ala. Code § 34-27-31",
  },

  // =========================================================================
  // DOMAIN 7: Disciplinary Actions and Process (2 Qs — 5.0%)
  // =========================================================================
  {
    id: "al-35",
    topic: "Disciplinary Actions & Process",
    question:
      "When AREC files a formal disciplinary complaint against an Alabama licensee and schedules a hearing, how much advance notice must the accused licensee receive under Ala. Code § 34-27-37?",
    options: [
      "At least 5 calendar days",
      "At least 10 business days",
      "At least 15 days' notice served personally or by certified mail",
      "At least 30 days' notice by regular mail",
    ],
    correctIndex: 2,
    explanation:
      "Under Ala. Code § 34-27-37, an accused licensee must receive at least 15 days' advance notice of the time, date, and place of the formal hearing (served personally or by certified mail), with the right to appear in person or by counsel.",
    statuteRef: "Ala. Code § 34-27-37",
  },
  {
    id: "al-36",
    topic: "Disciplinary Actions & Process",
    question:
      "After an AREC disciplinary hearing results in a final order suspending a licensee's license, what legal remedy is available if the licensee believes AREC erred?",
    options: [
      "No appeal is permitted—AREC orders are final and unreviewable",
      "The licensee may continue practicing for 90 days while re-taking the state exam",
      "The licensee must appeal directly to Pearson VUE",
      "The licensee may apply for a rehearing with AREC or appeal the final order to the Circuit Court within the statutory appeal window under the Alabama Administrative Procedure Act",
    ],
    correctIndex: 3,
    explanation:
      "Under Ala. Code § 34-27-37 and § 34-27-38, a licensee aggrieved by a final AREC disciplinary order may request an application for rehearing or file a judicial appeal in Circuit Court in accordance with the Alabama Administrative Procedure Act.",
    statuteRef: "Ala. Code §§ 34-27-37, 34-27-38",
  },

  // =========================================================================
  // DOMAIN 8: Trust Funds (2 Qs — 5.0%)
  // =========================================================================
  {
    id: "al-37",
    topic: "Trust Funds",
    question:
      "On Friday afternoon, an Alabama salesperson receives a $5,000 earnest money check alongside a buyer's written offer. The contract contains no special holding instructions. Under AREC Rule 790-X-3-.03, what is required?",
    options: [
      "The salesperson must turn the check over to her qualifying broker immediately upon receipt, and the broker must deposit it into a separate, federally insured Alabama trust account as soon as the offer becomes a binding contract",
      "The salesperson may hold the check in her desk drawer until closing day",
      "The broker has 10 business days after closing to deposit the check into the firm's operating account",
      "The salesperson must deposit the check into her personal savings account until the seller signs",
    ],
    correctIndex: 0,
    explanation:
      "AREC Rule 790-X-3-.03 requires salespersons and associate brokers to turn over all trust funds to their qualifying broker immediately upon receipt. Cash must be deposited immediately, while earnest money checks without specific contract holding instructions must be deposited as soon as the offer becomes a binding contract into a separate, federally insured account at an Alabama financial institution.",
    statuteRef: "AREC Rule 790-X-3-.03",
  },
  {
    id: "al-38",
    topic: "Trust Funds",
    question:
      "A qualifying broker deposits $3,000 of a buyer's earnest money into the brokerage's general office operating account to cover payroll until closing next week. Which two serious violations has the broker committed?",
    options: [
      "Steering and blockbusting",
      "Commingling (mixing client trust funds with personal/business funds) and conversion (using client funds for unauthorized personal/business expenses)",
      "Blind advertising and net listing",
      "Puffing and redlining",
    ],
    correctIndex: 1,
    explanation:
      "Under Ala. Code § 34-27-36(a)(8) and Rule 790-X-3-.03, placing trust money into an operating account is commingling, and spending or using those funds for payroll is conversion—both are among the most severe violations resulting in license revocation and fines.",
    statuteRef: "Ala. Code § 34-27-36(a)(8); Rule 790-X-3-.03",
  },

  // =========================================================================
  // DOMAIN 9: Purpose of License Law & Role of Commission (1 Q — 2.5%)
  // =========================================================================
  {
    id: "al-39",
    topic: "Purpose of Law & Role of Commission",
    question:
      "Under Ala. Code § 34-27-7, how many members serve on the Alabama Real Estate Commission (AREC), how are they selected, and what distinguishes the consumer member?",
    options: [
      "5 members elected statewide; all must hold active broker licenses",
      "7 members appointed by the Alabama Association of REALTORS",
      "9 members appointed by the Governor with Senate confirmation; the consumer member must have been an Alabama resident for at least 10 years and NOT held a real estate license during the preceding 10 years",
      "12 members appointed by the Secretary of State; half must be attorneys",
    ],
    correctIndex: 2,
    explanation:
      "Ala. Code § 34-27-7 establishes a 9-member Alabama Real Estate Commission appointed by the Governor with Senate advice and consent (whose primary purpose is protecting the public interest). The consumer member must be an Alabama resident/citizen for at least 10 years and cannot have held a real estate license for the 10 years preceding appointment.",
    statuteRef: "Ala. Code § 34-27-7",
  },

  // =========================================================================
  // DOMAIN 10: Estimated Closing Statement (1 Q — 2.5%)
  // =========================================================================
  {
    id: "al-40",
    topic: "Estimated Closing Statement",
    question:
      "An Alabama buyer's agent prepares a written offer on a single-family home, and the seller responds with a written counteroffer changing the purchase price and closing date. Under AREC Rule 790-X-3-.04, when must a written Estimated Closing Statement be furnished?",
    options: [
      "Only once, at least 24 hours before the closing table",
      "Only for the seller, because the lender already provides a Loan Estimate to the buyer",
      "Only if the buyer is using an FHA or VA mortgage loan",
      "Every time a licensee prepares or presents a written offer or counteroffer in a single-family residential sale—and the consumer/client must sign and date it to acknowledge receipt",
    ],
    correctIndex: 3,
    explanation:
      "Under AREC Rule 790-X-3-.04, in single-family residential sales, a licensee must furnish a complete written Estimated Closing Statement—and obtain the consumer's/client's dated signature acknowledging receipt—every time a written offer or counteroffer is prepared or presented. Signed copies must be retained in the qualifying broker's file.",
    statuteRef: "AREC Rule 790-X-3-.04",
  },
];

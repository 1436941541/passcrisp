import type { QuizQuestion } from "./stateQuestions";

// 50 Original Indiana State-Law Real Estate Questions
// Exact 1:1 match to the Pearson VUE Indiana Real Estate Content Outlines (#091501, eff. 02/2025)
// Covers all 5 official Pearson VUE / IREC Broker State content domains:
//   1. Statutes & Rules Governing Licensees (17 Qs — 17/50 official, 34%)
//   2. Statutory & Regulatory Requirements (12 Qs — 12/50 official, 24%)
//   3. Licensing (9 Qs — 9/50 official, 18%)
//   4. Real Estate Office Procedures (7 Qs — 7/50 official, 14%)
//   5. The Indiana Real Estate Commission (5 Qs — 5/50 official, 10%)
export const IN_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN 1: Statutes & Rules Governing Licensees (17 Qs — 34%)
  // =========================================================================
  {
    id: "in-1",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "In Indiana, a brokerage represents both the seller and the buyer in the same residential transaction. Under IC 25-34.1-10, what is this agency relationship legally called, and what is strictly required before it takes effect?",
    options: [
      "Limited Agency, requiring the informed written consent of both the seller and the buyer",
      "Transaction Brokerage, which applies automatically without written consent",
      "Facilitator Agency, requiring only verbal disclosure at the closing table",
      "Subagency, requiring approval from the Indiana Real Estate Commission",
    ],
    correctIndex: 0,
    explanation:
      "Indiana law refers to dual agency as Limited Agency (IC 25-34.1-10-12). A licensee may act as a limited agent only with the written, informed consent of both the seller and the buyer.",
    statuteRef: "IC 25-34.1-10-12",
  },
  {
    id: "in-2",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "Under IC 25-34.1-10-13, what must every Indiana real estate brokerage company maintain regarding agency relationships?",
    options: [
      "A verbal orientation script reviewed annually with IPLA",
      "A written office agency policy stating whether the brokerage permits or prohibits limited agency and describing the agency relationships it offers",
      "A mandatory policy requiring all brokers in the firm to practice limited agency",
      "A county-filed affidavit listing every active buyer agency contract",
    ],
    correctIndex: 1,
    explanation:
      "Under IC 25-34.1-10-13, every Indiana brokerage must adopt a written office policy that clearly identifies the agency relationships the brokerage offers, including whether it allows or declines limited agency.",
    statuteRef: "IC 25-34.1-10-13",
  },
  {
    id: "in-3",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "Which of the following pieces of information may an Indiana Limited Agent NOT disclose to the other party without written permission under IC 25-34.1-10-12?",
    options: [
      "The property's square footage listed in public tax records",
      "Known physical defects in the home's roof or foundation",
      "That the buyer is willing to pay more than the offered price or that the seller will accept less than the asking price",
      "The closing date written on the signed purchase agreement",
    ],
    correctIndex: 2,
    explanation:
      "A limited agent in Indiana owes neutral confidentiality to both parties and may NOT disclose confidential price motivations—such as the buyer's willingness to pay more or the seller's willingness to accept less—without written authorization, while still disclosing known material physical defects.",
    statuteRef: "IC 25-34.1-10-12",
  },
  {
    id: "in-4",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "An Indiana managing broker assigns Broker A in the office to represent the seller and Broker B in the same office to represent the buyer. Under IC 25-34.1-10, what is the agency status of the managing broker in this in-house transaction?",
    options: [
      "The managing broker represents only the seller as the listing office head",
      "The managing broker becomes a neutral witness with no agency duties",
      "In-house transactions are prohibited in Indiana unless the buyer hires an outside brokerage",
      "The managing broker (and the brokerage) acts as a Limited Agent while Broker A and Broker B owe duties to their respective clients",
    ],
    correctIndex: 3,
    explanation:
      "Under Indiana's in-house agency framework (IC 25-34.1-10), when a managing broker designates different brokers within the same company to represent opposite sides, the individual brokers represent their assigned clients, while the managing broker supervising both sides acts as a limited agent.",
    statuteRef: "IC 25-34.1-10",
  },
  {
    id: "in-5",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "A homeowner in Indianapolis is currently bound by an exclusive right-to-sell listing agreement with Brokerage X. A broker from Brokerage Y knocks on the door and urges the seller to cancel that listing and sign with Brokerage Y for a lower commission. How does Indiana license law view this conduct?",
    options: [
      "Prohibited improper inducement—a licensee may not induce a party to break an existing listing, lease, or purchase contract to substitute a new one",
      "Permissible competition as long as Brokerage Y's commission is lower",
      "Permissible if the current listing has fewer than 30 days remaining",
      "A violation only if the seller actually cancels the first listing",
    ],
    correctIndex: 0,
    explanation:
      "Under Indiana's standards of professional conduct (IC 25-34.1 / 876 IAC 8), inducing any party to a contract of sale, lease, or listing agreement to break the contract for the purpose of substituting a new contract is an unlawful disciplinary violation.",
    statuteRef: "IC 25-34.1; 876 IAC 8",
  },
  {
    id: "in-6",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "An Indiana broker decides to list and sell her own personally owned duplex. What disclosure is she required to make under Indiana licensee conduct rules?",
    options: [
      "No disclosure is needed because she is acting as a private owner",
      "She must disclose her licensed status in writing to prospective buyers and in any advertisements for the property",
      "She only needs to disclose her license status at the closing table",
      "She is prohibited from selling her own real estate while holding an active broker license",
    ],
    correctIndex: 1,
    explanation:
      "Indiana conduct rules under 876 IAC 8 require a licensee buying, selling, or leasing property in which they hold an ownership or financial interest to disclose their licensed status in writing to the other party so the public knows they are dealing with a licensed professional.",
    statuteRef: "876 IAC 8",
  },
  {
    id: "in-7",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "Which of the following is NOT one of the statutory duties an Indiana seller's broker owes to the seller client under IC 25-34.1-10-10?",
    options: [
      "Performing the terms of the agency relationship made with the seller",
      "Disclosing to the seller adverse material facts actually known by the licensee",
      "Guaranteeing the buyer's mortgage loan approval before closing",
      "Accounting in a timely manner for all money and property received",
    ],
    correctIndex: 2,
    explanation:
      "IC 25-34.1-10-10 obligates a seller's broker to perform the agency agreement, exercise reasonable skill and care, disclose known adverse material facts, and timely account for money/property—never to guarantee a buyer's financing approval.",
    statuteRef: "IC 25-34.1-10-10",
  },
  {
    id: "in-8",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "Under IC 25-34.1-10-11, what duty does an Indiana buyer's broker owe to the seller (a non-client) in a residential transaction?",
    options: [
      "No duties whatsoever, because fiduciary obligations run exclusively to the buyer",
      "Disclosing the buyer's maximum budget if the seller asks",
      "Negotiating the highest possible price on the seller's behalf",
      "Treating the seller honestly and not knowingly giving false information",
    ],
    correctIndex: 3,
    explanation:
      "While a buyer's broker promotes the buyer's interests under IC 25-34.1-10-11, Indiana statute requires licensees to treat all parties honestly and prohibits knowingly giving false information to a non-client seller.",
    statuteRef: "IC 25-34.1-10-11",
  },
  {
    id: "in-9",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "An Indiana broker notices a cracked foundation wall that the seller painted over before showings. The seller instructs the broker not to mention it to buyers. What must the broker do?",
    options: [
      "Disclose the known adverse material defect to prospective buyers, because statutory honesty and material-defect disclosure override a client's unlawful instruction",
      "Obey the seller's instruction because client confidentiality is absolute",
      "Wait until the buyer's home inspector finds the crack",
      "Mention the crack only if the buyer waives the inspection contingency",
    ],
    correctIndex: 0,
    explanation:
      "Under IC 25-34.1-10, a licensee must disclose known adverse material facts concerning the physical condition of the property. A client's instruction to conceal a known latent physical defect is unlawful and cannot be obeyed.",
    statuteRef: "IC 25-34.1-10-10",
  },
  {
    id: "in-10",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "A broker agrees to represent an Indiana commercial investor on an industrial warehouse acquisition despite having zero experience or training in commercial zoning, environmental assessments, or triple-net leases. Under Indiana's professional competency rules (876 IAC 8), what should the broker do?",
    options: [
      "Proceed alone and learn on the job to avoid losing the commission",
      "Decline the assignment or engage/associate with a competent, experienced broker and disclose that assistance to the client",
      "Have the buyer sign a waiver releasing the broker from Indiana license law",
      "Delegate the contract drafting to an unlicensed office assistant",
    ],
    correctIndex: 1,
    explanation:
      "Indiana rules governing incompetent practice (876 IAC 8) prohibit undertaking professional services outside a licensee's competence without associating with an experienced professional or referring the client.",
    statuteRef: "876 IAC 8",
  },
  {
    id: "in-11",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "A buyer asks an Indiana listing broker whether a murder occurred inside the house three years ago. The broker knows a murder did happen there. Under IC 32-21-6-5 and -6, how must the broker respond?",
    options: [
      "The broker may legally deny it because psychologically impacted events are protected from disclosure",
      "The broker must cancel the listing immediately",
      "Although Indiana does not require volunteering psychologically impacted facts, the broker may NOT intentionally misrepresent the fact when asked directly",
      "The broker must attach a police report to State Form 46234 before showing the home",
    ],
    correctIndex: 2,
    explanation:
      "Under IC 32-21-6-5 and -6, a death, felony, or other psychologically impacted event on a property does not require affirmative disclosure, but a licensee may NOT intentionally misrepresent the facts in response to a direct inquiry from a buyer.",
    statuteRef: "IC 32-21-6-5, -6",
  },
  {
    id: "in-12",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "An Indiana seller's home previously housed an illegal methamphetamine lab that has NOT been certified as decontaminated. Does Indiana's psychologically impacted property law (IC 32-21-6) excuse the broker from disclosing it?",
    options: [
      "Yes, because illegal drug manufacturing is classified solely as a psychological stigma",
      "Yes, if the seller sells the home 'as-is'",
      "Yes, unless the buyer specifically asks about meth labs in writing",
      "No—uncertified meth-lab contamination is a material physical health and safety condition that must be disclosed",
    ],
    correctIndex: 3,
    explanation:
      "Psychologically impacted property protections (IC 32-21-6) cover stigmas like deaths or felonies—not physical hazards. Uncertified methamphetamine-lab chemical contamination is a physical condition affecting health and safety and must be disclosed.",
    statuteRef: "IC 32-21-6; IC 32-21-5",
  },
  {
    id: "in-13",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "When an Indiana listing broker receives a written offer that is $45,000 below the seller's asking price and considers it insulting, what is the broker legally required to do?",
    options: [
      "Present the written offer promptly to the seller unless the seller has given written instructions not to present offers below a specified threshold",
      "Reject the offer verbally on the seller's behalf to save time",
      "Hold the offer for 5 business days to see if a higher offer arrives",
      "Return the offer to the buyer's broker without informing the seller",
    ],
    correctIndex: 0,
    explanation:
      "Under IC 25-34.1-10-10 and 876 IAC 8, a listing broker must present all written offers to and from the seller in a timely manner unless the seller has expressly waived presentation in writing.",
    statuteRef: "IC 25-34.1-10-10; 876 IAC 8",
  },
  {
    id: "in-14",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "Under Indiana licensee conduct rules, when a broker receives a referral fee or rebate from a home warranty company or lender in connection with a client's transaction, what is required?",
    options: [
      "Nothing, as long as the fee is under $500",
      "Full disclosure and written consent of the parties (and compliance with federal RESPA anti-kickback rules, which generally prohibit unearned settlement kickbacks)",
      "Depositing the fee into the brokerage's escrow account for 60 days",
      "Reporting the fee only on the broker's annual CE renewal",
    ],
    correctIndex: 1,
    explanation:
      "Accepting undisclosed compensation, rebates, or profits from a third party in a client's transaction violates Indiana licensee standards (876 IAC 8) and fiduciary duties; settlement-service kickbacks for referrals are also barred by federal RESPA.",
    statuteRef: "876 IAC 8; IC 25-34.1-10",
  },
  {
    id: "in-15",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "An Indiana broker's agency relationship with a seller expires without a sale. Which duty continues AFTER the termination of the agency agreement under IC 25-34.1-10?",
    options: [
      "Continuing to market the property on the MLS at no cost",
      "Paying the seller's property taxes during the holdover period",
      "Maintaining the confidentiality of confidential client information and accounting for all funds or property received during the agency",
      "Representing the seller automatically if the seller buys another home",
    ],
    correctIndex: 2,
    explanation:
      "Under IC 25-34.1-10, after an agency relationship ends, the broker has no further duty to perform agency services EXCEPT to account for all money/property received and to keep confidential information confidential unless authorized or required by law to disclose.",
    statuteRef: "IC 25-34.1-10-10",
  },
  {
    id: "in-16",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "Which of the following actions by an Indiana licensee is an example of unlawful 'steering' or discriminatory conduct prohibited by fair housing and licensee conduct rules?",
    options: [
      "Providing objective crime-statistics website links requested by a buyer",
      "Showing homes across multiple price tiers based solely on the buyer's stated budget",
      "Explaining how property tax caps work in different Indiana counties",
      "Directing a family with young children away from a quiet neighborhood because the broker assumes neighbors prefer retired residents",
    ],
    correctIndex: 3,
    explanation:
      "Channeling prospective buyers toward or away from neighborhoods based on familial status (a protected class) is illegal steering under federal and Indiana fair housing law and grounds for IREC discipline.",
    statuteRef: "IC 22-9.5; 876 IAC 8",
  },
  {
    id: "in-17",
    topic: "Statutes & Rules Governing Licensees",
    question:
      "An Indiana buyer's broker drafts an addendum adding complex custom legal clauses altering title warranties and boundary easements without using an approved form or consulting an attorney. What violation does this risk?",
    options: [
      "Unauthorized practice of law—brokers may fill in blanks on standard approved forms but may not draft original legal provisions",
      "Commingling of client funds",
      "Conversion of earnest money",
      "Blind advertising",
    ],
    correctIndex: 0,
    explanation:
      "Real estate brokers in Indiana may complete standard, attorney-prepared transaction forms by filling in factual blanks, but drafting custom legal clauses affecting legal rights constitutes the unauthorized practice of law and grounds for disciplinary action.",
    statuteRef: "IC 25-34.1; 876 IAC 8",
  },

  // =========================================================================
  // DOMAIN 2: Statutory & Regulatory Requirements (12 Qs — 24%)
  // =========================================================================
  {
    id: "in-18",
    topic: "Statutory & Regulatory Requirements",
    question:
      "Under Indiana's HEA 1068 (IC 25-34.1-12, effective July 1, 2024), which element is mandatory in a written buyer or seller agency agreement, and within how many days must a copy be given to the client?",
    options: [
      "An automatic renewal clause; copy delivered within 10 calendar days",
      "A definite date of expiration; copy delivered to the client within 3 business days of signing",
      "An open-ended clause stating 'until the buyer purchases a home'; copy delivered at closing",
      "A notarized signature; copy delivered within 48 hours",
    ],
    correctIndex: 1,
    explanation:
      "Under HEA 1068 (IC 25-34.1-12, effective July 1, 2024), Indiana requires written buyer and seller agency agreements (residential and commercial) to include a definite date of expiration—not 'until a home is purchased'—and requires delivering a copy to the client within 3 business days while retaining the original at the brokerage.",
    statuteRef: "IC 25-34.1-12 (HEA 1068)",
  },
  {
    id: "in-19",
    topic: "Statutory & Regulatory Requirements",
    question:
      "Which type of real estate transaction is expressly EXCLUDED from Indiana's HEA 1068 (IC 25-34.1-12) mandatory written agency agreement requirement?",
    options: [
      "Commercial warehouse purchases",
      "Residential single-family home purchases",
      "Real estate lease transactions",
      "New-construction residential buyer representation",
    ],
    correctIndex: 2,
    explanation:
      "HEA 1068 (IC 25-34.1-12) applies to both residential and commercial sales agency agreements (paper or electronic), but Indiana's statute does NOT apply to lease transactions.",
    statuteRef: "IC 25-34.1-12 (HEA 1068)",
  },
  {
    id: "in-20",
    topic: "Statutory & Regulatory Requirements",
    question:
      "A buyer's offer on an Indiana home receives final acceptance on Tuesday afternoon. Under 876 IAC 8-2-2, by when must the listing broker deposit the earnest money check into a federally insured escrow account (or deliver it per the purchase agreement)?",
    options: [
      "Within 72 calendar hours of offer submission",
      "Within 5 business days of the home inspection",
      "Within 24 hours of receiving the check, even before offer acceptance",
      "Within 2 banking days after final acceptance of the offer",
    ],
    correctIndex: 3,
    explanation:
      "Under 876 IAC 8-2-2 and IC 25-34.1-4-5, the listing broker must deposit earnest money into a federally insured escrow/trust account (or deliver it to the party designated in the purchase agreement) within 2 banking days after final acceptance—NOT '72 hours' or '5 business days.'",
    statuteRef: "IC 25-34.1-4-5; 876 IAC 8-2-2",
  },
  {
    id: "in-21",
    topic: "Statutory & Regulatory Requirements",
    question:
      "An Indiana residential purchase fails to close, and the buyer and seller dispute who is entitled to the $5,000 earnest money held in the brokerage's escrow account. Under 876 IAC 8-1-13, after sending certified-mail notice of intended disbursement, how long must the broker wait before releasing the funds if no lawsuit or written mutual release is received?",
    options: [
      "60 days",
      "15 days",
      "30 days",
      "90 days",
    ],
    correctIndex: 0,
    explanation:
      "Under 876 IAC 8-1-13, when earnest money is disputed and the broker sends written notice via certified mail specifying the intended disbursement, the broker may release the funds as stated in the letter if no lawsuit is filed and no written mutual release is executed within 60 days.",
    statuteRef: "876 IAC 8-1-13",
  },
  {
    id: "in-22",
    topic: "Statutory & Regulatory Requirements",
    question:
      "Under Indiana trust-account rules (IC 25-34.1-4-5), what may happen to interest earned on an interest-bearing real estate escrow account if the beneficiaries give written consent?",
    options: [
      "The broker automatically keeps the interest as an administrative fee without disclosure",
      "The interest may be transferred to a qualifying 501(c)(3) affordable housing fund (or distributed per written agreement of the parties)",
      "Interest-bearing escrow accounts are strictly illegal in Indiana",
      "All interest must be remitted to the Indiana Real Estate Recovery Fund",
    ],
    correctIndex: 1,
    explanation:
      "Under IC 25-34.1-4-5, with the written consent of the beneficiaries, interest earned on an Indiana real estate escrow/trust account may be transferred to a 501(c)(3) affordable housing organization.",
    statuteRef: "IC 25-34.1-4-5",
  },
  {
    id: "in-23",
    topic: "Statutory & Regulatory Requirements",
    question:
      "An Indiana homeowner is selling a 2-unit duplex 'as-is' to a retail buyer. Does selling the property 'as-is' exempt the seller from delivering Indiana's Seller's Residential Real Estate Sales Disclosure (State Form 46234) under IC 32-21-5?",
    options: [
      "Yes—'as-is' contracts automatically waive IC 32-21-5",
      "Yes, because duplexes are treated as commercial properties",
      "No—IC 32-21-5 covers 1–4 unit residential dwellings, and selling 'as-is' is NOT one of the 9 statutory exemptions",
      "No, unless the listing broker fills out Form 46234 on the seller's behalf",
    ],
    correctIndex: 2,
    explanation:
      "IC 32-21-5 applies to 1–4 unit residential dwellings. While there are 9 narrow statutory exemptions (such as court-ordered sales, foreclosure/bank REO sales, or divorce decrees), selling 'as-is' does NOT exempt the seller from completing State Form 46234.",
    statuteRef: "IC 32-21-5 (State Form 46234)",
  },
  {
    id: "in-24",
    topic: "Statutory & Regulatory Requirements",
    question:
      "In an Indiana residential sale governed by IC 32-21-5, the seller fails to deliver State Form 46234 until the day AFTER accepting the buyer's offer, and the form discloses a leaking basement. What statutory right does the buyer have?",
    options: [
      "The buyer must close anyway because the offer was already accepted",
      "The buyer has 10 calendar days to sue the listing broker for damages",
      "The buyer can reduce the purchase price unilaterally by 5%",
      "The buyer may cancel the purchase agreement in writing within 2 business days of receiving the disclosure and receive a full refund of earnest money",
    ],
    correctIndex: 3,
    explanation:
      "Under IC 32-21-5, State Form 46234 must be delivered before offer acceptance. If delivered after acceptance—or if an amended disclosure reveals a defect—the buyer has 2 business days to cancel the contract in writing and have all earnest money returned.",
    statuteRef: "IC 32-21-5",
  },
  {
    id: "in-25",
    topic: "Statutory & Regulatory Requirements",
    question:
      "Who is legally responsible for completing Indiana's Seller's Residential Real Estate Sales Disclosure (State Form 46234), and what is its legal nature under IC 32-21-5?",
    options: [
      "The seller completes it based on actual knowledge; it is NOT a warranty by the seller or broker",
      "The listing broker completes it and warrants the condition of all appliances",
      "A licensed Indiana home inspector completes it before listing",
      "The county assessor completes it as part of Form 46021",
    ],
    correctIndex: 0,
    explanation:
      "Under IC 32-21-5, State Form 46234 must be completed and signed by the seller—never the broker—based on the seller's actual knowledge. It is explicitly NOT a warranty of the property's condition.",
    statuteRef: "IC 32-21-5 (State Form 46234)",
  },
  {
    id: "in-26",
    topic: "Statutory & Regulatory Requirements",
    question:
      "Do NOT confuse Indiana's two disclosure forms at closing: what is the purpose of Indiana's Sales Disclosure Form (State Form 46021, IC 6-1.1-5.5) compared to State Form 46234 (IC 32-21-5)?",
    options: [
      "Form 46021 is the lead-based paint disclosure for pre-1978 homes",
      "Form 46021 is filed with the county auditor/assessor for property tax valuation and deed transfer recording, whereas Form 46234 discloses physical property conditions to the buyer",
      "Form 46021 is the agency disclosure form signed before showing homes",
      "Form 46021 is used only for commercial leases over 5 years",
    ],
    correctIndex: 1,
    explanation:
      "State Form 46021 (IC 6-1.1-5.5) is the county tax/assessment Sales Disclosure Form filed when conveying real property for valuable consideration, whereas State Form 46234 (IC 32-21-5) is the Seller's Residential Real Estate Sales Disclosure regarding physical defects.",
    statuteRef: "IC 6-1.1-5.5 (Form 46021); IC 32-21-5 (Form 46234)",
  },
  {
    id: "in-27",
    topic: "Statutory & Regulatory Requirements",
    question:
      "An Indiana broker posts an Instagram Reel advertising a new listing in Carmel showing her name, personal phone number, and property price, but leaves out her brokerage firm's name. Why is this advertisement non-compliant?",
    options: [
      "Brokers are barred from advertising listings on Instagram",
      "Every Indiana ad must display the broker's personal IPLA license number in 14-point font",
      "It is a prohibited blind ad—all Indiana real estate advertisements must include the name of the brokerage firm",
      "It is compliant as long as the brokerage name is mentioned when a buyer calls",
    ],
    correctIndex: 2,
    explanation:
      "Under IREC/IPLA advertising compliance rules, blind ads are prohibited: every real estate advertisement (including social media) must clearly include the brokerage firm's name. Indiana does not require displaying an individual license number in ads.",
    statuteRef: "IREC / IPLA Advertising Compliance Rules",
  },
  {
    id: "in-28",
    topic: "Statutory & Regulatory Requirements",
    question:
      "An Indiana broker who is NOT a licensed appraiser prepares a Comparative Market Analysis (CMA) for a prospective seller to recommend a listing price. Under Indiana statutory rules, what must the broker avoid?",
    options: [
      "Using comparable sales from the past 6 months",
      "Presenting the CMA in writing",
      "Charging a fee for a BPO/CMA when permitted by the brokerage",
      "Representing or labeling the CMA as a formal 'appraisal' or using it for a federally related mortgage transaction requiring a licensed appraiser",
    ],
    correctIndex: 3,
    explanation:
      "Under Indiana real estate and appraiser licensing laws (IC 25-34.1), brokers may prepare CMAs/BPOs to help clients price or market real estate, but they may NOT hold a CMA out as an independent 'appraisal' performed by a licensed appraiser.",
    statuteRef: "IC 25-34.1-3",
  },
  {
    id: "in-29",
    topic: "Statutory & Regulatory Requirements",
    question:
      "Which statement accurately describes how real estate broker commissions are determined and paid in Indiana?",
    options: [
      "Commissions are fully negotiable between the brokerage and the client, and an affiliated broker may receive commission only through their managing broker/brokerage company",
      "IREC sets a statutory standard commission of 6% on residential listings",
      "A buyer's broker may accept a direct cash bonus from the seller without telling their managing broker",
      "Out-of-state unlicensed friends may split a commission if they refer a buyer to an Indiana broker",
    ],
    correctIndex: 0,
    explanation:
      "Under IC 25-34.1 and federal antitrust law, commissions are always negotiable—never fixed by IREC. An affiliated broker may only accept compensation through their supervising brokerage company, and splitting commissions with unlicensed persons is illegal.",
    statuteRef: "IC 25-34.1-3; IC 25-34.1-4",
  },

  // =========================================================================
  // DOMAIN 3: Licensing (9 Qs — 18%)
  // =========================================================================
  {
    id: "in-30",
    topic: "Licensing",
    question:
      "What is the entry-level real estate license issued by the Indiana Real Estate Commission (IREC), and how many pre-licensing education hours are required before taking the Pearson VUE ReIN-Broker exam?",
    options: [
      "Salesperson license; 60 hours of pre-licensing education",
      "Broker license (Indiana has no separate Salesperson license); 90 hours of approved pre-licensing education",
      "Provisional Sales Associate license; 75 hours of pre-licensing education",
      "Managing Broker license; 120 hours of pre-licensing education",
    ],
    correctIndex: 1,
    explanation:
      "Indiana is a single-tier broker state: every entry-level licensee is licensed as a Broker (there is no Salesperson license) after completing 90 hours of approved pre-licensing education and passing the Pearson VUE ReIN-Broker exam.",
    statuteRef: "IC 25-34.1-3-4.1; 876 IAC 5-2-4",
  },
  {
    id: "in-31",
    topic: "Licensing",
    question:
      "After completing the 90-hour Indiana pre-licensing broker course, within what timeframe must a candidate pass BOTH the National and Indiana State portions of the Pearson VUE exam?",
    options: [
      "Within 90 days of course completion",
      "Within 6 months of course completion",
      "Within 1 year of completing the 90-hour pre-licensing course",
      "Within 3 years of course completion",
    ],
    correctIndex: 2,
    explanation:
      "Per Pearson VUE Indiana Candidate Handbook #091500, candidates must pass both the National and Indiana State sections of the ReIN-Broker examination within 1 year of completing their 90-hour pre-licensing course.",
    statuteRef: "Pearson VUE IN Handbook #091500",
  },
  {
    id: "in-32",
    topic: "Licensing",
    question:
      "A newly licensed Indiana broker receives her license in May 2026. What post-licensing education requirement must she complete under IC 25-34.1-9-11 and 876 IAC 7-4?",
    options: [
      "12 hours of general CE within the first 6 months",
      "45 hours of post-licensing education within 1 year",
      "No education is required until her first 3-year renewal cycle",
      "30 hours of approved Post-Licensing education within 2 years of initial license issuance (covering transactions, financing, business planning/marketing, negotiation, diversity/fair housing, and construction)",
    ],
    correctIndex: 3,
    explanation:
      "Under IC 25-34.1-9-11 and 876 IAC 7-4, new Indiana brokers must complete a 30-hour Post-Licensing course within 2 years of licensure (6h transactions, 6h financing, 10h business planning & marketing, 5h negotiation/counseling, 1h diversity & fair housing, 2h construction).",
    statuteRef: "IC 25-34.1-9-11; 876 IAC 7-4",
  },
  {
    id: "in-33",
    topic: "Licensing",
    question:
      "How many hours of Continuing Education (CE) must an active Indiana broker complete each CE year (July 1 through June 30), and may extra hours be carried over to the next year?",
    options: [
      "12 hours per CE year (36 hours per 3-year renewal cycle), with NO carryover of excess hours to the next year; Managing Brokers must include 4 hours of management CE each year",
      "36 hours taken all at once during the final month of the 3-year cycle",
      "12 hours per CE year, with up to 6 extra hours carried over to the following year",
      "8 hours per CE year, with no special requirement for Managing Brokers",
    ],
    correctIndex: 0,
    explanation:
      "Under IC 25-34.1-9-11 and 876 IAC 7-5, active and unassigned brokers must complete 12 hours of CE every year from July 1 to June 30 (36 hours across each 3-year cycle, next renewal June 30, 2029) with NO carryover. Managing Brokers must include 4 hours of management-specific CE within their 12 annual hours.",
    statuteRef: "IC 25-34.1-9-11; 876 IAC 7-5",
  },
  {
    id: "in-34",
    topic: "Licensing",
    question:
      "An active licensed real estate broker from Ohio wants to obtain an Indiana broker license. How does Indiana handle out-of-state licensees?",
    options: [
      "Indiana grants automatic reciprocity with all bordering states without testing",
      "Indiana has NO reciprocity agreements; out-of-state licensees must apply for individual Endorsement equivalency review and pass the Indiana State exam (ReIN-BrokerEnd)",
      "Ohio brokers may practice in Indiana for 180 days on a temporary courtesy permit",
      "Out-of-state brokers must always retake the full 90-hour pre-licensing course regardless of experience",
    ],
    correctIndex: 1,
    explanation:
      "IPLA confirms that Indiana has NO real estate reciprocity agreements with any state. Out-of-state licensees must apply through Endorsement for individual equivalency review and pass the Indiana State-only exam (ReIN-BrokerEnd, $55).",
    statuteRef: "IPLA / IREC Endorsement Rules; #091500",
  },
  {
    id: "in-35",
    topic: "Licensing",
    question:
      "Which of the following individuals is EXEMPT from needing an Indiana real estate broker license under IC 25-34.1-3-2?",
    options: [
      "An unlicensed friend who negotiates a home purchase for a neighbor in exchange for a $1,500 'finder's fee'",
      "An independent leasing agent paid per signed lease by multiple unrelated apartment owners",
      "A property owner selling or leasing their own real estate, or an attorney-at-law performing legal duties incidental to a real estate transaction",
      "A licensed out-of-state broker independently holding an open house in Indiana without Indiana licensure",
    ],
    correctIndex: 2,
    explanation:
      "Under IC 25-34.1-3-2, owners dealing with their own property, attorneys acting within the scope of legal representation, and court-appointed fiduciaries (executors, receivers) are exempt. Collecting a fee for negotiating someone else's real estate transaction requires an Indiana broker license.",
    statuteRef: "IC 25-34.1-3-2",
  },
  {
    id: "in-36",
    topic: "Licensing",
    question:
      "An Indiana broker let her license expire 5 years ago and now wants to reinstate it. Under IPLA reinstatement rules, what is required for a license expired between 3 and 8 years?",
    options: [
      "Only paying the $60 standard renewal fee with no CE or exam",
      "Retaking the 90-hour pre-licensing course and both National and State exams",
      "Submitting a letter of good standing from a former managing broker",
      "Paying $120, completing 36 hours of CE, and retaking ONLY the Indiana State exam (ReIN-BrokerEnd)",
    ],
    correctIndex: 3,
    explanation:
      "Under IPLA reinstatement guidelines, a broker license expired 3–8 years requires $120 + 36 hours of CE + retaking the Indiana State exam only (ReIN-BrokerEnd). Only licenses expired 9 years or longer require $120 + repeating the 90-hour pre-licensing course + retaking both National and State exams.",
    statuteRef: "IPLA Reinstatement Guidelines",
  },
  {
    id: "in-37",
    topic: "Licensing",
    question:
      "What major change took effect on December 1, 2026 for Indiana brokers seeking to qualify as a Managing Broker?",
    options: [
      "IREC launched a separate, standalone Managing Broker examination (ReIN-ManagingBroker) distinct from the entry-level ReIN-Broker exam",
      "Indiana eliminated the Managing Broker designation entirely",
      "Managing Brokers no longer need any annual continuing education",
      "New licensees can become Managing Brokers immediately upon passing ReIN-Broker with zero experience",
    ],
    correctIndex: 0,
    explanation:
      "Per IPLA's November 30, 2026 announcement, effective December 1, 2026, candidates seeking Managing Broker eligibility must pass a separate, dedicated Managing Broker examination (ReIN-ManagingBroker).",
    statuteRef: "IPLA Notice (eff. Dec 1, 2026)",
  },
  {
    id: "in-38",
    topic: "Licensing",
    question:
      "Starting March 19, 2026, through which official Indiana state portal must brokers submit license status changes and brokerage reassignments?",
    options: [
      "Pearson VUE OnVUE",
      "MyLicense One (replacing INBiz for real estate license status changes and reassignments)",
      "The county recorder's office",
      "Paper mail only to the Governor's office",
    ],
    correctIndex: 1,
    explanation:
      "Effective March 19, 2026, IPLA migrated Indiana real estate broker license status changes and brokerage reassignments from INBiz to the MyLicense One portal.",
    statuteRef: "IPLA Portal Notice (eff. Mar 19, 2026)",
  },

  // =========================================================================
  // DOMAIN 4: Real Estate Office Procedures (7 Qs — 14%)
  // =========================================================================
  {
    id: "in-39",
    topic: "Real Estate Office Procedures",
    question:
      "Under 876 IAC 8-2-3, for how many years must an Indiana real estate brokerage retain copies of transaction closing statements?",
    options: [
      "At least 2 years",
      "At least 3 years",
      "At least 5 years",
      "At least 7 years",
    ],
    correctIndex: 2,
    explanation:
      "Under 876 IAC 8-2-3, Indiana brokerages must maintain and retain closing statements for at least 5 years.",
    statuteRef: "876 IAC 8-2-3",
  },
  {
    id: "in-40",
    topic: "Real Estate Office Procedures",
    question:
      "Under 876 IAC 8-1-7, which of the following tasks is an UNLICENSED personal assistant in an Indiana real estate office legally PERMITTED to perform?",
    options: [
      "Hosting an open house alone and answering buyer questions about contract terms",
      "Unlocking a listed home to show it to an unaccompanied prospective buyer",
      "Explaining earnest money contingencies in a purchase agreement to a buyer client",
      "Performing clerical duties such as scheduling appointments, assembling marketing packets, and filing transaction paperwork under broker supervision",
    ],
    correctIndex: 3,
    explanation:
      "Under 876 IAC 8-1-7, an unlicensed assistant may NOT show properties, host open houses, or explain/discuss contract terms with anyone outside the brokerage company (including clients). Clerical and administrative support tasks are permitted.",
    statuteRef: "876 IAC 8-1-7",
  },
  {
    id: "in-41",
    topic: "Real Estate Office Procedures",
    question:
      "An Indiana broker hires an unlicensed assistant and asks the assistant to call a buyer client to explain the inspection-response deadline and negotiate a $3,000 repair credit. Why does this violate 876 IAC 8-1-7?",
    options: [
      "Unlicensed assistants are prohibited from explaining or discussing contract terms with clients or anyone outside the brokerage company",
      "Unlicensed assistants may negotiate credits only up to $1,000",
      "It is legal as long as the assistant is paid an hourly wage rather than a commission",
      "It is only a violation if the managing broker is out of the office",
    ],
    correctIndex: 0,
    explanation:
      "876 IAC 8-1-7 strictly prohibits an unlicensed assistant from discussing, explaining, or negotiating contract terms with anyone outside the brokerage firm—regardless of whether the assistant is paid hourly.",
    statuteRef: "876 IAC 8-1-7",
  },
  {
    id: "in-42",
    topic: "Real Estate Office Procedures",
    question:
      "A managing broker in Indiana deposits $2,500 of personal operating funds into the brokerage's client escrow account to cover office rent checks while waiting for a commission wire. What trust-account violation has occurred?",
    options: [
      "Permissible short-term float",
      "Commingling—mixing personal or business operating funds with client trust/escrow funds in violation of IC 25-34.1-4-5",
      "Authorized escrow balancing",
      "A minor bookkeeping error carrying no disciplinary penalty",
    ],
    correctIndex: 1,
    explanation:
      "Depositing personal or brokerage operating funds into a client trust/escrow account (beyond any minimal bank-required service buffer) is illegal commingling under IC 25-34.1-4-5; spending client trust funds for business rent is conversion.",
    statuteRef: "IC 25-34.1-4-5",
  },
  {
    id: "in-43",
    topic: "Real Estate Office Procedures",
    question:
      "Who bears statutory responsibility for supervising affiliated brokers, maintaining the written office agency policy, and overseeing escrow/trust funds at an Indiana brokerage company?",
    options: [
      "The local Board of REALTORS",
      "The closing title company",
      "The designated Managing Broker of the brokerage company",
      "Each affiliated broker independently with no managing oversight",
    ],
    correctIndex: 2,
    explanation:
      "Under IC 25-34.1-4 and 876 IAC 8, each Indiana brokerage company must designate a Managing Broker responsible for supervising associated brokers, maintaining office policies, ensuring compliant advertising, and overseeing trust/escrow accounts.",
    statuteRef: "IC 25-34.1-4; 876 IAC 8",
  },
  {
    id: "in-44",
    topic: "Real Estate Office Procedures",
    question:
      "An Indiana brokerage opens a second physical branch office in Fort Wayne in addition to its main office in Indianapolis. What is required for the branch office under Indiana brokerage rules?",
    options: [
      "No registration or supervision is required for branch offices within Indiana",
      "Only a separate business bank account is required",
      "The branch office must be owned by a different LLC",
      "The branch office must be properly registered/licensed as a branch office and operate under proper managing broker supervision",
    ],
    correctIndex: 3,
    explanation:
      "Under IC 25-34.1-4 and 876 IAC 8, a brokerage company operating branch offices must maintain proper branch registration and ensure active managing-broker supervision over every branch location.",
    statuteRef: "IC 25-34.1-4; 876 IAC 8",
  },
  {
    id: "in-45",
    topic: "Real Estate Office Procedures",
    question:
      "At an Indiana residential closing, the listing broker is responsible for ensuring the parties receive an accurate closing statement. What must the brokerage do with the executed closing statement afterward?",
    options: [
      "Deliver copies to the parties at closing and retain a copy in the brokerage's records for at least 5 years",
      "Discard the statement after 90 days to protect client privacy",
      "Mail the original closing statement to IPLA within 5 business days",
      "Keep the statement only if the buyer paid cash",
    ],
    correctIndex: 0,
    explanation:
      "Under 876 IAC 8-2-3, brokers must ensure parties receive accurate closing statements and retain copies of closing statements in the brokerage's files for at least 5 years for IREC audit inspection.",
    statuteRef: "876 IAC 8-2-3",
  },

  // =========================================================================
  // DOMAIN 5: The Indiana Real Estate Commission (5 Qs — 10%)
  // =========================================================================
  {
    id: "in-46",
    topic: "The Indiana Real Estate Commission",
    question:
      "Which of the following powers belongs to the Indiana Real Estate Commission (IREC) under IC 25-34.1-2?",
    options: [
      "Sentencing a broker to state prison for criminal fraud",
      "Adopting administrative rules (876 IAC), inspecting brokerage records/escrow accounts, holding disciplinary hearings, and suspending or revoking licenses",
      "Setting maximum residential home prices and standardizing brokerage commission rates",
      "Resolving private commission-split lawsuits between two brokers in civil court",
    ],
    correctIndex: 1,
    explanation:
      "Under IC 25-34.1-2, IREC administers Indiana real estate license law—adopting 876 IAC rules, auditing brokerage/escrow records, conducting hearings, and imposing administrative sanctions (censure, probation, fines, suspension, or revocation). IREC cannot impose criminal prison sentences or fix commissions.",
    statuteRef: "IC 25-34.1-2",
  },
  {
    id: "in-47",
    topic: "The Indiana Real Estate Commission",
    question:
      "What is the primary purpose of the Indiana Real Estate Recovery Fund administered in connection with IREC?",
    options: [
      "To reimburse brokers when a seller refuses to pay a listing commission",
      "To pay earnest money refunds when a buyer fails to qualify for a mortgage",
      "To compensate consumers who obtain an uncollectible final civil court judgment against a licensed broker for fraud, misrepresentation, or conversion in a real estate transaction",
      "To fund pre-licensing scholarships for new real estate students",
    ],
    correctIndex: 2,
    explanation:
      "The Indiana Real Estate Recovery Fund (IC 25-34.1-7) protects aggrieved members of the public who suffer actual financial loss due to a licensee's fraud, deceit, or conversion and cannot collect on a final civil judgment.",
    statuteRef: "IC 25-34.1-7",
  },
  {
    id: "in-48",
    topic: "The Indiana Real Estate Commission",
    question:
      "If the Indiana Real Estate Recovery Fund pays a claim on behalf of a licensed Indiana broker to satisfy an aggrieved consumer's judgment, what happens to that broker's license?",
    options: [
      "Nothing—the fund functions like private E&O insurance for the broker",
      "The broker receives a 30-day warning letter with no license impact",
      "The broker simply takes 6 extra hours of continuing education",
      "The broker's license is automatically suspended/revoked and cannot be reinstated until the broker repays the Recovery Fund in full plus statutory interest",
    ],
    correctIndex: 3,
    explanation:
      "Under IC 25-34.1-7, a payout from the Indiana Real Estate Recovery Fund is NOT insurance for the licensee: the offending broker's license is suspended/revoked and cannot be restored until the full amount paid—plus interest—is repaid to the fund.",
    statuteRef: "IC 25-34.1-7",
  },
  {
    id: "in-49",
    topic: "The Indiana Real Estate Commission",
    question:
      "When an Indiana consumer files a complaint alleging that a broker committed license-law misconduct, how are investigations and formal disciplinary hearings handled?",
    options: [
      "Complaints are investigated (through the Office of the Attorney General / IPLA process), and the licensee is entitled to notice and an administrative hearing before IREC (with right of judicial review/appeal) before permanent sanctions are imposed",
      "IREC revokes the license immediately upon receiving an unverified phone call with no hearing",
      "Only the local Association of REALTORS may discipline Indiana licensees",
      "Licensees have no right to appeal an IREC disciplinary order to court",
    ],
    correctIndex: 0,
    explanation:
      "Under Indiana's Administrative Orders and Procedures Act and IC 25-1-7 / IC 25-34.1-2, consumer complaints are investigated and licensees are afforded due process—notice, an administrative hearing before IREC, and the right to seek judicial review of final disciplinary orders.",
    statuteRef: "IC 25-34.1-2; IC 25-1-7",
  },
  {
    id: "in-50",
    topic: "The Indiana Real Estate Commission",
    question:
      "Under 876 IAC 6-6-3 and Pearson VUE Candidate Handbook #091500, how is a candidate's passing score determined on the Indiana Real Estate Broker exam (ReIN-Broker)?",
    options: [
      "A combined average of 70% across both sections, so a high National score can offset a failing State score",
      "An independent scaled score of 75 on BOTH the National portion (80 scored Qs) and the Indiana State portion (50 scored Qs)—not a fixed raw percentage",
      "Exactly 60 out of 75 National questions and 38 out of 50 State questions",
      "Pass/fail grading based solely on the 90-hour school final exam",
    ],
    correctIndex: 1,
    explanation:
      "Under 876 IAC 6-6-3 and Pearson VUE #091500/#091501 (effective March 2025), candidates must achieve an independent scaled score of 75 on BOTH the 80-scored National section and the 50-scored Indiana State section. Outdated sites still citing 60/75 and 38/50 reflect the pre-2025 PSI exam.",
    statuteRef: "876 IAC 6-6-3; Pearson VUE #091500",
  },
];

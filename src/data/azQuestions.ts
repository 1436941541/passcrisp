import type { QuizQuestion } from "./stateQuestions";

// 48 Original Arizona State-Law Real Estate Questions
// Aligned to the ADRE / Pearson VUE 2026 Arizona Salesperson State Content Outline (effective Jan 1, 2026; 60 scored state items)
// Covers all 11 official Arizona State content domains:
//   1. Contracts (7 Qs — 8/60 official weight, 13%)
//   2. Arizona Agency (5 Qs — 6/60 official weight, 10%)
//   3. Licensee Duties and Obligations (5 Qs — 6/60 official weight, 10%)
//   4. Licensee Competencies and Duties (5 Qs — 6/60 official weight, 10%)
//   5. Reasonable Skill and Care (5 Qs — 6/60 official weight, 10%)
//   6. Arizona Real Estate Regulatory Framework (4 Qs — 5/60 official weight, 8%)
//   7. Arizona Consumer Protection Laws (4 Qs — 5/60 official weight, 8%)
//   8. Advertising (4 Qs — 5/60 official weight, 8%)
//   9. Critical Business Services for a Real Estate Transaction (3 Qs — 5/60 official weight, 8%)
//  10. Ownership and Encumbrances (3 Qs — 5/60 official weight, 8%)
//  11. Foreclosure, Short Sale & Deed-in-Lieu Process (3 Qs — 3/60 official weight, 5%)
export const AZ_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN 1: Contracts (7 Qs — 8/60 official, 13%)
  // =========================================================================
  {
    id: "az-1",
    topic: "Contracts",
    question:
      "Under A.R.S. § 32-2151.02, which element is REQUIRED for an Arizona real estate employment agreement (such as a listing agreement or buyer-broker agreement) to be valid and enforceable?",
    options: [
      "It must be notarized and recorded in the county where the property sits",
      "It must be in writing, state all material terms including compensation, specify an inception and definite expiration date, and be signed by all parties",
      "It may be oral as long as the commission is under $5,000",
      "It must include an automatic 90-day renewal clause unless the seller objects in writing",
    ],
    correctIndex: 1,
    explanation:
      "A.R.S. § 32-2151.02 requires every real estate employment agreement to be in writing, clear and unambiguous, specify material terms (including compensation and definite inception/expiration dates), and be signed by all parties. Recording/notarization is not required, oral listing agreements are unenforceable, and open-ended automatic renewals on residential listings are prohibited.",
    statuteRef: "A.R.S. § 32-2151.02",
  },
  {
    id: "az-2",
    topic: "Contracts",
    question:
      "A married couple owns a Scottsdale residence as community property. While one spouse is traveling overseas, the other spouse signs a binding purchase contract to sell the home alone. Under A.R.S. § 25-214(C), is the contract enforceable to convey the community real property?",
    options: [
      "Yes, because either spouse may unilaterally sell community real estate in Arizona",
      "Yes, provided the signing spouse's name appears first on the deed",
      "No—joinder (signatures) of BOTH spouses is required for any transaction for the acquisition, disposition, or encumbrance of an interest in community real property",
      "Yes, if the buyer pays all cash at closing",
    ],
    correctIndex: 2,
    explanation:
      "Under A.R.S. § 25-214(C)(1), although either spouse may generally manage community personal property, BOTH spouses must join in any transaction to acquire, dispose of, or encumber an interest in community real property (except unpatented mining claims or leases of 1 year or less).",
    statuteRef: "A.R.S. § 25-214(C)",
  },
  {
    id: "az-3",
    topic: "Contracts",
    question:
      "Before the Arizona Department of Real Estate (ADRE) will issue an original salesperson license, what specialized contract education must an applicant complete in addition to the 90-hour pre-licensing course under A.R.S. § 32-2124?",
    options: [
      "A 6-hour Arizona Contract Writing course (with a separate 25-question course exam requiring 80% to pass)",
      "A 30-hour post-licensing escrow internship",
      "A 12-hour commercial leasing seminar",
      "No additional education is required once the 90-hour course is finished",
    ],
    correctIndex: 0,
    explanation:
      "Under A.R.S. § 32-2124, Arizona salesperson applicants must complete a 90-hour pre-licensing course (certificate valid 10 years) PLUS a 6-hour Contract Writing course (certificate valid 2 years, with a 25-question school exam requiring 80%) before ADRE will issue an original license.",
    statuteRef: "A.R.S. § 32-2124",
  },
  {
    id: "az-4",
    topic: "Contracts",
    question:
      "Under the Arizona Statute of Frauds (A.R.S. § 44-101), which of the following real estate agreements is generally enforceable even if NOT in writing?",
    options: [
      "A 2-year residential lease in Tempe",
      "An 8-month residential apartment lease",
      "A real estate broker's exclusive listing agreement for 60 days",
      "A contract to purchase a vacant lot in Flagstaff",
    ],
    correctIndex: 1,
    explanation:
      "Under A.R.S. § 44-101(6), leases for a period of ONE year or less do not require a writing to be enforceable. Sales of real property, leases longer than 1 year, and broker employment agreements (A.R.S. § 44-101(7) and § 32-2151.02) MUST be in writing.",
    statuteRef: "A.R.S. § 44-101(6)–(7)",
  },
  {
    id: "az-5",
    topic: "Contracts",
    question:
      "A buyer submits a written offer on a Phoenix home with a 24-hour acceptance deadline. Before the seller signs or communicates acceptance, the buyer emails a written withdrawal of the offer to the listing agent. What is the legal status of the offer?",
    options: [
      "The offer remains irrevocable for the full 24 hours",
      "The seller can still sign and bind the buyer within 24 hours",
      "The offer is effectively revoked because an offer may be withdrawn at any time prior to communication of acceptance (unless backed by separate option consideration)",
      "The buyer forfeits their earnest money automatically",
    ],
    correctIndex: 2,
    explanation:
      "An ordinary purchase offer (unlike a paid option contract) can be revoked by the offeror at any time before acceptance is communicated back to the offeror. Because no binding contract was formed, the buyer's earnest money must be returned.",
    statuteRef: "Arizona Contract Law — Offer & Revocation",
  },
  {
    id: "az-6",
    topic: "Contracts",
    question:
      "An Arizona seller receives a buyer's offer for $450,000, crosses out the closing date, writes in a date two weeks later, initials the change, and signs the contract. Under Arizona contract law, what has the seller created?",
    options: [
      "A binding bilateral contract with a minor clerical amendment",
      "An enforceable option contract",
      "A conditional acceptance that keeps the original offer alive if the buyer refuses",
      "A counteroffer, which legally rejects and terminates the buyer's original offer",
    ],
    correctIndex: 3,
    explanation:
      "Any modification to material terms (price, closing date, financing, personal property) is a counteroffer—not an acceptance. A counteroffer kills the original offer; the seller cannot later accept the original $450,000 offer if the buyer rejects the counteroffer.",
    statuteRef: "Arizona Contract Law — Counteroffers",
  },
  {
    id: "az-7",
    topic: "Contracts",
    question:
      "Under Arizona law, when a real estate licensee prepares a purchase contract for a client, why are licensed Arizona real estate brokers and salespersons legally permitted to fill in standard real estate forms without engaging in the unauthorized practice of law?",
    options: [
      "Article XXVI of the Arizona Constitution explicitly grants licensed real estate brokers and salespersons the right to draft or fill out instruments incident to real estate transactions without charging a separate drafting fee",
      "Federal RESPA preempts all state unauthorized-practice-of-law rules",
      "Licensees may draft custom legal addenda for an extra $250 document fee",
      "Only attorneys may fill in blanks on Arizona residential purchase contracts",
    ],
    correctIndex: 0,
    explanation:
      "Article XXVI of the Arizona Constitution expressly authorizes licensed real estate brokers and salespersons to draft or fill out instruments incident to property transactions (such as purchase contracts, leases, and deeds) without charging a separate fee for preparing those instruments.",
    statuteRef: "Ariz. Const. Art. XXVI, § 1",
  },

  // =========================================================================
  // DOMAIN 2: Arizona Agency (5 Qs — 6/60 official, 10%)
  // =========================================================================
  {
    id: "az-8",
    topic: "Arizona Agency",
    question:
      "An Arizona listing agent hosts an open house and speaks with an unrepresented buyer who asks questions about the home's roof and HOA dues. Under A.A.C. R4-28-1101, which duty does the seller's agent owe to this unrepresented buyer?",
    options: [
      "Full fiduciary loyalty identical to what is owed to the seller",
      "Fair dealing, honesty, and disclosure of known material facts affecting the property",
      "Confidentiality regarding the buyer's maximum budget even if the buyer volunteers it without an agency agreement",
      "Obedience to the buyer's negotiating instructions",
    ],
    correctIndex: 1,
    explanation:
      "Under A.A.C. R4-28-1101(A)–(B), a licensee owes fiduciary duties (loyalty, confidentiality, obedience) to their CLIENT (the seller), while owing FAIR DEALING to all other parties in the transaction—including disclosing known material facts that adversely affect the property's value.",
    statuteRef: "A.A.C. R4-28-1101(A)–(B)",
  },
  {
    id: "az-9",
    topic: "Arizona Agency",
    question:
      "An Arizona licensee represents a seller in selling a Tucson duplex and decides to submit an offer to purchase the duplex personally as an investment. Under A.A.C. R4-28-1101(E), WHEN must the licensee disclose this licensed-principal conflict?",
    options: [
      "At the closing table before signing the settlement statement",
      "Within 5 business days after escrow opens",
      "In writing BEFORE the parties enter into any binding agreement",
      "Only if the seller specifically asks who is funding the purchase",
    ],
    correctIndex: 2,
    explanation:
      "Timing is a classic Pearson VUE trap: under A.A.C. R4-28-1101(E), a licensee must disclose in writing to all parties any conflict of interest—including acting as a principal or buying/selling for a family member or entity in which the licensee holds an interest—BEFORE the parties enter into a binding agreement.",
    statuteRef: "A.A.C. R4-28-1101(E)",
  },
  {
    id: "az-10",
    topic: "Arizona Agency",
    question:
      "In Arizona, an employing broker represents a seller under an exclusive listing agreement, and another salesperson within the SAME brokerage represents a buyer who wants to make an offer on that listing. What is required for lawful limited (dual) representation under A.A.C. R4-28-1101(F)?",
    options: [
      "Verbal consent from the seller at the listing appointment",
      "Written informed consent from BOTH the seller and the buyer before proceeding with dual representation",
      "No disclosure is needed because two different salespersons are involved",
      "Dual representation is strictly illegal in Arizona under all circumstances",
    ],
    correctIndex: 1,
    explanation:
      "In Arizona, agency belongs to the EMPLOYING BROKER. When one brokerage represents both seller and buyer, it is dual (limited) representation—even if two different salespersons work with each side—and requires informed WRITTEN consent from BOTH parties under A.A.C. R4-28-1101(F).",
    statuteRef: "A.A.C. R4-28-1101(F)",
  },
  {
    id: "az-11",
    topic: "Arizona Agency",
    question:
      "A salesperson leaves Brokerage A and transfers their license to Brokerage B. The salesperson had personally signed four active residential listing agreements while at Brokerage A. What happens to those four listings?",
    options: [
      "They automatically transfer with the salesperson to Brokerage B",
      "They are automatically voided and the sellers must relist from scratch",
      "They remain the property of Brokerage A unless Brokerage A's designated broker agrees in writing to release or assign them",
      "ADRE reassigns them to whichever brokerage has more agents",
    ],
    correctIndex: 2,
    explanation:
      "All real estate employment agreements (listings and buyer-broker agreements) are contracts between the client and the EMPLOYING BROKER, never the individual salesperson. When a salesperson switches brokerages, the listings remain with the former employing broker unless formally released.",
    statuteRef: "A.R.S. § 32-2151.02",
  },
  {
    id: "az-12",
    topic: "Arizona Agency",
    question:
      "A seller privately tells their Arizona listing agent, 'I'm getting divorced next month and will accept $40,000 below asking price if someone brings a quick offer.' Without the seller's written permission, may the listing agent share this information with a buyer's agent to speed up a sale?",
    options: [
      "Yes, because it helps close the transaction faster",
      "Yes, because financial motivation is a material physical defect",
      "Yes, if the buyer's agent works at the same brokerage",
      "No—a seller's confidential motivation and willingness to accept a lower price may NOT be disclosed without the seller's written authorization",
    ],
    correctIndex: 3,
    explanation:
      "Under A.A.C. R4-28-1101(C), a licensee must NOT disclose confidential client information—including that a seller will accept less than the asking price or a buyer will pay more, or the client's personal motivation—without written consent, even after the agency relationship ends.",
    statuteRef: "A.A.C. R4-28-1101(C)",
  },

  // =========================================================================
  // DOMAIN 3: Licensee Duties and Obligations (5 Qs — 6/60 official, 10%)
  // =========================================================================
  {
    id: "az-13",
    topic: "Licensee Duties and Obligations",
    question:
      "An Arizona broker receives a buyer's earnest money check in connection with a residential purchase contract, and the parties have NOT signed written instructions specifying a different holding arrangement. Under A.R.S. § 32-2151, WHEN must the broker deposit or place the funds?",
    options: [
      "Immediately (on receipt) into a neutral escrow depository in Arizona or a federally insured Arizona trust fund account",
      "Within 5 business days after the home inspection period ends",
      "Within 10 calendar days of contract acceptance",
      "Only after the buyer's loan receives final underwriting approval",
    ],
    correctIndex: 0,
    explanation:
      "Watch the Arizona-specific wording trap: unlike states with a fixed 3-day or 5-day grace period, A.R.S. § 32-2151 requires an Arizona broker to place entrusted monies IMMEDIATELY (on receipt) into a neutral Arizona escrow depository or a federally insured Arizona trust fund account unless all parties agree otherwise in writing.",
    statuteRef: "A.R.S. § 32-2151",
  },
  {
    id: "az-14",
    topic: "Licensee Duties and Obligations",
    question:
      "Under A.R.S. § 32-2151.01, how long must an Arizona employing broker retain copies of all real estate transaction records, employment agreements, earnest money receipts, and closing statements?",
    options: [
      "1 year from the date of listing",
      "3 years from the date of closing",
      "5 years from the date of the transaction (or 1 year for rejected offers)",
      "10 years for all residential and commercial files",
    ],
    correctIndex: 2,
    explanation:
      "Under A.R.S. § 32-2151.01(A) & (H), Arizona brokers must keep complete transaction, trust account, and employment records for at least 5 years from the date of the transaction (rejected offers not resulting in a binding contract must be retained for 1 year).",
    statuteRef: "A.R.S. § 32-2151.01",
  },
  {
    id: "az-15",
    topic: "Licensee Duties and Obligations",
    question:
      "An Arizona listing agent receives a written offer that is $50,000 below the seller's asking price on a home that already has a full-price offer being reviewed. Under A.A.C. R4-28-802(B), what must the licensee do?",
    options: [
      "Discard the low offer because a higher offer is already on the table",
      "Promptly submit ALL written offers to the seller unless the seller has explicitly instructed otherwise in writing",
      "Wait until the full-price offer closes before mentioning the second offer",
      "Return the low offer to the buyer's agent without informing the seller",
    ],
    correctIndex: 1,
    explanation:
      "Under A.A.C. R4-28-802(B), a licensee must promptly submit ALL offers to purchase or lease to the client (even lowball or backup offers) unless the client has given explicit written instructions to the contrary.",
    statuteRef: "A.A.C. R4-28-802(B)",
  },
  {
    id: "az-16",
    topic: "Licensee Duties and Obligations",
    question:
      "After a smooth closing in Mesa, a grateful homebuyer writes a $1,000 bonus check directly to the licensed salesperson who helped them find the house. Under A.R.S. § 32-2155, how must the salesperson handle this?",
    options: [
      "Deposit the check directly into their personal account because it is a voluntary bonus",
      "Accept the check as long as they report it on their federal tax return",
      "Refuse direct payment—an Arizona salesperson may ONLY accept compensation for licensed real estate activity through their employing broker",
      "Accept the check if it is less than 1% of the purchase price",
    ],
    correctIndex: 2,
    explanation:
      "Under A.R.S. § 32-2155, a salesperson or associate broker may NEVER accept compensation (including bonuses or referral fees) for licensed real estate acts directly from a buyer, seller, or escrow company—ALL compensation must flow through the employing broker.",
    statuteRef: "A.R.S. § 32-2155",
  },
  {
    id: "az-17",
    topic: "Licensee Duties and Obligations",
    question:
      "An Arizona salesperson collects a buyer's $5,000 earnest money check on Monday afternoon. Under A.R.S. § 32-2151.01(D), what is the salesperson's statutory duty regarding that check?",
    options: [
      "Hold the check in their desk drawer until the buyer finishes inspections",
      "Deposit it directly into the salesperson's personal checking account and wire it later",
      "Promptly place all cash, checks, or other items of value received in connection with the transaction in the care of the designated broker",
      "Mail the check directly to ADRE for safekeeping",
    ],
    correctIndex: 2,
    explanation:
      "A.R.S. § 32-2151.01(D) mandates that all licensees PROMPTLY place all cash, checks, or other items of value received as payment in connection with a real estate transaction in the care of their designated broker (who then immediately places it in neutral escrow or a trust account unless otherwise agreed in writing).",
    statuteRef: "A.R.S. § 32-2151.01(D)",
  },

  // =========================================================================
  // DOMAIN 4: Licensee Competencies and Duties (5 Qs — 6/60 official, 10%)
  // =========================================================================
  {
    id: "az-18",
    topic: "Licensee Competencies and Duties",
    question:
      "A residential Arizona salesperson who has never handled commercial farm or water-rights transactions is asked to list a 200-acre irrigated agricultural parcel. Under A.A.C. R4-28-1101(H), what MUST the licensee do before accepting the listing?",
    options: [
      "Accept the listing silently and research agricultural contracts online afterward",
      "Either engage the assistance of a person competent in that property type OR disclose their lack of experience in writing to the client BEFORE being employed",
      "Transfer the listing to ADRE for state management",
      "Charge half the normal commission rate to waive competency rules",
    ],
    correctIndex: 1,
    explanation:
      "Under A.A.C. R4-28-1101(H), a licensee must NOT undertake to provide professional services concerning a type of property or service outside their field of competence unless they either (1) engage the assistance of a competent person OR (2) disclose their lack of experience in writing to the client BEFORE employment.",
    statuteRef: "A.A.C. R4-28-1101(H)",
  },
  {
    id: "az-19",
    topic: "Licensee Competencies and Duties",
    question:
      "An Arizona property management firm wants to include an automatic renewal clause in its residential property management agreement with an out-of-state landlord. Under A.R.S. § 32-2173(A)(2)(a), when is an automatic renewal clause permissible?",
    options: [
      "Never—automatic renewal clauses are banned in all Arizona property management agreements",
      "Always, without any advance notice to the property owner",
      "Only if the management firm sends the owner a reminder notice at least 30 days before the renewal date",
      "Only for commercial properties valued over $1,000,000",
    ],
    correctIndex: 2,
    explanation:
      "Under A.R.S. § 32-2173(A)(2)(a), a property management agreement in Arizona may contain an automatic renewal provision ONLY if the broker sends the owner a reminder notice at least 30 days prior to the renewal date.",
    statuteRef: "A.R.S. § 32-2173(A)(2)(a)",
  },
  {
    id: "az-20",
    topic: "Licensee Competencies and Duties",
    question:
      "A buyer signs a contract to purchase a timeshare interest in Sedona, Arizona. Under A.R.S. § 32-2197.03, how many calendar days does the buyer have to cancel the timeshare purchase contract without penalty?",
    options: [
      "3 business days",
      "7 calendar days",
      "10 calendar days",
      "30 calendar days",
    ],
    correctIndex: 2,
    explanation:
      "Watch the Arizona rescission number trap: Arizona grants a 10-calendar-day cancellation period for timeshares (A.R.S. § 32-2197.03)—do NOT confuse it with the 7-calendar-day rescission window for unsubdivided land or federal 3-day TILA rescission.",
    statuteRef: "A.R.S. § 32-2197.03",
  },
  {
    id: "az-21",
    topic: "Licensee Competencies and Duties",
    question:
      "Which activity may an UNLICENSED personal assistant legally perform for a licensed Arizona real estate salesperson under ADRE guidelines?",
    options: [
      "Host an open house alone and answer buyer questions about financing and contract terms",
      "Negotiate repair credits with the buyer's agent by phone",
      "Assemble closing documents, place/remove yard signs, and schedule appointments at the licensee's direction without discussing terms or soliciting business",
      "Receive a 10% commission split whenever a listing closes",
    ],
    correctIndex: 2,
    explanation:
      "Unlicensed assistants in Arizona may perform purely clerical and administrative tasks (delivering documents, placing signs, scheduling) and must be paid a fixed wage/salary—never a transaction-contingent commission. Hosting open houses to answer property/contract questions or negotiating requires an active license.",
    statuteRef: "A.R.S. § 32-2122; ADRE Unlicensed Assistant Policy",
  },
  {
    id: "az-22",
    topic: "Licensee Competencies and Duties",
    question:
      "An Arizona broker manages 15 single-family rental homes and maintains a property management trust account. Under A.R.S. § 32-2174, what is true about commingling brokerage funds in that trust account?",
    options: [
      "The broker may deposit up to $3,000 of the broker's own funds into the property management trust account to cover bank fees or maintain minimum balances",
      "The broker may keep unlimited personal operating funds in the trust account",
      "The broker may pay personal car loans directly from the trust account if replaced within 48 hours",
      "Trust accounts do not need to be reconciled monthly in Arizona",
    ],
    correctIndex: 0,
    explanation:
      "Under A.R.S. § 32-2174(C), an Arizona property management broker may maintain up to $3,000 of the broker's own monies in a property management trust account to cover bank service charges or keep the account open (and must reconcile trust accounts monthly).",
    statuteRef: "A.R.S. § 32-2174(C)",
  },

  // =========================================================================
  // DOMAIN 5: Reasonable Skill and Care (5 Qs — 6/60 official, 10%)
  // =========================================================================
  {
    id: "az-23",
    topic: "Reasonable Skill and Care",
    question:
      "Which legal doctrine governs SURFACE water rights in Arizona?",
    options: [
      "Riparian rights (equal use by all landowners bordering the stream)",
      "Littoral rights",
      "Doctrine of Prior Appropriation ('first in time, first in right')",
      "Reasonable use doctrine for all navigable and non-navigable rivers",
    ],
    correctIndex: 2,
    explanation:
      "Because Arizona is an arid Western state, surface water is governed by the Doctrine of Prior Appropriation ('first in time, first in right'), meaning the earliest beneficial user holds senior water rights—NOT eastern riparian rights.",
    statuteRef: "A.R.S. § 45-141 (Arizona Surface Water Law)",
  },
  {
    id: "az-24",
    topic: "Reasonable Skill and Care",
    question:
      "A developer plans to subdivide and sell residential lots INSIDE one of Arizona's Active Management Areas (AMAs), such as the Phoenix or Tucson AMA, under the 1980 Groundwater Management Act. What water certification must the developer obtain before ADRE will issue a Public Report?",
    options: [
      "Only a verbal statement from the county supervisor",
      "A Certificate of Assured Water Supply demonstrating a 100-year water supply (or a written commitment from a designated water provider)",
      "An Adequate Water Supply notice that lets the developer sell lots even without sufficient water",
      "A federal EPA riparian permit",
    ],
    correctIndex: 1,
    explanation:
      "Distinguish INSIDE vs. OUTSIDE an AMA: INSIDE an Active Management Area (AMA), a developer MUST prove an ASSURED Water Supply (100-year supply) to obtain a Public Report and sell lots. OUTSIDE an AMA, the standard is an ADEQUATE Water Supply (where inadequate water may still be sold if fully disclosed in the Public Report and ads, unless the county opted into mandatory adequacy).",
    statuteRef: "A.R.S. § 45-576 (1980 Groundwater Management Act)",
  },
  {
    id: "az-25",
    topic: "Reasonable Skill and Care",
    question:
      "Under A.R.S. § 32-2156, an Arizona seller and listing agent know that a natural death and a felony burglary previously occurred inside a Gilbert home, and a registered sex offender lives two blocks away. Are the seller or licensee civilly liable for failing to proactively disclose these facts?",
    options: [
      "Yes—all deaths within 5 years must be proactively disclosed in Arizona",
      "Yes—only the felony burglary must be disclosed, not the death",
      "No—A.R.S. § 32-2156 shields sellers, landlords, and licensees from civil liability for not disclosing deaths (natural, suicide, homicide), felonies on the property, or nearby sex offenders",
      "Yes—unless the buyer signs a notarized waiver at the open house",
    ],
    correctIndex: 2,
    explanation:
      "Under A.R.S. § 32-2156 (Arizona's stigmatized property statute), owners and licensees are shielded from civil liability for NOT disclosing that a property was the site of a natural death, suicide, homicide, or other felony, or that a sex offender lives nearby. Contrast this with latent physical defects (like a leaking roof or foundation crack), which MUST always be disclosed.",
    statuteRef: "A.R.S. § 32-2156",
  },
  {
    id: "az-26",
    topic: "Reasonable Skill and Care",
    question:
      "Arizona county assessors maintain TWO separate property tax valuations for each parcel: Full Cash Value (FCV) and Limited Property Value (LPV). Under Arizona's dual-valuation system (Proposition 117), which value is used to calculate primary and secondary property taxes?",
    options: [
      "Full Cash Value (FCV) is always used for both primary and secondary taxes",
      "Limited Property Value (LPV), whose annual growth is capped at 5% per year (absent new construction or parcel changes)",
      "The original purchase price locked forever at 1% like California's Prop 13",
      "The average of FCV and the seller's asking price",
    ],
    correctIndex: 1,
    explanation:
      "Following Arizona's Proposition 117 (effective 2015), Limited Property Value (LPV)—capped at a maximum 5% annual increase for existing unchanged properties—is used to calculate BOTH primary and secondary property taxes, while Full Cash Value (FCV) tracks current market value.",
    statuteRef: "Ariz. Const. Art. IX, § 18 (Prop 117); A.R.S. § 42-13301",
  },
  {
    id: "az-27",
    topic: "Reasonable Skill and Care",
    question:
      "A buyer is purchasing a rural Chandler/Pinal County home served by a private on-site septic tank. What is generally required under Arizona Department of Environmental Quality (ADEQ) transfer rules prior to closing?",
    options: [
      "The septic system must be inspected by a qualified inspector within 6 months prior to transfer, and a Notice of Transfer must be filed with ADEQ (or the delegated county agency)",
      "No inspection is ever required for residential septic transfers in Arizona",
      "The seller must automatically replace the septic tank with municipal sewer before closing",
      "Only commercial properties over 10 acres require septic transfer notices",
    ],
    correctIndex: 0,
    explanation:
      "Under ADEQ rules (A.A.C. R18-9-A316), when transferring property with an on-site wastewater (septic) system, the seller must have the system inspected within 6 months prior to transfer and provide the inspection report to the buyer, and the buyer/transferee files the Notice of Transfer with ADEQ or the delegated county.",
    statuteRef: "A.A.C. R18-9-A316 (ADEQ Transfer Rule)",
  },

  // =========================================================================
  // DOMAIN 6: Arizona Real Estate Regulatory Framework (4 Qs — 5/60 official, 8%)
  // =========================================================================
  {
    id: "az-28",
    topic: "Arizona Real Estate Regulatory Framework",
    question:
      "Two Arizona brokerages have a bitter dispute over who earned the procuring-cause commission on a $750,000 home sale. One broker files a complaint asking the Arizona Real Estate Commissioner (ADRE) to order the other broker to pay the commission. What can the Commissioner do?",
    options: [
      "Order the losing broker to pay the commission plus punitive damages",
      "Freeze the closing escrow and split the commission 50/50",
      "Decline to adjudicate the commission dispute—the ADRE Commissioner enforces license law and can investigate or discipline licensees, but CANNOT settle commission disputes or award monetary damages",
      "Automatically revoke both brokers' licenses until they settle",
    ],
    correctIndex: 2,
    explanation:
      "A classic regulatory-framework exam trap: the ADRE Commissioner has broad power to audit, investigate, issue cease-and-desist orders, and suspend or revoke licenses for statutory violations, but has NO authority to arbitrate commission disputes between brokers or award civil damages (those belong in court or REALTOR® arbitration).",
    statuteRef: "A.R.S. § 32-2108; A.R.S. § 32-2153",
  },
  {
    id: "az-29",
    topic: "Arizona Real Estate Regulatory Framework",
    question:
      "A homebuyer wins a final civil fraud judgment against a licensed Arizona salesperson and exhausts all personal collection efforts. Under A.R.S. § 32-2186(B) and § 32-2188, what are the statutory payout caps and filing deadlines for the Arizona Real Estate Recovery Fund?",
    options: [
      "$50,000 per transaction / $150,000 per licensee; 3-year lawsuit / 1-year claim",
      "$30,000 per transaction / $90,000 aggregate per licensee; underlying lawsuit within 5 years of accrual and fund claim within 2 years after final judgment/appeals",
      "$100,000 per transaction / $300,000 per licensee; no filing deadline",
      "$25,000 per transaction / $75,000 per licensee; 2-year lawsuit / 6-month claim",
    ],
    correctIndex: 1,
    explanation:
      "Memorize Arizona's exact Recovery Fund numbers: $30,000 maximum per transaction and $90,000 aggregate per licensee (A.R.S. § 32-2186(B)). The underlying civil lawsuit must be filed within 5 years of accrual, and the Recovery Fund application within 2 years after final judgment/appeals (A.R.S. § 32-2188). Payout automatically terminates the licensee's license until repaid with interest.",
    statuteRef: "A.R.S. § 32-2186(B) & § 32-2188",
  },
  {
    id: "az-30",
    topic: "Arizona Real Estate Regulatory Framework",
    question:
      "Under the Pearson VUE / ADRE exam structure effective January 1, 2026, a candidate scores 88% on the General (National) exam and 73% on the Arizona State exam on the same day. What is the result?",
    options: [
      "The candidate passes overall because the combined average exceeds 75%",
      "The candidate fails BOTH exams and must retake all 140 scored questions",
      "The candidate passes the General exam and must retake ONLY the Arizona State exam (75% is required independently on each portion), after waiting at least 24 hours to schedule",
      "ADRE automatically rounds 73% up to 75% on first attempts",
    ],
    correctIndex: 2,
    explanation:
      "Effective January 1, 2026, Arizona retired the old 180-question single exam and switched to two independently scored Pearson VUE exams: General (80 scored + 5 pretest, 150 min) and State (60 scored + 5 pretest, 90 min). Each requires 75% independently—a high General score cannot offset a 73% State score, so the candidate retakes only the State portion ($60).",
    statuteRef: "ADRE / Pearson VUE 2026 Candidate Handbook",
  },
  {
    id: "az-31",
    topic: "Arizona Real Estate Regulatory Framework",
    question:
      "After passing both parts of the Pearson VUE Arizona Salesperson exam, within what statutory window must the applicant submit their original license application to ADRE, and what continuing education (CE) is required every 2 years thereafter?",
    options: [
      "Apply within 6 months of passing; 12 hours of CE every 2 years",
      "Apply within 1 year of passing (A.R.S. § 32-2125.01); 24 hours of CE every 2-year renewal period",
      "Apply within 2 years of passing; 36 hours of CE every 3 years",
      "Apply within 90 days of passing; 18 hours of CE annually",
    ],
    correctIndex: 1,
    explanation:
      "Under A.R.S. § 32-2125.01, candidates must submit their original salesperson application to ADRE within 1 year of passing the licensing exam (accompanied by both General and State score reports, 90h + 6h certificates, AZDPS Level 1 Non-IVP Fingerprint Clearance Card, and $60 fee). Licenses renew every 2 years with 24 hours of CE (A.R.S. § 32-2130).",
    statuteRef: "A.R.S. § 32-2125.01 & § 32-2130",
  },

  // =========================================================================
  // DOMAIN 7: Arizona Consumer Protection Laws (4 Qs — 5/60 official, 8%)
  // =========================================================================
  {
    id: "az-32",
    topic: "Arizona Consumer Protection Laws",
    question:
      "Under A.R.S. § 32-2101, dividing improved or unimproved land into HOW MANY lots, parcels, or fractional interests for sale or lease generally triggers Arizona's 'Subdivision' definition and requires an ADRE Public Report?",
    options: [
      "2 or more lots",
      "4 or more lots",
      "6 or more lots, parcels, or fractional interests",
      "10 or more lots",
    ],
    correctIndex: 2,
    explanation:
      "In Arizona, a Subdivision (subdivided lands) is defined as improved or unimproved land divided or proposed to be divided into SIX (6) or more lots, parcels, or fractional interests for sale or lease (A.R.S. § 32-2101). Subdividers must obtain an ADRE Subdivision Public Report before offering lots for sale.",
    statuteRef: "A.R.S. § 32-2101 & § 32-2181",
  },
  {
    id: "az-33",
    topic: "Arizona Consumer Protection Laws",
    question:
      "A buyer signs a contract to purchase a 40-acre parcel of UNSUBDIVIDED land (6+ parcels, each 36 to less than 160 acres) in Mohave County after receiving the Public Report. Under A.R.S. § 32-2195.04, how many calendar days does the buyer have to rescind the contract without cause?",
    options: [
      "3 business days",
      "7 calendar days (midnight of the 7th calendar day after signing)",
      "15 calendar days",
      "Zero days—all land sales in Arizona are final upon signing",
    ],
    correctIndex: 1,
    explanation:
      "Under A.R.S. § 32-2195.04, buyers of UNSUBDIVIDED land (6 or more parcels of 36 to less than 160 acres each) have a 7-calendar-day right to rescind in writing without cause (through midnight of the 7th calendar day). Trap: this 7-day cooling-off period does NOT apply to standard improved residential subdivisions or resale homes.",
    statuteRef: "A.R.S. § 32-2195.04",
  },
  {
    id: "az-34",
    topic: "Arizona Consumer Protection Laws",
    question:
      "An out-of-state investor buys an unimproved vacant subdivided lot in Arizona sight-unseen without physically inspecting the lot prior to signing. Under A.R.S. § 32-2183, what statutory inspection/rescission right applies?",
    options: [
      "A 6-month period to inspect the lot and rescind the contract at the time of inspection (does NOT apply to new or resale homes)",
      "A 30-day inspection period that applies equally to resale single-family homes",
      "A 10-day inspection period identical to timeshares",
      "No rescission right because the buyer waived inspection by buying from out of state",
    ],
    correctIndex: 0,
    explanation:
      "Under A.R.S. § 32-2183 and azre.gov buyer rules, a purchaser who did NOT physically inspect an unimproved subdivided or unsubdivided lot prior to signing has 6 months to inspect the property and rescind at the time of inspection. Crucial exam trap: this 6-month rule does NOT apply to newly built or existing resale homes.",
    statuteRef: "A.R.S. § 32-2183",
  },
  {
    id: "az-35",
    topic: "Arizona Consumer Protection Laws",
    question:
      "A developer sells a subdivided residential lot in Arizona without ever delivering the required ADRE Public Report to the buyer. Under A.R.S. § 32-2183(I), within how many years after signing the purchase agreement may the buyer bring an action to rescind the transaction?",
    options: [
      "6 months",
      "1 year",
      "3 years",
      "5 years",
    ],
    correctIndex: 2,
    explanation:
      "Under A.R.S. § 32-2183(I), a sale of subdivided land made without delivering the required Public Report is voidable by the purchaser, who may bring an action to rescind within 3 years from the date of execution of the purchase agreement.",
    statuteRef: "A.R.S. § 32-2183(I)",
  },

  // =========================================================================
  // DOMAIN 8: Advertising (4 Qs — 5/60 official, 8%)
  // =========================================================================
  {
    id: "az-36",
    topic: "Advertising",
    question:
      "A licensed Arizona real estate salesperson advertises a Tempe condo that the salesperson personally owns as a For Sale By Owner (FSBO) on social media. Under A.A.C. R4-28-502, what designation MUST appear in the advertisement?",
    options: [
      "No disclosure is needed because it is the licensee's personal property",
      "'Owner/Agent' (or 'Owner/Broker')",
      "'Private Seller Only'",
      "'Licensed Principal — Commission Negotiable'",
    ],
    correctIndex: 1,
    explanation:
      "Under A.A.C. R4-28-502(B), whenever an Arizona real estate licensee advertises property in which the licensee has an ownership interest, the ad MUST include the words 'owner/agent' (or 'owner/broker') so the public immediately knows they are dealing with a licensed professional.",
    statuteRef: "A.A.C. R4-28-502(B)",
  },
  {
    id: "az-37",
    topic: "Advertising",
    question:
      "An Arizona salesperson posts a TikTok video and Instagram ad promoting a Phoenix listing that displays only the salesperson's name, cell number, and flashy team logo, omitting the employing brokerage's name. Under A.A.C. R4-28-502(E), what violation has occurred?",
    options: [
      "No violation, because social media posts are exempt from ADRE advertising rules",
      "Prohibited blind advertising—ALL advertising (including social media) must clearly and prominently identify the employing broker's name",
      "Permissible as long as the brokerage name is mentioned later at closing",
      "A violation only if the listing price exceeds $500,000",
    ],
    correctIndex: 1,
    explanation:
      "Under A.A.C. R4-28-502(E), ALL advertising by a salesperson or team—including print, yard signs, websites, and social media—must clearly and prominently display the employing broker's name as licensed with ADRE. Omitting the employing brokerage is an illegal blind ad.",
    statuteRef: "A.A.C. R4-28-502(E)",
  },
  {
    id: "az-38",
    topic: "Advertising",
    question:
      "Three Arizona salespersons form a marketing group inside a licensed brokerage and want to name themselves 'Desert Sun Realty Associates.' Under ADRE team advertising rules (A.A.C. R4-28-502), why is this team name problematic?",
    options: [
      "Teams are strictly banned in Arizona",
      "Words like 'Realty' or 'Associates' can mislead the public into believing the team is an independent licensed brokerage rather than a team operating under an employing broker",
      "Teams must contain at least five licensed brokers",
      "Team names may not include geographic words like 'Desert'",
    ],
    correctIndex: 1,
    explanation:
      "Under A.A.C. R4-28-502, team advertising may not create the impression that a team is an independent brokerage. Team names using brokerage-style terms ('Realty', 'Real Estate', 'Brokerage') without clear, prominent identification of the actual employing broker are misleading and violate ADRE rules.",
    statuteRef: "A.A.C. R4-28-502",
  },
  {
    id: "az-39",
    topic: "Advertising",
    question:
      "An Arizona licensee wants to advertise another brokerage's MLS listing on the licensee's personal website to generate buyer leads. Under A.A.C. R4-28-502(A), what must the licensee obtain FIRST?",
    options: [
      "Verbal permission from the home's current tenant",
      "Written permission from the property owner or the listing broker authorized to grant advertising consent",
      "Nothing, because all active MLS listings are public domain for marketing",
      "Approval from the county assessor's office",
    ],
    correctIndex: 1,
    explanation:
      "Under A.A.C. R4-28-502(A), a licensee must NOT advertise property in a manner that implies they represent the owner or have authority to market the property without prior written consent from the owner or the listing broker.",
    statuteRef: "A.A.C. R4-28-502(A)",
  },

  // =========================================================================
  // DOMAIN 9: Critical Business Services for a Real Estate Transaction (3 Qs — 5/60 official, 8%)
  // =========================================================================
  {
    id: "az-40",
    topic: "Critical Business Services for a Real Estate Transaction",
    question:
      "In a standard Arizona residential closing, which entity normally acts as the neutral third party that holds earnest money, prepares escrow instructions and settlement statements, prorates taxes, and records the deed?",
    options: [
      "A licensed Arizona title/escrow company",
      "The Arizona Department of Real Estate (ADRE)",
      "The listing salesperson's personal attorney, who must attend every closing by law",
      "The county sheriff's office",
    ],
    correctIndex: 0,
    explanation:
      "Arizona is an escrow/title-company closing state—not an attorney-closing state. A neutral third-party escrow/title company holds funds and documents in escrow, follows mutual written escrow instructions, issues title insurance, and records the conveyance instruments.",
    statuteRef: "A.R.S. Title 6, Ch. 7 (Escrow Agents)",
  },
  {
    id: "az-41",
    topic: "Critical Business Services for a Real Estate Transaction",
    question:
      "When a deed transferring title to Arizona residential real property is recorded with the county recorder, which document must generally accompany the deed under A.R.S. § 11-1133 (unless a statutory exemption applies)?",
    options: [
      "A federal IRS Form 1040",
      "An Affidavit of Property Value signed by both buyer and seller stating the purchase price and transaction details",
      "The buyer's original Pearson VUE score report",
      "A mandatory state real estate transfer tax receipt of 2% of sale price",
    ],
    correctIndex: 1,
    explanation:
      "Under A.R.S. § 11-1133, most Arizona real property transfers require an Affidavit of Property Value signed by buyer and seller to be recorded alongside the deed (used by county assessors to track market values). Notably, Arizona has NO state real estate transfer tax (Ariz. Const. Art. IX, § 24).",
    statuteRef: "A.R.S. § 11-1133; Ariz. Const. Art. IX, § 24",
  },
  {
    id: "az-42",
    topic: "Critical Business Services for a Real Estate Transaction",
    question:
      "Arizona residential lenders primarily use a Deed of Trust rather than a traditional mortgage. Who holds 'bare legal title' (power of sale) under an Arizona Deed of Trust while the borrower repays the loan?",
    options: [
      "The Trustor (borrower)",
      "The Beneficiary (lender)",
      "The neutral third-party Trustee",
      "The Arizona Department of Real Estate",
    ],
    correctIndex: 2,
    explanation:
      "In an Arizona Deed of Trust, the Trustor (borrower) retains equitable title and possession, the Beneficiary (lender) holds the promissory note and security interest, and the neutral third-party Trustee holds bare legal title with the power of sale upon default (and issues a Deed of Reconveyance upon payoff).",
    statuteRef: "A.R.S. § 33-801 (Deeds of Trust)",
  },

  // =========================================================================
  // DOMAIN 10: Ownership and Encumbrances (3 Qs — 5/60 official, 8%)
  // =========================================================================
  {
    id: "az-43",
    topic: "Ownership and Encumbrances",
    question:
      "Under A.R.S. § 33-1101, which statement accurately describes the Arizona Homestead Exemption for a primary residence?",
    options: [
      "It requires recording a formal Declaration of Homestead before it takes effect and protects up to $18,000",
      "It is automatic (no recording required), protects primary-residence EQUITY ($400,000 statutory base, adjusted annually by CPI since 2024), protects cash sale proceeds for 18 months, and does NOT defeat mortgages, tax liens, or mechanic's liens",
      "It protects the full market value of any vacation home or rental property against mortgage foreclosure",
      "Each spouse may claim a separate $400,000 exemption on the same home for $800,000 total",
    ],
    correctIndex: 1,
    explanation:
      "Arizona's Homestead Exemption (A.R.S. § 33-1101) is AUTOMATIC, applies to EQUITY (not market value), is shared as ONE exemption per married couple ($400,000 statutory base indexed annually by CPI since Jan 1, 2024—est. ~$437,600 for 2026), shields cash sale proceeds for 18 months, and never defeats consensual mortgages, tax liens, or mechanic's liens. Do not confuse it with the $18,000 probate Homestead Allowance (A.R.S. § 14-2402).",
    statuteRef: "A.R.S. § 33-1101, § 33-1102 & § 14-2402",
  },
  {
    id: "az-44",
    topic: "Ownership and Encumbrances",
    question:
      "A married Arizona resident inherits a rental duplex in Tucson solely from their grandmother during the marriage and keeps the title and rental income strictly separate. How is the duplex classified under Arizona law, and which form of co-ownership is NOT recognized in Arizona?",
    options: [
      "Community property; Joint Tenancy is not recognized",
      "Separate property; Tenancy by the Entirety is NOT recognized in Arizona",
      "Community property with right of survivorship; Tenancy in Common is not recognized",
      "Separate property; Community Property with Right of Survivorship is not recognized",
    ],
    correctIndex: 1,
    explanation:
      "Under A.R.S. § 25-213, property owned before marriage or acquired during marriage by gift, devise, or descent (inheritance) is SEPARATE property. Arizona recognizes Community Property, Community Property with Right of Survivorship, Joint Tenancy, and Tenancy in Common—it does NOT recognize Tenancy by the Entirety.",
    statuteRef: "A.R.S. § 25-211 & § 25-213",
  },
  {
    id: "az-45",
    topic: "Ownership and Encumbrances",
    question:
      "A homeowner hires a licensed roofing contractor in Mesa to replace a roof, and the contractor is not paid after completing the work. To preserve statutory mechanic's lien rights in Arizona, what must a claimant generally serve within 20 days of first furnishing labor or materials?",
    options: [
      "A Preliminary 20-Day Notice under A.R.S. § 33-992.01",
      "A Lis Pendens recorded with the Arizona Supreme Court",
      "A Notice of Trustee's Sale",
      "An ADRE Recovery Fund claim",
    ],
    correctIndex: 0,
    explanation:
      "Under A.R.S. § 33-992.01, claimants seeking to protect Arizona mechanic's lien rights must generally serve a Preliminary 20-Day Notice within 20 days after first furnishing labor or materials, and later record the lien within 120 days after completion (or 60 days if a Notice of Completion is recorded).",
    statuteRef: "A.R.S. § 33-992.01 & § 33-993",
  },

  // =========================================================================
  // DOMAIN 11: Foreclosure, Short Sale & Deed-in-Lieu Process (3 Qs — 3/60 official, 5%)
  // =========================================================================
  {
    id: "az-46",
    topic: "Foreclosure, Short Sale & Deed-in-Lieu Process",
    question:
      "A lender initiates a non-judicial foreclosure under an Arizona Deed of Trust by having the trustee record a Notice of Trustee's Sale. Under A.R.S. § 33-807(D) and § 33-813, what is the EARLIEST day the auction may occur, and when does the borrower's right to reinstate expire?",
    options: [
      "Earliest 30th day after recording; reinstate up to 10 days after the auction",
      "Earliest 91st day after recording (minimum 90 full days); reinstate up to 5:00 PM on the last business day before the scheduled sale",
      "Earliest 180th day after recording; reinstate at any time within 6 months after the sale",
      "Earliest 60th day after recording; no right of reinstatement exists in Arizona",
    ],
    correctIndex: 1,
    explanation:
      "Under A.R.S. § 33-807(D), the trustee's power of sale shall NOT be exercised before the 91st day after recording the Notice of Trustee's Sale (a full 90-day waiting period). Under A.R.S. § 33-813, the borrower may reinstate the loan by paying arrears and fees until 5:00 PM on the last business day before the sale.",
    statuteRef: "A.R.S. § 33-807(D) & § 33-813",
  },
  {
    id: "az-47",
    topic: "Foreclosure, Short Sale & Deed-in-Lieu Process",
    question:
      "An Arizona homeowner loses their home at a completed non-judicial Trustee's Sale under a Deed of Trust. Under A.R.S. § 33-811(E), how long is the former homeowner's statutory right of redemption to buy the house back after the trustee's sale?",
    options: [
      "30 calendar days",
      "6 months",
      "1 full year",
      "None—there is NO statutory right of redemption after a completed non-judicial Trustee's Sale in Arizona",
    ],
    correctIndex: 3,
    explanation:
      "Do not confuse judicial foreclosure with a Deed of Trust Trustee's Sale: under A.R.S. § 33-811(E), once a non-judicial Trustee's Sale is completed and the Trustee's Deed is delivered, the former borrower has ZERO statutory right of redemption (whereas judicial mortgage foreclosures carry a statutory redemption period, generally 6 months or 30 days if abandoned).",
    statuteRef: "A.R.S. § 33-811(E)",
  },
  {
    id: "az-48",
    topic: "Foreclosure, Short Sale & Deed-in-Lieu Process",
    question:
      "A borrower defaults on a Deed of Trust securing a single-family home sitting on a 0.25-acre residential lot in Phoenix, and the lender forecloses via non-judicial Trustee's Sale for $40,000 less than the loan balance. Under Arizona's anti-deficiency statute (A.R.S. § 33-814(G)), can the lender sue the borrower for the $40,000 deficiency?",
    options: [
      "Yes—lenders can always sue for any shortfall after a trustee's sale",
      "No—Arizona's anti-deficiency statute bars deficiency judgments after a trustee's sale on residential property of 2.5 acres or less utilized for a single one-family or two-family dwelling",
      "Yes, unless the home was worth less than $400,000",
      "No, only if the borrower files Chapter 7 bankruptcy first",
    ],
    correctIndex: 1,
    explanation:
      "Under A.R.S. § 33-814(G), Arizona provides strong anti-deficiency protection after a non-judicial trustee's sale for parcels of 2.5 acres or less that are limited to and utilized for a single one-family or single two-family dwelling—meaning the lender cannot pursue a personal deficiency judgment against the borrower.",
    statuteRef: "A.R.S. § 33-814(G)",
  },
];

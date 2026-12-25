import type { QuizQuestion } from "./stateQuestions";

// 48 Original Colorado State-Law Real Estate Questions
// Scaled proportionally to the CO DORA / PSI Colorado Real Estate Broker Examination Content Outline (74 scored state items)
// Covers all 8 official PSI Colorado State content domains:
//   1. Colorado Forms and Contracts (15 Qs — 23/74 official weight, 31.1%)
//   2. Licensee Activities & Conduct (7 Qs — 11/74 official weight, 14.9%)
//   3. Brokerage Relationships (7 Qs — 11/74 official weight, 14.9%)
//   4. Closing and Settlement (7 Qs — 10/74 official weight, 13.5%)
//   5. Additional Colorado Topics (4 Qs — 7/74 official weight, 9.5%)
//   6. Licensing Requirements (3 Qs — 5/74 official weight, 6.8%)
//   7. Record Keeping & Trust Accounts (3 Qs — 5/74 official weight, 6.8%)
//   8. Real Estate Commission Powers (2 Qs — 2/74 official weight, 2.7%)
export const CO_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN 1: Colorado Forms and Contracts (15 Qs — 23/74 official, 31.1%)
  // =========================================================================
  {
    id: "co-1",
    topic: "Colorado Forms and Contracts",
    question:
      "Under the Colorado Supreme Court's 1957 Conway-Bogue decision and Commission Rule F (4 CCR 725-1, Rule 7.1), under what conditions may a Colorado real estate broker complete standard legal contracts without committing the unauthorized practice of law?",
    options: [
      "Only when the broker is connected to the transaction, uses Commission-approved standard forms when applicable, and charges no separate fee for preparing the documents",
      "Only if a licensed Colorado real estate attorney co-signs every purchase contract",
      "Whenever the buyer and seller sign a written waiver releasing the broker from legal liability",
      "Only in commercial transactions exceeding $500,000 where both parties are represented",
    ],
    correctIndex: 0,
    explanation:
      "In Conway-Bogue Realty Inv. Co. v. Denver Bar Ass'n (1957), the Colorado Supreme Court permitted licensed brokers to complete standard real estate forms only when connected to the transaction, using standardized Commission-approved forms (implemented via Rule F / 4 CCR 725-1, Rule 7.1), and charging NO separate document-preparation fee beyond the brokerage commission.",
    statuteRef: "Conway-Bogue (1957); 4 CCR 725-1, Rule 7.1",
  },
  {
    id: "co-2",
    topic: "Colorado Forms and Contracts",
    question:
      "A Colorado broker is representing a buyer in a complex transaction where no Commission-approved form fits the situation, so the broker hires a Colorado attorney to draft a custom purchase contract. Under 4 CCR 725-1, Chapter 7 (Rule F), what MUST appear conspicuously on that attorney-prepared form?",
    options: [
      "The Colorado Real Estate Commission seal and the broker's individual license number",
      "A notarized affidavit signed by both the buyer and seller waiving Commission jurisdiction",
      "Only the attorney's Colorado bar registration number in the footer",
      "A statement that the form has NOT been approved by the Colorado Real Estate Commission, along with the name of the preparing attorney/law firm and the broker/brokerage firm",
    ],
    correctIndex: 3,
    explanation:
      "Under 4 CCR 725-1, Chapter 7 (Rule F), any attorney-prepared contract or form used by a broker must conspicuously state 'This form has not been approved by the Colorado Real Estate Commission' and display the name of the preparing attorney or law firm and the broker or brokerage firm.",
    statuteRef: "4 CCR 725-1, Ch. 7 (Rule F)",
  },
  {
    id: "co-3",
    topic: "Colorado Forms and Contracts",
    question:
      "Under the 2026 Colorado Real Estate Commission (CREC) revisions mandatory January 1, 2026, as of which date must a seller accurately complete the Seller's Property Disclosure (SPD)?",
    options: [
      "The date the seller originally listed the property on the MLS",
      "Exactly 30 calendar days prior to the scheduled closing date",
      "The contractual SPD delivery date specified in the Contract to Buy and Sell, rather than the contract signing date",
      "The date the buyer's lender issues final loan approval",
    ],
    correctIndex: 2,
    explanation:
      "Per DORA's 2026 CREC form revisions (effective January 1, 2026), the Seller's Property Disclosure (SPD) was updated so seller disclosures are tied to the contractual SPD delivery date rather than the earlier contract execution date—reducing gaps when conditions change between signing and delivery.",
    statuteRef: "CREC 2026 Approved Forms (SPD)",
  },
  {
    id: "co-4",
    topic: "Colorado Forms and Contracts",
    question:
      "A Colorado seller needs to remain in the home for 21 days after closing and signs the 2026 CREC-approved Post-Closing Occupancy Agreement. Under the 2026 revision to this form, what is the maximum security deposit cap written into the agreement?",
    options: [
      "One month's equivalent rent or occupancy charge",
      "Two months' equivalent rent or occupancy charge (along with mutual indemnification provisions)",
      "Three months' equivalent rent with no indemnification clause",
      "No cap applies because post-closing occupancy is exempt from deposit limits",
    ],
    correctIndex: 1,
    explanation:
      "Under the 2026 CREC revision to the Post-Closing Occupancy Agreement (mandatory January 1, 2026), the security deposit is explicitly capped at 2 months and the form adds mutual indemnification provisions between buyer and seller.",
    statuteRef: "CREC 2026 Post-Closing Occupancy Agreement",
  },
  {
    id: "co-5",
    topic: "Colorado Forms and Contracts",
    question:
      "Which two brand-new Commission-approved forms did the Colorado Real Estate Commission add for mandatory use beginning January 1, 2026?",
    options: [
      "Commercial Lease Option Agreement and Short-Term Rental Addendum",
      "Manufactured Home Contract Extension or Termination of Contract, and Agreement to Revive Contract – Manufactured Home",
      "Water Rights Conveyance Deed and Mountain Resort Transfer Tax Affidavit",
      "Dual Agency Consent Addendum and Buyer Touring Waiver",
    ],
    correctIndex: 1,
    explanation:
      "Alongside 21 revised existing forms, CREC adopted 2 new forms for 2026 specifically for manufactured home transactions: Manufactured Home Contract Extension or Termination of Contract and Agreement to Revive Contract – Manufactured Home.",
    statuteRef: "DORA / CREC 2026 Forms Advisory",
  },
  {
    id: "co-6",
    topic: "Colorado Forms and Contracts",
    question:
      "Under the CREC-approved Contract to Buy and Sell Real Estate (CBS1), what happens if a buyer submits an Inspection Objection Notice before the Inspection Objection Deadline, and the buyer and seller fail to sign an Inspection Resolution by the Inspection Resolution Deadline?",
    options: [
      "The contract automatically terminates unless the buyer withdraws the Inspection Objection Notice in writing on or before the Inspection Resolution Deadline",
      "The seller is legally required to complete all repairs listed in the buyer's objection",
      "The Inspection Resolution Deadline automatically extends by 5 calendar days",
      "The buyer forfeits earnest money to the seller as liquidated damages",
    ],
    correctIndex: 0,
    explanation:
      "Under the CREC Contract to Buy and Sell (CBS1), if a timely Inspection Objection Notice is delivered and no written Inspection Resolution is signed by the Inspection Resolution Deadline (and the buyer does not withdraw the objection in writing), the contract terminates and earnest money is returned to the buyer.",
    statuteRef: "CREC CBS1 (Inspection Section)",
  },
  {
    id: "co-7",
    topic: "Colorado Forms and Contracts",
    question:
      "A buyer and seller sign a Colorado Contract to Buy and Sell Real Estate (CBS1), and later the contract terminates because a deadline was missed. Both parties still want to proceed under the original terms with new dates. Which CREC-approved form must the broker use?",
    options: [
      "Amend/Extend Contract (AE41)",
      "Counterproposal (CP40)",
      "Notice to Terminate (NTC43)",
      "Agreement to Revive Contract",
    ],
    correctIndex: 3,
    explanation:
      "Amend/Extend Contract only modifies an active, unterminated contract. Once a contract has terminated, brokers must use the CREC-approved Agreement to Revive Contract (updated in 2026 with a unified Dates and Deadlines table) to bring the contract back into force.",
    statuteRef: "CREC Agreement to Revive Contract; Rule 7.1",
  },
  {
    id: "co-8",
    topic: "Colorado Forms and Contracts",
    question:
      "When a seller receives an offer on the CREC CBS1 form and wants to change ONLY the purchase price and closing date while keeping all other terms intact, what is the proper procedure under Colorado practice?",
    options: [
      "Cross out the buyer's price on the CBS1, write in the new price, and sign the CBS1",
      "Prepare an Amend/Extend Contract attached to the unsigned offer",
      "Do NOT sign the buyer's CBS1 acceptance line; instead complete and sign the CREC Counterproposal form referencing the original offer",
      "Send a text message with the new price, which legally binds the original CBS1",
    ],
    correctIndex: 2,
    explanation:
      "In Colorado, a seller making a counteroffer must NOT sign the acceptance block of the original CBS1 (which would create ambiguity or unintended acceptance). Instead, the seller executes the CREC Counterproposal form, which incorporates the unchanged terms of the original contract by reference.",
    statuteRef: "CREC Counterproposal Form; 4 CCR 725-1, Rule 7.1",
  },
  {
    id: "co-9",
    topic: "Colorado Forms and Contracts",
    question:
      "Under the standard CREC Contract to Buy and Sell Real Estate (CBS1), what is the default remedy if a buyer defaults on the contract and neither box in the Remedies section is checked?",
    options: [
      "Specific performance is the automatic default",
      "Binding arbitration before the Colorado Real Estate Commission",
      "Liquidated damages (seller retains earnest money as sole remedy) is the default unless Specific Performance is specifically checked",
      "The seller automatically recovers 10% of the purchase price in court",
    ],
    correctIndex: 2,
    explanation:
      "In the CREC CBS1 Remedies section, Liquidated Damages (forfeiture of earnest money as the seller's sole and exclusive remedy) is the default selection if the Specific Performance box is not checked.",
    statuteRef: "CREC CBS1 (Default & Remedies)",
  },
  {
    id: "co-10",
    topic: "Colorado Forms and Contracts",
    question:
      "Under the CREC CBS1 Dates and Deadlines table, if a specific deadline date is left completely blank (neither a date nor 'N/A' is entered), what does the contract stipulate?",
    options: [
      "The entire purchase contract is void for lack of definite terms",
      "That specific contingency or requirement does not apply (blank has the same effect as N/A)",
      "The deadline defaults to 10 calendar days before closing",
      "The buyer may exercise that contingency at any time up to 30 days after closing",
    ],
    correctIndex: 1,
    explanation:
      "Under the CREC CBS1 Dates and Deadlines rules, leaving a deadline box blank has the same legal effect as writing 'N/A'—meaning that particular contingency or deadline does not apply to the contract.",
    statuteRef: "CREC CBS1 (Dates and Deadlines)",
  },
  {
    id: "co-11",
    topic: "Colorado Forms and Contracts",
    question:
      "A Colorado broker wants to add a custom clause into the 'Additional Provisions' section of the CREC CBS1 contract. Under Commission Rule F (4 CCR 725-1, Chapter 7), what kind of language is a broker permitted to insert in Additional Provisions?",
    options: [
      "Only transaction-specific factual terms reflecting the parties' exact instructions—not general legal drafting that modifies printed boilerplate or constitutes the unauthorized practice of law",
      "Any custom legal language addressing title defects or easements drafted from memory",
      "Any boilerplate clause copied from an out-of-state bar association contract",
      "Nothing—brokers are prohibited from typing anything into Additional Provisions",
    ],
    correctIndex: 0,
    explanation:
      "Under Rule F and Conway-Bogue, brokers may insert only transaction-specific factual terms directed by the parties in Additional Provisions. Brokers may NOT strike or rewrite Commission-approved printed boilerplate or draft complex legal clauses (which requires an attorney).",
    statuteRef: "4 CCR 725-1, Ch. 7 (Rule F)",
  },
  {
    id: "co-12",
    topic: "Colorado Forms and Contracts",
    question:
      "Under the CREC Exclusive Right-to-Sell Listing Contract, what is the purpose of the 'Holdover Period' clause?",
    options: [
      "It allows the seller to remain in the property after closing rent-free",
      "It automatically renews the listing contract for another 90 days",
      "It prevents the seller from accepting an offer during the first 14 days on market",
      "It protects the listing brokerage's commission for a stated number of days after listing expiration if the property sells to a buyer with whom the brokerage negotiated during the listing term (unless the seller relists with another broker and the holdover checkbox excludes relisted sales)",
    ],
    correctIndex: 3,
    explanation:
      "The Holdover Period in the CREC listing contract protects the brokerage's right to compensation if a buyer introduced/negotiated with during the listing buys the property within the agreed holdover window after expiration—subject to the contract's checkbox governing whether relisting with another brokerage extinguishes the holdover commission.",
    statuteRef: "CREC Exclusive Right-to-Sell Listing Contract",
  },
  {
    id: "co-13",
    topic: "Colorado Forms and Contracts",
    question:
      "Under Colorado law and CREC Contract to Buy and Sell provisions, if a property is destroyed by fire after mutual contract execution but BEFORE closing, who bears the risk of loss by default under the CBS1?",
    options: [
      "The buyer bears all risk of loss immediately upon signing under equitable conversion",
      "The title company bears the risk of loss",
      "Both parties split the repair cost 50/50 automatically",
      "The seller bears the risk of loss until closing; if damage exceeds 10% of the purchase price, the buyer may terminate the contract and recover earnest money",
    ],
    correctIndex: 3,
    explanation:
      "Under the CREC CBS1 'Cause of Loss, Insurance; Damage to Inclusions and Services' clause, the seller bears the risk of loss until closing. If fire or casualty damages the property by more than 10% of the purchase price before closing, the buyer has the right to terminate and receive a full earnest money refund.",
    statuteRef: "CREC CBS1 (Cause of Loss / 10% Threshold)",
  },
  {
    id: "co-14",
    topic: "Colorado Forms and Contracts",
    question:
      "Under the CREC CBS1, which document controls the exact deadline by which a buyer must deliver earnest money to the earnest money holder?",
    options: [
      "The buyer's loan estimate from the mortgage lender",
      "The Closing Instructions form signed at the title company",
      "The 'Alternative Earnest Money Deadline' in the Dates and Deadlines table of the CBS1",
      "A mandatory 72-hour statutory rule that cannot be altered by contract",
    ],
    correctIndex: 2,
    explanation:
      "In Colorado's CBS1, the buyer's contractual deadline to deliver earnest money to the named holder is governed by the Alternative Earnest Money Deadline in the Dates and Deadlines table. (By contrast, the broker's 3-business-day trust deposit rule under Rules 5.7/5.12 governs when a brokerage holding funds must deposit them into its trust account.)",
    statuteRef: "CREC CBS1 (Earnest Money & Dates Table)",
  },
  {
    id: "co-15",
    topic: "Colorado Forms and Contracts",
    question:
      "When a Colorado broker acts as a principal selling their own personally owned residence (not as a broker for a client), what does 4 CCR 725-1, Rule 7.1 say about using Commission-approved forms?",
    options: [
      "The broker is still strictly prohibited from using any attorney-prepared contract",
      "A broker acting as a principal is NOT required to use Commission-approved forms, though they must still disclose their licensed status in writing",
      "The broker must hire an unrelated Employing Broker to sign the CBS1",
      "The broker may conceal their license status as long as they use the CREC CBS1",
    ],
    correctIndex: 1,
    explanation:
      "Rule 7.1 mandates Commission-approved forms when a broker performs brokerage services for others. When acting strictly as a principal in their own transaction, the broker is not required to use CREC forms—but under Commission rules they MUST still disclose their active Colorado real estate license in writing.",
    statuteRef: "4 CCR 725-1, Rule 7.1; Rule 6.17",
  },

  // =========================================================================
  // DOMAIN 2: Licensee Activities & Conduct (7 Qs — 11/74 official, 14.9%)
  // =========================================================================
  {
    id: "co-16",
    topic: "Licensee Activities & Conduct",
    question:
      "Under Colorado Real Estate Commission advertising rules (4 CCR 725-1, Rule 6.10), what MUST be clearly included in every advertisement placed by an Associate Broker or real estate team?",
    options: [
      "The registered trade name or legal name of the licensed brokerage firm under which the broker operates",
      "Only the team's branded name and the associate broker's cell phone number",
      "The Employing Broker's personal home address and license expiration date",
      "The exact commission percentage the brokerage charges all sellers",
    ],
    correctIndex: 0,
    explanation:
      "Under 4 CCR 725-1, Rule 6.10, all advertising by an Associate Broker or team must clearly and conspicuously display the brokerage firm's licensed name or registered trade name—and a team name cannot imply that the team is an independent brokerage firm.",
    statuteRef: "4 CCR 725-1, Rule 6.10",
  },
  {
    id: "co-17",
    topic: "Licensee Activities & Conduct",
    question:
      "An Associate Broker has been actively licensed in Colorado for 8 months. Under 4 CCR 725-1, Rule 6.3, what level of supervision must the Employing Broker exercise over this newly licensed broker?",
    options: [
      "A high level of supervision—including reviewing all contracts, attending or arranging experienced oversight for closings, and maintaining written office policies—during the broker's first 2 years of active licensure",
      "No active supervision is required after the broker completes the 168-hour pre-licensing course",
      "Only an annual email check-in before December 31",
      "Supervision is required only if the Associate Broker handles commercial leases",
    ],
    correctIndex: 0,
    explanation:
      "Under 4 CCR 725-1, Rule 6.3, Employing Brokers owe a 'high level of supervision' to newly licensed Associate Brokers during their first 2 years of active licensure (and 'reasonable supervision' thereafter), including contract review, availability for consultation, and closing oversight.",
    statuteRef: "4 CCR 725-1, Rule 6.3",
  },
  {
    id: "co-18",
    topic: "Licensee Activities & Conduct",
    question:
      "A Colorado broker sees a 'For Sale' sign belonging to a competing brokerage on a neighbor's lawn and calls the seller directly to pitch a lower commission rate while the exclusive listing is still active. What violation has occurred?",
    options: [
      "Legal comparative marketing protected by free speech",
      "Permissible solicitation as long as the seller did not put their phone on the Do Not Call registry",
      "A violation only if the competing brokerage belongs to the same local MLS",
      "Unlawful 'sign crossing'—inducing or attempting to induce a party to break an existing exclusive brokerage contract (C.R.S. § 12-10-217)",
    ],
    correctIndex: 3,
    explanation:
      "Under C.R.S. § 12-10-217(1)(o) and Commission rules, 'sign crossing'—negotiating directly with a seller or buyer known to have an active exclusive brokerage agreement with another firm, or inducing them to cancel it—is a serious license-law violation subject to Commission discipline.",
    statuteRef: "C.R.S. § 12-10-217(1)(o)",
  },
  {
    id: "co-19",
    topic: "Licensee Activities & Conduct",
    question:
      "Which task is a Colorado unlicensed personal assistant LEGALLY permitted to perform for a licensed broker?",
    options: [
      "Hosting an open house and answering buyer questions about seller financing terms",
      "Negotiating repair credits with a cooperating broker by email",
      "Computing commission checks, assembling closing documents, and placing lockboxes or signs as directed by the broker",
      "Explaining the legal meaning of the CBS1 inspection objection clause to a buyer",
    ],
    correctIndex: 2,
    explanation:
      "Under CREC Position Statement CP-24 (Unlicensed Assistants), unlicensed assistants may perform administrative, clerical, and mechanical tasks (such as assembling documents, computing checks, or installing signs/lockboxes), but may NEVER negotiate terms, interpret contract clauses, or answer substantive property/financing questions at an open house.",
    statuteRef: "CREC Position Statement CP-24; C.R.S. § 12-10-201",
  },
  {
    id: "co-20",
    topic: "Licensee Activities & Conduct",
    question:
      "A Colorado broker wants to thank a past client (who does NOT hold a real estate license) for referring a buyer who just closed on a $600,000 home. Under C.R.S. § 12-10-217, what is the broker legally prohibited from doing?",
    options: [
      "Sending a handwritten thank-you card",
      "Paying the unlicensed past client a $1,000 referral fee or percentage of the commission contingent on the referral",
      "Paying a referral fee to another actively licensed broker in another state through their employing brokerage",
      "Inviting the past client to a client appreciation dinner",
    ],
    correctIndex: 1,
    explanation:
      "Under C.R.S. § 12-10-217(1)(l), a Colorado licensee may NOT share commissions or pay a referral/finder's fee to any unlicensed person for performing acts requiring a real estate license (such as procuring a buyer or seller). Referral fees may only be paid between actively licensed brokerage firms.",
    statuteRef: "C.R.S. § 12-10-217(1)(l)",
  },
  {
    id: "co-21",
    topic: "Licensee Activities & Conduct",
    question:
      "Under Colorado's HB26-1426 (effective August 12, 2026), how were Colorado's Affiliated Business Arrangement (AfBA) disclosure signature rules modernized?",
    options: [
      "AfBA disclosures were completely abolished in Colorado",
      "AfBA disclosures now require a signature ONLY from the client actually receiving the referral, aligning more closely with federal RESPA standards",
      "Both the buyer, seller, and county clerk must sign every AfBA disclosure before closing",
      "Brokers are now prohibited from owning any stake in a title or mortgage company",
    ],
    correctIndex: 1,
    explanation:
      "HB26-1426 (effective August 12, 2026) updated Colorado's Affiliated Business Arrangement (AfBA) rules to align with federal RESPA practice: only the party/client receiving the affiliated referral needs to sign the disclosure, eliminating unnecessary signatures from unrelated parties.",
    statuteRef: "HB26-1426 (eff. Aug 12, 2026); C.R.S. § 12-10-218",
  },
  {
    id: "co-22",
    topic: "Licensee Activities & Conduct",
    question:
      "A Colorado Associate Broker is purchasing an investment duplex through an LLC in which the broker holds a 40% ownership interest. What MUST the broker do under Commission rules?",
    options: [
      "Disclose their licensed status and ownership interest in writing to the seller before entering into the contract",
      "Nothing, because the purchase is in the name of an LLC rather than the broker's personal name",
      "Wait until the day of closing to mention the license to the title closer",
      "Surrender their broker license to DORA until the duplex is resold",
    ],
    correctIndex: 0,
    explanation:
      "Under 4 CCR 725-1, Rule 6.17 (and C.R.S. § 12-10-217), a licensee buying or selling property directly or indirectly (including through an LLC, trust, or relative) must disclose their Colorado real estate license status and financial interest in writing before the contract is executed.",
    statuteRef: "4 CCR 725-1, Rule 6.17; C.R.S. § 12-10-217",
  },

  // =========================================================================
  // DOMAIN 3: Brokerage Relationships (7 Qs — 11/74 official, 14.9%)
  // =========================================================================
  {
    id: "co-23",
    topic: "Brokerage Relationships",
    question:
      "Under Colorado's HB26-1426 (effective August 12, 2026, amending C.R.S. § 12-10-403 and § 12-10-408), what is now legally required BEFORE a Colorado broker provides brokerage services (such as writing an offer or negotiating terms) as a Transaction-Broker?",
    options: [
      "Simply handing the buyer an unsigned Brokerage Disclosure to Buyer form automatically establishes Transaction-Brokerage",
      "An oral confirmation over the phone is sufficient as long as the broker emails a disclosure within 72 hours",
      "Transaction-Brokerage was banned by HB26-1426 and replaced by mandatory dual agency",
      "The broker must obtain a signed, written brokerage agreement (such as an Exclusive Right to Buy or Sell contract) that explicitly discloses the exact compensation amount or rate",
    ],
    correctIndex: 3,
    explanation:
      "HB26-1426 (effective August 12, 2026) ended Colorado's old 'default' Transaction-Brokerage formed merely by delivering an unsigned disclosure. Before providing any real estate brokerage services, a broker must secure a signed written agreement specifying the exact compensation amount or rate—whether acting as a Single Agent or Transaction-Broker.",
    statuteRef: "HB26-1426 (eff. Aug 12, 2026); C.R.S. § 12-10-403, § 12-10-408",
  },
  {
    id: "co-24",
    topic: "Brokerage Relationships",
    question:
      "Under C.R.S. § 12-10-404 and § 12-10-407, what is the fundamental legal difference between a Single Agent and a Transaction-Broker in Colorado?",
    options: [
      "A Transaction-Broker is an unlicensed facilitator who cannot collect a commission",
      "A Transaction-Broker owes zero confidentiality duties regarding a buyer's or seller's price motivation",
      "A Single Agent advocates solely for one party's interests (promoting their best interests and counseling on price/terms), whereas a Transaction-Broker assists one or both parties neutrally without being an advocate or agent for either party",
      "A Single Agent can represent both buyer and seller in the same transaction as an advocate for both",
    ],
    correctIndex: 2,
    explanation:
      "Under C.R.S. § 12-10-404 and § 12-10-407, a Single Agent is an advocate who promotes the interests of one party with utmost good faith, loyalty, and fidelity. A Transaction-Broker assists with communication, advice, negotiation, and closing WITHOUT being an agent or advocate for either party—yet still owes statutory confidentiality on price, terms, and motivation. Dual agency is prohibited in Colorado.",
    statuteRef: "C.R.S. § 12-10-404; § 12-10-407",
  },
  {
    id: "co-25",
    topic: "Brokerage Relationships",
    question:
      "In Colorado, an Employing Broker designates Broker A to represent the seller as a Single Agent and designates Broker B (in the same brokerage firm) to represent the buyer as a Single Agent on the same house. Is this permitted under C.R.S. § 12-10-403?",
    options: [
      "No—both brokers automatically become illegal dual agents because they work for the same firm",
      "Yes, but only if the Employing Broker personally signs the purchase contract as a co-buyer",
      "Yes—Colorado is a Designated Brokerage state, so two different brokers within the same firm may act as Single Agents for opposite sides without creating dual agency",
      "No—the firm must refer the buyer to a competing brokerage",
    ],
    correctIndex: 2,
    explanation:
      "Colorado's Designated Brokerage statute (C.R.S. § 12-10-403) assigns the brokerage relationship to the individual designated broker rather than the entire firm. Thus Broker A can be the seller's Single Agent and Broker B in the same office can be the buyer's Single Agent without triggering dual agency.",
    statuteRef: "C.R.S. § 12-10-403; § 12-10-409",
  },
  {
    id: "co-26",
    topic: "Brokerage Relationships",
    question:
      "A single Colorado broker is currently the Single Agent for a seller under a listing contract that authorizes the broker to switch to Transaction-Broker if the same broker also works with the buyer. When that broker begins working with a buyer on that listing, which form must the broker deliver?",
    options: [
      "Notice of Dual Agency Consent",
      "Change of Status – Transaction-Brokerage Disclosure (notifying the parties in writing that the broker is now acting as a neutral Transaction-Broker)",
      "Agreement to Revive Contract",
      "Seller's Property Disclosure",
    ],
    correctIndex: 1,
    explanation:
      "Because one individual broker can never act as a Single Agent for both parties (dual agency is illegal in Colorado), if the listing and buyer contracts pre-authorized switching to Transaction-Broker, the broker must provide the CREC Change of Status notice in writing before assisting both sides as a neutral Transaction-Broker.",
    statuteRef: "C.R.S. § 12-10-403; CREC Change of Status Form",
  },
  {
    id: "co-27",
    topic: "Brokerage Relationships",
    question:
      "Which of the following pieces of information may a Colorado Transaction-Broker NEVER disclose to the other party without informed consent under C.R.S. § 12-10-407?",
    options: [
      "That the seller is willing to accept a price lower than the asking price, or that the buyer is willing to pay more than the offered price",
      "An adverse material fact actually known by the broker regarding a cracked foundation",
      "The square footage listed in public county assessor records",
      "The closing date written on the signed Contract to Buy and Sell",
    ],
    correctIndex: 0,
    explanation:
      "Under C.R.S. § 12-10-407(3), even a neutral Transaction-Broker must keep confidential whether a buyer will pay more, whether a seller will accept less, the motivating factors of either party, and whether either party will agree to different financing terms. By contrast, known adverse material facts about the property MUST always be disclosed.",
    statuteRef: "C.R.S. § 12-10-407(3)",
  },
  {
    id: "co-28",
    topic: "Brokerage Relationships",
    question:
      "A Colorado broker working as a Seller's Agent knows from a prior canceled inspection report that the home's septic system failed. The seller instructs the broker not to mention it to an unrepresented buyer (Customer). What is the broker's statutory duty under C.R.S. § 12-10-404?",
    options: [
      "Keep the failed septic report confidential because the broker owes loyalty to the seller",
      "Tell the buyer to hire their own inspector without mentioning the septic failure",
      "Disclose the defect only if the buyer specifically asks about the septic system",
      "Disclose all actually known adverse material facts about the property to the buyer—even though the buyer is an unrepresented customer",
    ],
    correctIndex: 3,
    explanation:
      "Under C.R.S. § 12-10-404(3)(a), a Seller's Agent MUST disclose to any prospective buyer all adverse material facts actually known by the broker (such as a failed septic system), regardless of whether the buyer is represented or is a customer, and regardless of seller instructions.",
    statuteRef: "C.R.S. § 12-10-404(3)(a)",
  },
  {
    id: "co-29",
    topic: "Brokerage Relationships",
    question:
      "Under Colorado brokerage law (C.R.S. § 12-10-408), when must a broker provide the written Definitions of Working Relationships / Brokerage Disclosure to a member of the public?",
    options: [
      "At the closing table before deeds are signed",
      "Within 5 business days after the first offer is accepted",
      "Only if the consumer specifically requests representation as a Single Agent",
      "Before eliciting any confidential information from the consumer about their real estate needs, motivation, or financial qualifications",
    ],
    correctIndex: 3,
    explanation:
      "Under C.R.S. § 12-10-408, a broker must disclose their working relationship in writing at the earliest practical opportunity and ALWAYS before eliciting confidential information from a consumer (and under HB26-1426, must obtain a signed written brokerage agreement before performing brokerage services).",
    statuteRef: "C.R.S. § 12-10-408; HB26-1426",
  },

  // =========================================================================
  // DOMAIN 4: Closing and Settlement (7 Qs — 10/74 official, 13.5%)
  // =========================================================================
  {
    id: "co-30",
    topic: "Closing and Settlement",
    question:
      "A Colorado home sells for $480,000. Under C.R.S. § 39-13-102, what is the Colorado state documentary fee assessed when the deed is recorded?",
    options: [
      "$4.80",
      "$480.00",
      "$48.00",
      "$0—Colorado charges no documentary fee on residential sales",
    ],
    correctIndex: 2,
    explanation:
      "Under C.R.S. § 39-13-102, Colorado imposes a documentary fee of $0.01 per $100 (or $0.10 per $1,000) on recorded deeds where total consideration exceeds $500. Calculation: $480,000 ÷ 100 × $0.01 = $48.00.",
    statuteRef: "C.R.S. § 39-13-102",
  },
  {
    id: "co-31",
    topic: "Closing and Settlement",
    question:
      "A Colorado residential closing takes place on May 16 of a non-leap year (365-day calendar). Prior-year property taxes were $3,650 (paid in arrears in Colorado). Under standard Colorado closing rules where the BUYER owns the day of closing, how is the accrued property tax proration entered on the settlement sheet?",
    options: [
      "Debit Buyer $1,350 / Credit Seller $1,350 (135 days)",
      "Debit Seller $1,350 / Credit Buyer $1,350 (135 days: Jan 1 through May 15)",
      "Debit Seller $1,360 / Credit Buyer $1,360 (136 days: Jan 1 through May 16)",
      "Debit Buyer $2,300 / Credit Seller $2,300 (230 days)",
    ],
    correctIndex: 1,
    explanation:
      "In Colorado, property taxes are paid in arrears, and the buyer is responsible for the day of closing. Seller owns Jan (31) + Feb (28) + Mar (31) + Apr (30) + May 1–15 (15) = 135 days. Daily rate = $3,650 ÷ 365 = $10/day. 135 × $10 = $1,350 Debit Seller / Credit Buyer.",
    statuteRef: "CREC Closing & Settlement Standards (365-Day Arrears)",
  },
  {
    id: "co-32",
    topic: "Closing and Settlement",
    question:
      "A Colorado residential property has an assessed value of $40,000 in a taxing district with a total mill levy of 85 mills. What is the annual property tax?",
    options: [
      "$3,400",
      "$340",
      "$34,000",
      "$850",
    ],
    correctIndex: 0,
    explanation:
      "One mill equals $0.001 ($1 per $1,000 of assessed value). Multiply assessed value by (mills ÷ 1,000): $40,000 × 0.085 = $3,400 annual property tax.",
    statuteRef: "C.R.S. Title 39 (Colorado Mill Levy Formula)",
  },
  {
    id: "co-33",
    topic: "Closing and Settlement",
    question:
      "Under Colorado's Good Funds Law (C.R.S. § 38-35-125), what type of funds must a closing entity have before disbursing proceeds at a Colorado real estate closing?",
    options: [
      "Funds available for immediate withdrawal as a matter of right (such as wire transfer, cashier's check, or certified check)",
      "Any personal check signed by the buyer as long as the buyer shows a bank balance screenshot",
      "A promissory note payable to the title company within 5 business days",
      "An uncertified business check from the buyer's brokerage operating account",
    ],
    correctIndex: 0,
    explanation:
      "Colorado's Good Funds Law (C.R.S. § 38-35-125) prohibits a closing entity from disbursing funds until it holds 'good funds' available for immediate withdrawal as a matter of right (wire transfer, cashier's check, or certified funds).",
    statuteRef: "C.R.S. § 38-35-125 (Good Funds Law)",
  },
  {
    id: "co-34",
    topic: "Closing and Settlement",
    question:
      "On a Colorado Six-Column Settlement Worksheet, how is a $10,000 earnest money deposit held by the title company entered?",
    options: [
      "Debit Buyer $10,000 / Credit Seller $10,000",
      "Debit Seller $10,000 / Credit Broker $10,000",
      "Credit Seller $10,000 only, with no buyer entry",
      "Credit Buyer $10,000 / Debit Broker (Closing Entity) $10,000",
    ],
    correctIndex: 3,
    explanation:
      "Because the buyer already paid the $10,000 earnest money deposit before closing, it reduces the cash the buyer must bring (Credit Buyer $10,000) and is entered as a Debit to the Broker/Closing Entity holding those funds so the settlement sheet balances.",
    statuteRef: "CREC Six-Column Settlement Worksheet",
  },
  {
    id: "co-35",
    topic: "Closing and Settlement",
    question:
      "Under 4 CCR 725-1, Rule 6.18 (Closing Statements), who is legally responsible for reviewing the accuracy and completeness of the closing statements and ensuring delivery to their party?",
    options: [
      "Only the title company closer—the broker has zero duty once Closing Instructions are signed",
      "Only the buyer's mortgage loan officer",
      "The broker (and Employing Broker) remains responsible for reviewing the closing statements for accuracy and completeness even when a title company prepares them",
      "The county clerk and recorder",
    ],
    correctIndex: 2,
    explanation:
      "Under 4 CCR 725-1, Rule 6.18, hiring a title company via CREC Closing Instructions does NOT relieve the broker or Employing Broker of their statutory responsibility to verify the accuracy and completeness of the settlement statements and deliver signed copies to the parties.",
    statuteRef: "4 CCR 725-1, Rule 6.18",
  },
  {
    id: "co-36",
    topic: "Closing and Settlement",
    question:
      "A Colorado seller wants to net exactly $380,000 after paying a 5% total brokerage commission (ignoring other closing costs). What minimum sale price must the seller accept?",
    options: [
      "$399,000",
      "$400,000",
      "$405,000",
      "$395,000",
    ],
    correctIndex: 1,
    explanation:
      "Use the Seller Net-to-Gross formula: Target Net ÷ (1 − Commission Rate) = $380,000 ÷ (1 − 0.05) = $380,000 ÷ 0.95 = $400,000. Check: 5% of $400,000 is $20,000; $400,000 − $20,000 = $380,000. Never multiply $380,000 by 1.05 ($399,000).",
    statuteRef: "CREC Closing & Commission Math",
  },

  // =========================================================================
  // DOMAIN 5: Additional Colorado Topics (4 Qs — 7/74 official, 9.5%)
  // =========================================================================
  {
    id: "co-37",
    topic: "Additional Colorado Topics",
    question:
      "In a Colorado non-agricultural Deed of Trust foreclosure through the County Public Trustee (C.R.S. § 38-38-104 and § 38-38-108), what are the statutory sale window and the homeowner's deadline to file a written Notice of Intent to Cure?",
    options: [
      "Sale 30–45 days after NED recording; Intent to Cure due 5 days before sale",
      "Sale scheduled 110–125 calendar days after NED recording; written Notice of Intent to Cure must be filed at least 15 calendar days before the first scheduled sale date (with cure payment due by noon the day before sale)",
      "Sale scheduled 215–230 days after NED recording; homeowner has 6 months of post-sale redemption",
      "Colorado requires judicial foreclosure for all residential deeds of trust",
    ],
    correctIndex: 1,
    explanation:
      "Under C.R.S. § 38-38-108 and § 38-38-104, non-agricultural Public Trustee sales must be set 110–125 calendar days after recording the Notice of Election and Demand (215–230 days applies to agricultural property). The owner must file a written Notice of Intent to Cure at least 15 calendar days before the first scheduled sale date and pay cure funds by noon the day before sale.",
    statuteRef: "C.R.S. § 38-38-104; § 38-38-108",
  },
  {
    id: "co-38",
    topic: "Additional Colorado Topics",
    question:
      "Colorado follows the Doctrine of Prior Appropriation for water rights. What does 'first in time, first in right' mean when a buyer purchases a Colorado property with decreed water rights?",
    options: [
      "Senior water rights with earlier appropriation dates have priority over junior rights during shortages, and water rights are separate property interests that must be specifically conveyed by deed (they do not automatically pass with the land)",
      "Every landowner bordering a river automatically holds equal riparian rights regardless of date",
      "Water rights belong exclusively to the county sheriff and cannot be sold",
      "Domestic well permits never require ownership transfer paperwork with the State Engineer",
    ],
    correctIndex: 0,
    explanation:
      "Under Colorado's Doctrine of Prior Appropriation (Colorado Constitution Art. XVI), senior water rights have priority over junior rights in drought years, and water rights are separate real property interests that must be explicitly described and conveyed—plus well ownership changes must be filed with the Colorado Division of Water Resources.",
    statuteRef: "Colo. Const. Art. XVI; C.R.S. Title 37",
  },
  {
    id: "co-39",
    topic: "Additional Colorado Topics",
    question:
      "In addition to the 7 federal Fair Housing Act protected classes, which of the following characteristics are explicitly protected under the Colorado Fair Housing Act (C.R.S. § 24-34-502)?",
    options: [
      "Only age over 65 and political party affiliation",
      "Only race, color, religion, and national origin",
      "Credit score and minimum income-to-rent ratio",
      "Creed, ancestry, marital status, sexual orientation, gender identity, gender expression, veteran or military status, and lawful source of income",
    ],
    correctIndex: 3,
    explanation:
      "C.R.S. § 24-34-502 expands federal Fair Housing protections in Colorado to include creed, ancestry, marital status, sexual orientation, gender identity, gender expression, veteran/military status, and lawful source of income (subject to narrow statutory exemptions for small landlords).",
    statuteRef: "C.R.S. § 24-34-502",
  },
  {
    id: "co-40",
    topic: "Additional Colorado Topics",
    question:
      "When a Colorado residential property is located inside a Special Taxing District (such as a Metropolitan District) or Common Interest Community (HOA under CCIOA), what must the seller disclose?",
    options: [
      "Nothing—buyers are solely responsible for checking county tax bills after closing",
      "Only the HOA president's phone number",
      "Mandatory written disclosures under the CBS1 and C.R.S. § 38-35.7-101 (Special Taxing District notice) and CCIOA governing documents, budgets, and assessments by the contractual HOA deadline",
      "Disclosures apply solely to new-construction condos over 50 units",
    ],
    correctIndex: 2,
    explanation:
      "Colorado law (C.R.S. § 38-35.7-101) mandates boldface Special Taxing District disclosures (covering Metro Districts that levy additional property taxes), and the CREC CBS1 requires delivery of CCIOA/HOA governing documents, budgets, and financial statements by the Association Documents Deadline.",
    statuteRef: "C.R.S. § 38-35.7-101; C.R.S. § 38-33.3 (CCIOA)",
  },

  // =========================================================================
  // DOMAIN 6: Licensing Requirements (3 Qs — 5/74 official, 6.8%)
  // =========================================================================
  {
    id: "co-41",
    topic: "Licensing Requirements",
    question:
      "How does Colorado structure its real estate license levels, and what experience is required to upgrade from an entry-level Associate Broker to an Independent or Employing Broker?",
    options: [
      "Entry-level licensees start as Salespersons and upgrade to Broker after 1 year",
      "New licensees may immediately open their own brokerage firm with zero prior experience",
      "Colorado is a Broker-only state—every entry-level licensee starts as an Associate Broker (under an Employing Broker) and must complete 2 years of active licensed experience to upgrade to Independent Broker or Employing Broker (plus a 24-hour Brokerage Administration course for Employing Broker)",
      "Associate Brokers can never supervise other brokers even after 10 years",
    ],
    correctIndex: 2,
    explanation:
      "Colorado has no Salesperson license. Everyone enters as an Associate Broker (after 168 hours of pre-licensing education and passing the PSI exam). Upgrading to Independent Broker or Employing Broker requires 2 years of active experience, and Employing Brokers must also complete the 24-hour Brokerage Administration course.",
    statuteRef: "C.R.S. § 12-10-203; 4 CCR 725-1, Ch. 2",
  },
  {
    id: "co-42",
    topic: "Licensing Requirements",
    question:
      "What are the continuing education (CE) requirements for an active Colorado real estate broker over a standard 3-year renewal cycle ending December 31?",
    options: [
      "12 hours total every 2 years, all of which may be electives",
      "24 hours total per 3-year cycle: three distinct 4-hour Annual Commission Update (ACU) courses (12 hours mandatory) plus 12 hours of electives, with CE certificates retained for 4 years (newly licensed brokers are exempt during their initial partial license year)",
      "40 hours every year with no exemptions",
      "Zero CE is required if the broker closes at least 10 transactions per year",
    ],
    correctIndex: 1,
    explanation:
      "Under C.R.S. § 12-10-213 and 4 CCR 725-1, Chapter 4, active Colorado brokers must complete 24 hours of CE per 3-year cycle: 12 mandatory hours from three different yearly versions of the 4-hour ACU course + 12 elective hours, keeping certificates for 4 years. Newly licensed brokers have no CE requirement during their initial partial calendar year.",
    statuteRef: "C.R.S. § 12-10-213; 4 CCR 725-1, Ch. 4",
  },
  {
    id: "co-43",
    topic: "Licensing Requirements",
    question:
      "What happens to an active Colorado broker's license if their mandatory Errors & Omissions (E&O) insurance policy lapses without replacement coverage?",
    options: [
      "The broker's license automatically moves to inactive status, and the broker may not perform licensed real estate activities until compliant E&O coverage is restored",
      "The broker has a 90-day grace period to continue closing transactions uninsured",
      "The broker only pays a $25 late fee at renewal",
      "E&O insurance is optional for Associate Brokers working under an Employing Broker",
    ],
    correctIndex: 0,
    explanation:
      "Under C.R.S. § 12-10-204, continuous E&O insurance is mandatory for every active Colorado broker (including Associate Brokers). A lapse in coverage immediately places the license on inactive status, prohibiting any licensed real estate activity until active coverage is verified.",
    statuteRef: "C.R.S. § 12-10-204",
  },

  // =========================================================================
  // DOMAIN 7: Record Keeping & Trust Accounts (3 Qs — 5/74 official, 6.8%)
  // =========================================================================
  {
    id: "co-44",
    topic: "Record Keeping & Trust Accounts",
    question:
      "A Colorado brokerage firm agrees to hold a buyer's earnest money check in its own sales trust account. Under 4 CCR 725-1, Rules 5.7 and 5.12, by when MUST the brokerage deposit those sales earnest money funds?",
    options: [
      "Within 24 hours of the buyer signing the offer",
      "No later than 10 calendar days after the Inspection Objection Deadline",
      "Anytime before the scheduled closing date",
      "No later than 3 business days following receipt of the funds or mutual execution of the contract, whichever is later",
    ],
    correctIndex: 3,
    explanation:
      "Under 4 CCR 725-1, Rules 5.7 and 5.12, sales earnest money held by a brokerage firm must be deposited into a recognized trust/escrow account no later than 3 business days after receipt of the funds or mutual execution of the contract, whichever is later.",
    statuteRef: "4 CCR 725-1, Rules 5.7 & 5.12",
  },
  {
    id: "co-45",
    topic: "Record Keeping & Trust Accounts",
    question:
      "How does Colorado's deposit deadline for property management funds (such as security deposits and rents) differ from sales earnest money, and how long must a brokerage retain transaction and trust account records?",
    options: [
      "Property management funds must be deposited within 1 business day; records kept for 2 years",
      "Both sales and property management funds have a 10-day deposit rule; records kept for 7 years",
      "Property management rents may be deposited into the broker's personal checking account if reconciled monthly",
      "Property management funds must be deposited within 5 business days (Rules 5.14 / 5.15); transaction and trust account records must be retained for at least 4 years (Rule 6.20)",
    ],
    correctIndex: 3,
    explanation:
      "Under 4 CCR 725-1, Rules 5.14 and 5.15, property management funds (rents and security deposits) must be deposited into a trust account within 5 business days (vs. 3 business days for sales earnest money). Under Rule 6.20 and C.R.S. § 12-10-217(1)(k), all transaction files and trust account records (including monthly 3-way reconciliations) must be retained for 4 years.",
    statuteRef: "4 CCR 725-1, Rules 5.14, 5.15 & 6.20; C.R.S. § 12-10-217",
  },
  {
    id: "co-46",
    topic: "Record Keeping & Trust Accounts",
    question:
      "An Employing Broker deposits a client's $5,000 earnest money check into the brokerage's general operating account to cover office rent for a week, planning to replace it before closing. What two violations has the broker committed?",
    options: [
      "Only a minor clerical error curable by a 3-way reconciliation",
      "Sign crossing and undisclosed dual agency",
      "Commingling (mixing client trust funds with brokerage operating funds) AND conversion (unauthorized use of client funds for business expenses)",
      "No violation as long as the buyer receives full credit at closing",
    ],
    correctIndex: 2,
    explanation:
      "Placing client trust funds into a brokerage operating account is commingling, and spending or using those funds to pay office rent is conversion—both are severe violations of 4 CCR 725-1, Chapter 5 and C.R.S. § 12-10-217 that can trigger immediate license revocation.",
    statuteRef: "4 CCR 725-1, Ch. 5; C.R.S. § 12-10-217",
  },

  // =========================================================================
  // DOMAIN 8: Real Estate Commission Powers (2 Qs — 2/74 official, 2.7%)
  // =========================================================================
  {
    id: "co-47",
    topic: "Real Estate Commission Powers",
    question:
      "How is the 5-member Colorado Real Estate Commission (CREC) composed, and what is the Commission legally required to do upon receiving a verified written complaint against a licensee?",
    options: [
      "5 active Employing Brokers elected by REALTOR® members; investigation is optional",
      "3 licensed real estate brokers (with at least 5 years' experience) and 2 members of the public appointed by the Governor for 3-year terms; the Commission MUST investigate any verified written complaint",
      "7 full-time judges appointed by the Colorado Supreme Court",
      "3 attorneys and 2 mortgage lenders who only investigate complaints over $50,000",
    ],
    correctIndex: 1,
    explanation:
      "Under C.R.S. § 12-10-206 and § 12-10-217, the Colorado Real Estate Commission consists of 5 members appointed by the Governor for 3-year terms—3 licensed brokers and 2 public members—and it has a statutory duty to investigate verified written complaints alleging license-law violations.",
    statuteRef: "C.R.S. § 12-10-206; § 12-10-217",
  },
  {
    id: "co-48",
    topic: "Real Estate Commission Powers",
    question:
      "Two Colorado brokerages are fighting over which firm earned the cooperating broker commission on a closed sale. Which action is OUTSIDE the legal authority of the Colorado Real Estate Commission?",
    options: [
      "Arbitrating a commission-split dispute between two brokers or awarding civil money damages to a consumer",
      "Auditing a brokerage's trust accounts and transaction files",
      "Suspending, revoking, or censuring a broker's license after a hearing",
      "Imposing administrative fines up to $2,500 per offense for license-law violations",
    ],
    correctIndex: 0,
    explanation:
      "The Colorado Real Estate Commission enforces license law (auditing records, holding hearings, issuing censures/fines up to $2,500 per offense, and suspending or revoking licenses), but it has NO jurisdiction to adjudicate commission disputes between brokers or award civil damages—those belong in civil court or REALTOR® arbitration.",
    statuteRef: "C.R.S. § 12-10-217",
  },
];

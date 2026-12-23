import type { QuizQuestion } from "./stateQuestions";

// 48 Original Massachusetts State-Law Real Estate Questions
// Aligned to Massachusetts Board of Registration of Real Estate Brokers and Salespersons / PSI State Content Outline (40 scored state items)
// Covers all 9 official Massachusetts State content domains:
//   1. Requirements Governing Licensees (13 Qs — 30% official weight, 12/40)
//   2. Massachusetts Fair Housing Law (7 Qs — 15% official weight, 6/40)
//   3. Consumer Protection Laws (Ch. 93A) (6 Qs — 12.5% official weight, 5/40)
//   4. Landlord-Tenant Law (6 Qs — 10% official weight, 4/40)
//   5. Requirements for Licensing (4 Qs — 7.5% official weight, 3/40)
//   6. Contracts & Conveyancing (4 Qs — 7.5% official weight, 3/40)
//   7. Environmental & Hazardous Materials (4 Qs — 7.5% official weight, 3/40)
//   8. Duties and Powers of the Board (2 Qs — 5% official weight, 2/40)
//   9. Additional Massachusetts Topics (2 Qs — 5% official weight, 2/40)
export const MA_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN 1: Requirements Governing Licensees (13 Qs — 30% weight)
  // =========================================================================
  {
    id: "ma-1",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts salesperson meets a prospective homebuyer in person for the first time at a coffee shop to discuss submitting an offer on a specific single-family home in Newton. Under 254 CMR 3.00(13), when must the licensee present the Massachusetts Mandatory Licensee-Consumer Relationship Disclosure?",
    options: [
      "At this first personal meeting to discuss a specific property",
      "Only after the buyer signs an Offer to Purchase",
      "At the Purchase and Sale (P&S) Agreement signing",
      "Only if the buyer asks whether the licensee represents the seller",
    ],
    correctIndex: 0,
    explanation:
      "Under 254 CMR 3.00(13)(a), a real estate broker or salesperson must provide the Massachusetts Mandatory Licensee-Consumer Relationship Disclosure to a prospective purchaser or seller at the first personal meeting to discuss a specific property.",
    statuteRef: "254 CMR 3.00(13)",
  },
  {
    id: "ma-2",
    topic: "Requirements Governing Licensees",
    question:
      "After presenting the Massachusetts Mandatory Licensee-Consumer Relationship Disclosure to a prospective buyer, how long must the broker maintain a copy of the notice in the brokerage records under 254 CMR 3.00(13)?",
    options: [
      "1 year from the date of closing",
      "3 years from the date of the notice",
      "5 years from the date the listing expires",
      "7 years, matching federal tax retention rules",
    ],
    correctIndex: 1,
    explanation:
      "Under 254 CMR 3.00(13)(a), the licensee must request that the consumer sign and date the notice, provide the original to the consumer, and keep a copy in the brokerage records for 3 years from the date of the notice. If the consumer declines to sign, the licensee notes the refusal and still retains the copy for 3 years.",
    statuteRef: "254 CMR 3.00(13)",
  },
  {
    id: "ma-3",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts broker holds buyer earnest money deposits in a dedicated escrow account. Under 254 CMR 3.00(10), how long must the broker retain copies of each check deposited into and withdrawn from the escrow account?",
    options: [
      "6 months after closing",
      "1 year from the date of deposit",
      "3 years from the date of issuance",
      "10 years from the date the escrow account was opened",
    ],
    correctIndex: 2,
    explanation:
      "Under 254 CMR 3.00(10)(b), every Massachusetts broker must keep a record of all escrow funds (source, date, check number, deposit/withdrawal dates, recipient) and retain a copy of each check deposited into and withdrawn from the escrow account for 3 years from the date of issuance.",
    statuteRef: "254 CMR 3.00(10)",
  },
  {
    id: "ma-4",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts broker deposits a buyer's $15,000 earnest money check into the brokerage's general operating account to cover office rent for four days, intending to move it to the escrow account before closing. Which violation has occurred under M.G.L. c. 112, § 87AAA and 254 CMR 3.00(10)?",
    options: [
      "Commingling only, because the broker intended to restore the funds before closing",
      "No violation, because brokers have a 5-business-day grace period to transfer funds",
      "Conversion only, because operating accounts are not personal accounts",
      "Both commingling and conversion, regardless of intent to restore the funds",
    ],
    correctIndex: 3,
    explanation:
      "Mixing client escrow funds with brokerage operating funds is commingling, and spending or using client money for office expenses is conversion. Intent to repay or eventual replacement does not cure either violation under M.G.L. c. 112, § 87AAA and 254 CMR 3.00(10).",
    statuteRef: "M.G.L. c. 112, § 87AAA; 254 CMR 3.00(10)",
  },
  {
    id: "ma-5",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts brokerage represents both the seller and the buyer in the same residential transaction as a disclosed dual agent. Under M.G.L. c. 112, § 87AAA¾ and 254 CMR 3.00(13), what is required before acting as a dual agent?",
    options: [
      "Informed written consent from both the seller and the buyer",
      "Verbal consent from the seller and written consent from the buyer",
      "Approval from the Board of Registration prior to showing the home",
      "Dual agency is strictly prohibited in Massachusetts under all circumstances",
    ],
    correctIndex: 0,
    explanation:
      "Massachusetts permits disclosed dual agency only with the informed written consent of both the seller and the buyer (Consent to Dual Agency). Undisclosed dual agency is a severe licensing violation.",
    statuteRef: "M.G.L. c. 112, § 87AAA¾; 254 CMR 3.00(13)",
  },
  {
    id: "ma-6",
    topic: "Requirements Governing Licensees",
    question:
      "In a Massachusetts brokerage practicing designated agency, the managing broker appoints Salesperson A to represent the seller and Salesperson B to represent the buyer for the same house. Which statement accurately describes the agency roles under M.G.L. c. 112, § 87AAA¾?",
    options: [
      "Salesperson A and Salesperson B both become dual agents automatically",
      "Salesperson A represents only the seller, Salesperson B represents only the buyer, and the appointing broker becomes a dual agent (with informed written consent of both clients)",
      "Neither salesperson owes fiduciary duties once both parties are inside the same brokerage",
      "Designated agency is only allowed in commercial transactions over $1,000,000",
    ],
    correctIndex: 1,
    explanation:
      "Under Massachusetts designated agency law (M.G.L. c. 112, § 87AAA¾), when a broker appoints one licensee exclusively for the seller and another exclusively for the buyer (with written consent), each designated licensee remains a single agent for their client while the appointing broker is a dual agent.",
    statuteRef: "M.G.L. c. 112, § 87AAA¾",
  },
  {
    id: "ma-7",
    topic: "Requirements Governing Licensees",
    question:
      "A licensed Massachusetts salesperson places an online classified ad for a seller's condo that lists only the salesperson's personal cell phone number and first name, omitting the employing broker's name and any indication of licensed status. Under 254 CMR 3.00(9), what violation is this?",
    options: [
      "Puffing",
      "Steering",
      "Prohibited blind advertising—salespersons may not advertise independently without the employing broker's name and affirmative disclosure of broker/agency status",
      "Permissible social media marketing as long as the seller approved the text",
    ],
    correctIndex: 2,
    explanation:
      "Under 254 CMR 3.00(9), all advertisements must affirmatively and unmistakably indicate that the advertiser is a real estate broker/brokerage (no blind ads), and a salesperson is prohibited from advertising in their own name without the employing broker's name.",
    statuteRef: "254 CMR 3.00(9)",
  },
  {
    id: "ma-8",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts salesperson successfully closes a home sale and asks the seller's closing attorney to cut a separate commission check directly to the salesperson to speed up payment. Is this permitted under M.G.L. c. 112, § 87RR and 254 CMR 3.00?",
    options: [
      "Yes, if the closing attorney withholds state income tax",
      "Yes, if the salesperson has been licensed for more than 3 years",
      "Yes, as long as the seller signs a written release at the closing table",
      "No—a salesperson may only receive real estate compensation through their affiliated employing broker",
    ],
    correctIndex: 3,
    explanation:
      "Under M.G.L. c. 112, § 87RR and 254 CMR 3.00, a licensed salesperson may only affiliate with one broker at a time and may only accept compensation for licensed real estate activities directly from their employing broker—never directly from a seller, buyer, or closing attorney.",
    statuteRef: "M.G.L. c. 112, § 87RR; 254 CMR 3.00",
  },
  {
    id: "ma-9",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts licensee acts as a 'facilitator' (non-agent) in a residential transaction. Which duty does a facilitator still owe to the parties under M.G.L. c. 112, § 87AAA¾?",
    options: [
      "To present the property honestly and accurately, disclose known material defects, and account for funds received",
      "Undivided loyalty and advocacy for the buyer's negotiating position",
      "Confidentiality of the seller's lowest acceptable price even if asked not to keep it confidential",
      "No statutory duties at all, because a facilitator has no agency relationship",
    ],
    correctIndex: 0,
    explanation:
      "A facilitator in Massachusetts is not an agent for either party and does not owe fiduciary duties like undivided loyalty, but still has statutory duties under M.G.L. c. 112, § 87AAA¾ to deal honestly and accurately, disclose known material facts about the property, and account for any funds held.",
    statuteRef: "M.G.L. c. 112, § 87AAA¾",
  },
  {
    id: "ma-10",
    topic: "Requirements Governing Licensees",
    question:
      "A seller offers to pay a Massachusetts broker a commission equal to any sale price above $600,000 (a net listing). Under 254 CMR 3.00(11) and M.G.L. c. 112, § 87AAA, how are net listings treated in Massachusetts?",
    options: [
      "Encouraged for luxury properties over $500,000",
      "Strictly illegal—net listings are prohibited in Massachusetts",
      "Legal only if the seller signs a notarized waiver",
      "Legal if the broker caps the excess profit at 10%",
    ],
    correctIndex: 1,
    explanation:
      "Under M.G.L. c. 112, § 87AAA(k), taking a net listing—where the broker's compensation is the amount above a specified net price to the seller—is an unlawful practice and grounds for license suspension or revocation in Massachusetts.",
    statuteRef: "M.G.L. c. 112, § 87AAA(k)",
  },
  {
    id: "ma-11",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts licensee wants to purchase a property listed by their own brokerage as an investment for themselves. Under 254 CMR 3.00(11), what must the licensee do?",
    options: [
      "Nothing extra, as long as the licensee pays full asking price",
      "Buy the property through an LLC so the seller does not know a licensee is involved",
      "Disclose their licensed status and personal interest in writing to the seller before entering into an agreement",
      "Surrender their license to the Board for 30 days until closing is complete",
    ],
    correctIndex: 2,
    explanation:
      "Under 254 CMR 3.00(11)(a) and M.G.L. c. 112, § 87AAA, a licensee may not directly or indirectly buy, lease, or acquire an interest in property listed with them (or sell their own property) without first disclosing their licensed status and personal interest in writing to the other party.",
    statuteRef: "254 CMR 3.00(11); M.G.L. c. 112, § 87AAA",
  },
  {
    id: "ma-12",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts real estate broker changes the physical street address of their brokerage office. Under 254 CMR 3.00(2) and M.G.L. c. 112, § 87VV, what is the broker required to do?",
    options: [
      "Wait until the next biennial birthday renewal to update the address",
      "Notify only the local MLS and Chamber of Commerce",
      "Apply for a brand-new broker exam before moving files",
      "Promptly notify the Board of Registration in writing of the change of business address",
    ],
    correctIndex: 3,
    explanation:
      "Under 254 CMR 3.00(2) and M.G.L. c. 112, § 87VV, a broker must give written notice to the Board of Registration of any change in principal business address (and affiliated salespersons' affiliations) so Board records remain current.",
    statuteRef: "254 CMR 3.00(2); M.G.L. c. 112, § 87VV",
  },
  {
    id: "ma-13",
    topic: "Requirements Governing Licensees",
    question:
      "A Massachusetts broker receives two written offers on a listed home on the same afternoon—one for $520,000 cash and one for $485,000 with an FHA mortgage. The broker thinks the $485,000 offer is too low and decides not to bother the seller with it. Under 254 CMR 3.00(11), is this permissible?",
    options: [
      "No—a broker must present all written offers promptly to the seller unless the seller has explicitly instructed otherwise in writing",
      "Yes, because the broker has discretion to filter out offers more than 5% below asking price",
      "Yes, if the broker already received a higher cash offer",
      "Yes, provided the broker verbally summarizes the lower offer after closing",
    ],
    correctIndex: 0,
    explanation:
      "Under 254 CMR 3.00(11), brokers must transmit all written offers to the owner promptly and accurately. Filtering out lower offers without the seller's explicit written instructions violates professional standards of practice.",
    statuteRef: "254 CMR 3.00(11)",
  },

  // =========================================================================
  // DOMAIN 2: Massachusetts Fair Housing Law (7 Qs — 15% weight)
  // =========================================================================
  {
    id: "ma-14",
    topic: "Massachusetts Fair Housing Law",
    question:
      "A Worcester landlord tells their leasing agent, 'I don't mind renting to anyone, I just refuse to deal with Section 8 or MRVP housing voucher paperwork.' Under M.G.L. c. 151B, § 4, complying with this instruction is:",
    options: [
      "Lawful, because Section 8 is a voluntary federal program and not protected in Massachusetts",
      "Unlawful discrimination based on public assistance / source of income under M.G.L. c. 151B",
      "Lawful for buildings with fewer than 10 units",
      "Lawful only if the landlord charges a higher security deposit instead",
    ],
    correctIndex: 1,
    explanation:
      "M.G.L. c. 151B, § 4(10) explicitly prohibits housing discrimination based on receipt of public assistance or housing subsidies (including Section 8, MRVP, and RAFT vouchers), including refusing to complete subsidy paperwork.",
    statuteRef: "M.G.L. c. 151B, § 4(10)",
  },
  {
    id: "ma-15",
    topic: "Massachusetts Fair Housing Law",
    question:
      "Which of the following groups is protected under Massachusetts Fair Housing Law (M.G.L. c. 151B) in addition to the seven federal Fair Housing Act protected classes?",
    options: [
      "Race and national origin only",
      "Religion and disability only",
      "Age (40+), marital status, sexual orientation, gender identity, veteran/military status, genetic information, ancestry, and source of income",
      "Credit score and employment tenure",
    ],
    correctIndex: 2,
    explanation:
      "Massachusetts Chapter 151B expands well beyond the 7 federal protected classes (race, color, religion, national origin, sex, familial status, disability) by also protecting age (40+), ancestry, marital status, sexual orientation, gender identity, veteran/military status, genetic information, and public assistance/source of income.",
    statuteRef: "M.G.L. c. 151B, § 4",
  },
  {
    id: "ma-16",
    topic: "Massachusetts Fair Housing Law",
    question:
      "A tenant believes a Massachusetts property manager illegally denied their rental application based on marital status. Within how many days of the discriminatory act must the complainant generally file a complaint with the Massachusetts Commission Against Discrimination (MCAD)?",
    options: [
      "30 days",
      "90 days",
      "180 days",
      "300 days",
    ],
    correctIndex: 3,
    explanation:
      "Under M.G.L. c. 151B, § 5, complaints of unlawful housing discrimination must generally be filed with the Massachusetts Commission Against Discrimination (MCAD) within 300 days of the alleged discriminatory act.",
    statuteRef: "M.G.L. c. 151B, § 5",
  },
  {
    id: "ma-17",
    topic: "Massachusetts Fair Housing Law",
    question:
      "A landlord owns a 1925 three-family house in Somerville that has not been deleaded and refuses to rent an apartment to a couple with a 3-year-old child, claiming the refusal is 'to protect the child from lead paint.' Under Massachusetts law (M.G.L. c. 151B & M.G.L. c. 111, § 199A), this refusal is:",
    options: [
      "Unlawful discrimination based on familial status / children—a landlord cannot refuse to rent to families with children under 6 to avoid Massachusetts deleading obligations",
      "Lawful, because preventing lead poisoning overrides fair housing statutes",
      "Lawful if the landlord offers to refund the application fee",
      "Lawful only in buildings built before 1950",
    ],
    correctIndex: 0,
    explanation:
      "Under M.G.L. c. 151B, § 4(11) and the Massachusetts Lead Law (M.G.L. c. 111, § 199A), it is strictly illegal to refuse to rent or sell to a family with a child under age 6 because the premises contain lead paint or to avoid deleading costs.",
    statuteRef: "M.G.L. c. 151B, § 4(11); M.G.L. c. 111, § 199A",
  },
  {
    id: "ma-18",
    topic: "Massachusetts Fair Housing Law",
    question:
      "A landlord lives in one unit of an owner-occupied two-family home in Quincy and wants to rent the second unit. Which statement is TRUE if the landlord hires a licensed Massachusetts real estate broker to advertise and rent the unit?",
    options: [
      "The owner-occupied two-family exemption lets the broker screen out unmarried couples",
      "Hiring a real estate broker (or publishing discriminatory ads) eliminates the owner-occupied exemption—the licensee must comply fully with M.G.L. c. 151B and federal fair housing law",
      "The broker may follow discriminatory instructions verbally as long as nothing is written",
      "Only federal law applies; M.G.L. c. 151B never covers two-family homes",
    ],
    correctIndex: 1,
    explanation:
      "Even where narrow owner-occupied two-family exemptions exist for private owners, M.G.L. c. 151B and federal law prohibit discriminatory advertising and hold licensed real estate brokers strictly bound by fair housing rules whenever a licensee is involved.",
    statuteRef: "M.G.L. c. 151B, § 4",
  },
  {
    id: "ma-19",
    topic: "Massachusetts Fair Housing Law",
    question:
      "A tenant with a documented mobility disability requests permission to install bathroom grab bars at their own expense and asks for an assigned accessible parking space closer to the entrance in a 20-unit Cambridge building. Under M.G.L. c. 151B, how must the landlord respond?",
    options: [
      "The landlord may refuse both requests if the lease has a strict 'no alterations' clause",
      "The landlord must pay for the grab bars personally in all buildings regardless of size",
      "The landlord must permit reasonable physical modifications and grant reasonable accommodations in rules/policies (such as reserved accessible parking) needed for equal use and enjoyment",
      "The landlord may charge a double security deposit for disability accommodations",
    ],
    correctIndex: 2,
    explanation:
      "Under M.G.L. c. 151B, § 4(7A), refusing to make reasonable accommodations in rules, policies, practices, or services—or refusing to permit reasonable physical modifications necessary for a person with a disability—is unlawful discrimination. (In Massachusetts, for publicly assisted or 10+ unit housing, landlords may even have affirmative obligations for certain reasonable modifications.)",
    statuteRef: "M.G.L. c. 151B, § 4(7A)",
  },
  {
    id: "ma-20",
    topic: "Massachusetts Fair Housing Law",
    question:
      "A Massachusetts listing agent repeatedly warns homeowners in a neighborhood that incoming families of a different national origin will cause property values to plummet, hoping to induce panic selling and capture listings. What illegal practice is this?",
    options: [
      "Redlining",
      "Puffing",
      "Designated agency",
      "Blockbusting (panic peddling)",
    ],
    correctIndex: 3,
    explanation:
      "Blockbusting (inducing owners to sell or rent by representing that the entry of protected-class individuals will lower property values or change neighborhood character) is strictly illegal under both M.G.L. c. 151B and the federal Fair Housing Act.",
    statuteRef: "M.G.L. c. 151B, § 4(13)",
  },

  // =========================================================================
  // DOMAIN 3: Consumer Protection Laws — Ch. 93A (6 Qs — 12.5% weight)
  // =========================================================================
  {
    id: "ma-21",
    topic: "Consumer Protection Laws (Ch. 93A)",
    question:
      "A Massachusetts homebuyer discovers that a brokerage intentionally concealed a known foundation crack during the sale and plans to sue under the Massachusetts Consumer Protection Act (M.G.L. c. 93A, § 9). What mandatory prerequisite must the consumer send before filing suit?",
    options: [
      "A written 30-Day Demand Letter describing the unfair/deceptive act and the injury suffered",
      "A notarized petition signed by the Board of Registration",
      "A 90-day arbitration notice to the local Association of Realtors",
      "No written notice is ever required before filing a § 9 consumer lawsuit",
    ],
    correctIndex: 0,
    explanation:
      "Under M.G.L. c. 93A, § 9(3), a consumer must send a written demand for relief (30-Day Demand Letter) at least 30 days before filing suit, identifying the claimant, the unfair or deceptive practice, and the injury suffered, giving the business an opportunity to make a reasonable settlement offer.",
    statuteRef: "M.G.L. c. 93A, § 9(3)",
  },
  {
    id: "ma-22",
    topic: "Consumer Protection Laws (Ch. 93A)",
    question:
      "In a successful M.G.L. c. 93A consumer lawsuit where the court finds the real estate broker's deceptive misrepresentation was willful or knowing (or the broker refused to grant relief in bad faith), what damages may the court award?",
    options: [
      "Actual damages only, capped at the broker's commission",
      "Double or treble (2x to 3x) actual damages, plus reasonable attorney's fees and costs",
      "A $500 statutory flat fine payable only to the state treasury",
      "Criminal imprisonment only, with no civil monetary award",
    ],
    correctIndex: 1,
    explanation:
      "Under M.G.L. c. 93A, § 9(3)–(4), if the court finds a willful or knowing violation—or bad-faith refusal to settle after a 30-Day Demand Letter—it awards between 2 and 3 times actual damages, plus reasonable attorney's fees and court costs.",
    statuteRef: "M.G.L. c. 93A, § 9",
  },
  {
    id: "ma-23",
    topic: "Consumer Protection Laws (Ch. 93A)",
    question:
      "What is the general statute of limitations for bringing a civil consumer protection action under M.G.L. c. 93A in Massachusetts?",
    options: [
      "1 year",
      "2 years",
      "4 years",
      "6 years",
    ],
    correctIndex: 2,
    explanation:
      "Under M.G.L. c. 260, § 5A, actions arising under the Massachusetts Consumer Protection Act (M.G.L. c. 93A) must generally be commenced within 4 years after the cause of action accrues.",
    statuteRef: "M.G.L. c. 260, § 5A; M.G.L. c. 93A",
  },
  {
    id: "ma-24",
    topic: "Consumer Protection Laws (Ch. 93A)",
    question:
      "How does a business-to-business dispute under M.G.L. c. 93A, § 11 (for example, a commercial developer suing a commercial brokerage) differ procedurally from a consumer claim under § 9?",
    options: [
      "Section 11 plaintiffs must wait 60 days instead of 30 days before suing",
      "Section 11 does not allow attorney's fees even when the plaintiff wins",
      "Section 11 applies only to residential 1–4 family leases",
      "Section 11 business-to-business claims do NOT require sending a pre-suit 30-Day Demand Letter",
    ],
    correctIndex: 3,
    explanation:
      "While M.G.L. c. 93A, § 9 (consumers) mandates a 30-Day Demand Letter prior to filing suit, M.G.L. c. 93A, § 11 (persons engaged in trade or commerce suing another business) does not require a pre-suit 30-day demand letter.",
    statuteRef: "M.G.L. c. 93A, § 11",
  },
  {
    id: "ma-25",
    topic: "Consumer Protection Laws (Ch. 93A)",
    question:
      "A private homeowner selling their own primary residence without a broker (FSBO) fails to mention a minor roof leak. Why is the homeowner typically NOT liable under M.G.L. c. 93A, whereas a licensed real estate broker concealing the same known defect IS liable?",
    options: [
      "M.G.L. c. 93A applies to unfair or deceptive acts in 'trade or commerce'—covering licensed brokers and professional sellers, not an isolated private homeowner sale",
      "Homeowners are completely immune from all fraud lawsuits in Massachusetts",
      "Chapter 93A applies only to properties worth over $1,000,000",
      "Brokers are liable only for structural defects, never roof leaks",
    ],
    correctIndex: 0,
    explanation:
      "M.G.L. c. 93A regulates unfair or deceptive acts occurring in 'trade or commerce.' An isolated sale of a private home by a non-professional owner is generally outside Ch. 93A (though common-law fraud may still apply), whereas a licensed real estate broker operates in trade or commerce and is fully subject to Ch. 93A.",
    statuteRef: "M.G.L. c. 93A, § 2",
  },
  {
    id: "ma-26",
    topic: "Consumer Protection Laws (Ch. 93A)",
    question:
      "Under Massachusetts Attorney General regulations interpreting M.G.L. c. 93A (940 CMR 3.16), a listing broker knows the town's zoning prohibits converting a detached garage into a legal rental apartment, yet stays silent while the buyer explicitly says they are buying the home solely for that rental income. This omission is:",
    options: [
      "Permissible under 'caveat emptor' because the buyer could have checked town hall",
      "A deceptive act under M.G.L. c. 93A for failing to disclose a known material fact that may influence a buyer not to enter the transaction",
      "Lawful as long as the broker did not make a false written statement",
      "Allowed if the broker adds an 'as-is' clause to the Offer to Purchase",
    ],
    correctIndex: 1,
    explanation:
      "Under M.G.L. c. 93A and 940 CMR 3.16(2), failing to disclose to a buyer any known material fact the disclosure of which may have influenced the buyer not to enter into the transaction is an unfair or deceptive practice—and an 'as-is' clause does not shield a broker from Ch. 93A liability.",
    statuteRef: "M.G.L. c. 93A; 940 CMR 3.16(2)",
  },

  // =========================================================================
  // DOMAIN 4: Landlord-Tenant Law (6 Qs — 10% weight)
  // =========================================================================
  {
    id: "ma-27",
    topic: "Landlord-Tenant Law",
    question:
      "Under M.G.L. c. 186, § 15B, which four upfront charges are the MAXIMUM a Massachusetts residential landlord may legally collect from a tenant at or prior to the start of a tenancy?",
    options: [
      "First month's rent, last month's rent, security deposit (up to 2 months' rent), and an application fee",
      "First month's rent, security deposit (up to 1 month's rent), pet deposit, and cleaning fee",
      "First month's rent, last month's rent, security deposit (not exceeding 1 month's rent), and the actual cost of purchasing and installing a new lock and key",
      "Any upfront fees agreed to in writing by the tenant",
    ],
    correctIndex: 2,
    explanation:
      "M.G.L. c. 186, § 15B(1)(b) strictly limits residential move-in charges by a landlord to four items: (1) first month's rent, (2) last month's rent, (3) a security deposit not exceeding one month's rent, and (4) the cost of purchasing and installing a new lock and key. Application, pet, or cleaning fees charged by a landlord violate § 15B.",
    statuteRef: "M.G.L. c. 186, § 15B(1)(b)",
  },
  {
    id: "ma-28",
    topic: "Landlord-Tenant Law",
    question:
      "A Massachusetts landlord collects a $2,400 security deposit on September 1. Under M.G.L. c. 186, § 15B, which set of statutory deadlines is CORRECT?",
    options: [
      "Deposit in any out-of-state bank within 60 days; return within 45 days after move-out",
      "Give Statement of Condition within 30 days; give bank receipt within 10 days; pay 2% flat interest",
      "Keep deposit in the landlord's personal checking account as long as a receipt is given at lease signing",
      "Place in a separate interest-bearing Massachusetts bank account, give bank name/account/amount receipt within 30 days, deliver a signed Statement of Condition within 10 days (tenant has 15 days to respond), and return with interest (5% or lower bank rate after 1 year) or sworn itemized repair list within 30 days of termination",
    ],
    correctIndex: 3,
    explanation:
      "M.G.L. c. 186, § 15B enforces strict timelines: separate interest-bearing MA bank account; bank receipt within 30 days; Statement of Condition within 10 days of tenancy start or deposit receipt (tenant 15 days to add corrections, landlord 15 days to reply); annual interest at 5% or the bank's actual lower rate after 1 year; return or sworn itemized deductions within 30 days after move-out.",
    statuteRef: "M.G.L. c. 186, § 15B",
  },
  {
    id: "ma-29",
    topic: "Landlord-Tenant Law",
    question:
      "A Boston landlord fails to place a tenant's $3,000 security deposit into a separate Massachusetts interest-bearing bank account and refuses to return it 35 days after move-out without providing a sworn itemized statement of damages. What civil penalty can the tenant recover under M.G.L. c. 186, § 15B(7)?",
    options: [
      "Three times (treble) the security deposit ($9,000), plus interest at 5%, court costs, and reasonable attorney's fees",
      "Only the original $3,000 deposit with no interest",
      "A flat $250 statutory fine plus the original deposit",
      "Double the deposit only if the tenant proves criminal fraud",
    ],
    correctIndex: 0,
    explanation:
      "Under M.G.L. c. 186, § 15B(7), willful or specified security deposit violations—including failing to segregate the deposit in a MA bank account or failing to return it / provide sworn itemized deductions within 30 days—entitle the tenant to 3 times the deposit plus 5% interest, court costs, and reasonable attorney's fees.",
    statuteRef: "M.G.L. c. 186, § 15B(7)",
  },
  {
    id: "ma-30",
    topic: "Landlord-Tenant Law",
    question:
      "Under Massachusetts' residential rental broker fee law effective August 1, 2025 (M.G.L. c. 112, § 87DDD½ & G.L. c. 186, § 15B), a landlord hires a real estate broker to list and market a Brookline apartment. Who may legally be required to pay that broker's fee?",
    options: [
      "The incoming tenant, provided the broker discloses the fee before showing the apartment",
      "Only the hiring party (the landlord)—a landlord or listing broker may NOT require a prospective tenant to pay a broker fee for a broker hired by the landlord",
      "The landlord and tenant split the fee 50/50 by statute",
      "The tenant, as long as the lease term is at least 12 months",
    ],
    correctIndex: 1,
    explanation:
      "Effective August 1, 2025 (Ch. 9 of the Acts of 2025, s. 43; M.G.L. c. 112, § 87DDD½), Massachusetts mandates 'whoever hires pays': a landlord's listing broker cannot charge a broker fee to the tenant. A tenant may only pay a broker fee if the tenant independently engages their own broker in writing (and that broker does not represent the landlord).",
    statuteRef: "M.G.L. c. 112, § 87DDD½ (eff. Aug 1, 2025)",
  },
  {
    id: "ma-31",
    topic: "Landlord-Tenant Law",
    question:
      "In Massachusetts, a landlord collects both first month's rent and last month's rent (no security deposit) on a 2-year residential lease. Does the landlord owe interest on the last month's rent under M.G.L. c. 186, § 15B(2)(a)?",
    options: [
      "No—only security deposits earn statutory interest in Massachusetts",
      "Yes, at a fixed 10% annual rate regardless of bank rates",
      "Yes—after 1 year, the landlord must pay 5% annual interest (or the lesser rate actually received from the bank if held in a separate interest-bearing bank account) on last month's rent",
      "Only if the apartment is in Boston or Cambridge",
    ],
    correctIndex: 2,
    explanation:
      "Under M.G.L. c. 186, § 15B(2)(a), landlords who collect last month's rent must give a receipt and pay annual interest (after 1 year of tenancy) at 5% or the lesser rate actually paid by the bank if held in a separate interest-bearing account—except for the last month itself when the rent is applied.",
    statuteRef: "M.G.L. c. 186, § 15B(2)(a)",
  },
  {
    id: "ma-32",
    topic: "Landlord-Tenant Law",
    question:
      "A Massachusetts residential tenant on a month-to-month tenancy at will is 10 days late on rent. Which notice must the landlord serve to begin termination for nonpayment of rent under M.G.L. c. 186, § 12?",
    options: [
      "A 3-day notice to quit",
      "A 5-day oral warning followed by changing the locks",
      "A 60-day notice to quit",
      "A 14-day written notice to quit for nonpayment of rent (whereas termination without cause requires 30 days or one full rental period, whichever is longer)",
    ],
    correctIndex: 3,
    explanation:
      "Under M.G.L. c. 186, § 12, a landlord must serve a 14-day written notice to quit for nonpayment of rent (self-help lockouts are strictly illegal in Massachusetts). Terminating a tenancy at will without cause requires at least 30 days or one full rental period, whichever is longer.",
    statuteRef: "M.G.L. c. 186, § 12",
  },

  // =========================================================================
  // DOMAIN 5: Requirements for Licensing (4 Qs — 7.5% weight)
  // =========================================================================
  {
    id: "ma-33",
    topic: "Requirements for Licensing",
    question:
      "Which set of prerequisites is required to qualify for a Massachusetts Real Estate Salesperson license through the Board of Registration?",
    options: [
      "At least 18 years old, 40 hours of Board-approved pre-licensure education, passing both PSI exam portions (70% each), and 3 character endorsements from individuals unrelated to the applicant (and not classmates)",
      "At least 21 years old, 90 hours of education, and a $5,000 surety bond",
      "At least 18 years old, 60 hours of education, and 1 year of assistant experience",
      "A 4-year college degree and 40 hours of pre-licensure education",
    ],
    correctIndex: 0,
    explanation:
      "To obtain a Massachusetts Salesperson license (M.G.L. c. 112, § 87TT; 254 CMR 2.00), an applicant must be at least 18, complete 40 hours of approved pre-licensure education, obtain 3 endorsements from non-relatives (not classmates; out-of-state residents are allowed), and pass both PSI exam sections at 70%.",
    statuteRef: "M.G.L. c. 112, § 87TT; 254 CMR 2.00",
  },
  {
    id: "ma-34",
    topic: "Requirements for Licensing",
    question:
      "A licensed Massachusetts salesperson wants to upgrade to a Massachusetts Real Estate Broker license. Which requirements must the candidate satisfy under M.G.L. c. 112, § 87SS and Mass.gov guidelines?",
    options: [
      "1 year of part-time sales experience and 12 hours of continuing education",
      "3 years of active experience affiliated with a MA broker (working at least 25 hours/week, within 2 years of application), an additional 40-hour broker course, passing the Broker exam, and filing an original $5,000 surety bond",
      "2 years of experience and a $25,000 errors-and-omissions policy only",
      "5 years of experience with no additional coursework required",
    ],
    correctIndex: 1,
    explanation:
      "Massachusetts Broker candidates must hold a valid MA salesperson license, verify 3 years of active employment under a licensed MA broker (minimum 25 hours/week, completed within 2 years of taking the exam), complete an additional 40-hour broker course, pass the PSI Broker exam, and file an original $5,000 surety bond.",
    statuteRef: "M.G.L. c. 112, § 87SS; 254 CMR 2.00",
  },
  {
    id: "ma-35",
    topic: "Requirements for Licensing",
    question:
      "How often must an active Massachusetts real estate salesperson or broker renew their license, and how many hours of continuing education (CE) are required per renewal cycle?",
    options: [
      "Every year on December 31 with 6 hours of CE",
      "Every 3 years with 18 hours of CE",
      "Every 2 years on the licensee's birthday (renewal opens 90 days prior) with 12 hours of approved CE",
      "Every 4 years with 24 hours of CE",
    ],
    correctIndex: 2,
    explanation:
      "Under M.G.L. c. 112, § 87XX½ and 254 CMR 5.00, Massachusetts real estate licenses renew every 2 years on the licensee's birthday (eLIPSE opens 90 days in advance) and require 12 hours of approved continuing education to remain active.",
    statuteRef: "M.G.L. c. 112, § 87XX½; 254 CMR 5.00",
  },
  {
    id: "ma-36",
    topic: "Requirements for Licensing",
    question:
      "A Massachusetts salesperson renews their license on time via eLIPSE and pays the renewal fee, but has NOT completed the 12 hours of continuing education. What happens to their license status under 254 CMR 5.00?",
    options: [
      "The license is automatically revoked permanently",
      "The licensee may continue selling homes for 60 days while finishing CE",
      "The Board waives CE for the first 3 renewal cycles",
      "The license is renewed on 'Inactive' status—the licensee cannot practice or receive commissions until CE is completed and the license is reactivated",
    ],
    correctIndex: 3,
    explanation:
      "Massachusetts allows licensees to renew without CE into 'Inactive' status, but an inactive licensee is strictly prohibited from engaging in licensed real estate practice until the 12 hours of CE are completed and active status is restored.",
    statuteRef: "M.G.L. c. 112, § 87XX½; 254 CMR 5.00",
  },

  // =========================================================================
  // DOMAIN 6: Contracts & Conveyancing (4 Qs — 7.5% weight)
  // =========================================================================
  {
    id: "ma-37",
    topic: "Contracts & Conveyancing",
    question:
      "In Massachusetts residential practice, a buyer and seller both sign a standard written Offer to Purchase (OTP) containing the property address, price, closing date, and material terms, intending to sign a formal Purchase and Sale (P&S) Agreement 10 days later. Under Massachusetts case law (McCarthy v. Tobin), is the signed OTP legally binding?",
    options: [
      "Yes—a signed Massachusetts Offer to Purchase containing all material terms is a binding contract unless it expressly states it is non-binding pending the P&S",
      "No—an Offer to Purchase is never legally enforceable until the P&S is signed",
      "Only if the buyer's earnest money deposit exceeds 10% of the purchase price",
      "Only if a real estate attorney drafted the OTP",
    ],
    correctIndex: 0,
    explanation:
      "Under the landmark Massachusetts Supreme Judicial Court ruling McCarthy v. Tobin (1999), a signed Offer to Purchase that states the essential terms and reflects intent to be bound is an enforceable contract—even if a more formal Purchase and Sale (P&S) Agreement is contemplated later.",
    statuteRef: "McCarthy v. Tobin, 429 Mass. 84 (1999)",
  },
  {
    id: "ma-38",
    topic: "Contracts & Conveyancing",
    question:
      "Under Massachusetts regulation 760 CMR 74.00 (effective October 15, 2025), a seller in a hot suburban market instructs their listing agent to tell buyers' agents: 'We will only accept offers that waive the home inspection.' Is this lawful?",
    options: [
      "Yes, because home inspections are purely negotiable private contract terms",
      "No—760 CMR 74.00 prohibits sellers and agents in covered residential sales from conditioning offer acceptance on a buyer waiving a home inspection or soliciting a pre-emptive waiver",
      "Yes, as long as the seller provides a Seller's Statement of Property Condition",
      "Yes, for homes built after 2000",
    ],
    correctIndex: 1,
    explanation:
      "Effective October 15, 2025 under the Affordable Homes Act (760 CMR 74.00), residential sellers and agents may not condition acceptance of an offer on the buyer waiving a home inspection, nor ask or imply that a buyer should waive inspection rights. (Verify current PSI CIB for live exam rollout timing.)",
    statuteRef: "760 CMR 74.00 (eff. Oct 15, 2025)",
  },
  {
    id: "ma-39",
    topic: "Contracts & Conveyancing",
    question:
      "Which of the following residential property transfers is EXEMPT from Massachusetts' home inspection waiver ban under 760 CMR 74.04?",
    options: [
      "A standard arms-length single-family resale listed on MLS",
      "A two-family residential investment sale between unrelated parties",
      "A foreclosure sale, deed-in-lieu of foreclosure, licensed public auction, transfer to a relative/estate-planning trust, or pre-completion new construction backed by an express written warranty of at least 1 year",
      "Any cash offer exceeding $750,000",
    ],
    correctIndex: 2,
    explanation:
      "760 CMR 74.04 specifies narrow exemptions from the inspection-waiver ban: contracts executed on/before Oct 15, 2025, foreclosures, deeds-in-lieu, debt/lien releases, transfers to relatives or family trusts/divorce decrees, licensed public auctions (M.G.L. c. 100), and pre-substantial-completion new construction with an express written warranty of at least 1 year.",
    statuteRef: "760 CMR 74.04 (eff. Oct 15, 2025)",
  },
  {
    id: "ma-40",
    topic: "Contracts & Conveyancing",
    question:
      "Under the Massachusetts Statute of Frauds (M.G.L. c. 259, § 1), which real estate agreement must be in writing and signed by the party to be charged in order to be enforceable in court?",
    options: [
      "Only commercial leases exceeding 10 years",
      "Only open listing agreements between brokers",
      "Every month-to-month tenancy at will",
      "Any contract for the sale of land, tenements, or hereditaments, or any interest in or concerning them",
    ],
    correctIndex: 3,
    explanation:
      "Under M.G.L. c. 259, § 1 (Statute of Frauds), no action may be brought upon a contract for the sale of land or any interest in land unless the promise, contract, or agreement is in writing and signed by the party to be charged.",
    statuteRef: "M.G.L. c. 259, § 1",
  },

  // =========================================================================
  // DOMAIN 7: Environmental & Hazardous Materials (4 Qs — 7.5% weight)
  // =========================================================================
  {
    id: "ma-41",
    topic: "Environmental & Hazardous Materials",
    question:
      "A homeowner in Plymouth is selling a house served by an on-site septic system. Under Massachusetts Title 5 regulations (310 CMR 15.000), when must a passing septic inspection generally occur prior to transfer of title?",
    options: [
      "Within 2 years prior to transfer of title (extendable to 3 years if the septic tank was pumped annually after inspection with maintained records)",
      "Within 60 days prior to closing, with no exceptions",
      "Within 5 years prior to transfer of title",
      "Title 5 inspections are only required after closing if the buyer requests one",
    ],
    correctIndex: 0,
    explanation:
      "Under MassDEP Title 5 (310 CMR 15.301), a septic system inspection must generally be conducted within 2 years before transfer of title. A passing inspection can remain valid for up to 3 years if the system is pumped every year since the inspection and pumping records are documented. (Shared systems require inspection every 3 years.)",
    statuteRef: "310 CMR 15.000 (Title 5)",
  },
  {
    id: "ma-42",
    topic: "Environmental & Hazardous Materials",
    question:
      "Before closing on the sale of a 3-family residential building in Massachusetts that uses a gas furnace, the seller must obtain a Certificate of Compliance from the local fire department under M.G.L. c. 148, § 26F and § 26F½ (Nicole's Law). Which placement requirement applies to carbon monoxide (CO) alarms?",
    options: [
      "Only in the basement next to the furnace",
      "On every habitable level of the dwelling unit (including habitable basements/attics) and within 10 feet of every bedroom door",
      "Only inside the kitchen and garage",
      "CO alarms are optional in homes built before 1975",
    ],
    correctIndex: 1,
    explanation:
      "Under M.G.L. c. 148, § 26F (smoke alarms) and § 26F½ (Nicole's Law for CO alarms), residential transfers with fossil-fuel equipment or enclosed parking require local fire department inspection and a Certificate of Compliance (typically valid for 60 days). CO alarms must be on every level and within 10 feet of bedroom doors.",
    statuteRef: "M.G.L. c. 148, § 26F & § 26F½",
  },
  {
    id: "ma-43",
    topic: "Environmental & Hazardous Materials",
    question:
      "A Massachusetts seller is listing a 1962 single-family house. Under federal law and the Massachusetts Lead Law (M.G.L. c. 111, § 197A), what must be delivered to a prospective buyer BEFORE the buyer signs a binding Offer to Purchase or Purchase and Sale Agreement?",
    options: [
      "Only a verbal reassurance that the house was repainted in 2018",
      "A mandatory Letter of Full Deleading Compliance before any sale can close",
      "The Massachusetts Property Transfer Lead Paint Notification package, disclosure of any known lead hazards/reports, and a 10-day opportunity for the buyer to conduct a lead inspection",
      "Nothing, unless the buyer currently has a child under age 6",
    ],
    correctIndex: 2,
    explanation:
      "For residential properties built before 1978, sellers and agents must deliver the Massachusetts Property Transfer Lead Paint Notification (and federal EPA pamphlet), disclose known lead paint records, and give buyers a 10-day period to inspect for lead—regardless of whether the buyer currently has children. (Deleading is triggered by residency of a child under 6, not automatically by every sale.)",
    statuteRef: "M.G.L. c. 111, § 197A; 42 U.S.C. § 4852d",
  },
  {
    id: "ma-44",
    topic: "Environmental & Hazardous Materials",
    question:
      "Under the Massachusetts Wetlands Protection Act (M.G.L. c. 131, § 40), a buyer plans to build a deck within 100 feet of a bordering vegetated wetland. Which local body generally has primary jurisdiction to review and issue an Order of Conditions?",
    options: [
      "The Board of Registration of Real Estate Brokers and Salespersons",
      "The County Registry of Deeds",
      "The Massachusetts Commission Against Discrimination (MCAD)",
      "The municipal Conservation Commission (with oversight/appeal to MassDEP)",
    ],
    correctIndex: 3,
    explanation:
      "Under the Massachusetts Wetlands Protection Act (M.G.L. c. 131, § 40), work within wetland resource areas or the 100-foot buffer zone generally requires filing a Notice of Intent with the local municipal Conservation Commission, which issues an Order of Conditions (subject to MassDEP oversight).",
    statuteRef: "M.G.L. c. 131, § 40",
  },

  // =========================================================================
  // DOMAIN 8: Duties and Powers of the Board (2 Qs — 5% weight)
  // =========================================================================
  {
    id: "ma-45",
    topic: "Duties and Powers of the Board",
    question:
      "Two Massachusetts real estate brokers have a bitter dispute over how a $24,000 co-broke commission should be split after closing. One broker files a complaint asking the Board of Registration of Real Estate Brokers and Salespersons to order the other broker to pay $12,000. How will the Board respond?",
    options: [
      "The Board lacks authority to arbitrate or award civil commission disputes between brokers—it investigates license-law violations and imposes administrative discipline (fines, suspension, revocation)",
      "The Board will automatically garnish the other broker's escrow account",
      "The Board splits all disputed commissions 50/50 by statute",
      "The Board revokes both licenses until they settle",
    ],
    correctIndex: 0,
    explanation:
      "Under M.G.L. c. 112, § 87AAA, the Board of Registration of Real Estate Brokers and Salespersons (within the Division of Occupational Licensure) licenses practitioners and disciplines statutory/regulatory violations, but does not resolve private commission disputes—those go to civil court or Realtor arbitration.",
    statuteRef: "M.G.L. c. 112, § 87AAA; M.G.L. c. 13, § 54",
  },
  {
    id: "ma-46",
    topic: "Duties and Powers of the Board",
    question:
      "How is the 5-member Massachusetts Board of Registration of Real Estate Brokers and Salespersons composed under M.G.L. c. 13, § 54?",
    options: [
      "Five licensed brokers elected by MLS members every 2 years",
      "Five members appointed by the Governor: three licensed real estate brokers (each with at least 7 years of MA broker experience) and two unlicensed members representing the public",
      "Three attorneys and two salespersons appointed by the Attorney General",
      "Seven members, all of whom must be active salespersons",
    ],
    correctIndex: 1,
    explanation:
      "Under M.G.L. c. 13, § 54, the Board consists of 5 members appointed by the Governor: 3 licensed Massachusetts real estate brokers with at least 7 years of active broker experience and 2 unlicensed public representatives.",
    statuteRef: "M.G.L. c. 13, § 54",
  },

  // =========================================================================
  // DOMAIN 9: Additional Massachusetts Topics (2 Qs — 5% weight)
  // =========================================================================
  {
    id: "ma-47",
    topic: "Additional Massachusetts Topics",
    question:
      "A seller in Middlesex County conveys a single-family home for $500,000. Under M.G.L. c. 64D, § 1, what is the standard statewide Massachusetts deed excise tax (revenue stamps) due at recording—and which county charges a higher combined rate?",
    options: [
      "$1,000 statewide ($2.00 per $1,000); Suffolk County is higher",
      "$5,000 statewide (1% flat); Worcester County is higher",
      "$2,280 statewide ($2.28 per $500, or $4.56 per $1,000); Barnstable County (Cape Cod) charges a higher combined rate of $6.48 per $1,000 ($3.24 per $500)",
      "Deed excise tax is paid solely by the buyer at $1.00 per $1,000",
    ],
    correctIndex: 2,
    explanation:
      "Under M.G.L. c. 64D, § 1, the seller customarily pays the Massachusetts deed excise tax at $2.28 per $500 ($4.56 per $1,000) statewide—so $500,000 × $4.56 / $1,000 = $2,280. Barnstable County (Cape Cod) assesses a higher combined rate of $6.48 per $1,000 ($3.24 per $500), and Dukes/Nantucket counties also have separate local Land Bank fees.",
    statuteRef: "M.G.L. c. 64D, § 1",
  },
  {
    id: "ma-48",
    topic: "Additional Massachusetts Topics",
    question:
      "Under the Massachusetts Homestead Protection Act as amended by the Affordable Homes Act (G.L. c. 188, effective August 6, 2024), what is the maximum equity protection for a homeowner who records a written Declaration of Homestead on their principal residence (and what applies without recording)?",
    options: [
      "$500,000 declared; $0 automatic protection",
      "$250,000 declared; $50,000 automatic protection",
      "Unlimited equity protection for all homeowners regardless of age",
      "$1,000,000 declared ($125,000 automatic without recording; up to $2,000,000 aggregate for two qualifying co-owners aged 62+ or disabled under § 2), though it does not protect against mortgages, taxes, or prior liens",
    ],
    correctIndex: 3,
    explanation:
      "Effective August 6, 2024 (Ch. 150 of the Acts of 2024 amending G.L. c. 188), Massachusetts doubled declared Homestead protection from $500,000 to $1,000,000 (applying automatically to existing valid declarations), with $125,000 automatic protection if unrecorded and up to $2,000,000 for two qualifying elderly (62+) or disabled co-owners. Homestead never shields against mortgages, taxes, support orders, or prior liens.",
    statuteRef: "M.G.L. c. 188 (Affordable Homes Act, eff. Aug 6, 2024)",
  },
];

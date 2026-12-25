import type { QuizQuestion } from "./stateQuestions";

// 48 Original Virginia State-Law Real Estate Questions
// Aligned proportionally to the VA DPOR / PSI Virginia Real Estate Salesperson Examination Content Outline (40 scored state items)
// Covers all 6 official PSI Virginia State content domains:
//   1. Agency Definitions & Relationships (14 Qs — 12/40 official weight, 30%)
//   2. Disclosure Requirements (12 Qs — 10/40 official weight, 25%)
//   3. Licensing (9 Qs — 8/40 official weight, 20%)
//   4. Virginia Fair Housing (5 Qs — 4/40 official weight, 10%)
//   5. Specific Virginia Acts (5 Qs — 4/40 official weight, 10%)
//   6. Escrow Accounts (3 Qs — 2/40 official weight, 5%)
export const VA_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN 1: Agency Definitions & Relationships (14 Qs — 12/40 official, 30%)
  // =========================================================================
  {
    id: "va-1",
    topic: "Agency Definitions & Relationships",
    question:
      "A Virginia buyer signs a written buyer-brokerage agreement that specifies the brokerage's compensation and services, but accidentally leaves the expiration date blank. Under Va. Code § 54.1-2137, when does this brokerage agreement terminate?",
    options: [
      "It is void ab initio because every Virginia brokerage agreement must state an explicit date",
      "It remains in effect indefinitely until either party gives 30 days' written notice",
      "It automatically terminates 90 days after the date of the brokerage agreement",
      "It automatically terminates 180 days after the date of the brokerage agreement",
    ],
    correctIndex: 2,
    explanation:
      "Under Va. Code § 54.1-2137(B), every written brokerage agreement must specify a definite termination date, but if none is stated, the agreement automatically terminates 90 days after the date of the brokerage agreement. It is NOT void ab initio and does NOT default to 180 days or run indefinitely.",
    statuteRef: "Va. Code § 54.1-2137",
  },
  {
    id: "va-2",
    topic: "Agency Definitions & Relationships",
    question:
      "Under Virginia law (Va. Code § 54.1-2130 and § 54.1-2137), how is a real estate brokerage relationship with a client legally established?",
    options: [
      "Through an implied oral agreement as soon as a licensee shows a home",
      "Only through a written brokerage agreement signed by the client",
      "Automatically when a buyer submits a written purchase offer through the licensee",
      "Through a verbal disclosure followed by an email confirmation after closing",
    ],
    correctIndex: 1,
    explanation:
      "Virginia abolished common-law implied agency for brokerage relationships. Under Va. Code § 54.1-2137, a brokerage relationship with a client MUST be established in writing. Showing a home or transmitting an offer without a written brokerage agreement does not create a client relationship (the unrepresented person remains a customer).",
    statuteRef: "Va. Code § 54.1-2130; § 54.1-2137",
  },
  {
    id: "va-3",
    topic: "Agency Definitions & Relationships",
    question:
      "A Virginia licensee works with an unrepresented homebuyer at an open house who has NOT signed a brokerage agreement. Under Va. Code § 54.1-2130, what is the buyer's legal status, and what actions may the licensee perform for them?",
    options: [
      "The buyer is an implied client; the licensee may advise them on offer pricing",
      "The buyer is a customer; the licensee may perform ministerial acts only and must treat them honestly without giving confidential advice",
      "The buyer is a dual client; the licensee must obtain dual-agency consent before answering any questions",
      "The buyer is a subagent; the licensee owes full fiduciary duties to both buyer and seller",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2130, a person who has not entered into a written brokerage relationship is a 'customer,' not a client. A licensee may perform only ministerial acts (routine administrative tasks that do not involve discretion or judgment) for a customer and must treat all parties honestly—giving pricing advice crosses into unauthorized representation.",
    statuteRef: "Va. Code § 54.1-2130; § 54.1-2131",
  },
  {
    id: "va-4",
    topic: "Agency Definitions & Relationships",
    question:
      "Which of the following is an example of a 'ministerial act' that a Virginia listing agent may legally perform for an unrepresented buyer (customer) without creating a brokerage relationship?",
    options: [
      "Recommending an initial offer price below list price based on comparable sales",
      "Explaining how to structure a financing contingency to favor the buyer",
      "Providing a blank standard purchase contract form and forwarding the buyer's signed offer to the seller",
      "Advising the buyer on whether the seller is motivated to accept a lower price",
    ],
    correctIndex: 2,
    explanation:
      "Under Va. Code § 54.1-2130, ministerial acts are routine acts that do not involve the exercise of discretion or judgment—such as providing blank forms, scheduling showings, or delivering offers. Recommending offer prices, drafting favorable contingency strategies, or revealing seller motivation violates agency law and seller confidentiality.",
    statuteRef: "Va. Code § 54.1-2130",
  },
  {
    id: "va-5",
    topic: "Agency Definitions & Relationships",
    question:
      "In Virginia, what is the key legal difference between a 'standard agent' and a 'limited service agent' under Va. Code § 54.1-2130 and § 54.1-2138.1?",
    options: [
      "A limited service agent is unlicensed and may only list properties on MLS",
      "A limited service agent performs fewer than all statutory duties of a standard agent, and MUST disclose in writing which specific duties will NOT be performed",
      "A limited service agent owes zero confidentiality duties to the client",
      "A limited service agent is prohibited from representing sellers in residential transactions",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2138.1, a limited service agent is a licensed agent who, by written agreement, agrees to provide fewer than all of the statutory services of a standard agent (for example, MLS-only entry). The brokerage agreement must explicitly disclose which duties the agent will NOT perform, and the agent still owes statutory confidentiality and honesty.",
    statuteRef: "Va. Code § 54.1-2130; § 54.1-2138.1",
  },
  {
    id: "va-6",
    topic: "Agency Definitions & Relationships",
    question:
      "Under Virginia law (Va. Code § 54.1-2139), when is dual agency (one licensee or firm representing both buyer and seller in the same residential transaction) legally permitted?",
    options: [
      "Never—dual agency is strictly illegal in Virginia residential transactions",
      "Only after both the buyer and the seller receive written disclosure and give informed written consent BEFORE the licensee acts as a dual agent",
      "Whenever the principal broker verbally approves it before settlement",
      "Automatically whenever the buyer and seller both sign agreements with the same brokerage",
    ],
    correctIndex: 1,
    explanation:
      "Virginia permits dual agency under Va. Code § 54.1-2139 ONLY when the licensee makes written disclosure and obtains the informed written consent of BOTH clients prior to acting as a dual agent. Verbal approval or passive membership in the same brokerage is insufficient—and do not confuse Virginia with states like Florida where dual agency is illegal.",
    statuteRef: "Va. Code § 54.1-2139",
  },
  {
    id: "va-7",
    topic: "Agency Definitions & Relationships",
    question:
      "In a Virginia residential transaction where a brokerage assigns Agent A to represent the seller and Agent B (in the same firm) to represent the buyer, what is this arrangement called, and what is required?",
    options: [
      "Subagency; only the seller must consent in writing",
      "Designated representation (designated agency); requires written disclosure and informed written consent of both buyer and seller",
      "Transaction brokerage; requires no written consent from either party",
      "Independent contractor brokerage; prohibits the principal broker from supervising either agent",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2139.1, a principal or supervising broker may assign different licensees within the same firm as designated agents/representatives for the seller and buyer, provided BOTH clients receive written disclosure and give informed written consent. Unlike pure dual agency by one agent, each designated agent owes full advocacy to their assigned client, while the supervising broker remains a dual agent.",
    statuteRef: "Va. Code § 54.1-2139.1",
  },
  {
    id: "va-8",
    topic: "Agency Definitions & Relationships",
    question:
      "Under Va. Code § 54.1-2139, which of the following pieces of information may a dual agent disclose to the other party WITHOUT written consent?",
    options: [
      "That the seller will accept $20,000 less than the listed price",
      "That the buyer is willing to pay above the offered price if countered",
      "The seller's personal financial reason for needing a quick closing",
      "Known material adverse facts pertaining to the physical condition of the property",
    ],
    correctIndex: 3,
    explanation:
      "A dual agent may NEVER disclose without written consent that a seller will accept less, a buyer will pay more, or either party's confidential motivation. However, under Va. Code § 54.1-2131 and § 54.1-2139, material adverse facts pertaining to the physical condition of the property that are actually known by the licensee are NOT confidential and MUST be disclosed.",
    statuteRef: "Va. Code § 54.1-2131; § 54.1-2139",
  },
  {
    id: "va-9",
    topic: "Agency Definitions & Relationships",
    question:
      "A Virginia brokerage enters into an 'independent contractor' brokerage relationship with a client under Va. Code § 54.1-2130 and § 54.1-2132. Which statement accurately describes this statutory role?",
    options: [
      "It refers only to the IRS tax classification between a broker and salesperson",
      "It is a statutory non-agency brokerage relationship where the licensee performs only the specific obligations set forth in the written brokerage agreement, without common-law fiduciary duties",
      "It allows a licensee to work without a supervising broker",
      "It exempts the licensee from disclosing known material adverse physical defects",
    ],
    correctIndex: 1,
    explanation:
      "On the Virginia PSI exam, 'independent contractor' under Va. Code § 54.1-2130 is a classic wording trap: in addition to IRS tax status, Virginia statute defines an independent contractor as a licensee who enters a written brokerage agreement to perform specified duties for a client WITHOUT creating an agency relationship (non-agency representation). The licensee still must obey Virginia law and disclose known material adverse physical facts.",
    statuteRef: "Va. Code § 54.1-2130; § 54.1-2131–2135",
  },
  {
    id: "va-10",
    topic: "Agency Definitions & Relationships",
    question:
      "When must a Virginia licensee disclose their brokerage relationship to an unrepresented party (customer) in a residential real estate transaction?",
    options: [
      "At settlement when closing documents are signed",
      "Upon having a substantive discussion about a specific property or properties",
      "Only if the unrepresented party asks who the licensee represents",
      "Within 5 business banking days after contract ratification",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2138, a licensee must disclose in writing whom they represent (or that they have no brokerage relationship with the unrepresented party) upon having a substantive discussion about a specific property or properties. Waiting until settlement or only answering if asked violates § 54.1-2138.",
    statuteRef: "Va. Code § 54.1-2138",
  },
  {
    id: "va-11",
    topic: "Agency Definitions & Relationships",
    question:
      "A Virginia seller's listing agreement expires without a sale. Six months later, the former listing agent represents a buyer interested in that same house. What duty does the agent STILL owe to the former seller?",
    options: [
      "None—all statutory duties end when the listing agreement expires",
      "Confidentiality regarding confidential information received during the former brokerage relationship, unless the former seller consents in writing or disclosure is required by law",
      "The duty to market the property until it sells",
      "The duty to obtain the highest possible price for the former seller",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2137(C), after a brokerage relationship terminates, a licensee owes NO further duties to the former client EXCEPT (1) accounting for all moneys and property received, and (2) maintaining the confidentiality of all confidential information received during the relationship unless permitted by the client or required by law.",
    statuteRef: "Va. Code § 54.1-2137(C)",
  },
  {
    id: "va-12",
    topic: "Agency Definitions & Relationships",
    question:
      "Which of the following duties is owed by a Virginia standard agent representing a seller under Va. Code § 54.1-2131, EXCEPT?",
    options: [
      "Presenting in a timely manner all written offers and counteroffers, even after a contract has been accepted, unless the seller agrees otherwise in writing",
      "Accounting in a timely manner for all money and property received in which the seller has an interest",
      "Independently inspecting the property's roof and foundation to uncover hidden defects",
      "Disclosing to prospective buyers all material adverse facts pertaining to the physical condition of the property that are actually known by the licensee",
    ],
    correctIndex: 2,
    explanation:
      "Watch for the PSI 'EXCEPT' trap: under Va. Code § 54.1-2131, a licensee has NO duty to conduct an independent inspection of the property or independently verify the accuracy of client statements. They MUST present written offers timely, account for money/property, and disclose actually known material adverse physical facts.",
    statuteRef: "Va. Code § 54.1-2131",
  },
  {
    id: "va-13",
    topic: "Agency Definitions & Relationships",
    question:
      "In a commercial real estate transaction in Virginia, may a licensee represent both the landlord and tenant as a dual agent, and what special rule applies compared to residential transactions?",
    options: [
      "Dual agency is prohibited in commercial transactions",
      "Dual agency is permitted with written disclosure and written consent, and commercial transactions have broader statutory flexibility for designated representation",
      "No written disclosure is required in commercial transactions",
      "Only licensed attorneys may represent commercial tenants in Virginia",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2139 and § 54.1-2139.01, dual agency in Virginia still requires written disclosure and informed written consent, while commercial real estate (defined in § 54.1-2130 as real estate other than 1–4 residential dwelling units) allows specific statutory flexibility for commercial dual/designated representation.",
    statuteRef: "Va. Code § 54.1-2130; § 54.1-2139.01",
  },
  {
    id: "va-14",
    topic: "Agency Definitions & Relationships",
    question:
      "A Virginia buyer's agent shows a house to Buyer A and later shows the exact same house to Buyer B, both of whom are clients of the agent. Does showing the same property to competing buyer clients breach the agent's statutory duties?",
    options: [
      "Yes—it is automatically an illegal conflict of interest",
      "Yes—unless the agent converts both buyers to dual agency",
      "No—a buyer's agent may show the same property to competing buyer clients without breaching any duty, provided confidential information of each client is protected",
      "No—but only if Buyer A signs a written waiver first",
    ],
    correctIndex: 2,
    explanation:
      "Under Va. Code § 54.1-2132(D), a licensee engaged by a buyer does NOT breach any duty or obligation by showing alternative properties to prospective buyers or showing the same property to competing buyer clients, so long as the licensee preserves each client's confidential information. Dual agency applies only when representing both sides (buyer AND seller) of the same transaction.",
    statuteRef: "Va. Code § 54.1-2132(D)",
  },

  // =========================================================================
  // DOMAIN 2: Disclosure Requirements (12 Qs — 10/40 official, 25%)
  // =========================================================================
  {
    id: "va-15",
    topic: "Disclosure Requirements",
    question:
      "Under the Virginia Residential Property Disclosure Act (Va. Code § 55.1-700 et seq.), what is the default legal principle governing residential property condition disclosures in Virginia?",
    options: [
      "Strict seller liability requiring a 20-page defect checklist on every home",
      "Caveat emptor ('buyer beware')—the owner makes no representations regarding property condition on the DPOR Residential Property Disclosure Statement, placing due diligence on the buyer",
      "Mandatory state-funded home inspection before listing",
      "Implied 1-year warranty of habitability on all resale homes",
    ],
    correctIndex: 1,
    explanation:
      "Virginia is a classic caveat emptor ('buyer beware') state under Va. Code § 55.1-700 et seq. On the DPOR Residential Property Disclosure Statement, the owner makes NO representations with respect to the condition of the real property, lot lines, or adjacent parcels, advising buyers to exercise whatever due diligence they deem necessary.",
    statuteRef: "Va. Code § 55.1-700 et seq.",
  },
  {
    id: "va-16",
    topic: "Disclosure Requirements",
    question:
      "A Virginia seller knows the home has a cracked foundation and hides it behind paneling, then delivers the standard DPOR Residential Property Disclosure Statement ('makes no representations'). What is the listing agent's legal obligation if the agent ACTUALLY KNOWS about the hidden crack?",
    options: [
      "Stay silent because Virginia is a caveat emptor state",
      "Disclose the known material adverse physical fact to prospective buyers—caveat emptor protects sellers from affirmative condition checklists, NOT licensees from concealing known material adverse physical defects",
      "Disclose it only if the buyer hires a structural engineer",
      "Wait until after the home inspection contingency expires",
    ],
    correctIndex: 1,
    explanation:
      "This is one of the highest-fail PSI Virginia exam traps. Even though Virginia's Residential Property Disclosure Act puts due diligence on the buyer, Va. Code § 54.1-2131 requires a licensee to disclose to prospective buyers all material adverse facts pertaining to the physical condition of the property that are ACTUALLY KNOWN by the licensee.",
    statuteRef: "Va. Code § 54.1-2131; § 55.1-700",
  },
  {
    id: "va-17",
    topic: "Disclosure Requirements",
    question:
      "Which of the following residential transfers is EXEMPT from the Virginia Residential Property Disclosure Act (Va. Code § 55.1-702)?",
    options: [
      "A For Sale By Owner (FSBO) sale of an existing single-family home",
      "A transfer of a residential duplex through a licensed brokerage",
      "A first sale of a newly constructed dwelling by a builder, or a transfer pursuant to a court order/foreclosure",
      "A resale of a 4-unit residential building between unrelated investors",
    ],
    correctIndex: 2,
    explanation:
      "Under Va. Code § 55.1-702, the Residential Property Disclosure Act applies to 1–4 unit residential dwellings (including FSBO sales), but explicitly exempts transfers such as the first sale of a new dwelling (which carries separate builder disclosure rules), foreclosure sales, court-ordered transfers, and transfers between co-owners or spouses.",
    statuteRef: "Va. Code § 55.1-702",
  },
  {
    id: "va-18",
    topic: "Disclosure Requirements",
    question:
      "Under Virginia's Residential Property Disclosure Act (Va. Code § 55.1-706), which of the following conditions MUST an owner affirmatively disclose in writing if the owner has actual knowledge of it, despite Virginia's general caveat emptor rule?",
    options: [
      "The age of the kitchen appliances",
      "Pending building code or zoning ordinance violations that have not been abated, or a pending enforcement action",
      "A neighbor's plans to paint their fence",
      "The exact square footage of the basement",
    ],
    correctIndex: 1,
    explanation:
      "While Virginia is generally caveat emptor, the Residential Property Disclosure Act carves out mandatory affirmative disclosures when the owner has actual knowledge—including pending building/zoning code violations (§ 55.1-706), military air installation noise/accident zones (§ 55.1-704), defective drywall (§ 55.1-705), and former methamphetamine manufacturing sites (§ 55.1-708).",
    statuteRef: "Va. Code § 55.1-704 to § 55.1-708",
  },
  {
    id: "va-19",
    topic: "Disclosure Requirements",
    question:
      "A seller in Virginia Beach knows their home sits inside a military air installation noise zone (LDN 65+) and accident potential zone. Under Va. Code § 55.1-704, what must the seller do?",
    options: [
      "Nothing—noise zones are covered by the general 'no representations' statement",
      "Provide a written disclosure to the purchaser stating that the property is located in a noise zone or accident potential zone",
      "Install soundproof windows prior to settlement",
      "Reduce the asking price by 5%",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 55.1-704, if a residential property is located in a locality with a military air installation and the owner has actual knowledge that the property lies in a designated noise zone or accident potential zone, the owner MUST provide a specific written disclosure to the purchaser.",
    statuteRef: "Va. Code § 55.1-704",
  },
  {
    id: "va-20",
    topic: "Disclosure Requirements",
    question:
      "A Virginia seller previously owned a home where a homicide occurred two years ago. Under Va. Code § 55.1-713 (psychologically impacted property), what is the legal rule regarding disclosing this event?",
    options: [
      "The seller and listing agent must disclose any homicide within the past 5 years in writing",
      "No cause of action arises against an owner or licensee for failing to disclose a homicide, felony, or suicide on the property, because it is not a material physical defect",
      "Only the seller is exempt; the listing agent must always disclose it",
      "The buyer has 7 days to cancel upon learning of any death on the property",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 55.1-713, no cause of action arises against an owner or real estate licensee for failing to disclose that an occupant had HIV/AIDS or that the property was the site of a homicide, felony, or suicide. However, a licensee must never lie if directly asked (they may state that Virginia law does not require disclosure of stigmatizing events).",
    statuteRef: "Va. Code § 55.1-713",
  },
  {
    id: "va-21",
    topic: "Disclosure Requirements",
    question:
      "Under Va. Code § 55.1-709, what happens if a Virginia seller fails to deliver the Residential Property Disclosure Statement before the buyer signs and ratifies the purchase contract?",
    options: [
      "The contract is automatically void and the seller is fined $10,000",
      "The buyer may terminate the contract within 3 days after hand delivery (or 5 days after postmark if mailed) of the disclosure statement, or at any time prior to settlement if never delivered",
      "The buyer waives all inspection rights",
      "The buyer has 30 days after closing to rescind the deed",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 55.1-709, if the disclosure statement is delivered AFTER contract ratification, the buyer's sole remedy is to terminate the contract within 3 days after hand delivery (or 5 days after postmark if mailed), or prior to settlement. Once settlement occurs, the right to terminate under § 55.1-709 ends.",
    statuteRef: "Va. Code § 55.1-709",
  },
  {
    id: "va-22",
    topic: "Disclosure Requirements",
    question:
      "A licensed Virginia real estate salesperson wants to purchase a rental property for their own investment portfolio. Under Va. Code § 54.1-2138 and 18VAC135-20, when must they disclose their licensed status?",
    options: [
      "Only if they are representing another buyer in the same neighborhood",
      "In writing in the purchase contract (or prior to signing) whenever buying, selling, or leasing property in which they have an ownership interest",
      "Only at the closing table to the settlement agent",
      "License status disclosure is only required when selling, not when buying",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2138 and VREB regulations (18VAC135-20), a licensee who has an ownership interest—or is acquiring an ownership interest—in a property must disclose their active or inactive licensed status in writing to the other party before entering into the contract (typically directly in the offer/contract).",
    statuteRef: "Va. Code § 54.1-2138; 18VAC135-20",
  },
  {
    id: "va-23",
    topic: "Disclosure Requirements",
    question:
      "Under Va. Code § 55.1-708, a seller has actual knowledge that a residential property was previously used to manufacture methamphetamine and has NOT been cleaned up in accordance with Board of Health guidelines. What is required?",
    options: [
      "Nothing, because meth labs fall under buyer beware",
      "The owner must provide a written disclosure to the prospective purchaser",
      "The listing agent must pay for the environmental remediation",
      "Disclosure is required only if the property was built before 1978",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 55.1-708, an owner with actual knowledge that a residential dwelling was previously used to manufacture methamphetamine and has not been cleaned up per state guidelines MUST provide a written disclosure to the prospective buyer. The 1978 date applies to federal lead-based paint, not meth labs.",
    statuteRef: "Va. Code § 55.1-708",
  },
  {
    id: "va-24",
    topic: "Disclosure Requirements",
    question:
      "Under federal law tested alongside Virginia disclosure rules, a residential home built in 1972 is listed for sale. What MUST the seller and listing agent provide before the buyer is obligated under the contract?",
    options: [
      "A mandatory paid lead abatement certificate",
      "The EPA lead-based paint pamphlet, disclosure of any known lead-based paint hazards/reports, and a 10-day opportunity for a lead inspection (unless mutually waived/modified)",
      "Only the Virginia Residential Property Disclosure Statement",
      "A radon test paid by the seller",
    ],
    correctIndex: 1,
    explanation:
      "For residential housing built before 1978, federal law (42 U.S.C. § 4852d) mandates providing the EPA pamphlet ('Protect Your Family From Lead in Your Home'), disclosing known lead-based paint/hazards and available reports, and giving the buyer a 10-day inspection period (modifiable or waivable in writing). Abatement is NOT required.",
    statuteRef: "42 U.S.C. § 4852d; Va. Disclosure Rules",
  },
  {
    id: "va-25",
    topic: "Disclosure Requirements",
    question:
      "A Virginia seller's septic system received a temporary operating permit waiver from the Virginia Department of Health for a non-conforming system that cannot be transferred to a new owner. Under Va. Code § 55.1-703 / § 32.1-164.1:1, what must the seller disclose?",
    options: [
      "Nothing—septic waivers are public record",
      "The seller must disclose in writing prior to contract ratification that the septic system waiver is NOT transferable to the buyer",
      "Only disclose if the home has more than 3 bedrooms",
      "The buyer automatically inherits the waiver for 5 years",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 32.1-164.1:1 (referenced in the Virginia Residential Property Disclosure Act), a septic system operating permit waiver is NOT transferable to a new owner, and the seller must disclose this fact in writing to the buyer prior to contract ratification.",
    statuteRef: "Va. Code § 32.1-164.1:1; § 55.1-703",
  },
  {
    id: "va-26",
    topic: "Disclosure Requirements",
    question:
      "Under the revised VREB regulations effective April 1, 2026 (18VAC135-20-190), a Virginia salesperson posts a short property tour video on Instagram and TikTok. Where must the brokerage's licensed name and office contact information appear?",
    options: [
      "They may be placed 'one click away' in the salesperson's Instagram bio link",
      "Directly and visibly on the advertisement itself—the April 1, 2026 rules eliminated the 'one-click-away' exception and unified print and electronic advertising standards",
      "Only on physical yard signs, not social media videos",
      "Only if the salesperson's phone number is also shown",
    ],
    correctIndex: 1,
    explanation:
      "Effective April 1, 2026, 18VAC135-20-190 eliminated the distinction between print and electronic media and abolished the old 'one-click-away' rule. Every advertisement—including social media posts, reels, and videos—must directly and legibly display the firm's licensed name and office contact information designated by the broker.",
    statuteRef: "18VAC135-20-190 (eff. April 1, 2026)",
  },

  // =========================================================================
  // DOMAIN 3: Licensing (9 Qs — 8/40 official, 20%)
  // =========================================================================
  {
    id: "va-27",
    topic: "Licensing",
    question:
      "How many hours of VREB-approved pre-licensing education and Post-License Education (PLE) must a new Virginia real estate salesperson complete?",
    options: [
      "40 hours pre-licensing and 16 hours PLE within 2 years",
      "60 hours pre-licensing and 30 hours PLE within the first year of licensure",
      "75 hours pre-licensing and 45 hours PLE within 2 years",
      "90 hours pre-licensing and no PLE required",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2105 and DPOR rules, a Virginia salesperson candidate must complete 60 hours of VREB-approved pre-licensing education before testing, and then complete 30 hours of Post-License Education (PLE) within the FIRST YEAR of initial licensure. After the first renewal, salespersons complete 16 hours of CE (11 mandatory + 5 elective) every 2 years.",
    statuteRef: "Va. Code § 54.1-2105; 18VAC135-20",
  },
  {
    id: "va-28",
    topic: "Licensing",
    question:
      "A Virginia salesperson has been licensed for 5 years and is renewing their license for the upcoming 2-year cycle. How many hours of Continuing Education (CE) are required, and what is the verified 2026 renewal cost?",
    options: [
      "16 hours of CE (11 mandatory + 5 elective) and $114.50 total ($100 base renewal fee + $14.50 two-year DPOR technology fee)",
      "24 hours of CE and $100 flat fee",
      "30 hours of CE and $244.50 fee",
      "12 hours of CE and $80 flat fee",
    ],
    correctIndex: 0,
    explanation:
      "Active Virginia salespersons (after their first-year 30-hour PLE) must complete 16 hours of CE every 2 years (11 mandatory + 5 elective; brokers need 24 hours). Under 18VAC135-20-15 and 2026 HB30 Item 356 (eff. July 1, 2026), the 2-year salesperson renewal is $100 base + $14.50 technology fee ($7.25/year) = $114.50.",
    statuteRef: "18VAC135-20-15; 2026 HB30 Item 356",
  },
  {
    id: "va-29",
    topic: "Licensing",
    question:
      "To qualify for a Virginia real estate BROKER license, how much education and active experience must a salesperson have?",
    options: [
      "60 hours of broker courses and 12 months of active experience",
      "180 hours of VREB-approved broker courses (four 45-hour courses) and at least 36 months of active salesperson experience within the preceding 48 months",
      "120 hours of broker courses and 24 months of active experience",
      "90 hours of broker courses and 60 months of active experience",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2105 and DPOR broker qualifications, a Virginia broker applicant must complete 180 hours of VREB-approved broker education (four 45-hour courses) AND have been actively engaged as a real estate salesperson for at least 36 of the 48 months immediately preceding application.",
    statuteRef: "Va. Code § 54.1-2105; DPOR Broker Rules",
  },
  {
    id: "va-30",
    topic: "Licensing",
    question:
      "Under the revised VREB regulations effective April 1, 2026 (18VAC135-20-335), which statement accurately describes how a Virginia broker may compensate an unlicensed assistant and what duties the assistant may perform?",
    options: [
      "Unlicensed assistants may now host open houses and negotiate offers if paid a salary",
      "Brokers may now pay unlicensed assistants on a per-transaction basis (as well as salary/hourly), but unlicensed staff remain strictly prohibited from performing tasks that require a real estate license",
      "Unlicensed assistants may only be paid an hourly wage and never per transaction",
      "Unlicensed assistants may show properties alone if the broker signs a written waiver",
    ],
    correctIndex: 1,
    explanation:
      "Effective April 1, 2026, 18VAC135-20-335 removed the historic prohibition against paying unlicensed assistants (such as transaction coordinators) on a per-transaction basis. However, unlicensed personnel are STILL strictly barred from licensed activities like showing homes, hosting open houses, answering substantive contract/property questions, or negotiating terms.",
    statuteRef: "18VAC135-20-335 (eff. April 1, 2026)",
  },
  {
    id: "va-31",
    topic: "Licensing",
    question:
      "Under the streamlined VREB regulations effective April 1, 2026, what new self-audit obligation applies to a Virginia principal broker?",
    options: [
      "A principal broker must complete a comprehensive self-audit within 90 days before their brokerage license expires",
      "A principal broker must hire a CPA to audit escrow accounts every 30 days",
      "A principal broker must submit an audit report to PSI after every closing",
      "Self-audits are optional for firms with fewer than 10 agents",
    ],
    correctIndex: 0,
    explanation:
      "Under the April 1, 2026 VREB regulatory overhaul (18VAC135-20), principal brokers are explicitly required to perform a comprehensive self-audit within 90 days prior to the expiration of their brokerage license. Note also that while the rigid 3-day escrow non-compliance self-report clock was removed, the duty to self-report non-compliance still applies.",
    statuteRef: "18VAC135-20 (eff. April 1, 2026)",
  },
  {
    id: "va-32",
    topic: "Licensing",
    question:
      "A candidate passes the National portion (62/80) of the Virginia PSI Salesperson exam on May 10, but scores 28/40 (70%) on the Virginia State portion. What happens next?",
    options: [
      "The candidate passes overall because 90/120 equals 75%",
      "The candidate fails both portions and must retake all 120 questions",
      "The National passing score remains valid for 1 year from May 10; the candidate only needs to retake and pass the Virginia State portion (30/40 = 75%)",
      "The National passing score remains valid for 90 days only",
    ],
    correctIndex: 2,
    explanation:
      "PSI grades the Virginia Salesperson exam in two independent sections: National requires 56/80 (70%) and Virginia State requires 30/40 (75%). A strong National score cannot rescue a 28/40 State score—but your passing National score stays valid for 1 year from your first exam date, so you only retake the State portion.",
    statuteRef: "VA DPOR / PSI VA CIB (rev. Feb 18, 2026)",
  },
  {
    id: "va-33",
    topic: "Licensing",
    question:
      "Which of the following individuals MUST hold a Virginia real estate license to perform the described activity for compensation?",
    options: [
      "A homeowner selling their own primary residence without an agent",
      "A salaried on-site resident manager showing apartments solely for their employer's apartment complex",
      "An independent friend who receives a $1,500 finder's fee for negotiating the sale of a neighbor's house",
      "A licensed Virginia attorney acting strictly within the scope of legal representation in a probate sale",
    ],
    correctIndex: 2,
    explanation:
      "Under Va. Code § 54.1-2103, owners selling their own property, certain salaried employees managing their employer's rental property, and attorneys acting in the performance of their legal duties are exempt. Accepting a finder's fee or compensation to negotiate someone else's real estate sale without a license is unlawful unlicensed practice.",
    statuteRef: "Va. Code § 54.1-2100; § 54.1-2103",
  },
  {
    id: "va-34",
    topic: "Licensing",
    question:
      "Under the April 1, 2026 VREB regulations, what new fraud-prevention step must a Virginia licensee take when hired by a property owner to list or lease a property?",
    options: [
      "Require the owner to post a $10,000 fraud bond with DPOR",
      "Take reasonable steps to verify the identity of the hiring party (seller or landlord)",
      "Run a federal credit check on every seller before signing a listing",
      "Notarize every listing agreement at a county courthouse",
    ],
    correctIndex: 1,
    explanation:
      "To combat vacant-land and deed impersonation scams, the April 1, 2026 VREB regulations require licensees to take reasonable steps to verify the identity of the hiring party (seller or landlord). No bond, credit check, or courthouse notarization is mandated.",
    statuteRef: "18VAC135-20 (eff. April 1, 2026)",
  },
  {
    id: "va-35",
    topic: "Licensing",
    question:
      "Under 18VAC135-20-165 and Va. Code § 54.1-2110.1, which statement accurately describes a Virginia supervising broker's statutory responsibility?",
    options: [
      "The supervising broker is only responsible for reviewing commercial contracts",
      "The supervising broker must exercise reasonable and adequate supervision over affiliated licensees, ensure only licensed individuals perform licensed acts, and maintain brokerage compliance",
      "A salesperson may place their active license with two competing Virginia brokerages simultaneously without restriction",
      "A salesperson may collect commission directly from a seller at settlement without broker involvement",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2110.1 and 18VAC135-20-165, every branch office must have a supervising broker who exercises reasonable and adequate supervision over affiliated licensees and unlicensed staff. Salespersons may only receive real estate compensation through their supervising/principal broker, never directly from a client.",
    statuteRef: "Va. Code § 54.1-2110.1; 18VAC135-20-165",
  },

  // =========================================================================
  // DOMAIN 4: Virginia Fair Housing (5 Qs — 4/40 official, 10%)
  // =========================================================================
  {
    id: "va-36",
    topic: "Virginia Fair Housing",
    question:
      "In addition to the 7 federal Fair Housing protected classes, which FIVE additional classes are protected under the Virginia Fair Housing Law (Va. Code § 36-96.3)?",
    options: [
      "Age (18+), marital status, occupation, political affiliation, and credit score",
      "Elderliness (55+), sexual orientation, gender identity, military status, and source of funds",
      "Marital status, ancestry, citizenship, height, and weight",
      "Student status, pet ownership, elderliness, military status, and criminal record",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 36-96.3, Virginia protects 12 classes: the 7 federal classes (race, color, religion, national origin, sex, familial status, disability) PLUS 5 Virginia-specific classes: elderliness (defined as age 55 or older), sexual orientation, gender identity, military status, and source of funds.",
    statuteRef: "Va. Code § 36-96.3",
  },
  {
    id: "va-37",
    topic: "Virginia Fair Housing",
    question:
      "A Virginia landlord who owns 6 single-family rental homes tells their leasing agent to reject any applicant paying rent with a Housing Choice Voucher (Section 8). Under Va. Code § 36-96.3, is this lawful?",
    options: [
      "Yes—Section 8 vouchers are always optional for every Virginia landlord",
      "No—refusing lawful housing assistance violates Virginia's 'source of funds' protection (unless the owner falls within the narrow statutory exemption for owners of 4 or fewer rental dwelling units)",
      "Yes—source of funds only applies to home purchases, not rentals",
      "No—only if the property is in Northern Virginia",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 36-96.3 and § 36-96.2, 'source of funds' (including lawful housing vouchers) is a protected class statewide in Virginia. While § 36-96.2 provides a narrow exemption for an owner who owns (or has an interest in) 4 or fewer rental dwelling units, this landlord owns 6 units AND uses a licensed agent—making the refusal unlawful.",
    statuteRef: "Va. Code § 36-96.2; § 36-96.3",
  },
  {
    id: "va-38",
    topic: "Virginia Fair Housing",
    question:
      "Under Virginia Fair Housing Law (Va. Code § 36-96.1:1), what is the exact statutory threshold for the protected class of 'elderliness'?",
    options: [
      "Age 50 or older",
      "Age 55 or older",
      "Age 62 or older",
      "Age 65 or older",
    ],
    correctIndex: 1,
    explanation:
      "Va. Code § 36-96.1:1 defines 'elderliness' as an individual who has attained their 55th birthday. Don't confuse this with 62+ or 65+ retirement/tax thresholds.",
    statuteRef: "Va. Code § 36-96.1:1",
  },
  {
    id: "va-39",
    topic: "Virginia Fair Housing",
    question:
      "A Virginia homeowner selling their own single-family home WITHOUT a real estate licensee wants to post a Facebook ad reading 'Great quiet home—no families with young kids please.' Is this ad exempt from the Virginia Fair Housing Law?",
    options: [
      "Yes—FSBO owners are exempt from all fair housing rules",
      "No—discriminatory advertising is NEVER exempt, even if the owner sells without a licensee",
      "Yes—if the owner owns fewer than 3 homes",
      "No—but only if the ad appears in a printed newspaper",
    ],
    correctIndex: 1,
    explanation:
      "Under both federal Fair Housing law and Va. Code § 36-96.3(A)(3), making, printing, or publishing any discriminatory advertisement or statement is NEVER exempt—even for an unrepresented FSBO owner who might otherwise qualify for a single-family sale exemption.",
    statuteRef: "Va. Code § 36-96.3(A)(3)",
  },
  {
    id: "va-40",
    topic: "Virginia Fair Housing",
    question:
      "A tenant with a documented disability requests permission to install grab bars in a Virginia rental bathroom at the tenant's own expense. Under Va. Code § 36-96.3:2, what must the landlord do?",
    options: [
      "Refuse because tenants can never alter walls",
      "Permit the reasonable modification at the tenant's expense (and may reasonably require restoration of the interior to original condition at move-out if reasonable)",
      "Pay for the grab bars out of the landlord's operating funds",
      "Charge an extra non-refundable disability deposit",
    ],
    correctIndex: 1,
    explanation:
      "Under federal and Virginia Fair Housing Law (Va. Code § 36-96.3:2), a landlord must allow a tenant with a disability to make reasonable physical modifications at the tenant's expense, and may condition approval on reasonable restoration of interior modifications at the end of tenancy (never by charging a discriminatory extra deposit).",
    statuteRef: "Va. Code § 36-96.3:2",
  },

  // =========================================================================
  // DOMAIN 5: Specific Virginia Acts (5 Qs — 4/40 official, 10%)
  // =========================================================================
  {
    id: "va-41",
    topic: "Specific Virginia Acts",
    question:
      "A buyer ratifies a purchase contract for a Virginia townhouse governed by a Property Owners' Association (POA). The contract does NOT specify a custom cancellation period, and the seller delivers the Resale Certificate two days AFTER ratification. Under the Virginia Resale Disclosure Act (Va. Code § 55.1-2312), how long does the buyer have to cancel without penalty?",
    options: [
      "3 calendar days from the date of receipt of the resale certificate (parties may contractually extend this window up to 7 days)",
      "5 business days from the date of ratification",
      "10 calendar days from the date of the home inspection",
      "The buyer cannot cancel once the contract is ratified",
    ],
    correctIndex: 0,
    explanation:
      "Under Virginia's unified Resale Disclosure Act (Va. Code § 55.1-2312, covering POAs, condos, and co-ops), if the contract does not specify another period, the buyer has 3 calendar days to cancel without penalty—starting on ratification if delivered on/before ratification, or starting on receipt if delivered after ratification. Parties may agree in the contract to extend this up to 7 days; if never delivered, the buyer may cancel anytime prior to settlement.",
    statuteRef: "Va. Code § 55.1-2312",
  },
  {
    id: "va-42",
    topic: "Specific Virginia Acts",
    question:
      "Under the Virginia Residential Landlord and Tenant Act (VRLTA, Va. Code § 55.1-1226), what is the maximum security deposit a landlord may collect, and within how many days after tenancy termination and delivery of possession must the landlord return the deposit or an itemized list of deductions?",
    options: [
      "1.5 months' rent; return within 30 days",
      "2 months' periodic rent; return within 45 days",
      "3 months' periodic rent; return within 60 days",
      "No statutory cap; return within 30 days",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 55.1-1226, a Virginia residential landlord may NOT demand or receive a security deposit exceeding 2 months' periodic rent, and must return the deposit together with a written itemization of any deductions within 45 days after termination of the tenancy and delivery of possession. (1.5 months / 30 days is a distractor from other states like Michigan.)",
    statuteRef: "Va. Code § 55.1-1226 (VRLTA)",
  },
  {
    id: "va-43",
    topic: "Specific Virginia Acts",
    question:
      "A homebuyer obtains an uncollectible court judgment of $35,000 against a licensed Virginia broker for improper and dishonest conduct in a single transaction. Under the Virginia Real Estate Transaction Recovery Act (Va. Code § 54.1-2116), what is the MAXIMUM amount this single claimant may recover from the Transaction Recovery Fund?",
    options: [
      "$10,000",
      "$20,000 (with $50,000 cap per transaction across all claimants, and $100,000 aggregate per licensee per biennial period)",
      "$35,000 (full judgment amount)",
      "$50,000 per individual claimant",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2116, Virginia Transaction Recovery Fund payouts are capped at $20,000 per individual claimant (one licensee, one transaction), $50,000 total for all claimants arising from a single transaction, and $100,000 aggregate against a single licensee per biennial license period.",
    statuteRef: "Va. Code § 54.1-2116",
  },
  {
    id: "va-44",
    topic: "Specific Virginia Acts",
    question:
      "When the Virginia Real Estate Board pays a valid claim from the Transaction Recovery Fund on behalf of a licensee (Va. Code § 54.1-2120), what happens to that individual's real estate license?",
    options: [
      "The licensee is placed on 6 months' probation while continuing to practice",
      "The license is automatically revoked upon payment from the Fund, and the individual cannot reapply until repaying the Fund in full plus interest",
      "The licensee only pays a $500 administrative fine",
      "Nothing happens if the licensee completes 16 hours of ethics CE",
    ],
    correctIndex: 1,
    explanation:
      "Under Va. Code § 54.1-2120, upon payment from the Transaction Recovery Fund, the regulant's license is automatically revoked, and they are ineligible to apply for a new license until they have repaid the full amount paid out of the Fund plus interest.",
    statuteRef: "Va. Code § 54.1-2120",
  },
  {
    id: "va-45",
    topic: "Specific Virginia Acts",
    question:
      "Under the Virginia Condominium Act (Va. Code § 55.1-1900 et seq.), a buyer signs a purchase contract directly with a developer for a NEW condominium unit. How many calendar days does the buyer have to cancel the contract without penalty?",
    options: [
      "3 calendar days",
      "5 calendar days from contract signing or receipt of the current Public Offering Statement, whichever is later",
      "15 calendar days",
      "30 calendar days",
    ],
    correctIndex: 1,
    explanation:
      "Do not confuse a NEW developer condo purchase with a resale! Under Va. Code § 55.1-1974 (Virginia Condominium Act), a purchaser of a new condo unit from a declarant/developer has 5 calendar days (after contract date or receipt of the current Public Offering Statement, whichever is later) to cancel without penalty—whereas a condo RESALE falls under the 3-day default rule of § 55.1-2312.",
    statuteRef: "Va. Code § 55.1-1974",
  },

  // =========================================================================
  // DOMAIN 6: Escrow Accounts (3 Qs — 2/40 official, 5%)
  // =========================================================================
  {
    id: "va-46",
    topic: "Escrow Accounts",
    question:
      "A Virginia real estate firm holds an earnest money deposit (EMD) under a ratified residential purchase contract, and the parties have NOT agreed to a different deposit timeline in writing. Under VREB escrow regulations (18VAC135-20-180), by when must the broker deposit the EMD into the firm's federally insured escrow account?",
    options: [
      "Within 24 hours of receiving the check",
      "By the end of the 2nd business banking day following contract ratification",
      "By the end of the 5th business banking day following contract ratification",
      "Within 10 calendar days of closing",
    ],
    correctIndex: 2,
    explanation:
      "Under Virginia escrow regulations (18VAC135-20-180), unless all principals agree otherwise in writing, earnest money deposits held by a brokerage must be placed in a federally insured escrow account by the end of the 5th business banking day following contract ratification. (Watch out for 2-banking-day distractors from other states.)",
    statuteRef: "Va. Code § 54.1-2108.2; 18VAC135-20-180",
  },
  {
    id: "va-47",
    topic: "Escrow Accounts",
    question:
      "A Virginia residential purchase contract terminates before settlement and the buyer and seller dispute who is entitled to the $10,000 earnest money deposit held in the broker's escrow account. If the broker sends written notice of an intended disbursement to both parties under Va. Code § 54.1-2108.2 / 18VAC135-20-180, how many calendar days does the non-receiving party have to submit a written protest before the broker may disburse?",
    options: [
      "5 calendar days",
      "10 calendar days",
      "15 calendar days (if a written protest is received within 15 days, the broker must hold the funds pending mutual written release, court order, or interpleader)",
      "30 calendar days",
    ],
    correctIndex: 2,
    explanation:
      "Under Va. Code § 54.1-2108.2 and VREB escrow rules (18VAC135-20-180), when a broker sends formal written notice of intended disbursement of disputed earnest money after contract termination, the broker must wait 15 calendar days; if a written protest arrives within those 15 days, the broker CANNOT disburse and must retain the funds until mutual written consent, court order, or interpleader.",
    statuteRef: "Va. Code § 54.1-2108.2; 18VAC135-20-180",
  },
  {
    id: "va-48",
    topic: "Escrow Accounts",
    question:
      "Which of the following practices regarding a Virginia brokerage escrow account is STRICTLY PROHIBITED as commingling?",
    options: [
      "Depositing earnest money checks from two different residential transactions into the same firm escrow account with separate ledger tracking",
      "Depositing the firm's own operating revenue into the escrow account to cover office payroll, beyond any minimal bank-required balance to keep the account open",
      "Keeping the escrow account at a federally insured bank located in Virginia",
      "Maintaining electronic escrow accounting records showing each transaction's balance",
    ],
    correctIndex: 1,
    explanation:
      "Mixing the firm's operating funds with client trust funds (beyond minimal funds strictly required by the depository to open/maintain the account) is illegal commingling under Va. Code § 54.1-2108 and 18VAC135-20-180. Holding multiple clients' earnest money in one pooled escrow account with accurate separate ledgers is standard and lawful.",
    statuteRef: "Va. Code § 54.1-2108; 18VAC135-20-180",
  },
];

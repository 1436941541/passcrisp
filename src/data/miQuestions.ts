import type { QuizQuestion } from "./stateQuestions";

// 48 Original Michigan State-Law Real Estate Questions
// Aligned to the MI LARA / PSI Michigan Real Estate Salesperson Examination Content Outline (35 scored state items)
// Covers all 5 official PSI Michigan State content domains proportionally:
//   1. Additional State Topics (16 Qs — 12/35 official weight, 34.3%)
//   2. Statutory Requirements Governing Licensees (14 Qs — 10/35 official weight, 28.6%)
//   3. Licensing Requirements (7 Qs — 5/35 official weight, 14.3%)
//   4. Contractual Relationships (7 Qs — 5/35 official weight, 14.3%)
//   5. Duties & Powers of the Department & Real Estate Board (4 Qs — 3/35 official weight, 8.6%)
export const MI_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN 1: Additional State Topics (16 Qs — 12/35 official, 34.3%)
  // =========================================================================
  {
    id: "mi-1",
    topic: "Additional State Topics",
    question:
      "A home in Kent County sells for $200,250. Using Michigan's standard combined State ($3.75 per $500) and County ($0.55 per $500) real estate transfer tax rate of $4.30 per $500 (or fraction thereof), what is the total transfer tax owed?",
    options: ["$1,720.00", "$1,722.15", "$1,724.30", "$1,503.75"],
    correctIndex: 2,
    explanation:
      "Under MCL 207.525 (State: $3.75/$500) and MCL 207.504 (County: $0.55/$500), Michigan transfer tax is assessed per $500 or ANY fraction thereof—always round UP. $200,250 ÷ $500 = 400.5, which rounds up to 401 increments. 401 × $4.30 = $1,724.30 ($1,503.75 State + $220.55 County). $1,720.00 forgets to round up the extra $250, and $1,722.15 uses an exact percentage without rounding.",
    statuteRef: "MCL 207.525; MCL 207.504",
  },
  {
    id: "mi-2",
    topic: "Additional State Topics",
    question:
      "Under Michigan's County Real Estate Transfer Tax Act (MCL 207.504) and State Real Estate Transfer Tax Act (MCL 207.525), who is statutorily responsible for paying the transfer tax by default, and what is the standard county rate?",
    options: [
      "The buyer pays by default; standard county rate is $0.55 per $500",
      "The seller pays by default (unless negotiated otherwise); standard county rate is $0.55 per $500 (up to $0.75 per $500 only in counties with population of 2,000,000 or more)",
      "The buyer and seller split the tax 50/50 by law; standard county rate is $0.75 per $500 statewide",
      "The title company pays from its closing fee; county rate is $1.10 per $500",
    ],
    correctIndex: 1,
    explanation:
      "By statute, the seller/grantor is responsible for Michigan real estate transfer taxes unless the parties negotiate otherwise in the purchase agreement. Under MCL 207.504, the county rate is $0.55 per $500 in counties under 2,000,000 population (currently every Michigan county), with up to $0.75 per $500 authorized only if a county reaches 2,000,000+ population.",
    statuteRef: "MCL 207.504; MCL 207.525",
  },
  {
    id: "mi-3",
    topic: "Additional State Topics",
    question:
      "Under Michigan's Proposal A (MCL 211.27a), a homeowner's Taxable Value last year was $150,000, and the home's State Equalized Value (SEV) rose to $190,000. If the state inflation rate multiplier for 2026 is 1.027 (2.7%) and no additions or transfer occurred, what is the maximum new Taxable Value?",
    options: [
      "$190,000 (resets automatically to SEV every year)",
      "$157,500 (5% statutory increase)",
      "$154,050 (capped at the lesser of 5% or CPI: $150,000 × 1.027)",
      "$150,000 (Taxable Value is permanently frozen until sale)",
    ],
    correctIndex: 2,
    explanation:
      "Proposal A caps annual Taxable Value growth at the LESSER of 5% or the rate of inflation (CPI), provided there are no physical additions or a non-exempt transfer of ownership. Because 2.7% (1.027) is less than 5%, the new Taxable Value is $150,000 × 1.027 = $154,050—not $157,500 and not the $190,000 SEV.",
    statuteRef: "MCL 211.27a (Proposal A of 1994)",
  },
  {
    id: "mi-4",
    topic: "Additional State Topics",
    question:
      "A buyer purchases a Michigan home in July in a standard arm's-length sale where the seller's Taxable Value was $140,000 and the SEV is $210,000. What happens to the Taxable Value the following year, and how many days does the buyer have to file a Property Transfer Affidavit?",
    options: [
      "Taxable Value stays capped at $140,000; affidavit due within 30 days",
      "Taxable Value 'uncaps' and resets to the SEV in the calendar year following the transfer; the buyer must file a Property Transfer Affidavit within 45 days of closing",
      "Taxable Value resets immediately on the day of closing; affidavit due within 90 days",
      "Uncapping only applies to commercial properties; residential buyers do not file an affidavit",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 211.27a, a non-exempt transfer of ownership triggers 'uncapping' in the calendar year FOLLOWING the transfer, resetting Taxable Value to the property's State Equalized Value (50% of True Cash Value). The buyer must file a Property Transfer Affidavit (Form 2766) with the local assessor within 45 days of the transfer.",
    statuteRef: "MCL 211.27a(3), (10)",
  },
  {
    id: "mi-5",
    topic: "Additional State Topics",
    question:
      "A Michigan homebuyer moves into their new primary residence in May and files a Principal Residence Exemption (PRE, Form 2368) before the June 1 deadline. What tax benefit does the PRE provide under MCL 211.7cc?",
    options: [
      "Complete 100% exemption from all county and municipal property taxes",
      "Exemption from up to 18 mills of local school district operating taxes",
      "Exemption from the Michigan State Real Estate Transfer Tax at closing",
      "A permanent 50% reduction in the home's State Equalized Value",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 211.7cc, a valid Principal Residence Exemption (PRE) exempts an owner-occupied primary residence from up to 18 mills of local school operating taxes (filing deadlines are June 1 for the summer tax levy and November 1 for the winter tax levy). It does not waive all property taxes, transfer taxes, or SEV calculation.",
    statuteRef: "MCL 211.7cc (Principal Residence Exemption)",
  },
  {
    id: "mi-6",
    topic: "Additional State Topics",
    question:
      "Which of the following Michigan property transfers is EXEMPT from the Michigan Seller Disclosure Act (PA 92 of 1993, MCL 565.951–565.966)?",
    options: [
      "A For Sale By Owner (FSBO) sale of a single-family home",
      "A sale of a residential duplex (2 units) listed through a brokerage",
      "A transfer of a 1-unit home by a court-appointed fiduciary administering a decedent's estate (probate)",
      "A land contract sale of a 4-unit residential building",
    ],
    correctIndex: 2,
    explanation:
      "The Michigan Seller Disclosure Act covers transfers of 1–4 unit residential dwellings—including FSBO sales and land contracts. However, MCL 565.953 expressly exempts transfers by a fiduciary in the course of administering a decedent's estate, guardianship, conservatorship, or trust, as well as court-ordered and foreclosure transfers.",
    statuteRef: "MCL 565.952; MCL 565.953",
  },
  {
    id: "mi-7",
    topic: "Additional State Topics",
    question:
      "A Michigan seller signs a binding purchase agreement for a 1-family home BEFORE delivering the required Seller Disclosure Statement. If the seller then delivers the statement to the buyer in person (not by registered mail), how long does the buyer have to terminate the contract in writing?",
    options: [
      "48 hours after delivery",
      "72 hours after in-person delivery (or 120 hours if delivered by registered mail), provided closing/transfer has not occurred",
      "5 business days after delivery",
      "The buyer cannot cancel once the purchase agreement is signed",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 565.954, if the Seller Disclosure Statement is delivered AFTER the transferor executes a binding purchase agreement, the buyer may terminate the agreement in writing within 72 hours after delivery in person OR 120 hours after delivery by registered mail (clock hours, not business days). The right to terminate ends once the property is transferred by deed.",
    statuteRef: "MCL 565.954 (Seller Disclosure Act)",
  },
  {
    id: "mi-8",
    topic: "Additional State Topics",
    question:
      "A Michigan homeowner asks their listing agent whether they must disclose on the Seller Disclosure Statement (MCL 565.957) that a previous resident died peacefully of natural causes in the bedroom two years ago. How should the agent advise the seller?",
    options: [
      "Yes, Michigan law mandates disclosing any death on the premises within the past 5 years",
      "No—a death or psychological stigma on the property is NOT a physical material defect required on the statutory Seller Disclosure Statement",
      "Yes, but only if the buyer uses an FHA loan",
      "No, unless the property is a 4-unit building",
    ],
    correctIndex: 1,
    explanation:
      "Michigan's Seller Disclosure Statement (MCL 565.957) focuses on the physical condition of the property's appliances, systems, structure, and known environmental/legal issues—not psychological stigmas such as a past death on the premises. Agents must still answer truthfully if asked directly, subject to client confidentiality and fair housing rules.",
    statuteRef: "MCL 565.957 (Seller Disclosure Form)",
  },
  {
    id: "mi-9",
    topic: "Additional State Topics",
    question:
      "A buyer signs a purchase agreement with a Michigan developer for a brand-new condominium unit and receives the required condominium disclosure documents on Monday. Under the Michigan Condominium Act (MCL 559.184), what is the buyer's statutory withdrawal right?",
    options: [
      "3 business days after receiving the documents",
      "7 calendar days after signing the contract",
      "9 business days after receiving all required condominium documents",
      "No withdrawal right once earnest money is deposited",
    ],
    correctIndex: 2,
    explanation:
      "Under MCL 559.184, a purchase agreement for a NEW condominium unit from a developer does not become binding until 9 business days after the buyer receives all required condominium documents (master deed, bylaws, disclosure statement, escrow agreement). Note that this 9-business-day cooling-off period applies to developer sales, not typical owner resales.",
    statuteRef: "MCL 559.184 (Michigan Condominium Act)",
  },
  {
    id: "mi-10",
    topic: "Additional State Topics",
    question:
      "A Michigan landlord rents a residential apartment for $1,600 per month. Under the Michigan Landlord and Tenant Relationships Act (MCL 554.602), what is the MAXIMUM security deposit the landlord may legally collect?",
    options: [
      "$1,600 (1 month's rent)",
      "$2,400 (1.5 months' rent)",
      "$3,200 (2 months' rent)",
      "There is no statutory cap on security deposits in Michigan",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 554.602, a residential landlord in Michigan may NOT require a security deposit exceeding 1.5 times the monthly rent. Here, 1.5 × $1,600 = $2,400. Asking for 2 months' rent ($3,200) violates Michigan law.",
    statuteRef: "MCL 554.602 (Landlord-Tenant Act)",
  },
  {
    id: "mi-11",
    topic: "Additional State Topics",
    question:
      "After a Michigan residential tenant moves out and provides a forwarding address within 4 days, how many days does the landlord have to either return the security deposit or mail an itemized list of claimed damages under MCL 554.609?",
    options: ["14 days", "21 days", "30 days", "45 days"],
    correctIndex: 2,
    explanation:
      "Under MCL 554.609, if the landlord claims damages against the security deposit, the landlord must mail an itemized list of damages and a check for any remaining balance within 30 days after termination of occupancy (provided the tenant gave a forwarding address within 4 days). Missing the 30-day window waives the landlord's right to retain the deposit for damages.",
    statuteRef: "MCL 554.609 (Landlord-Tenant Act)",
  },
  {
    id: "mi-12",
    topic: "Additional State Topics",
    question:
      "Michigan's Elliott-Larsen Civil Rights Act (MCL 37.2502) expands protected classes beyond the federal Fair Housing Act. Which pair below is protected in Michigan EMPLOYMENT law but is NOT a protected class in Michigan HOUSING transactions?",
    options: [
      "Age and marital status",
      "Sexual orientation and gender identity or expression",
      "Height and weight",
      "Religion and national origin",
    ],
    correctIndex: 2,
    explanation:
      "A classic Michigan PSI exam trap: Elliott-Larsen adds age, marital status, sexual orientation, and gender identity/expression to Michigan housing protections (MCL 37.2502), in addition to federal classes. Height and weight ARE protected under Elliott-Larsen for EMPLOYMENT (MCL 37.2202), but are NOT protected classes for housing.",
    statuteRef: "MCL 37.2502 (Elliott-Larsen Civil Rights Act)",
  },
  {
    id: "mi-13",
    topic: "Additional State Topics",
    question:
      "A new suburban subdivision is built next to a long-standing Michigan dairy farm. Homeowners sue the farmer for odor nuisance. Under the Michigan Right to Farm Act (MCL 286.471 et seq.), when is the farm protected from public or private nuisance lawsuits?",
    options: [
      "Only if the farm has operated for at least 50 years",
      "Whenever the farm conforms to Generally Accepted Agricultural and Management Practices (GAAMPs) established by the Michigan Commission of Agriculture and Rural Development",
      "Only if the farm is located in a county with fewer than 50,000 residents",
      "Farms are never protected once residential zoning surrounds them",
    ],
    correctIndex: 1,
    explanation:
      "Under the Michigan Right to Farm Act (MCL 286.473), a farm or farm operation shall not be found to be a public or private nuisance if it conforms to Generally Accepted Agricultural and Management Practices (GAAMPs)—even if surrounding land uses change to residential.",
    statuteRef: "MCL 286.473 (Michigan Right to Farm Act)",
  },
  {
    id: "mi-14",
    topic: "Additional State Topics",
    question:
      "A buyer and seller in Michigan close on a home using a Land Contract (installment sale contract). During the payment period before the final payoff, how is title held between the parties?",
    options: [
      "The buyer (vendee) holds Legal Title and the seller (vendor) holds Equitable Title",
      "The seller (vendor) retains Legal Title while the buyer (vendee) holds Equitable Title and possession",
      "A neutral third-party trustee holds Legal Title under a Deed of Trust",
      "Both parties hold Legal Title as joint tenants with right of survivorship",
    ],
    correctIndex: 1,
    explanation:
      "In a Michigan Land Contract, the seller (vendor) retains Legal Title as security until the contract price is paid in full, while the buyer (vendee) receives possession and Equitable Title. Once paid off, the vendor conveys Legal Title via deed.",
    statuteRef: "Michigan Land Contract Law (MCL 600.5726+)",
  },
  {
    id: "mi-15",
    topic: "Additional State Topics",
    question:
      "A landowner in Michigan wants to split a large unplatted rural tract into several residential building parcels without creating a full recorded subdivision plat. Which Michigan statute governs the allowable number of exempt splits and parcel width-to-depth ratios?",
    options: [
      "Michigan Condominium Act",
      "Michigan Land Division Act (PA 288 of 1967, MCL 560.101 et seq.)",
      "Michigan Truth in Renting Act",
      "Michigan Seller Disclosure Act",
    ],
    correctIndex: 1,
    explanation:
      "The Michigan Land Division Act (PA 288 of 1967, formerly the Subdivision Control Act, MCL 560.101 et seq.) governs both formal subdivision platting and exempt land divisions (splits) of unplatted tracts, including parcel-count formulas, accessibility, and 4:1 depth-to-width standards.",
    statuteRef: "MCL 560.101–560.293 (Land Division Act)",
  },
  {
    id: "mi-16",
    topic: "Additional State Topics",
    question:
      "Two competing Michigan real estate brokerages agree over lunch that neither firm will accept residential listings below a 6% commission rate. Which law have they violated, and what is the primary mission of MSHDA in Michigan?",
    options: [
      "They violated the Michigan Antitrust Reform Act (price-fixing); MSHDA provides affordable housing financing and down-payment assistance programs",
      "They followed standard MLS practice; MSHDA regulates broker trust accounts",
      "They violated RESPA only; MSHDA issues Michigan real estate salesperson licenses",
      "No violation occurred unless they signed a written agreement; MSHDA collects state transfer taxes",
    ],
    correctIndex: 0,
    explanation:
      "Any agreement—oral or written—between competing brokerages to fix commission rates is illegal price-fixing under federal (Sherman Act) and Michigan antitrust law (MCL 445.772). Separately, MSHDA (Michigan State Housing Development Authority) administers affordable housing loans and down-payment assistance—LARA handles licensing and Michigan Treasury handles SRETT.",
    statuteRef: "MCL 445.772 (MI Antitrust); MCL 125.1401 (MSHDA)",
  },

  // =========================================================================
  // DOMAIN 2: Statutory Requirements Governing Licensees (14 Qs — 10/35, 28.6%)
  // =========================================================================
  {
    id: "mi-17",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan buyer submits an earnest money check with a written offer on Monday. All parties sign and the broker receives notice of full acceptance on Wednesday morning. Under Michigan rules (R. 339.22313 & MCL 339.2512), when MUST the broker deposit the earnest money into a trust account?",
    options: [
      "Within 2 banking days after Monday's receipt of the offer",
      "Within 2 banking days after receiving notice of acceptance of the offer by all parties (i.e., by Friday)",
      "Within 5 business days after the home inspection clears",
      "Within 10 calendar days of closing",
    ],
    correctIndex: 1,
    explanation:
      "Under R. 339.22313 and MCL 339.2512, earnest money must be deposited into the broker's non-interest-bearing demand custodial/trust account within 2 banking days after the broker receives notice that the offer has been accepted by ALL parties—not 2 days after the initial offer is written.",
    statuteRef: "MCL 339.2512; Mich. Admin. Code R. 339.22313",
  },
  {
    id: "mi-18",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "What type of bank account must a Michigan real estate broker use for standard earnest money deposits, and how long must the broker retain trust account records?",
    options: [
      "An interest-bearing savings account; retain records for 1 year",
      "A non-interest-bearing demand (checking) custodial/trust account; retain records for at least 3 years",
      "The brokerage's general operating account; retain records for 5 years",
      "Any money market account; retain records for 7 years",
    ],
    correctIndex: 1,
    explanation:
      "MCL 339.2512(k) and R. 339.22313 require Michigan brokers to maintain a non-interest-bearing demand custodial/trust account for client earnest money and to preserve complete trust account records (ledgers, receipts, deposit slips, closing statements) for at least 3 years.",
    statuteRef: "MCL 339.2512; Mich. Admin. Code R. 339.22313",
  },
  {
    id: "mi-19",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan broker deposits $5,000 of brokerage operating cash into the client trust account so the brokerage can pay office rent checks from the same checkbook. What statutory violation has occurred?",
    options: [
      "No violation as long as the broker keeps a spreadsheet tracking the $5,000",
      "Commingling, which is strictly prohibited under MCL 339.2512 (a broker may keep only a minimal amount of own funds—up to $2,000 under R. 339.22313—solely to cover bank service charges or keep the account open)",
      "Acceptable practice if the trust account is non-interest-bearing",
      "Permitted if all clients verbally consent",
    ],
    correctIndex: 1,
    explanation:
      "Mixing brokerage operating funds with client trust funds is illegal commingling under MCL 339.2512(k). Michigan Administrative Code R. 339.22313 allows a broker to maintain only a limited personal balance (not exceeding $2,000) strictly to cover bank charges or avoid minimum-balance fees—never for office operating expenses.",
    statuteRef: "MCL 339.2512(k); Mich. Admin. Code R. 339.22313",
  },
  {
    id: "mi-20",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan salesperson closes a difficult commercial lease, and the grateful landlord hands the salesperson a $1,500 bonus check made payable directly to the salesperson. Under MCL 339.2510, what MUST the salesperson do?",
    options: [
      "Deposit the check and report it on their personal 1099",
      "Refuse direct payment—a Michigan salesperson may ONLY accept real estate compensation from their employing broker",
      "Accept the check as long as they notify their broker within 7 days",
      "Accept the check because it is a bonus rather than a listed commission",
    ],
    correctIndex: 1,
    explanation:
      "MCL 339.2510 strictly prohibits a real estate salesperson from accepting a commission or valuable consideration for performing any licensed real estate act from anyone EXCEPT their employing real estate broker. Any bonus must be paid to the employing brokerage first.",
    statuteRef: "MCL 339.2510",
  },
  {
    id: "mi-21",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan salesperson posts an Instagram listing ad that displays their personal team logo, cell phone number, and property price, but omits the name of their employing brokerage. Under MCL 339.2512e, why is this ad non-compliant?",
    options: [
      "Social media ads are prohibited for salespersons in Michigan",
      "Every advertisement by a Michigan licensee MUST include the employing broker's licensed name (omitting it is an illegal 'blind ad')",
      "The ad must list the seller's full legal name",
      "The ad is compliant as long as the salesperson includes their MiPLUS license number",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 339.2512e and R. 339.22329, any real estate advertisement—print, sign, website, or social media—must affirmatively include the employing broker's name as licensed with LARA (plus telephone number or street address). Omitting the broker's name constitutes an illegal blind ad.",
    statuteRef: "MCL 339.2512e; R. 339.22329",
  },
  {
    id: "mi-22",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A licensed Michigan salesperson wants to buy a fixer-upper directly from a For Sale By Owner (FSBO) as a personal investment. Under MCL 339.2516, when MUST the salesperson disclose their licensed status?",
    options: [
      "At closing when the deed is signed",
      "In writing to the owner BEFORE the owner signs an offer or purchase agreement",
      "Only if the salesperson asks for a buyer-agent commission",
      "Disclosure is not required when buying as an individual investor",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 339.2516, a licensee buying or acquiring an interest in property directly or indirectly must make their true position and licensed status clearly known in writing to the owner BEFORE the owner signs any binding offer or agreement.",
    statuteRef: "MCL 339.2516",
  },
  {
    id: "mi-23",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A licensed Michigan associate broker decides to sell their own personal lake house without listing it on the MLS. Under MCL 339.2502b and R. 339.22329, what disclosure is REQUIRED?",
    options: [
      "No disclosure is needed because it is a personal residence",
      "Written disclosure of both ownership interest and licensed status before an offer is signed (and stating 'licensed real estate agent/broker' in any FSBO advertisement)",
      "Verbal disclosure to the buyer's lender only",
      "Written disclosure only if the buyer is unrepresented",
    ],
    correctIndex: 1,
    explanation:
      "When selling property in which a licensee holds an ownership interest, Michigan law requires written disclosure of the licensee's ownership interest and licensed status prior to signing an offer/purchase agreement, and any advertising of personally owned property must disclose that the owner is licensed.",
    statuteRef: "MCL 339.2502b; R. 339.22329",
  },
  {
    id: "mi-24",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan real estate broker opens a second physical office located 35 miles from the firm's main office. Under MCL 339.2505, what is required for this branch office?",
    options: [
      "Only a local city business permit—no additional LARA license is needed",
      "A branch office license from LARA, AND because it is more than 25 miles from the main office, it must be under the direct supervision of an associate broker",
      "A branch office license supervised by any salesperson with 2+ years of experience",
      "Michigan prohibits brokers from operating more than one office",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 339.2505(4), a broker who maintains more than one place of business must obtain a branch office license for each location. If a branch office is located more than 25 miles from the city limits of the main office, it MUST be under the direct supervision of an associate broker.",
    statuteRef: "MCL 339.2505(4)",
  },
  {
    id: "mi-25",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A past client refers their neighbor to a Michigan salesperson, resulting in a closed $400,000 sale. May the salesperson pay the unlicensed past client a $500 cash referral fee?",
    options: [
      "Yes, as long as the fee is under $600",
      "Yes, if the employing broker writes the check",
      "No—MCL 339.2512 strictly prohibits paying a commission, referral fee, or valuable consideration to an unlicensed person for licensed real estate activity",
      "Yes, if the past client signs a W-9",
    ],
    correctIndex: 2,
    explanation:
      "Under MCL 339.2512, sharing commissions or paying a referral fee to an unlicensed person for procuring a buyer or seller is a direct statutory violation—regardless of the dollar amount or whether the broker approves.",
    statuteRef: "MCL 339.2512(h)",
  },
  {
    id: "mi-26",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan listing agent receives a lowball written offer ($50,000 below asking price) that the agent knows the seller will reject. What is the agent legally required to do?",
    options: [
      "Discard the offer to save the seller time",
      "Promptly present the written offer to the seller (unless the seller has previously instructed in writing not to present offers below a stated threshold) and provide signed copies immediately upon execution",
      "Hold the offer for 5 days to see if a higher offer arrives",
      "Reject the offer verbally on the seller's behalf",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 339.2512 and R. 339.22307, a licensee must promptly deliver all written offers to the seller and deliver a copy of any signed instrument to the person signing it at the time of signature. Agents cannot unilaterally screen out low offers without the seller's written instruction.",
    statuteRef: "MCL 339.2512; Mich. Admin. Code R. 339.22307",
  },
  {
    id: "mi-27",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan homebuyer discovers after closing that a licensee misrepresented the property's zoning. Within what statutory timeframe MUST a formal complaint be filed with LARA under MCL 339.2512?",
    options: [
      "Within 6 months of closing",
      "Within 18 months after the alleged violation or completion of the transaction, whichever is later",
      "Within 5 years of discovery",
      "There is no filing deadline for LARA complaints",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 339.2512 (and MCL 339.501a / Occupational Code practice), a formal complaint against a real estate licensee must be filed within 18 months after the alleged violation or completion of the transaction, whichever is later.",
    statuteRef: "MCL 339.2512; Occupational Code Art. 5",
  },
  {
    id: "mi-28",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan consumer wins an uncollectible civil fraud judgment against a licensed real estate salesperson and asks to file a claim against the 'Michigan Real Estate Recovery Fund.' What is the correct answer?",
    options: [
      "They may recover up to $30,000 per transaction from the fund",
      "They may recover up to $50,000 per transaction from the fund",
      "Michigan does NOT maintain a state Real Estate Recovery Fund",
      "They must file with PSI Services within 90 days",
    ],
    correctIndex: 2,
    explanation:
      "Unlike states such as Florida, Texas, Ohio, or Arizona, Michigan has NO state Real Estate Recovery Fund. Injured consumers pursue civil remedies, broker errors-and-omissions insurance, or restitution ordered through LARA disciplinary proceedings under MCL 339.602.",
    statuteRef: "Michigan Occupational Code Art. 25 (No Recovery Fund)",
  },
  {
    id: "mi-29",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "A Michigan listing agent hires an unlicensed personal assistant. Which task below is the unlicensed assistant LEGALLY permitted to perform?",
    options: [
      "Host an open house alone and answer buyers' questions about financing and HOA rules",
      "Cold-call expired listings to solicit new listing agreements",
      "Prepare marketing flyers approved by the broker, schedule inspection appointments, and place lockboxes with owner permission",
      "Explain contract contingencies to a buyer before signing",
    ],
    correctIndex: 2,
    explanation:
      "Unlicensed assistants in Michigan may perform strictly clerical, administrative, and broker-approved marketing support (scheduling, assembling flyers, delivering documents). Hosting open houses to answer substantive questions, soliciting listings, or explaining contract terms all require an active Michigan real estate license.",
    statuteRef: "MCL 339.2501; MCL 339.2503",
  },
  {
    id: "mi-30",
    topic: "Statutory Requirements Governing Licensees",
    question:
      "All of the following are prohibited acts subject to LARA discipline under MCL 339.2512 EXCEPT:",
    options: [
      "Placing a 'For Sale' sign on a property without the owner's written authorization",
      "Failing to include a definite expiration date in an exclusive residential listing agreement",
      "Charging a flat-fee commission negotiated and agreed to in writing by the seller",
      "Acting as a dual agent without the informed written consent of both buyer and seller",
    ],
    correctIndex: 2,
    explanation:
      "Commission structures in Michigan—whether percentage, flat-fee, or tiered—are fully negotiable between broker and client and completely legal when agreed to in writing. Unauthorized yard signs, open-ended listings without a definite expiration date, and undisclosed dual agency are all statutory violations under MCL 339.2512.",
    statuteRef: "MCL 339.2512",
  },

  // =========================================================================
  // DOMAIN 3: Licensing Requirements (7 Qs — 5/35 official, 14.3%)
  // =========================================================================
  {
    id: "mi-31",
    topic: "Licensing Requirements",
    question:
      "How many total hours of LARA-approved pre-licensing education must a Michigan real estate salesperson applicant complete before taking the PSI exam, and what mandatory topic is included?",
    options: [
      "40 hours total, including at least 4 hours of civil rights law and equal opportunity in housing",
      "60 hours total, including 10 hours of Michigan contract drafting",
      "75 hours total, including 15 hours of interactive broker role-play",
      "90 hours total, with no mandatory fair housing sub-requirement",
    ],
    correctIndex: 0,
    explanation:
      "Under MCL 339.2504, Michigan salesperson applicants must complete 40 clock hours of LARA-approved pre-licensing education, which MUST include at least 4 hours of instruction in civil rights law and equal opportunity in housing.",
    statuteRef: "MCL 339.2504",
  },
  {
    id: "mi-32",
    topic: "Licensing Requirements",
    question:
      "Which statement accurately describes Michigan's background check and fingerprinting requirement for first-time real estate salesperson applicants?",
    options: [
      "Every applicant must complete Live Scan FBI fingerprinting BEFORE booking the PSI exam",
      "Michigan does NOT require mandatory upfront fingerprinting before testing; applicants self-disclose moral character on MiPLUS, and Live Scan is only required if triggered by review (an optional $45 pre-determination is available)",
      "Only out-of-state applicants require fingerprinting",
      "Background checks are conducted by PSI at the test center",
    ],
    correctIndex: 1,
    explanation:
      "Unlike states that mandate upfront fingerprinting for every candidate, Michigan uses MiPLUS good-moral-character self-disclosure. Live Scan fingerprinting is only required if a disclosure triggers review, and applicants with past offenses may optionally request a $45 Good Moral Character pre-determination from LARA.",
    statuteRef: "LARA Licensing Guide; MCL 339.2505",
  },
  {
    id: "mi-33",
    topic: "Licensing Requirements",
    question:
      "A licensed real estate salesperson from Ohio moves to Detroit and asks LARA to grant a Michigan salesperson license via interstate reciprocity without taking the Michigan exam. What will LARA decide?",
    options: [
      "Approved automatically because Ohio borders Michigan",
      "Approved after paying a $150 reciprocity fee",
      "Denied—Michigan has NO interstate real estate license reciprocity; out-of-state applicants must satisfy Michigan's licensing and examination requirements",
      "Approved only for commercial transactions",
    ],
    correctIndex: 2,
    explanation:
      "Michigan does NOT have real estate license reciprocity with any other state. Out-of-state licensees must apply through MiPLUS and meet Michigan's LARA education and PSI examination requirements.",
    statuteRef: "LARA Real Estate Licensing Guide (No Reciprocity)",
  },
  {
    id: "mi-34",
    topic: "Licensing Requirements",
    question:
      "How long do a Michigan candidate's MiPLUS application payment ($88), PSI exam eligibility, and passing PSI exam score each remain valid, and how many exam retakes are allowed?",
    options: [
      "6 months validity; maximum 3 retakes per year",
      "1 year validity each; unlimited retakes ($79 per PSI attempt) with no mandatory waiting period",
      "2 years validity; maximum 4 attempts before retaking the 40-hour course",
      "90 days validity; 30-day waiting period after each failure",
    ],
    correctIndex: 1,
    explanation:
      "Under LARA and PSI Michigan rules (MCL 339.2505), your MiPLUS application payment ($88, covering the 3-year license), PSI exam eligibility, and passing exam score are each valid for 1 year. Michigan imposes no retake limit and no waiting period—you simply pay $79 to PSI for each attempt.",
    statuteRef: "MCL 339.2505; LARA / PSI Bulletin",
  },
  {
    id: "mi-35",
    topic: "Licensing Requirements",
    question:
      "A candidate receives a 'PASS' score report at the PSI testing center in Lansing on Tuesday morning. Can they begin showing homes and signing listing agreements that afternoon?",
    options: [
      "Yes, the PSI PASS printout serves as a 30-day temporary license",
      "No—the candidate cannot practice until an employing Michigan broker approves/sponsors them in MiPLUS and LARA issues an active license",
      "Yes, as long as they only work with buyers and not sellers",
      "Yes, provided they email their PASS sheet to the local MLS",
    ],
    correctIndex: 1,
    explanation:
      "Passing the PSI exam does NOT confer authority to practice real estate. Under MCL 339.2505 and MiPLUS procedures, an employing broker must electronically approve sponsorship in MiPLUS and LARA must issue the active salesperson license before the candidate performs any licensed activity.",
    statuteRef: "MCL 339.2505; MiPLUS Licensing Workflow",
  },
  {
    id: "mi-36",
    topic: "Licensing Requirements",
    question:
      "Under Michigan's updated 3-year continuing education (CE) law (2023 PA 246 / MCL 339.2504a, eff. Feb 13, 2024; LARA General Rules eff. June 4, 2025), how many total CE hours are required per 3-year renewal cycle, and how long must licensees retain completion records?",
    options: [
      "12 hours total (2 hours legal/year); LARA stores all CE records automatically",
      "18 hours total: at least 2 hours of legal education AND at least 1 hour of fair housing per license year (plus 9 elective hours); licensees must retain proof for 4 years",
      "24 hours total, all taken in the final year of the cycle; retain proof for 2 years",
      "30 hours total including 10 hours of appraisal; retain proof for 5 years",
    ],
    correctIndex: 1,
    explanation:
      "Under 2023 PA 246 (MCL 339.2504a, effective Feb 13, 2024) and LARA's updated General Rules (effective June 4, 2025), Michigan's 3-year renewal cycle ($78 renewal fee) requires 18 hours of CE: at least 2 hours of legal updates AND at least 1 hour of fair housing every license year (9 mandatory hours over 3 years) plus 9 elective hours. Because LARA does not store individual CE certificates, licensees must keep proof for 4 years.",
    statuteRef: "MCL 339.2504a (2023 PA 246; LARA Rules eff. 2025-06-04)",
  },
  {
    id: "mi-37",
    topic: "Licensing Requirements",
    question:
      "Under MCL 339.2503, all of the following individuals are EXEMPT from holding a Michigan real estate license EXCEPT:",
    options: [
      "An individual owner selling their own personal home without an agent",
      "A court-appointed receiver or estate executor selling real estate under court order",
      "An unlicensed neighbor who negotiates the sale of a friend's cottage in exchange for a $1,000 'thank-you' fee",
      "A person acting under a valid, recorded power of attorney for a single transaction",
    ],
    correctIndex: 2,
    explanation:
      "MCL 339.2503 exempts owners selling their own property, court-appointed fiduciaries/executors, and attorneys-in-fact acting under a power of attorney. Anyone who negotiates or assists in selling ANOTHER person's real estate for a fee or valuable consideration—even a $1,000 'thank-you' fee—requires a Michigan real estate license.",
    statuteRef: "MCL 339.2503",
  },

  // =========================================================================
  // DOMAIN 4: Contractual Relationships (7 Qs — 5/35 official, 14.3%)
  // =========================================================================
  {
    id: "mi-38",
    topic: "Contractual Relationships",
    question:
      "A prospective Michigan buyer signs the statutory 'Disclosure Regarding Real Estate Agency Relationships' form at an open house. Has the buyer entered into a binding buyer-agency contract with the brokerage?",
    options: [
      "Yes, signing the Agency Disclosure form creates a 90-day exclusive agency",
      "No—under MCL 339.2517, the Agency Disclosure form is purely informational; an agency relationship is created ONLY by a separate written Service Provision Agreement (SPA)",
      "Yes, if the buyer also gives their email address",
      "Yes, unless the buyer checks 'Transaction Coordinator'",
    ],
    correctIndex: 1,
    explanation:
      "MCL 339.2517 explicitly states that the Agency Disclosure form is NOT a contract. In Michigan, an agency relationship between a brokerage and a client can only be established by a written Service Provision Agreement (such as a listing agreement or buyer agency agreement).",
    statuteRef: "MCL 339.2517",
  },
  {
    id: "mi-39",
    topic: "Contractual Relationships",
    question:
      "Under MCL 339.2517, WHEN must a Michigan real estate licensee provide the written Disclosure Regarding Real Estate Agency Relationships to a prospective buyer or seller?",
    options: [
      "At the closing table before signing the settlement statement",
      "Before the potential buyer or seller discloses any confidential information to the licensee",
      "Within 2 banking days after a purchase offer is accepted",
      "Only after the buyer submits a mortgage pre-approval letter",
    ],
    correctIndex: 1,
    explanation:
      "MCL 339.2517(1) mandates that a licensee disclose in writing the types of agency relationships available BEFORE a potential buyer or seller shares confidential information (such as maximum price, urgency to move, or financial motivation).",
    statuteRef: "MCL 339.2517(1)",
  },
  {
    id: "mi-40",
    topic: "Contractual Relationships",
    question:
      "A Michigan licensee wants to act as a Disclosed Consensual Dual Agent representing both the seller and the buyer in the same transaction. What is legally REQUIRED under MCL 339.2517?",
    options: [
      "Verbal agreement from the seller only",
      "Informed, written consent of BOTH the buyer and the seller, with strict limits barring disclosure of either party's confidential price or motivation terms without written permission",
      "Approval from LARA prior to submitting the offer",
      "Dual agency is completely illegal in Michigan under all circumstances",
    ],
    correctIndex: 1,
    explanation:
      "Michigan permits Disclosed Consensual Dual Agency ONLY with the knowledge and written consent of BOTH buyer and seller (MCL 339.2517). A dual agent owes limited confidentiality and may NOT reveal that the buyer will pay more or the seller will accept less without express written authorization.",
    statuteRef: "MCL 339.2517",
  },
  {
    id: "mi-41",
    topic: "Contractual Relationships",
    question:
      "In a Michigan brokerage practicing Designated Agency (MCL 339.2517), Salesperson A is designated in writing to represent the seller and Salesperson B (at the same brokerage) is designated in writing to represent the buyer. Who, if anyone, becomes a dual agent?",
    options: [
      "Both Salesperson A and Salesperson B automatically become dual agents",
      "Neither Salesperson A nor Salesperson B is a dual agent; only the supervising/managing broker who oversees both designated agents is a dual agent",
      "Designated agency is prohibited in Michigan",
      "Salesperson B becomes a subagent of the seller",
    ],
    correctIndex: 1,
    explanation:
      "Under Michigan's Designated Agency statute (MCL 339.2517), when a broker designates different affiliated licensees within the same firm to represent the seller and buyer separately, each designated agent represents ONLY their assigned client. Only the supervising broker (and any supervisory licensee overseeing both sides) acts as a dual agent.",
    statuteRef: "MCL 339.2517",
  },
  {
    id: "mi-42",
    topic: "Contractual Relationships",
    question:
      "What is the legal role of a Transaction Coordinator in a Michigan real estate transaction under MCL 339.2517?",
    options: [
      "An agent who owes full fiduciary loyalty and advocacy to both buyer and seller",
      "A licensee who is NOT acting as an agent for either the buyer or the seller, providing neutral transaction-processing services without fiduciary advocacy",
      "An unlicensed closing clerk employed by the county register of deeds",
      "A buyer's agent whose commission is paid by the seller",
    ],
    correctIndex: 1,
    explanation:
      "Under MCL 339.2517, a Transaction Coordinator is a licensee who assists one or both parties with paperwork and transaction logistics WITHOUT acting as an agent for either party. Because there is no agency relationship, neither party receives fiduciary advocacy or confidentiality.",
    statuteRef: "MCL 339.2517",
  },
  {
    id: "mi-43",
    topic: "Contractual Relationships",
    question:
      "A Michigan listing agreement states: 'This listing shall continue for 90 days and automatically renew for additional 90-day periods until the property sells.' Why does this clause violate Michigan law?",
    options: [
      "Michigan limits all listing agreements to 60 days maximum",
      "Under MCL 339.2512, an exclusive service provision agreement must contain a definite expiration date and cannot rely on open-ended automatic renewal",
      "Only commercial listings may last 90 days",
      "Listing agreements cannot be signed electronically in Michigan",
    ],
    correctIndex: 1,
    explanation:
      "MCL 339.2512 requires every exclusive listing/service provision agreement to state a definite termination date—open-ended automatic renewal clauses violate Michigan licensing law.",
    statuteRef: "MCL 339.2512; R. 339.22305",
  },
  {
    id: "mi-44",
    topic: "Contractual Relationships",
    question:
      "Combining Michigan agency law (MCL 339.2517) with the August 2024 NAR settlement practice changes, what must a REALTOR®-affiliated Michigan buyer's agent have in place before touring a listed home with a prospective buyer?",
    options: [
      "Only a verbal understanding that the seller will pay 3% commission",
      "A signed written buyer representation/touring agreement specifying agent compensation before touring the home (and a written Service Provision Agreement to create Michigan agency)",
      "A non-refundable $1,000 retainer paid directly to the salesperson",
      "Written approval from the listing broker's MLS",
    ],
    correctIndex: 1,
    explanation:
      "Michigan law (MCL 339.2517) already requires a written Service Provision Agreement to establish an agency relationship, and the August 2024 NAR settlement further mandates that REALTOR®-affiliated agents sign a written buyer agreement stating specific, objective compensation before touring homes.",
    statuteRef: "MCL 339.2517; 2024 NAR Settlement Rules",
  },

  // =========================================================================
  // DOMAIN 5: Duties & Powers of the Department & Real Estate Board (4 Qs — 3/35, 8.6%)
  // =========================================================================
  {
    id: "mi-45",
    topic: "Duties & Powers of the Department & Real Estate Board",
    question:
      "How are regulatory responsibilities divided between LARA (the Department) and the Michigan Board of Real Estate Brokers and Salespersons?",
    options: [
      "The Board issues licenses and collects fees, while LARA writes local MLS rules",
      "LARA handles licensing administration, investigations, and enforcement, while the Board advises on administrative rules, licensing standards, and disciplinary penalties",
      "PSI Services LLC holds disciplinary authority to revoke Michigan licenses",
      "The Board sets statewide minimum brokerage commission rates",
    ],
    correctIndex: 1,
    explanation:
      "Under the Michigan Occupational Code (PA 299 of 1980), LARA (Bureau of Professional Licensing) administers licenses, processes MiPLUS applications, and investigates complaints, while the Board of Real Estate Brokers and Salespersons promulgates/advises on rules, interprets licensure requirements, and assesses penalties after hearings. Neither sets commission rates.",
    statuteRef: "MCL 339.201+; MCL 339.2502",
  },
  {
    id: "mi-46",
    topic: "Duties & Powers of the Department & Real Estate Board",
    question:
      "Under MCL 339.602, what is the MAXIMUM administrative fine LARA may assess against a Michigan real estate licensee for a statutory violation, and which penalty is OUTSIDE LARA's administrative authority?",
    options: [
      "Up to $10,000 administrative fine (plus suspension, revocation, censure, probation, or restitution); LARA CANNOT impose criminal imprisonment—only a court can",
      "Up to $2,500 administrative fine; LARA cannot suspend a license",
      "Up to $50,000 administrative fine; LARA can sentence repeat violators to 90 days in county jail",
      "Up to $1,000 administrative fine; LARA cannot order restitution",
    ],
    correctIndex: 0,
    explanation:
      "Under MCL 339.602(e), LARA may assess an administrative fine of up to $10,000, along with license limitation, suspension, revocation, denial, censure, probation, or restitution. Criminal penalties (such as jail time for unlicensed practice) can only be imposed by a court of law—not by LARA or the Real Estate Board.",
    statuteRef: "MCL 339.602(e)",
  },
  {
    id: "mi-47",
    topic: "Duties & Powers of the Department & Real Estate Board",
    question:
      "After LARA investigates a consumer complaint and issues a formal complaint against a Michigan broker, what procedural right does the broker have before LARA can revoke their license?",
    options: [
      "None—LARA revokes the license immediately upon receiving any consumer complaint",
      "The right to written notice, an opportunity for a compliance conference or settlement, and a formal administrative hearing before an administrative law judge",
      "Only the right to retake the PSI exam within 30 days",
      "The broker must appeal directly to the Michigan Supreme Court first",
    ],
    correctIndex: 1,
    explanation:
      "Under Article 5 of the Michigan Occupational Code (MCL 339.508–339.514), a respondent licensee is entitled to due process: written notice of the formal complaint, an opportunity to demonstrate compliance at a compliance conference, and a formal administrative hearing before final disciplinary action such as revocation.",
    statuteRef: "MCL 339.508–339.514 (Occupational Code Art. 5)",
  },
  {
    id: "mi-48",
    topic: "Duties & Powers of the Department & Real Estate Board",
    question:
      "How does PSI Services LLC score the 115-question Michigan Real Estate Salesperson exam (80 National + 35 Michigan State), and what diagnostic information appears on the score report?",
    options: [
      "Separate passing scores are required on each half; passing candidates receive their exact numeric score",
      "It is graded as ONE combined 115-question exam requiring 70% overall (80 correct out of 115); passing candidates receive 'PASS' only, while failing candidates receive a domain-by-domain diagnostic breakdown",
      "Candidates need 75% (87/115) to pass; both pass and fail reports show exact question-by-question answers",
      "Only the 35 Michigan state questions are graded; the 80 national questions are experimental",
    ],
    correctIndex: 1,
    explanation:
      "PSI grades the Michigan Salesperson exam as a single combined 115-question test (80 National + 35 State, plus 1–10 unscored pretest items) with a 70% passing cutoff (80/115). Passing candidates see 'PASS' only (no numeric score), while failing candidates receive a topic breakdown to guide their $79 retake.",
    statuteRef: "MI LARA / PSI Candidate Information Bulletin",
  },
];

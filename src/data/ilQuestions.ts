import type { QuizQuestion } from "./stateQuestions";

// 48 Original Illinois State-Law Real Estate Questions
// Aligned to IDFPR / PSI Illinois Real Estate Broker Examination Content Outline (June 24, 2026, 40 scored state items)
// Covers all 4 official Illinois State content domains:
//   I.   Illinois Real Estate License Act (19 Qs — 40% official weight, 16/40)
//   II.  Additional Illinois Laws (12 Qs — 25% official weight, 10/40)
//   III. Disclosures & Agency (12 Qs — 25% official weight, 10/40)
//   IV.  Licensing Requirements (5 Qs — 10% official weight, 4/40)
export const IL_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN I: Illinois Real Estate License Act (19 Qs — 40% weight)
  // =========================================================================
  {
    id: "il-1",
    topic: "Illinois Real Estate License Act",
    question:
      "An Illinois sponsoring broker receives a buyer's $10,000 earnest money check on Tuesday afternoon after both parties sign and accept a residential purchase contract. Under 68 Ill. Adm. Code 1450.750, by when must the sponsoring broker deposit the funds into the escrow account?",
    options: [
      "No later than the next business day following the transaction (Wednesday, if banks are open)",
      "Within 3 business days after contract acceptance",
      "Within 5 calendar days of receiving the check",
      "At closing when title transfers to the buyer",
    ],
    correctIndex: 0,
    explanation:
      "Under 68 Ill. Adm. Code 1450.750 (Special Accounts), all escrow moneys accepted by a sponsoring broker must be deposited in the sponsoring broker's escrow account no later than the next business day following the transaction (accepted contract or lease) or after receipt of the funds per contract terms.",
    statuteRef: "68 Ill. Adm. Code 1450.750",
  },
  {
    id: "il-2",
    topic: "Illinois Real Estate License Act",
    question:
      "A buyer submits an earnest money check on Friday before a Monday federal bank holiday, and the contract is accepted on Friday evening. When is the latest the Illinois sponsoring broker may deposit the check into the escrow account?",
    options: [
      "Saturday morning via ATM deposit",
      "Tuesday—the next business day the depository bank is open",
      "Wednesday—two business days after the holiday",
      "Within 5 business days of the holiday",
    ],
    correctIndex: 1,
    explanation:
      "Under 68 Ill. Adm. Code 1450.750, when funds are received on a day prior to a bank holiday or weekend when the depository is closed, the sponsoring broker must deposit them on the next business day the depository is open (Tuesday).",
    statuteRef: "68 Ill. Adm. Code 1450.750",
  },
  {
    id: "il-3",
    topic: "Illinois Real Estate License Act",
    question:
      "An Illinois broker receives a $5,000 earnest money check and deposits it into the brokerage's general operating account to cover office payroll temporarily, planning to transfer it to escrow two days later. What violation has occurred under 225 ILCS 454/20-20?",
    options: [
      "Puffing",
      "Steering",
      "Commingling (and potential conversion) of escrow funds",
      "Lawful short-term liquidity management",
    ],
    correctIndex: 2,
    explanation:
      "Mixing client escrow money with a brokerage's general operating funds is commingling, and using client funds for office payroll is conversion—both are serious disciplinary violations under 225 ILCS 454/20-20 and 68 Ill. Adm. Code 1450.750.",
    statuteRef: "225 ILCS 454/20-20; 68 Ill. Adm. Code 1450.750",
  },
  {
    id: "il-4",
    topic: "Illinois Real Estate License Act",
    question:
      "Under the landmark Illinois Supreme Court decision Chicago Bar Association v. Quinlan & Tyson, Inc., what is an Illinois real estate broker permitted to do when preparing a residential real estate purchase contract?",
    options: [
      "Draft custom legal addenda and advise parties on the legal effect of title exceptions",
      "Prepare deeds, mortgages, and affidavits of title for a nominal fee",
      "Modify standard legal clauses in a contract after both parties sign",
      "Fill in factual and business blanks on a customary printed offer-to-purchase form without drafting legal provisions or charging a separate legal fee",
    ],
    correctIndex: 3,
    explanation:
      "In Chicago Bar Association v. Quinlan & Tyson, Inc. (1966), the Illinois Supreme Court held that real estate brokers may fill in factual and business details on customary preliminary earnest money/offer forms, but drafting legal instruments (deeds, mortgages, title opinions) or custom legal clauses constitutes the unauthorized practice of law.",
    statuteRef: "Chicago Bar Ass'n v. Quinlan & Tyson, Inc. (Ill. 1966)",
  },
  {
    id: "il-5",
    topic: "Illinois Real Estate License Act",
    question:
      "Under 225 ILCS 454/15-75, an exclusive brokerage agreement in Illinois must require the sponsoring broker to provide 'minimum services' to the client. Which of the following is one of the statutory minimum services?",
    options: [
      "Accepting delivery of and presenting to the client all offers and counteroffers to buy, sell, or lease the client's property",
      "Guaranteeing a minimum sale price within 90 days of listing",
      "Paying for the seller's home inspection and title insurance policy",
      "Representing the client in circuit court if the buyer defaults",
    ],
    correctIndex: 0,
    explanation:
      "Under 225 ILCS 454/15-75 (Exclusive brokerage agreements; minimum services), an exclusive brokerage agreement must include three minimum services: (1) accepting delivery of and presenting offers and counteroffers, (2) assisting the client in developing, communicating, negotiating, and presenting offers/counteroffers/notices, and (3) answering the client's questions relating to offers, counteroffers, notices, and contingencies.",
    statuteRef: "225 ILCS 454/15-75",
  },
  {
    id: "il-6",
    topic: "Illinois Real Estate License Act",
    question:
      "An Illinois broker enters into a written exclusive right-to-sell listing agreement with a homeowner. Which clause is strictly prohibited in an Illinois brokerage agreement under 225 ILCS 454/10-25?",
    options: [
      "A specific calendar expiration date",
      "An automatic renewal clause extending the listing indefinitely without a definite termination date",
      "A negotiated percentage commission rate",
      "Authorization to place the listing on the local MLS",
    ],
    correctIndex: 1,
    explanation:
      "Under 225 ILCS 454/10-25, every exclusive brokerage agreement must specify a definite expiration date and cannot contain an automatic renewal or extension clause.",
    statuteRef: "225 ILCS 454/10-25",
  },
  {
    id: "il-7",
    topic: "Illinois Real Estate License Act",
    question:
      "A sponsored Illinois broker closes a residential sale and asks the buyer's title company at the closing table to write the commission check directly to the broker individually rather than to the sponsoring broker. Is this allowed under 225 ILCS 454/10-5?",
    options: [
      "Yes, if the broker has been licensed for at least two years",
      "Yes, provided the managing broker verbally approves over the phone",
      "No—a sponsored licensee may only receive real estate compensation through their sponsoring broker (except through a permitted business entity paid by the sponsoring broker)",
      "Yes, as long as the broker reports the income on a 1099 form",
    ],
    correctIndex: 2,
    explanation:
      "Under 225 ILCS 454/10-5 and 10-20, no sponsored licensee may accept compensation directly from any person other than their sponsoring broker for licensed real estate activities.",
    statuteRef: "225 ILCS 454/10-5; 225 ILCS 454/10-20",
  },
  {
    id: "il-8",
    topic: "Illinois Real Estate License Act",
    question:
      "An Illinois broker forms a real estate team within their sponsoring brokerage and designs yard signs and social media ads. Under 225 ILCS 454/10-30 and 68 Ill. Adm. Code 1450.715, what is required regarding the sponsoring broker's business name in advertising?",
    options: [
      "The team name alone is sufficient on social media posts under 280 characters",
      "The team name may be larger than the sponsoring broker's name as long as the word 'Team' is omitted",
      "The sponsoring broker's name is only required on print flyers, not websites",
      "The sponsoring broker's business name must appear in all advertising, and the team name must not be deceptive or imply the team is an independent brokerage (e.g., cannot use 'Realty' or 'Brokerage' as a team name)",
    ],
    correctIndex: 3,
    explanation:
      "Under 225 ILCS 454/10-30 and 68 Ill. Adm. Code 1450.715, all advertising by a sponsored licensee or team must include the sponsoring broker's business name (registered with IDFPR), and team names cannot be misleading or use terms such as 'Company,' 'Realty,' 'Real Estate,' 'Agency,' 'Associates,' or 'Brokerage' that imply an independent brokerage entity.",
    statuteRef: "225 ILCS 454/10-30; 68 Ill. Adm. Code 1450.715",
  },
  {
    id: "il-9",
    topic: "Illinois Real Estate License Act",
    question:
      "An Illinois broker places a newspaper and online ad reading '3-bed bungalow, great schools, call Mike at 312-555-0199' without listing the sponsoring broker's name. What type of prohibited advertising is this?",
    options: [
      "A blind ad, which is prohibited under 225 ILCS 454/10-30",
      "A legal teaser ad allowed for single-family listings",
      "A compliant classified ad because a phone number is provided",
      "An exempt 'For Sale by Owner' notice",
    ],
    correctIndex: 0,
    explanation:
      "Advertising real estate without disclosing the sponsoring broker's business name (or, if selling one's own property, without disclosing licensed status) is an unlawful 'blind ad' under 225 ILCS 454/10-30.",
    statuteRef: "225 ILCS 454/10-30",
  },
  {
    id: "il-10",
    topic: "Illinois Real Estate License Act",
    question:
      "An Illinois broker hires an unlicensed personal assistant to help manage daily office workflow. Which of the following tasks is the unlicensed assistant LEGALLY permitted to perform under 68 Ill. Adm. Code 1450.740?",
    options: [
      "Host an open house alone and answer buyer questions about property pricing and financing",
      "Schedule appointments, assemble closing documents, and place signs on properties under the broker's direction",
      "Negotiate a minor repair credit with the buyer's agent over email",
      "Conduct a Comparative Market Analysis (CMA) and present it to a prospective seller",
    ],
    correctIndex: 1,
    explanation:
      "Under 68 Ill. Adm. Code 1450.740, unlicensed assistants may perform clerical and administrative tasks (scheduling, assembling documents, placing signs, delivering paperwork), but may NOT host open houses to solicit/negotiate, answer substantive questions about terms/price/financing, or prepare/present CMAs or BPOs.",
    statuteRef: "68 Ill. Adm. Code 1450.740",
  },
  {
    id: "il-11",
    topic: "Illinois Real Estate License Act",
    question:
      "A seller asks an Illinois broker to prepare a Broker Price Opinion (BPO) for a residential property. Under 225 ILCS 454/10-45, when is an Illinois real estate broker legally permitted to prepare a BPO or CMA for a fee?",
    options: [
      "Never—only certified appraisers may prepare BPOs for a fee in Illinois",
      "Only for commercial properties valued over $1,000,000",
      "When prepared in accordance with 225 ILCS 454/10-45 (including written disclosures that it is NOT an appraisal under the Real Estate Appraiser Licensing Act and is not used as the primary basis for a federally related mortgage loan origination)",
      "Only if the broker is also a licensed Illinois attorney",
    ],
    correctIndex: 2,
    explanation:
      "Under 225 ILCS 454/10-45, Illinois licensees may prepare a BPO or CMA for a fee or in connection with a listing/purchase, provided it includes required written elements and a clear disclaimer that it is not an appraisal prepared by a licensed appraiser and may not be used as the primary basis to determine value for originating a residential mortgage loan.",
    statuteRef: "225 ILCS 454/10-45",
  },
  {
    id: "il-12",
    topic: "Illinois Real Estate License Act",
    question:
      "A homeowner tells an Illinois broker that a previous tenant died of natural causes inside the bedroom two years ago and asks whether this must be disclosed to buyers. Under 225 ILCS 454/15-20 (Stigmatized Property), how does Illinois law treat this fact?",
    options: [
      "The broker must disclose the death in bold print on the MLS sheet",
      "The broker must disclose the death only if it occurred within the past 5 years",
      "The broker must hire an attorney to draft a mandatory death disclosure addendum",
      "No cause of action arises against a licensee for failing to disclose that an occupant had HIV/AIDS or that the property was the site of a homicide, suicide, or other felony/death—a licensee has no affirmative duty to disclose stigmatizing events",
    ],
    correctIndex: 3,
    explanation:
      "Under 225 ILCS 454/15-20, Illinois law shields licensees from liability for failing to disclose psychological stigmas (such as an occupant having HIV/AIDS or the property being the site of an act or occurrence that had no effect on the physical structure or environment). However, a licensee must never lie if directly asked about material physical facts.",
    statuteRef: "225 ILCS 454/15-20",
  },
  {
    id: "il-13",
    topic: "Illinois Real Estate License Act",
    question:
      "An Illinois broker learns that a homeowner already has an active exclusive right-to-sell listing agreement with another brokerage. The broker calls the seller and urges them to cancel that listing and sign with the broker instead at a lower commission. What violation is this under 225 ILCS 454/20-20?",
    options: [
      "Unlawful inducement to break an existing exclusive brokerage contract (interference with contract)",
      "Permissible competitive marketing under antitrust rules",
      "Lawful prospecting if the seller's listing has less than 60 days remaining",
      "Valid comparative price advertising",
    ],
    correctIndex: 0,
    explanation:
      "Under 225 ILCS 454/20-20(a)(18), inducing any party to a contract of sale or lease, or an exclusive brokerage agreement, to break the contract for the purpose of substituting a new contract with another principal or licensee is grounds for IDFPR discipline.",
    statuteRef: "225 ILCS 454/20-20(a)(18)",
  },
  {
    id: "il-14",
    topic: "Illinois Real Estate License Act",
    question:
      "An Illinois broker wants to thank an unlicensed neighbor who referred a homebuyer by giving the neighbor a $500 Visa gift card after closing. Under 225 ILCS 454/10-15, is this permitted?",
    options: [
      "Yes, as long as the gift card is under $1,000",
      "No—a licensee may not pay any fee, commission, gift card, or other valuable consideration to an unlicensed person for performing licensed real estate activities or referrals",
      "Yes, if the sponsoring broker signs off on the payment",
      "Yes, if the neighbor is a past client of the brokerage",
    ],
    correctIndex: 1,
    explanation:
      "Under 225 ILCS 454/10-15, paying any compensation or valuable consideration (including cash, gift cards, or referral fees) to an unlicensed person for referring a client or performing licensed real estate acts is illegal. (A broker may give a closing gift directly to a party to the transaction—buyer or seller—subject to proper disclosure, not a referral fee to an unlicensed third party.)",
    statuteRef: "225 ILCS 454/10-15",
  },
  {
    id: "il-15",
    topic: "Illinois Real Estate License Act",
    question:
      "A sponsoring broker in Illinois receives a written earnest money dispute between a buyer and seller after a contract falls through, with no written release signed by both parties. Under 68 Ill. Adm. Code 1450.750, what must the sponsoring broker do?",
    options: [
      "Immediately refund the earnest money to the buyer within 24 hours",
      "Split the earnest money 50/50 between the buyer and seller to close the file",
      "Hold the disputed funds in the escrow account until receiving written direction signed by all parties, an order from a court of competent jurisdiction, or disbursing strictly as authorized by written contract terms",
      "Keep the earnest money as liquidated damages for the brokerage's lost commission",
    ],
    correctIndex: 2,
    explanation:
      "Under 68 Ill. Adm. Code 1450.750, when a dispute arises over earnest money, the sponsoring broker must retain the funds in the escrow account until receiving written mutual release from all parties, a court order, or following explicit written disbursement procedures authorized in the contract.",
    statuteRef: "68 Ill. Adm. Code 1450.750",
  },
  {
    id: "il-16",
    topic: "Illinois Real Estate License Act",
    question:
      "How long must an Illinois sponsoring broker retain copies of escrow records, transaction files, agency disclosures, and brokerage agreements under 68 Ill. Adm. Code 1450.755?",
    options: [
      "1 year from the date of closing",
      "2 years from the date of listing",
      "3 years from the date of contract signing",
      "5 years (with records for the past 2 years readily available in the office or electronically for immediate IDFPR inspection)",
    ],
    correctIndex: 3,
    explanation:
      "Under 68 Ill. Adm. Code 1450.755, sponsoring brokers must retain escrow and transaction records for 5 years, ensuring the most recent 2 years of records are immediately accessible at the office or via approved electronic storage for IDFPR audit.",
    statuteRef: "68 Ill. Adm. Code 1450.755",
  },
  {
    id: "il-17",
    topic: "Illinois Real Estate License Act",
    question:
      "When a real estate brokerage holds an escrow account in Illinois, how often must the sponsoring broker reconcile the escrow account (journal, ledger, and bank statement) under 68 Ill. Adm. Code 1450.750?",
    options: [
      "Monthly (within 10 days after receipt of the monthly bank statement)",
      "Quarterly",
      "Every 6 months",
      "Annually before April 30",
    ],
    correctIndex: 0,
    explanation:
      "Under 68 Ill. Adm. Code 1450.750(i), a sponsoring broker must perform a monthly three-way reconciliation of the escrow bank statement, escrow journal, and individual client ledger cards within 10 days after receiving the monthly bank statement.",
    statuteRef: "68 Ill. Adm. Code 1450.750(i)",
  },
  {
    id: "il-18",
    topic: "Illinois Real Estate License Act",
    question:
      "If the Illinois Real Estate Recovery Fund pays out a court-ordered judgment to an aggrieved consumer because of a licensee's fraud or embezzlement under 225 ILCS 454/25-10, what happens to that licensee's Illinois real estate license?",
    options: [
      "The licensee receives a 30-day administrative warning and may continue practicing",
      "The licensee's license is automatically terminated upon payment from the Fund and cannot be reinstated until the licensee repays the Fund in full plus statutory interest",
      "The licensee must complete 12 extra hours of ethics CE within 60 days",
      "Only the sponsoring broker's license is suspended; the individual broker keeps practicing",
    ],
    correctIndex: 1,
    explanation:
      "Under 225 ILCS 454/25-10 and 25-15, upon payment of any amount from the Real Estate Recovery Fund on behalf of a licensee, the licensee's license is automatically terminated, and the individual is ineligible to obtain or reinstate a license until repaying the full amount plus statutory interest.",
    statuteRef: "225 ILCS 454/25-10; 225 ILCS 454/25-15",
  },
  {
    id: "il-19",
    topic: "Illinois Real Estate License Act",
    question:
      "Under 225 ILCS 454/10-27, when an Illinois licensee delivers a copy of any signed purchase contract, lease, or brokerage agreement, to whom and when must copies be provided?",
    options: [
      "Only to the sponsoring broker within 10 business days",
      "Only to the party who requests a copy in writing",
      "To each person signing the document at the time of signature (or promptly upon execution/acceptance)",
      "Only at the closing table through the title company",
    ],
    correctIndex: 2,
    explanation:
      "Under 225 ILCS 454/10-27 and 68 Ill. Adm. Code 1450.755, a licensee must give a copy of any signed brokerage agreement, offer, contract, or lease to every person signing it at the time of signature (and promptly deliver copies of accepted documents to all parties and the sponsoring broker).",
    statuteRef: "225 ILCS 454/10-27; 68 Ill. Adm. Code 1450.755",
  },

  // =========================================================================
  // DOMAIN II: Additional Illinois Laws (12 Qs — 25% weight)
  // =========================================================================
  {
    id: "il-20",
    topic: "Additional Illinois Laws",
    question:
      "A residential property in Illinois sells for $420,000. Using ONLY the Illinois State real estate transfer tax rate under 35 ILCS 200/31-10 ($0.50 per $500 of value), how much is the Illinois STATE transfer tax?",
    options: ["$210", "$315", "$630", "$420"],
    correctIndex: 3,
    explanation:
      "Under the Illinois Real Estate Transfer Tax Law (35 ILCS 200/31-10), the STATE transfer tax is $0.50 per $500 (equivalent to $1.00 per $1,000). $420,000 ÷ $500 = 840 units × $0.50 = $420. (County transfer tax—commonly $0.25/$500—and municipal transfer taxes are calculated separately; do not confuse state-only vs. state+county questions.)",
    statuteRef: "35 ILCS 200/31-10",
  },
  {
    id: "il-21",
    topic: "Additional Illinois Laws",
    question:
      "A landlord in Illinois refuses to rent an apartment to a qualified applicant solely because the applicant plans to pay part of the rent using a federal Section 8 Housing Choice Voucher. Under the Illinois Human Rights Act (775 ILCS 5, Article 3), is this refusal lawful?",
    options: [
      "No—'source of income' (including housing vouchers) is a protected class in real estate transactions under the Illinois Human Rights Act",
      "Yes—because source of income is not protected under the federal Fair Housing Act",
      "Yes—unless the building has more than 50 units",
      "Yes—landlords in Illinois may freely decline all housing vouchers",
    ],
    correctIndex: 0,
    explanation:
      "While source of income is NOT a protected class under the federal Fair Housing Act, the Illinois Human Rights Act (775 ILCS 5/3-102, as amended effective Jan 1, 2023) explicitly prohibits housing discrimination based on source of income, including Housing Choice Vouchers.",
    statuteRef: "775 ILCS 5/3-102 (Illinois Human Rights Act)",
  },
  {
    id: "il-22",
    topic: "Additional Illinois Laws",
    question:
      "Which of the following groups is protected against housing discrimination under the Illinois Human Rights Act (775 ILCS 5, Article 3) IN ADDITION to the seven federal Fair Housing Act protected classes?",
    options: [
      "Only race, color, and national origin",
      "Immigration status, arrest record, order of protection status, ancestry, age (40+), marital status, military status, and sexual orientation/gender identity",
      "Credit score and minimum monthly income ratio",
      "Prior felony convictions for residential arson",
    ],
    correctIndex: 1,
    explanation:
      "Article 3 of the Illinois Human Rights Act (775 ILCS 5) expands well beyond the 7 federal FHA classes to protect immigration status, source of income, arrest record, order of protection status, age (40+), ancestry, marital status, military status/unfavorable discharge, pregnancy, and sexual orientation/gender identity.",
    statuteRef: "775 ILCS 5/1-102; 775 ILCS 5/3-102",
  },
  {
    id: "il-23",
    topic: "Additional Illinois Laws",
    question:
      "A title search on an older Illinois subdivision lot reveals a 1940s recorded deed restriction prohibiting sale to persons of a specific race or religion. Under 775 ILCS 5/3-105, what is the legal status of this restrictive covenant?",
    options: [
      "Valid but unenforceable by the HOA",
      "Enforceable only if 75% of current neighbors vote to uphold it",
      "Void as a matter of law—and attempting to enforce, honor, or insert such a discriminatory restrictive covenant is itself a civil rights violation",
      "Valid until a judge signs a quiet title decree",
    ],
    correctIndex: 2,
    explanation:
      "Under 775 ILCS 5/3-105, any restrictive covenant purporting to restrict real estate transfers based on race, color, religion, or national origin is void, and attempting to honor or enforce it constitutes an unlawful civil rights violation.",
    statuteRef: "775 ILCS 5/3-105",
  },
  {
    id: "il-24",
    topic: "Additional Illinois Laws",
    question:
      "Two unmarried friends purchase an investment duplex together in Illinois, and the deed does not specify any particular form of co-ownership. Under Illinois law (765 ILCS 1005/1), how do they take title by default?",
    options: [
      "Joint tenancy with right of survivorship",
      "Tenancy by the entirety",
      "Community property",
      "Tenancy in common (with no right of survivorship)",
    ],
    correctIndex: 3,
    explanation:
      "Under the Illinois Joint Tenancy Act (765 ILCS 1005/1), co-ownership by two or more unmarried persons is presumed to be a tenancy in common unless the deed expressly declares an intent to create a joint tenancy with right of survivorship. Tenancy by the entirety is reserved exclusively for married couples (or civil union partners) on their homestead.",
    statuteRef: "765 ILCS 1005/1",
  },
  {
    id: "il-25",
    topic: "Additional Illinois Laws",
    question:
      "In Illinois, who is eligible to hold title to a residential property as 'tenancy by the entirety' under 765 ILCS 1005/1c?",
    options: [
      "Only married spouses (or civil union partners) holding title to their primary homestead residence",
      "Any two blood relatives purchasing a home together",
      "Unmarried business partners buying a commercial warehouse",
      "A married couple buying a vacant investment lot they do not occupy",
    ],
    correctIndex: 0,
    explanation:
      "Under 765 ILCS 1005/1c, tenancy by the entirety in Illinois is strictly limited to married couples (or parties to a civil union) for property maintained or intended to be maintained as their homestead. It protects the homestead from forced sale for the sole debt of one spouse.",
    statuteRef: "765 ILCS 1005/1c",
  },
  {
    id: "il-26",
    topic: "Additional Illinois Laws",
    question:
      "How does an Illinois Land Trust uniquely divide ownership interests in real property?",
    options: [
      "The beneficiary holds legal title and the trustee holds equitable title",
      "The trustee holds both legal and equitable title to the real estate, while the beneficiary holds a personal property interest (with full power of direction, management, and income)",
      "Title is split 50/50 between the county recorder and the homeowner",
      "Land trusts are prohibited in Illinois for residential properties",
    ],
    correctIndex: 1,
    explanation:
      "In a classic Illinois Land Trust (765 ILCS 405), the trustee (often a bank or trust company) holds both legal and equitable title of record, while the beneficiary retains a personal property interest—giving privacy of ownership and full power to direct, manage, and receive proceeds.",
    statuteRef: "765 ILCS 405 (Land Trust Beneficial Interest Disclosure Act)",
  },
  {
    id: "il-27",
    topic: "Additional Illinois Laws",
    question:
      "In Illinois, when are real estate property taxes typically paid, and how does this affect closing prorations?",
    options: [
      "Paid one year in advance, so sellers always receive a credit at closing",
      "Paid monthly directly to the Illinois Department of Revenue",
      "Paid in arrears (the prior year's tax bill is paid in the following calendar year), so the seller typically owes the buyer a credit at closing for unpaid accrued taxes",
      "Exempt from proration in residential closings",
    ],
    correctIndex: 2,
    explanation:
      "Illinois real property taxes are billed and paid in arrears (e.g., 2025 taxes are billed and paid in 2026). Consequently, at closing, the seller normally gives the buyer a credit (debit to seller, credit to buyer) for accrued unpaid taxes up to the closing date.",
    statuteRef: "35 ILCS 200 (Illinois Property Tax Code)",
  },
  {
    id: "il-28",
    topic: "Additional Illinois Laws",
    question:
      "Under the Illinois Commercial Real Estate Broker Lien Act (770 ILCS 15), when may a licensed Illinois broker record a statutory lien for an unpaid earned commission?",
    options: [
      "On any single-family residential home where a buyer defaults",
      "Automatically on all verbal commercial listings without a written agreement",
      "Only after obtaining a federal bankruptcy court order",
      "On commercial real estate when the broker has a written agreement with the owner/buyer/tenant and has earned a commission under the Act's notice and recording rules",
    ],
    correctIndex: 3,
    explanation:
      "Under the Commercial Real Estate Broker Lien Act (770 ILCS 15), a licensed broker who has a written commission agreement and earns a commission on commercial real estate (not residential 1–6 unit property unless defined otherwise by statute) may file a statutory broker's lien following strict notice and recording timelines.",
    statuteRef: "770 ILCS 15 (Commercial Real Estate Broker Lien Act)",
  },
  {
    id: "il-29",
    topic: "Additional Illinois Laws",
    question:
      "Under the Illinois Assistance Animal Integrity Act (310 ILCS 120), what may a housing provider legally request when a tenant with a non-obvious disability asks for a reasonable accommodation to keep an assistance animal?",
    options: [
      "Reliable documentation from a licensed healthcare or social-service provider who has a therapeutic relationship with the tenant confirming the disability-related need (without demanding medical records or pet deposits)",
      "A $500 non-refundable pet fee and monthly pet rent",
      "The tenant's complete medical chart and psychiatric diagnosis",
      "Official certification from a federal government animal registry",
    ],
    correctIndex: 0,
    explanation:
      "Under the Illinois Assistance Animal Integrity Act (310 ILCS 120), when a disability or disability-related need is not readily apparent, a landlord may request reliable documentation from an individual with a therapeutic relationship confirming the need, but may NOT charge pet fees/deposits or demand detailed medical records.",
    statuteRef: "310 ILCS 120 (Illinois Assistance Animal Integrity Act)",
  },
  {
    id: "il-30",
    topic: "Additional Illinois Laws",
    question:
      "Under the Illinois Security Deposit Return Act (765 ILCS 710), a landlord who owns a residential rental building with 5 or more units must return a tenant's security deposit (or provide an itemized list of damages with receipts) within how many days after the tenant vacates?",
    options: [
      "Within 10 days for itemized deductions and 15 days for full refund",
      "Within 30 days for an itemized statement of damages (with receipts within 30 days of the statement), or within 45 days in full if no deductions are claimed",
      "Within 60 days regardless of whether damages are claimed",
      "Within 90 days after the lease expires",
    ],
    correctIndex: 1,
    explanation:
      "Under 765 ILCS 710/1 (applicable to residential properties with 5 or more units), a landlord claiming deductions must deliver an itemized statement of damages within 30 days of vacating (and paid receipts within 30 days after the statement), and must return the full deposit (or undisputed balance) within 45 days.",
    statuteRef: "765 ILCS 710/1 (Security Deposit Return Act)",
  },
  {
    id: "il-31",
    topic: "Additional Illinois Laws",
    question:
      "Under the Illinois Condominium Property Act (765 ILCS 605/22.1), what must the seller of a resale condominium unit provide to the prospective buyer upon request?",
    options: [
      "Only the seller's original closing statement from when they bought the unit",
      "A 10-year structural warranty signed by the listing broker",
      "Resale disclosure documents (declaration, bylaws, rules, operating budget, status of assessments/reserves, and pending litigation or capital expenditures)",
      "The personal tax returns of the condo association board members",
    ],
    correctIndex: 2,
    explanation:
      "Under Section 22.1 of the Illinois Condominium Property Act (765 ILCS 605/22.1), upon a prospective buyer's request, the seller/association must provide key condo resale disclosures (declaration, bylaws, rules, current assessments, reserves, anticipated capital expenditures, and litigation status) within 10 business days.",
    statuteRef: "765 ILCS 605/22.1",
  },

  // =========================================================================
  // DOMAIN III: Disclosures & Agency (12 Qs — 25% weight)
  // =========================================================================
  {
    id: "il-32",
    topic: "Disclosures & Agency",
    question:
      "At an Illinois brokerage firm, the sponsoring broker designates Broker A to represent the seller of a home and designates Broker B (from the same office) to represent the buyer making an offer on that same home. Under 225 ILCS 454/15-50, what agency relationship exists?",
    options: [
      "Automatic undisclosed dual agency for the entire firm",
      "Illegal transactional brokerage",
      "Subagency for both brokers",
      "Designated agency—Broker A represents only the seller and Broker B represents only the buyer without making the whole firm a dual agent",
    ],
    correctIndex: 3,
    explanation:
      "Under 225 ILCS 454/15-50 (Designated Agency), an Illinois sponsoring broker may designate one or more affiliated licensees to act as the exclusive designated agent for a client. Assigning different designated agents to buyer and seller within the same brokerage does NOT create dual agency.",
    statuteRef: "225 ILCS 454/15-50",
  },
  {
    id: "il-33",
    topic: "Disclosures & Agency",
    question:
      "When does dual agency ACTUALLY occur in an Illinois brokerage under 225 ILCS 454/15-45, and what is required to practice it legally?",
    options: [
      "When the SAME individual licensee is designated to represent both buyer and seller in the same transaction; it requires informed written consent from both parties prior to acting as a dual agent",
      "Whenever two brokers from the same franchise represent opposite sides; verbal consent is sufficient",
      "Whenever a broker shows an in-house listing to an unrepresented customer",
      "Dual agency is completely banned in Illinois under all circumstances",
    ],
    correctIndex: 0,
    explanation:
      "Under 225 ILCS 454/15-45, dual agency occurs when the same licensee represents both buyer and seller (or landlord and tenant) in the same transaction. It is legal in Illinois ONLY with informed written consent from both clients (and the dual agent may not disclose confidential price/motivation terms without written permission).",
    statuteRef: "225 ILCS 454/15-45",
  },
  {
    id: "il-34",
    topic: "Disclosures & Agency",
    question:
      "A broker relocating from Florida asks whether they can operate as a 'transaction broker' or 'facilitator' in Illinois without representing either party as an agent. Under 225 ILCS 454/15-10, how does Illinois law treat transactional brokers and facilitators?",
    options: [
      "Transaction brokerage is the default presumption in Illinois",
      "Illinois law explicitly prohibits licensees from acting as a 'transactional broker' or 'facilitator'—a licensee is presumed to be the agent of the consumer they work with unless a written Notice of No Agency Relationship is given",
      "Facilitators are allowed only in commercial leases",
      "Transaction brokers are allowed if both parties sign a dual agency waiver",
    ],
    correctIndex: 1,
    explanation:
      "Unlike Florida, Illinois does NOT permit transaction brokerage or facilitator status (225 ILCS 454/15-10 & PSI Outline IV.A.3). A licensee working with a consumer is presumed to be their designated agent unless the licensee is already representing another party or provides a written Notice of No Agency Relationship.",
    statuteRef: "225 ILCS 454/15-10; 225 ILCS 454/15-35",
  },
  {
    id: "il-35",
    topic: "Disclosures & Agency",
    question:
      "An unrepresented buyer walks into an open house hosted by the seller's designated listing broker and starts discussing how high they are willing to bid. Under 225 ILCS 454/15-35, what must the listing broker provide?",
    options: [
      "A verbal reminder at closing that the broker works for the seller",
      "A dual agency contract signed after the offer is accepted",
      "A written Notice of No Agency Relationship (before performing ministerial acts or before the customer discloses confidential information)",
      "A Residential Real Property Disclosure Report signed by the broker",
    ],
    correctIndex: 2,
    explanation:
      "Under 225 ILCS 454/15-35, a licensee who is not acting as a consumer's agent must provide a written Notice of No Agency Relationship before performing ministerial acts for the consumer and before the consumer shares confidential information.",
    statuteRef: "225 ILCS 454/15-35",
  },
  {
    id: "il-36",
    topic: "Disclosures & Agency",
    question:
      "A seller in Illinois is selling a three-unit residential apartment building (triplex) and claims the Illinois Residential Real Property Disclosure Act (765 ILCS 77) does not apply because it is not a single-family house. Is the seller correct?",
    options: [
      "Yes—the Act applies only to detached single-family homes",
      "Yes—multi-family buildings of 2 or more units are completely exempt",
      "Yes—the Act applies only if the seller lived in the building for 5 years",
      "No—the Illinois Residential Real Property Disclosure Act applies to residential real property containing 1 to 4 dwelling units (including single-family homes, condos, co-ops, and 2–4 unit buildings)",
    ],
    correctIndex: 3,
    explanation:
      "Under 765 ILCS 77/5, 'residential real property' specifically covers real property improved with not less than 1 nor more than 4 residential dwelling units (including condominiums and cooperatives). A 3-unit building is covered unless a specific statutory exemption (such as foreclosure or court-ordered probate transfer) applies.",
    statuteRef: "765 ILCS 77/5 (Residential Real Property Disclosure Act)",
  },
  {
    id: "il-37",
    topic: "Disclosures & Agency",
    question:
      "Under the Illinois Residential Real Property Disclosure Act (765 ILCS 77/40), if a seller delivers a completed disclosure report AFTER the buyer has already signed a binding purchase contract, and the report reveals a material defect, what right does the buyer have?",
    options: [
      "The buyer may terminate the contract within 3 business days after receipt of the disclosure report and receive a full refund of earnest money",
      "The buyer has 30 calendar days to terminate for any reason",
      "The buyer cannot terminate because the contract was already signed",
      "The buyer may only sue for damages after closing",
    ],
    correctIndex: 0,
    explanation:
      "Under 765 ILCS 77/40, the disclosure report should be delivered before the buyer signs a binding contract; if delivered afterward and it discloses a material defect, the buyer has 3 business days after delivery to terminate the contract in writing and recover earnest money.",
    statuteRef: "765 ILCS 77/40",
  },
  {
    id: "il-38",
    topic: "Disclosures & Agency",
    question:
      "Which of the following transfers is EXEMPT from the Illinois Residential Real Property Disclosure Act (765 ILCS 77/15)?",
    options: [
      "A standard resale of a 2-flat owned by an investor who never occupied it",
      "A transfer pursuant to court order (such as a foreclosure sale or probate administration) or a transfer of newly constructed residential property that has never been occupied",
      "A sale of a single-family home 'as-is' by an individual homeowner",
      "A residential sale where the buyer waives a home inspection",
    ],
    correctIndex: 1,
    explanation:
      "Under 765 ILCS 77/15, statutory exemptions include court-ordered transfers (probate, bankruptcy, foreclosure), transfers between co-owners or spouses, and newly constructed never-occupied homes. Selling 'as-is' or being a non-occupant investor does NOT exempt a seller from the disclosure form.",
    statuteRef: "765 ILCS 77/15",
  },
  {
    id: "il-39",
    topic: "Disclosures & Agency",
    question:
      "Under the Illinois Radon Awareness Act (420 ILCS 46), what must a seller of residential real property (1–4 units) provide to a prospective buyer BEFORE the buyer becomes obligated under a purchase contract?",
    options: [
      "Mandatory radon mitigation installed at the seller's expense prior to listing",
      "A radon test paid for by the listing broker",
      "The Illinois Disclosure of Information on Radon Hazards form, copies of any known radon test records/reports, and the IEMA 'Radon Testing Guidelines for Real Estate Transactions' pamphlet",
      "Nothing, unless the home has a finished basement built before 1978",
    ],
    correctIndex: 2,
    explanation:
      "Under the Illinois Radon Awareness Act (420 ILCS 46/10), sellers do NOT have to test or mitigate for radon, but they MUST provide the written Radon Hazards Disclosure form, any existing radon test records in their possession, and the IEMA radon pamphlet before the buyer is bound by the contract.",
    statuteRef: "420 ILCS 46/10 (Illinois Radon Awareness Act)",
  },
  {
    id: "il-40",
    topic: "Disclosures & Agency",
    question:
      "An Illinois broker wants to buy a listed duplex for their own personal investment portfolio (or sell a home owned by their LLC). Under 225 ILCS 454/10-27, what disclosure is mandatory?",
    options: [
      "No disclosure is needed if the broker buys through an LLC",
      "Verbal disclosure to the title closer at settlement",
      "Disclosure only if the broker is also acting as the listing agent",
      "Written disclosure of the licensee's licensed status and direct or indirect ownership interest to all parties prior to signing a binding contract",
    ],
    correctIndex: 3,
    explanation:
      "Under 225 ILCS 454/10-27 (Disclosure of licensee status), a licensee must disclose in writing their licensed status and any direct or indirect ownership interest (including through an LLC, trust, or immediate family member) whenever buying, selling, or leasing property in which they have an interest.",
    statuteRef: "225 ILCS 454/10-27",
  },
  {
    id: "il-41",
    topic: "Disclosures & Agency",
    question:
      "An Illinois buyer's designated agent represents two different buyer clients who both want to submit offers on the exact same listed house at the same time (contemporaneous offers). Under 225 ILCS 454/15-50(d), what must the broker do?",
    options: [
      "The broker may represent both buyers on contemporaneous offers ONLY after disclosing the situation in writing to both buyers (and, if either buyer objects, the sponsoring broker must designate a different agent for one buyer or refer them out), without disclosing either buyer's confidential offer terms",
      "Immediately drop both buyers and withdraw from the transaction",
      "Tell Buyer B what Buyer A offered so Buyer B can bid higher",
      "Submit both offers secretly without notifying either buyer",
    ],
    correctIndex: 0,
    explanation:
      "Under 225 ILCS 454/15-50(d) and 68 Ill. Adm. Code 1450.720 (Contemporaneous Offers), a designated agent may show the same property to competing buyers, but if two clients submit contemporaneous offers on the same property, the broker must provide written disclosure to both clients, maintain strict confidentiality of each offer's terms, and reassign if requested.",
    statuteRef: "225 ILCS 454/15-50(d); 68 Ill. Adm. Code 1450.720",
  },
  {
    id: "il-42",
    topic: "Disclosures & Agency",
    question:
      "Under 225 ILCS 454/15-25, what duty does a seller's designated agent owe to an unrepresented buyer (customer) regarding physical property defects?",
    options: [
      "No duty at all under caveat emptor",
      "To disclose all latent material adverse facts pertaining to the physical condition of the property that are actually known by the licensee",
      "To conduct an independent structural engineering inspection of the roof and foundation",
      "To disclose the lowest price the seller is willing to accept",
    ],
    correctIndex: 1,
    explanation:
      "Under 225 ILCS 454/15-25(a), a licensee must treat all customers honestly and disclose all material adverse facts pertaining to the physical condition of the property that are actually known by the licensee—even to an unrepresented customer—while keeping the client's financial/motivational secrets confidential.",
    statuteRef: "225 ILCS 454/15-25(a)",
  },
  {
    id: "il-43",
    topic: "Disclosures & Agency",
    question:
      "Under Illinois statutory agency law (225 ILCS 454/15-15), when a brokerage relationship terminates (for example, after closing or listing expiration), which duty SURVIVES termination?",
    options: [
      "The duty to continue marketing the property for 90 days",
      "The duty to negotiate future leases for the former client for free",
      "The duty to account for all moneys and property received and the duty to maintain confidential information received during the agency relationship",
      "No duties survive once the listing expires",
    ],
    correctIndex: 2,
    explanation:
      "Under 225 ILCS 454/15-15(c), after an agency relationship ends, the licensee owes no further duties EXCEPT accounting for all moneys and property received during the relationship and keeping confidential all confidential information received during the relationship (unless authorized in writing or required by law).",
    statuteRef: "225 ILCS 454/15-15(c)",
  },

  // =========================================================================
  // DOMAIN IV: Licensing Requirements (5 Qs — 10% weight)
  // =========================================================================
  {
    id: "il-44",
    topic: "Licensing Requirements",
    question:
      "To qualify for an entry-level Illinois Real Estate Broker license under Category A (PSI Candidate Information Booklet & 225 ILCS 454/5-27), what are the minimum age and pre-licensing education requirements?",
    options: [
      "Age 21 and 90 hours of pre-licensing education",
      "Age 20 and 120 hours of pre-licensing education",
      "Age 18 and 45 hours of pre-licensing education",
      "Age 18, high school diploma/GED, and 75 class hours (60 hours Broker Pre-License Topics + 15 hours Applied Real Estate Principles-Interactive)",
    ],
    correctIndex: 3,
    explanation:
      "Under 225 ILCS 454/5-27 and the June 24, 2026 PSI Illinois Candidate Information Booklet (p.1), Broker applicants must be at least 18 years old (older guides mistakenly cite 21), hold a high school diploma or GED, and complete 75 approved hours (60h Topics + 15h Interactive Applied Principles), valid for 2 years.",
    statuteRef: "225 ILCS 454/5-27; PSI IL Bulletin (6/24/2026) p.1",
  },
  {
    id: "il-45",
    topic: "Licensing Requirements",
    question:
      "An Illinois Broker candidate fails the PSI examination four times within their 2-year education eligibility window. What must the candidate do before taking the exam again?",
    options: [
      "Retake and complete the entire 75-hour Broker pre-license education curriculum before reapplying to test",
      "Wait 30 days and pay the $58 PSI exam fee for a 5th attempt",
      "Take only the 15-hour interactive course and retest immediately",
      "Petition IDFPR for a permanent waiver of the state portion",
    ],
    correctIndex: 0,
    explanation:
      "Under 225 ILCS 454 and the June 24, 2026 PSI Illinois Candidate Information Booklet (p.3), Broker candidates are allowed up to 4 attempts during their 2-year eligibility period. Failing a 4th time requires retaking the full 75-hour pre-licensing curriculum.",
    statuteRef: "225 ILCS 454/5-35; PSI IL Bulletin (6/24/2026) p.3",
  },
  {
    id: "il-46",
    topic: "Licensing Requirements",
    question:
      "When do Illinois Real Estate Broker licenses expire, and what education is required for a Broker's FIRST renewal vs. SUBSEQUENT renewals?",
    options: [
      "Expire every December 31; 15 hours of CE required every renewal",
      "Expire April 30 of even-numbered years; 45 hours of post-license education for the FIRST renewal, then 12 hours of CE for each subsequent renewal",
      "Expire April 30 of odd-numbered years; 12 hours of CE for the first renewal",
      "Expire every 3 years on the licensee's birthday; 30 hours of CE",
    ],
    correctIndex: 1,
    explanation:
      "Illinois Broker licenses expire on April 30 of even-numbered years (Managing Brokers expire April 30 of odd-numbered years). First-time Broker renewals require 45 hours of Post-License education (three 15-hour courses), while subsequent biennial renewals require 12 hours of Continuing Education.",
    statuteRef: "225 ILCS 454/5-50; 225 ILCS 454/5-70",
  },
  {
    id: "il-47",
    topic: "Licensing Requirements",
    question:
      "Effective January 1, 2026, how does an active real estate broker licensed in another state obtain an Illinois Real Estate Broker license?",
    options: [
      "Only through the old 9-state Reciprocity list; all other states must start from scratch",
      "Automatically with no Illinois exam and no Illinois coursework",
      "Through IDFPR's Endorsement process (which replaced Reciprocity on January 1, 2026), requiring active licensure in good standing, required endorsement coursework, and passing the Illinois state exam",
      "By paying a $500 waiver fee to PSI",
    ],
    correctIndex: 2,
    explanation:
      "Effective January 1, 2026, IDFPR replaced Illinois's older state-specific Reciprocity process with the Endorsement process for out-of-state Brokers and Managing Brokers. Under the June 24, 2026 PSI Booklet (p.3), Broker Endorsement candidates may test unlimited times during their 2-year eligibility period.",
    statuteRef: "IDFPR DRE (eff. Jan 1, 2026); PSI IL Bulletin p.3",
  },
  {
    id: "il-48",
    topic: "Licensing Requirements",
    question:
      "Which of the following individuals is EXEMPT from needing an Illinois real estate license under 225 ILCS 454/5-20?",
    options: [
      "An unlicensed friend who helps sell a neighbor's house for a $2,000 flat fee",
      "A property management company employee negotiating residential leases for multiple third-party property owners for a commission",
      "A person who markets and sells 10 homes per year for investors for a 3% finder's fee",
      "A homeowner selling their own property (FSBO) or a licensed Illinois attorney performing real estate acts strictly incidental to their legal representation of a client",
    ],
    correctIndex: 3,
    explanation:
      "Under 225 ILCS 454/5-20, exemptions include property owners dealing with their own property, court-appointed executors/trustees/receivers, resident managers of a single residential building, and licensed Illinois attorneys acting within the scope of an attorney-client legal representation (attorneys may not operate a standalone brokerage without a license).",
    statuteRef: "225 ILCS 454/5-20",
  },
];

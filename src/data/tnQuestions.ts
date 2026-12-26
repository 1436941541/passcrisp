import type { QuizQuestion } from "./stateQuestions";

// 40 Original Tennessee State-Law Real Estate Questions
// Exact 1:1 match to the TREC / PSI Tennessee Affiliate Broker State Content Outline (Updated 7/1/2025, p. 14)
// Covers all 9 official PSI Tennessee State content domains:
//   1. Advertising and Marketing (7 Qs — 7/40 official, 17.5%)
//   2. Agency and Disclosure Issues (6 Qs — 6/40 official, 15.0%)
//   3. Broker/Affiliate Relationships (5 Qs — 5/40 official, 12.5%)
//   4. Duties and Powers of Real Estate Commission (4 Qs — 4/40 official, 10.0%)
//   5. Licensing Requirements (4 Qs — 4/40 official, 10.0%)
//   6. Handling of Documents and Record Keeping (4 Qs — 4/40 official, 10.0%)
//   7. Handling of Trust/Escrow Funds (4 Qs — 4/40 official, 10.0%)
//   8. Other Improper Activities and Consumer Protection (3 Qs — 3/40 official, 7.5%)
//   9. Special Areas of Practice (3 Qs — 3/40 official, 7.5%)
export const TN_STATE_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // DOMAIN 1: Advertising and Marketing (7 Qs — 7/40 official, 17.5%)
  // =========================================================================
  {
    id: "tn-1",
    topic: "Advertising and Marketing",
    question:
      "A Tennessee affiliate broker posts a new listing video on Instagram with her full name, personal cell number, and individual TREC license number, but omits her brokerage's name and office phone. Under TREC Rule 1260-02-.12(3)(b), is this post compliant?",
    options: [
      "No—every advertisement, including social media posts, must be under the principal broker's supervision and conspicuously display the firm name and firm telephone number as registered with TREC",
      "Yes, because listing an individual TREC license number satisfies Tennessee social media disclosure rules",
      "Yes, as long as her brokerage name appears in her Instagram profile bio",
      "No, because affiliate brokers are prohibited from advertising listings on social media",
    ],
    correctIndex: 0,
    explanation:
      "Under TREC Rule 1260-02-.12(3)(b), all advertising (print, internet, and social media) must be conducted under the supervision of the principal broker and conspicuously include both the firm name and firm telephone number as registered with TREC.",
    statuteRef: "TREC Rule 1260-02-.12(3)(b)",
  },
  {
    id: "tn-2",
    topic: "Advertising and Marketing",
    question:
      "A licensed Tennessee affiliate broker decides to sell his own personal residence without listing it through his brokerage firm. If he places a 'For Sale by Owner' sign in the front yard, what MUST Tennessee advertising rules still require?",
    options: [
      "Nothing extra, because licensees selling their own primary residence are exempt from TREC advertising rules",
      "He must list the property on the local MLS for at least 7 days before placing a yard sign",
      "He must disclose in the advertisement that he holds a Tennessee real estate license (owner/agent disclosure) and comply with applicable TREC firm/supervision rules",
      "He must transfer his license to inactive status before marketing the home",
    ],
    correctIndex: 2,
    explanation:
      "Under T.C.A. § 62-13-312(b) and TREC Rule 1260-02-.12, a licensee advertising their own property must clearly disclose their status as a real estate licensee (owner/agent) and cannot mislead the public into believing it is an unlicensed private sale.",
    statuteRef: "T.C.A. § 62-13-312(b); Rule 1260-02-.12",
  },
  {
    id: "tn-3",
    topic: "Advertising and Marketing",
    question:
      "Three affiliate brokers at Volunteer Realty form a marketing group called 'Music City Home Realty.' Why would TREC Rule 1260-02-.12 prohibit this team name?",
    options: [
      "Teams in Tennessee may only contain two licensees",
      "Team names cannot include words like 'Realty,' 'Real Estate,' 'Brokerage,' or 'Company' that imply the team is a separately licensed real estate firm",
      "Team names are completely prohibited in Tennessee advertising",
      "The team name must include the principal broker's last name",
    ],
    correctIndex: 1,
    explanation:
      "TREC Rule 1260-02-.12 prohibits team or group names from using terms such as 'Realty,' 'Real Estate,' 'Company,' or 'Brokerage' that could mislead consumers into believing the team is an independent licensed firm rather than part of its registered brokerage.",
    statuteRef: "TREC Rule 1260-02-.12",
  },
  {
    id: "tn-4",
    topic: "Advertising and Marketing",
    question:
      "An affiliate broker wants to offer every buyer who closes a home through her a '$500 Visa gift card' in her online ad, and another agent offers a '$250 cash closing rebate' disclosed to the lender. How does T.C.A. § 62-13-302(b) treat cash gifts, cash rebates, or cash prizes?",
    options: [
      "Legal up to $500 if disclosed on the Closing Disclosure",
      "Permitted if paid directly from the principal broker's escrow account",
      "Permitted only for commercial transactions over $500,000",
      "Strictly prohibited—Tennessee licensees may not offer cash rebates, cash gifts, or cash prizes in connection with real estate transactions, even if disclosed to the lender",
    ],
    correctIndex: 3,
    explanation:
      "Under T.C.A. § 62-13-302(b) and Rule 1260-02-.12, Tennessee licensees are strictly prohibited from offering cash rebates, cash gifts, or cash prizes as inducements in real estate transactions—there is no $500 de minimis exemption.",
    statuteRef: "T.C.A. § 62-13-302(b); Rule 1260-02-.12",
  },
  {
    id: "tn-5",
    topic: "Advertising and Marketing",
    question:
      "A homeowner verbally tells an affiliate broker over coffee that she plans to list her house next week and 'wouldn't mind if you put a sign in the yard today.' May the broker place a 'For Sale' sign on the property immediately?",
    options: [
      "Yes, because verbal permission from the owner of record is sufficient for yard signs",
      "Yes, provided the sign states 'Coming Soon' instead of 'For Sale'",
      "No—a licensee may not place a 'For Sale' sign or advertise a property without the owner's written authorization (such as a signed listing agreement)",
      "Yes, if the principal broker signs an internal office memo first",
    ],
    correctIndex: 2,
    explanation:
      "Under T.C.A. § 62-13-312(b)(9) and TREC Rule 1260-02-.12, placing a sign or advertising any property for sale or lease without the written consent of the owner or the owner's authorized agent is grounds for discipline.",
    statuteRef: "T.C.A. § 62-13-312(b)(9); Rule 1260-02-.12",
  },
  {
    id: "tn-6",
    topic: "Advertising and Marketing",
    question:
      "An affiliate broker runs a website displaying active MLS listings from other Tennessee brokerages via an IDX feed. On every page of the broker's website where listings or real estate services are advertised, what must appear?",
    options: [
      "The firm name and firm telephone number registered with TREC, clearly and conspicuously displayed on every page of the site",
      "Only the MLS copyright notice and the affiliate broker's email address",
      "The personal home address of the supervising principal broker",
      "Only a link to the TREC license lookup portal",
    ],
    correctIndex: 0,
    explanation:
      "Under TREC Rule 1260-02-.12, internet advertising—including brokerage and affiliate websites—must conspicuously display the registered firm name and firm telephone number on every page advertising real estate services or listings.",
    statuteRef: "TREC Rule 1260-02-.12",
  },
  {
    id: "tn-7",
    topic: "Advertising and Marketing",
    question:
      "A listing expires on Friday at midnight, and the seller declines to renew. By Monday afternoon, the affiliate broker's 'For Sale' sign is still in the yard and the listing remains promoted as 'Active' on her Facebook page. What is the broker's duty?",
    options: [
      "Leave the ad up for 30 days in case the seller changes their mind",
      "Keep the Facebook post up as long as the yard sign is removed within 14 days",
      "No action is needed until another brokerage lists the property",
      "Promptly remove the yard sign and update or remove all active online/social advertisements once the listing expires or authorization ends",
    ],
    correctIndex: 3,
    explanation:
      "Continuing to advertise an expired listing as available without written owner authorization constitutes misleading advertising and unauthorized marketing under T.C.A. § 62-13-312(b) and TREC Rule 1260-02-.12.",
    statuteRef: "T.C.A. § 62-13-312(b); Rule 1260-02-.12",
  },

  // =========================================================================
  // DOMAIN 2: Agency and Disclosure Issues (6 Qs — 6/40 official, 15.0%)
  // =========================================================================
  {
    id: "tn-8",
    topic: "Agency and Disclosure Issues",
    question:
      "A buyer walks into a Tennessee open house and asks the hosting affiliate broker to help draft an offer on the home, but neither party signs a bilateral written agency agreement. Under T.C.A. § 62-13-401, what is the licensee's default legal status?",
    options: [
      "An implied buyer's agent with full fiduciary duties",
      "A Facilitator (transaction broker / non-agent) who owes statutory duties to all parties but does NOT owe fiduciary agency duties to either party",
      "An undisclosed dual agent automatically representing both buyer and seller",
      "A subagent of the buyer's lender",
    ],
    correctIndex: 1,
    explanation:
      "Under T.C.A. § 62-13-401, Tennessee presumes a licensee is a Facilitator (non-agent) unless a bilateral written agency agreement establishes an agency relationship. Facilitators owe core statutory duties (T.C.A. § 62-13-403) but not fiduciary agency duties.",
    statuteRef: "T.C.A. § 62-13-401; § 62-13-403",
  },
  {
    id: "tn-9",
    topic: "Agency and Disclosure Issues",
    question:
      "A seller privately tells her Tennessee listing agent that the basement flooded twice last spring, but instructs the agent: 'You owe me confidentiality and obedience—do NOT mention the flooding to buyers.' What MUST the agent do under T.C.A. § 62-13-403(2)?",
    options: [
      "Disclose the known adverse material fact to all parties in the transaction, because the statutory duty to disclose adverse facts overrides client instructions",
      "Follow the seller's lawful instruction and keep the flooding confidential",
      "Remain silent unless the buyer specifically asks about water intrusion",
      "Disclose the flooding only after the buyer removes the inspection contingency",
    ],
    correctIndex: 0,
    explanation:
      "T.C.A. § 62-13-403(2) requires every Tennessee licensee—whether agent or facilitator—to disclose to each party any adverse facts of which the licensee has actual notice or knowledge. That statutory duty takes priority over client confidentiality or obedience.",
    statuteRef: "T.C.A. § 62-13-403(2)",
  },
  {
    id: "tn-10",
    topic: "Agency and Disclosure Issues",
    question:
      "In a Tennessee brokerage firm, the principal broker assigns Affiliate Broker A to represent the seller and Affiliate Broker B to represent the buyer in the same transaction. Under T.C.A. § 62-13-406, what is this arrangement called?",
    options: [
      "Undisclosed dual agency",
      "Illegal conflict of interest prohibited in Tennessee",
      "Facilitator subagency",
      "Designated agency—where each assigned licensee represents only their designated client and the principal broker does not become a dual agent solely by making the designation",
    ],
    correctIndex: 3,
    explanation:
      "T.C.A. § 62-13-406 authorizes Designated Agency in Tennessee: a managing broker may designate one licensee to represent the seller and another to represent the buyer in the same transaction without creating dual agency for the managing broker or the firm.",
    statuteRef: "T.C.A. § 62-13-406",
  },
  {
    id: "tn-11",
    topic: "Agency and Disclosure Issues",
    question:
      "When a Tennessee licensee wants to purchase a listed property for an LLC in which the licensee owns a 50% membership interest, what must the licensee disclose under T.C.A. § 62-13-403 and T.C.A. § 62-13-312?",
    options: [
      "Nothing, because the buyer is an LLC rather than the licensee's personal name",
      "The licensee's active real estate license status and personal/financial interest in the purchasing entity must be disclosed in writing to the seller prior to entering the contract",
      "Only after the closing statement is prepared by the title company",
      "Only if the licensee is also collecting a buyer-side commission",
    ],
    correctIndex: 1,
    explanation:
      "Tennessee law (T.C.A. § 62-13-312(b)(7) & § 62-13-403) strictly requires written disclosure of a licensee's personal or financial interest—whether buying directly or through an entity—before the seller commits to the transaction.",
    statuteRef: "T.C.A. § 62-13-312(b)(7); § 62-13-403",
  },
  {
    id: "tn-12",
    topic: "Agency and Disclosure Issues",
    question:
      "A Tennessee listing agent receives two written offers on Tuesday morning: Offer 1 is full-price with financing; Offer 2 is $15,000 below asking price. The agent thinks Offer 2 is insulting. What is the agent's statutory duty?",
    options: [
      "Reject Offer 2 verbally and present only Offer 1 to save the seller time",
      "Hold Offer 2 until the seller decides whether to accept Offer 1",
      "Promptly present ALL written offers to the seller unless the seller has given prior written instructions to the contrary",
      "Counter Offer 2 at full price on the seller's behalf before notifying the seller",
    ],
    correctIndex: 2,
    explanation:
      "Under T.C.A. § 62-13-403(4) and Rule 1260-02-.08, a licensee must promptly submit all written offers and counteroffers to the seller until closing, unless the seller has expressly waived presentation of certain offers in writing.",
    statuteRef: "T.C.A. § 62-13-403(4); Rule 1260-02-.08",
  },
  {
    id: "tn-13",
    topic: "Agency and Disclosure Issues",
    question:
      "Under T.C.A. § 62-13-405, when MUST a Tennessee licensee confirm their agency or facilitator status in writing?",
    options: [
      "Only at the closing table when the deed is signed",
      "Only when acting as a disclosed dual agent",
      "Within 10 business days after the earnest money check clears",
      "Prior to the execution of any contract to purchase, sell, or lease (and verbally prior to providing real estate services)",
    ],
    correctIndex: 3,
    explanation:
      "T.C.A. § 62-13-405 requires licensees to disclose their agency/facilitator status prior to providing real estate services and confirm that status in writing prior to or upon execution of the purchase or lease contract.",
    statuteRef: "T.C.A. § 62-13-405",
  },

  // =========================================================================
  // DOMAIN 3: Broker/Affiliate Relationships (5 Qs — 5/40 official, 12.5%)
  // =========================================================================
  {
    id: "tn-14",
    topic: "Broker/Affiliate Relationships",
    question:
      "After a smooth closing in Nashville, a grateful buyer hands an affiliate broker a $1,500 personal check directly as a 'thank-you bonus.' Under T.C.A. § 62-13-312(b)(11), may the affiliate broker deposit the check?",
    options: [
      "No—an affiliate broker may accept real estate compensation ONLY from the principal broker under whom the affiliate is licensed",
      "Yes, because a post-closing bonus is not part of the written brokerage commission",
      "Yes, as long as the affiliate reports it on a Form 1099",
      "Yes, if the buyer's lender approves the bonus in writing",
    ],
    correctIndex: 0,
    explanation:
      "T.C.A. § 62-13-312(b)(11) prohibits an affiliate broker from accepting a commission or valuable consideration for licensed acts from anyone other than their licensed supervising principal broker.",
    statuteRef: "T.C.A. § 62-13-312(b)(11)",
  },
  {
    id: "tn-15",
    topic: "Broker/Affiliate Relationships",
    question:
      "An affiliate broker terminates her affiliation with Brokerage A and transfers her license to Brokerage B. She currently has four active residential listings she personally brought into Brokerage A. Who legally owns those listing agreements?",
    options: [
      "The affiliate broker automatically takes all four listings to Brokerage B",
      "The listings are automatically voided the moment the affiliate transfers",
      "Brokerage A (the principal broker/firm) owns the listing agreements unless the principal broker agrees in writing to release or transfer them",
      "TREC holds the listings in suspension for 30 days",
    ],
    correctIndex: 2,
    explanation:
      "Listing agreements are contracts between the property owner and the licensed brokerage firm, not the individual affiliate broker. When an affiliate leaves, the listings remain with the former principal broker unless released in writing.",
    statuteRef: "T.C.A. § 62-13-310; § 62-13-312",
  },
  {
    id: "tn-16",
    topic: "Broker/Affiliate Relationships",
    question:
      "Can a Tennessee affiliate broker simultaneously affiliate with two different licensed Tennessee real estate firms—one for residential sales and another for commercial leasing?",
    options: [
      "Yes, if both principal brokers sign a dual-affiliation consent form",
      "No—under T.C.A. § 62-13-310, an affiliate broker may be affiliated with only ONE licensed firm/principal broker at a time",
      "Yes, as long as the two firms operate in different Tennessee counties",
      "Yes, if the affiliate carries two separate E&O insurance policies",
    ],
    correctIndex: 1,
    explanation:
      "Under T.C.A. § 62-13-310, an affiliate broker may only be affiliated with and work under one licensed real estate firm/principal broker at a time.",
    statuteRef: "T.C.A. § 62-13-310",
  },
  {
    id: "tn-17",
    topic: "Broker/Affiliate Relationships",
    question:
      "When an affiliate broker and principal broker terminate their affiliation in Tennessee, what is required for the license transfer or release process with TREC?",
    options: [
      "The affiliate broker can continue showing homes for 14 days while looking for a new firm",
      "The principal broker must execute the release/transfer notice (TREC Form 1 / CORE portal) and the affiliate cannot conduct licensed real estate activity until affiliated with a new active principal broker",
      "The affiliate broker simply mails a photocopy of the license to the county clerk",
      "The principal broker may withhold the release indefinitely if the affiliate owes desk fees",
    ],
    correctIndex: 1,
    explanation:
      "Under T.C.A. § 62-13-310 and TREC Rule 1260-02-.02, upon termination of affiliation, the broker must promptly process the release/transfer via TREC (and cannot unlawfully block release over civil fee disputes), and the affiliate cannot practice while unaffiliated.",
    statuteRef: "T.C.A. § 62-13-310; Rule 1260-02-.02",
  },
  {
    id: "tn-18",
    topic: "Broker/Affiliate Relationships",
    question:
      "Which of the following best describes a Tennessee principal broker's supervisory responsibility over affiliated licensees under T.C.A. § 62-13-312 and Rule 1260-02-.01?",
    options: [
      "The principal broker is only liable if they personally attended the showing",
      "Independent-contractor tax status eliminates the principal broker's TREC supervisory duties",
      "Supervision applies only during an affiliate broker's first 90 days of licensure",
      "The principal broker must exercise active, reasonable supervision over all affiliates' contracts, advertising, escrow handling, and legal compliance, and maintain a physical office/firm license",
    ],
    correctIndex: 3,
    explanation:
      "Even when affiliate brokers are independent contractors for IRS tax purposes, Tennessee law requires the principal broker to maintain active supervision over their real estate activities, contracts, ads, and trust funds.",
    statuteRef: "T.C.A. § 62-13-312; Rule 1260-02-.01",
  },

  // =========================================================================
  // DOMAIN 4: Duties and Powers of Real Estate Commission (4 Qs — 4/40, 10.0%)
  // =========================================================================
  {
    id: "tn-19",
    topic: "Duties and Powers of Real Estate Commission",
    question:
      "Under T.C.A. § 62-13-201, how is the Tennessee Real Estate Commission (TREC) composed?",
    options: [
      "9 members appointed by the Governor: 7 real estate licensees (each with at least 5 years of active experience) and 2 public members not engaged in real estate",
      "5 members: 4 licensed brokers and 1 state legislator",
      "12 members elected by local Tennessee REALTOR associations",
      "7 members, all of whom must be active principal brokers",
    ],
    correctIndex: 0,
    explanation:
      "Under T.C.A. § 62-13-201, TREC consists of 9 members appointed by the Governor: 7 licensees with at least 5 years of real estate experience (representing the state's grand divisions) and 2 public/consumer members.",
    statuteRef: "T.C.A. § 62-13-201",
  },
  {
    id: "tn-20",
    topic: "Duties and Powers of Real Estate Commission",
    question:
      "Two Tennessee brokerages get into a heated dispute over which firm is the 'procuring cause' of a $12,000 cooperative commission split and file a formal complaint with TREC. How will TREC handle this dispute?",
    options: [
      "TREC will hold a hearing and order the losing firm to pay $12,000 plus interest",
      "TREC will freeze both firms' escrow accounts until a settlement is signed",
      "TREC will decline jurisdiction—commission-split disputes between licensees or firms are civil/association arbitration matters outside TREC's statutory authority",
      "TREC will automatically split the commission 50/50",
    ],
    correctIndex: 2,
    explanation:
      "TREC regulates licensing and enforces the Broker License Act to protect the public, but it does NOT adjudicate private commission-split disputes between brokers or award civil damages (those go to civil court or REALTOR arbitration).",
    statuteRef: "T.C.A. § 62-13-203; TREC Jurisdiction",
  },
  {
    id: "tn-21",
    topic: "Duties and Powers of Real Estate Commission",
    question:
      "A buyer wins a final court judgment of $45,000 against a Tennessee licensee for fraud in a single home purchase and cannot collect from the licensee's assets. Under T.C.A. § 62-13-208, what are the statutory maximum payouts from the TREC Real Estate Education and Recovery Account?",
    options: [
      "$50,000 per transaction and $100,000 cumulative per licensee",
      "$25,000 per claimant with no per-licensee cap",
      "$15,000 per transaction (regardless of the number of claimants or parcels) and $30,000 cumulative per licensee",
      "$100,000 per transaction if the licensee carried E&O insurance",
    ],
    correctIndex: 2,
    explanation:
      "Despite a widely repeated forum myth citing $50k/$100k, T.C.A. § 62-13-208 caps TREC Real Estate Education and Recovery Account liability at $15,000 per transaction (regardless of claimants or parcels) and $30,000 cumulative for any single licensee. The account must maintain a $500,000 minimum balance (with up to a $30 special assessment if it drops below).",
    statuteRef: "T.C.A. § 62-13-208",
  },
  {
    id: "tn-22",
    topic: "Duties and Powers of Real Estate Commission",
    question:
      "Which disciplinary action is OUTSIDE the statutory powers of the Tennessee Real Estate Commission (TREC) when a licensee violates T.C.A. § 62-13-312?",
    options: [
      "Sentencing the licensee to county jail or state prison",
      "Assessing civil monetary penalties per violation and ordering additional education",
      "Suspending or revoking the licensee's real estate license",
      "Issuing a formal reprimand or placing the license on probation",
    ],
    correctIndex: 0,
    explanation:
      "TREC is an administrative agency: it can reprimand, fine (civil penalties), require education, suspend, or revoke licenses, but only a criminal court—not TREC—can impose jail or prison sentences.",
    statuteRef: "T.C.A. § 62-13-312; § 56-1-308",
  },

  // =========================================================================
  // DOMAIN 5: Licensing Requirements (4 Qs — 4/40 official, 10.0%)
  // =========================================================================
  {
    id: "tn-23",
    topic: "Licensing Requirements",
    question:
      "A candidate finishes her 60-hour Tennessee Real Estate Principles course and wants to schedule her PSI Affiliate Broker exam right away, even though she has not yet taken the 30-hour 'Course for New Affiliates.' Under T.C.A. § 62-13-303(b)(2) and the PSI bulletin, can she sit for the exam?",
    options: [
      "No—all 90 pre-licensing hours must be completed before PSI will allow scheduling",
      "No—she must also complete 16 hours of continuing education first",
      "Yes, but only for the National portion; the State portion requires all 90 hours",
      "Yes—only the 60-hour Principles course is required to take the PSI exam; the remaining 30-hour Course for New Affiliates must be completed before TREC issues the license",
    ],
    correctIndex: 3,
    explanation:
      "Under T.C.A. § 62-13-303(b)(2) and the July 1, 2025 PSI Candidate Information Bulletin (p. 2), completing the 60-hour Real Estate Principles course qualifies you to take the PSI exam. The remaining 30-hour Course for New Affiliates must be completed before licensure.",
    statuteRef: "T.C.A. § 62-13-303(b)(2); PSI TN CIB p. 2",
  },
  {
    id: "tn-24",
    topic: "Licensing Requirements",
    question:
      "After passing both the National and Tennessee State portions of the PSI Affiliate Broker exam, how long does a candidate have under T.C.A. § 62-13-304 to submit their license application to TREC via CORE before the exam scores expire?",
    options: [
      "6 months from the exam date",
      "12 months (1 year) from the date of passing the examination",
      "90 calendar days from the exam date",
      "24 months from completing the 60-hour course",
    ],
    correctIndex: 1,
    explanation:
      "Under T.C.A. § 62-13-304 and the PSI Candidate Information Bulletin (p. 3), candidates have 1 year (12 months) after passing the examination to submit their complete license application to TREC via CORE—not 6 months as some outdated sites state.",
    statuteRef: "T.C.A. § 62-13-304; PSI TN CIB p. 3",
  },
  {
    id: "tn-25",
    topic: "Licensing Requirements",
    question:
      "What are the continuing education (CE) and Errors & Omissions (E&O) insurance requirements to maintain an active Tennessee Affiliate Broker license?",
    options: [
      "16 hours of TREC-approved CE (including the TREC Core course) every 2-year renewal cycle, plus continuous mandatory E&O insurance",
      "12 hours of CE every 3 years; E&O insurance is optional for affiliate brokers",
      "24 hours of CE every 2 years; E&O is required only for principal brokers",
      "No CE is required after the 30-hour New Affiliates course",
    ],
    correctIndex: 0,
    explanation:
      "Under T.C.A. § 62-13-303(h) and § 62-13-112, active Tennessee affiliate brokers must complete 16 hours of TREC-approved CE (including the mandatory Core course) every 2-year renewal period ($75 renewal fee) and maintain continuous E&O insurance (lapses trigger minimum $200+ penalties and license suspension).",
    statuteRef: "T.C.A. § 62-13-303(h); § 62-13-112",
  },
  {
    id: "tn-26",
    topic: "Licensing Requirements",
    question:
      "Under TREC Rule 1260-01-.01(4) (cited on page 2 of the PSI Tennessee bulletin), when is an applicant who was convicted of a felony or a theft-related misdemeanor eligible to sit for the Tennessee real estate exam or be considered for licensure?",
    options: [
      "Immediately upon paying court fines",
      "Only after at least 2 years have passed from the expiration of probation, parole, or conviction, or from release from incarceration, whichever is later",
      "Never—any prior misdemeanor is a permanent lifetime bar",
      "After 6 months if sponsored by a principal broker",
    ],
    correctIndex: 1,
    explanation:
      "Per TREC Rule 1260-01-.01(4) and PSI CIB page 2, no person is eligible for examination or licensure unless at least 2 years have passed from the expiration of probation, parole, or conviction, or from release from incarceration, whichever is later (applicable to all felonies and theft-related misdemeanors).",
    statuteRef: "TREC Rule 1260-01-.01(4); PSI TN CIB p. 2",
  },

  // =========================================================================
  // DOMAIN 6: Handling of Documents and Record Keeping (4 Qs — 4/40, 10.0%)
  // =========================================================================
  {
    id: "tn-27",
    topic: "Handling of Documents and Record Keeping",
    question:
      "Under TREC Rule 1260-02-.40 and T.C.A. § 62-13-312(b)(6), how long MUST a Tennessee brokerage retain transaction documents, contracts, disclosures, and escrow/trust account records?",
    options: [
      "1 year from the listing date",
      "5 years for residential sales and 2 years for leases",
      "3 years from the completion or termination of the transaction",
      "7 years in physical paper format only",
    ],
    correctIndex: 2,
    explanation:
      "Tennessee requires brokerages to retain complete transaction and trust-account records (including offers, contracts, disclosures, closing statements, and escrow ledgers) for 3 years, accessible for TREC audit/inspection.",
    statuteRef: "TREC Rule 1260-02-.40; T.C.A. § 62-13-312(b)(6)",
  },
  {
    id: "tn-28",
    topic: "Handling of Documents and Record Keeping",
    question:
      "Immediately after a buyer signs a written offer to purchase a Memphis home, what MUST the Tennessee licensee do with the signed document?",
    options: [
      "Hold the only copy until the seller accepts or rejects it",
      "Give a copy only if the buyer requests one in writing",
      "Wait 72 hours until the principal broker reviews the offer",
      "Deliver a legible copy of the signed document to the person signing it at the time of signature",
    ],
    correctIndex: 3,
    explanation:
      "Under T.C.A. § 62-13-312(b)(8) and Rule 1260-02-.08, a licensee must furnish a copy of any listing, offer, contract, or other transaction instrument to any person signing it at the time of execution.",
    statuteRef: "T.C.A. § 62-13-312(b)(8); Rule 1260-02-.08",
  },
  {
    id: "tn-29",
    topic: "Handling of Documents and Record Keeping",
    question:
      "Who bears primary legal responsibility for maintaining a Tennessee firm's required transaction and trust-account records, and may those records be stored electronically?",
    options: [
      "Only the individual affiliate broker who closed the deal; electronic storage is prohibited",
      "The local MLS automatically satisfies TREC record-keeping duties",
      "The closing attorney exclusively holds all TREC-required brokerage files",
      "The principal broker is responsible for maintaining the firm's records for 3 years, and electronic records are permitted provided they can be promptly reproduced for TREC inspection",
    ],
    correctIndex: 3,
    explanation:
      "The principal broker is responsible for maintaining all required transaction and escrow records for 3 years. Electronic storage is permitted as long as records are secure, legible, and readily retrievable upon TREC audit request.",
    statuteRef: "TREC Rule 1260-02-.40; Rule 1260-02-.09",
  },
  {
    id: "tn-30",
    topic: "Handling of Documents and Record Keeping",
    question:
      "A TREC auditor arrives at a Tennessee brokerage during regular business hours to inspect escrow ledgers and recent residential closing files. What is the principal broker's obligation?",
    options: [
      "Refuse access unless the auditor presents a criminal search warrant from a judge",
      "Ask for 30 days' advance written notice before showing any files",
      "Make all required transaction and trust-account records available for TREC inspection as required by statute and rule",
      "Show only closed transactions and withhold terminated contracts",
    ],
    correctIndex: 2,
    explanation:
      "Under T.C.A. § 62-13-312 and TREC Rule 1260-02-.40, brokerage transaction and escrow records (including cancelled or failed contracts) are subject to TREC inspection without a criminal warrant.",
    statuteRef: "T.C.A. § 62-13-312; Rule 1260-02-.40",
  },

  // =========================================================================
  // DOMAIN 7: Handling of Trust/Escrow Funds (4 Qs — 4/40 official, 10.0%)
  // =========================================================================
  {
    id: "tn-31",
    topic: "Handling of Trust/Escrow Funds",
    question:
      "A buyer hands a $5,000 earnest money check to a Tennessee affiliate broker upon contract acceptance. Under TREC Rule 1260-02-.09, what is the statutory timing rule for depositing earnest money into the brokerage's escrow/trust account?",
    options: [
      "Within a strict statutory 3-calendar-day window with no exceptions",
      "Promptly (without unreasonable delay) upon acceptance of the contract, unless the contract explicitly specifies a different holding arrangement",
      "Within 10 banking days after the home inspection ends",
      "At the closing table so the check does not need to be deposited early",
    ],
    correctIndex: 1,
    explanation:
      "Contrary to a common online myth citing a hard '3-day rule,' TREC Rule 1260-02-.09 requires escrow/earnest money to be deposited 'promptly' upon contract acceptance (unless the parties' written contract specifies otherwise, e.g., holding until acceptance).",
    statuteRef: "TREC Rule 1260-02-.09",
  },
  {
    id: "tn-32",
    topic: "Handling of Trust/Escrow Funds",
    question:
      "A Tennessee principal broker deposits a client's $4,000 earnest money check into the firm's general operating checking account on Friday afternoon, planning to move it to the escrow account on Monday. What violation has occurred?",
    options: [
      "Commingling—mixing client trust funds with personal or brokerage operating funds in violation of T.C.A. § 62-13-312(b)(5) and Rule 1260-02-.09",
      "No violation if the money is transferred within 72 hours",
      "Conversion only if the check bounces",
      "Permissible temporary float under TREC accounting rules",
    ],
    correctIndex: 0,
    explanation:
      "Placing client earnest money into a general business or personal account—even briefly—is illegal commingling under T.C.A. § 62-13-312(b)(5) and Rule 1260-02-.09. Using those funds for business expenses would escalate to conversion.",
    statuteRef: "T.C.A. § 62-13-312(b)(5); Rule 1260-02-.09",
  },
  {
    id: "tn-33",
    topic: "Handling of Trust/Escrow Funds",
    question:
      "A residential purchase contract falls through over a financing contingency, and the buyer and seller BOTH demand the $6,000 earnest money held in the brokerage's escrow account. Can the affiliate broker simply write a refund check to the buyer?",
    options: [
      "Yes—an affiliate broker may release disputed earnest money whenever the financing contingency appears valid",
      "No—the affiliate broker has no unilateral authority to disburse disputed trust funds; under Rule 1260-02-.09, the principal broker may disburse only per written mutual release, court order, interpleader, or a reasonable good-faith interpretation of the contract after proper notice",
      "Yes, if the buyer's lender emails a denial letter to the affiliate broker",
      "No—the brokerage must immediately forfeit the $6,000 to TREC",
    ],
    correctIndex: 1,
    explanation:
      "Under TREC Rule 1260-02-.09, only the escrow holder/principal broker may disburse trust funds—and in a dispute, disbursement requires a written release signed by all parties, a court order/interpleader action, or strict compliance with contract/TREC interpleader rules.",
    statuteRef: "TREC Rule 1260-02-.09",
  },
  {
    id: "tn-34",
    topic: "Handling of Trust/Escrow Funds",
    question:
      "A buyer wants to offer a promissory note or a vintage watch instead of cash as earnest money in a Tennessee home purchase. Under TREC Rule 1260-02-.09, when is non-liquid earnest money permissible?",
    options: [
      "Only if the exact non-cash form of earnest money is clearly disclosed in writing in the contract and expressly accepted by the seller",
      "Never—Tennessee law allows only cashier's checks or wire transfers",
      "Whenever the affiliate broker appraises the item at the earnest money amount",
      "Only if the item is held in the affiliate broker's personal safe",
    ],
    correctIndex: 0,
    explanation:
      "Under TREC Rule 1260-02-.09, non-cash or non-liquid earnest money (such as a promissory note or personal property) may be used only when clearly specified in the written contract so the seller knows and accepts that cash was not deposited.",
    statuteRef: "TREC Rule 1260-02-.09",
  },

  // =========================================================================
  // DOMAIN 8: Other Improper Activities & Consumer Protection (3 Qs — 3/40, 7.5%)
  // =========================================================================
  {
    id: "tn-35",
    topic: "Other Improper Activities and Consumer Protection",
    question:
      "A Tennessee seller asks a listing agent to sign an 'exclusive right-to-sell' agreement with no expiration date—stating 'it stays active until the house sells.' Under T.C.A. § 62-13-312(b)(15), is this listing agreement lawful?",
    options: [
      "Yes, if both parties initial the open-ended clause",
      "Yes, as long as the seller can cancel with 90 days' notice",
      "Yes, for commercial properties only",
      "No—every exclusive listing contract in Tennessee must contain a definite termination/expiration date; open-ended automatic renewals without a fixed end date violate T.C.A. § 62-13-312(b)(15)",
    ],
    correctIndex: 3,
    explanation:
      "T.C.A. § 62-13-312(b)(15) makes it grounds for discipline to fail to include a fixed date of expiration in any written listing agreement.",
    statuteRef: "T.C.A. § 62-13-312(b)(15)",
  },
  {
    id: "tn-36",
    topic: "Other Improper Activities and Consumer Protection",
    question:
      "A Tennessee licensee encourages homeowners in a neighborhood to sell quickly by claiming that families of a particular religion are moving in and property values will plummet. What unlawful practice is this?",
    options: [
      "Puffing",
      "Redlining by a brokerage",
      "Blockbusting (panic selling), which violates both the federal Fair Housing Act and the Tennessee Human Rights Act (T.C.A. § 4-21-601) as well as TREC rules",
      "Permissible market forecasting if supported by MLS statistics",
    ],
    correctIndex: 2,
    explanation:
      "Inducing owners to sell or rent by making representations regarding the entry of protected-class individuals into a neighborhood is illegal blockbusting under the federal Fair Housing Act, T.C.A. § 4-21-601, and T.C.A. § 62-13-312.",
    statuteRef: "T.C.A. § 4-21-601; § 62-13-312",
  },
  {
    id: "tn-37",
    topic: "Other Improper Activities and Consumer Protection",
    question:
      "A listing broker tells a seller: 'Keep $300,000 for yourself, and anything I sell the house for above $300,000 is my commission.' How does Tennessee law view net listings?",
    options: [
      "Encouraged as the standard way to price luxury homes",
      "Mandatory for properties valued under $100,000",
      "Prohibited / improper under Tennessee law because net listings create an inherent conflict of interest between the broker's commission and the seller's best price",
      "Legal only if the broker acts as a Facilitator",
    ],
    correctIndex: 2,
    explanation:
      "Net listings are prohibited under T.C.A. § 62-13-312 and TREC standards because they pit the licensee's financial interest directly against the seller's interest in obtaining the highest net price.",
    statuteRef: "T.C.A. § 62-13-312",
  },

  // =========================================================================
  // DOMAIN 9: Special Areas of Practice (3 Qs — 3/40 official, 7.5%)
  // =========================================================================
  {
    id: "tn-38",
    topic: "Special Areas of Practice",
    question:
      "A buyer signs a contract to purchase a Tennessee timeshare in Gatlinburg WITHOUT having made an on-site inspection of the resort. Under the Tennessee Time-Share Act (T.C.A. § 66-32-114), how many days does the buyer have to cancel the contract?",
    options: [
      "3 business days",
      "10 calendar days",
      "30 calendar days regardless of inspection",
      "15 calendar days (compared to 10 calendar days if the buyer completed an on-site inspection prior to signing)",
    ],
    correctIndex: 3,
    explanation:
      "Under T.C.A. § 66-32-114, a Tennessee timeshare purchaser has a 10-day mutual right of cancellation if they made an on-site inspection prior to signing, and a 15-day right of cancellation if they did NOT make an on-site inspection.",
    statuteRef: "T.C.A. § 66-32-114",
  },
  {
    id: "tn-39",
    topic: "Special Areas of Practice",
    question:
      "A Tennessee affiliate broker manages 12 single-family rental homes for out-of-state investors through her brokerage. Where MUST residential tenant security deposits be held under Tennessee property management rules?",
    options: [
      "In a separate account used only for security deposits / trust funds in a bank or lending institution subject to Tennessee regulation, never commingled with brokerage operating funds",
      "In the affiliate broker's personal checking account so repairs can be paid immediately",
      "In a cash lockbox at the brokerage's main office",
      "Directly in the out-of-state landlord's cryptocurrency wallet",
    ],
    correctIndex: 0,
    explanation:
      "Under T.C.A. § 66-28-301 (URLTA) and TREC Rule 1260-02-.09, tenant security deposits and rental trust monies handled by a brokerage must be placed in a separate escrow/trust account and never commingled with personal or firm operating funds.",
    statuteRef: "T.C.A. § 66-28-301; Rule 1260-02-.09",
  },
  {
    id: "tn-40",
    topic: "Special Areas of Practice",
    question:
      "An unlicensed on-site resident manager employed directly by an apartment owner shows vacant units and collects rent checks for that single owner's building. Under T.C.A. § 62-13-104, does this resident manager need a Tennessee real estate license?",
    options: [
      "Yes—anyone who collects rent in Tennessee must hold an Affiliate Broker license",
      "No—a resident manager employed directly by the property owner to manage that owner's property (and not negotiating sales or working for multiple unrelated owners for a fee) falls under the T.C.A. § 62-13-104 statutory exemption",
      "Yes, unless the building has fewer than 4 units",
      "No, only if the manager also holds a Timeshare Salesperson license",
    ],
    correctIndex: 1,
    explanation:
      "Under T.C.A. § 62-13-104(a)(1), a salaried resident manager or direct employee of the property owner managing the owner's own real estate is exempt from real estate licensure—whereas third-party property management for multiple owners for compensation requires a Tennessee real estate license.",
    statuteRef: "T.C.A. § 62-13-104",
  },
];

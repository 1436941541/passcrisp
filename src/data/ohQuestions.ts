import type { QuizQuestion } from "./stateQuestions";

// 48 Original Ohio State-Law Real Estate Questions
// Aligned to Ohio Division of Real Estate (ODRE) / PSI Salesperson State Outline (40 scored items)
// Covers all 4 official Ohio State blueprint domains:
//   I.   State Governance of the Real Estate Profession (6 Qs — 10% exam weight, 4/40)
//   II.  Licensing Requirements & HB 238 (8 Qs — 15% exam weight, 6/40)
//   III. License Law & Rules of the Commission (18 Qs — 40% exam weight, 16/40)
//   IV.  Brokerage Relationships & Agency Law (16 Qs — 35% exam weight, 14/40)
export const OH_STATE_QUESTIONS: QuizQuestion[] = [
  {
    "id": "oh-1",
    "topic": "State Governance & Commission",
    "question": "How many members serve on the Ohio Real Estate Commission, and how are they appointed under ORC Chapter 4735?",
    "options": [
      "5 members appointed by the Governor with the advice and consent of the Ohio Senate",
      "3 members elected by Ohio licensed brokers",
      "7 members appointed by the Director of Commerce",
      "9 members appointed by the Ohio Association of Realtors"
    ],
    "correctIndex": 0,
    "explanation": "Under ORC § 4735.03, the Ohio Real Estate Commission consists of 5 members appointed by the Governor with the advice and consent of the Senate (four licensed brokers with active experience and one public member).",
    "statuteRef": "ORC § 4735.03"
  },
  {
    "id": "oh-2",
    "topic": "State Governance & Commission",
    "question": "Three separate clients win final civil fraud judgments of $25,000 each against the same Ohio licensed salesperson and exhaust collection efforts. What is the maximum total amount the Ohio Real Estate Recovery Fund may pay across all three claims combined?",
    "options": [
      "$25,000",
      "$40,000",
      "$60,000",
      "$75,000"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC § 4735.12, the Real Estate Recovery Fund's aggregate liability is capped at $40,000 per licensee (there is no separate per-transaction cap). When valid claims exceed $40,000, the fund distributes the $40,000 proportionally among claimants.",
    "statuteRef": "ORC § 4735.12"
  },
  {
    "id": "oh-3",
    "topic": "State Governance & Commission",
    "question": "On July 1, the Superintendent determines that the available balance of the Ohio Real Estate Recovery Fund has fallen below $250,000. What action is authorized at license renewal under ORC § 4735.12?",
    "options": [
      "Immediate suspension of all pending recovery claims until the next legislative budget",
      "A mandatory $50 flat surcharge on every Ohio brokerage office",
      "A special assessment on renewing licensees capped at $10 per license year",
      "Doubling the initial salesperson examination application fee"
    ],
    "correctIndex": 2,
    "explanation": "ORC § 4735.12 requires an annual July 1 balance check. If the Recovery Fund drops below $250,000, ODRE must levy a special renewal assessment capped at $10 per license year; when the balance is above $250,000, no special assessment may be charged.",
    "statuteRef": "ORC § 4735.12"
  },
  {
    "id": "oh-4",
    "topic": "State Governance & Commission",
    "question": "After the Ohio Real Estate Recovery Fund pays a $30,000 judgment on a licensee's behalf, the licensee repays the full principal plus statutory interest and has their license reinstated. What is the Recovery Fund's aggregate cap for new transactions occurring AFTER reinstatement?",
    "options": [
      "$10,000 remaining from the original $40,000 lifetime cap",
      "$0 because reinstated licensees are permanently excluded from fund coverage",
      "$80,000 doubled cap for reinstated licensees",
      "$40,000 reset for new transactions after license reactivation"
    ],
    "correctIndex": 3,
    "explanation": "Under ORC § 4735.12, if a licensee's license is reinstated after repaying the fund in full with interest, the $40,000 aggregate cap resets for new transactions occurring after reactivation.",
    "statuteRef": "ORC § 4735.12"
  },
  {
    "id": "oh-5",
    "topic": "State Governance & Commission",
    "question": "Which state agency oversees the day-to-day licensing, investigations, and administration of Ohio real estate licensees under the Ohio Department of Commerce?",
    "options": [
      "Ohio Division of Real Estate and Professional Licensing (ODRE)",
      "Ohio Secretary of State Business Services",
      "Ohio Department of Taxation",
      "Ohio Supreme Court Board of Professional Conduct"
    ],
    "correctIndex": 0,
    "explanation": "The Ohio Division of Real Estate and Professional Licensing (ODRE), headed by the Superintendent within the Ohio Department of Commerce, administers licensing, audits, and investigations alongside the Ohio Real Estate Commission.",
    "statuteRef": "ORC §§ 4735.03–4735.05"
  },
  {
    "id": "oh-6",
    "topic": "State Governance & Commission",
    "question": "Which disciplinary sanction can the Ohio Real Estate Commission impose after finding a licensee guilty of a violation under ORC § 4735.18?",
    "options": [
      "Criminal imprisonment in county jail",
      "License suspension, revocation, public reprimand, mandatory education, or monetary civil penalty",
      "Forcing the brokerage to refund a buyer's mortgage origination fee",
      "Issuing a civil money judgment for breach of a private purchase contract"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC §§ 4735.051 and 4735.18, the Commission has administrative disciplinary authority to reprimand, fine, require additional education, or suspend/revoke a license, but it cannot impose criminal incarceration or award private civil contract damages.",
    "statuteRef": "ORC §§ 4735.051, 4735.18"
  },
  {
    "id": "oh-7",
    "topic": "Licensing Requirements",
    "question": "Under Ohio House Bill 238 (effective April 9, 2025), how many total pre-licensing education hours are required for an Ohio Real Estate Salesperson applicant?",
    "options": [
      "75 hours total",
      "120 hours total (40h Principles, 40h Ohio Law, 20h Finance, 20h Appraisal)",
      "100 hours total (40h Principles, 40h Ohio Law, 10h Finance, 10h Appraisal)",
      "180 hours total"
    ],
    "correctIndex": 2,
    "explanation": "Effective April 9, 2025, HB 238 amended ORC § 4735.09 to reduce Ohio salesperson pre-licensing from 120 hours to 100 hours by trimming Real Estate Finance and Appraisal from 20 hours each to 10 hours each.",
    "statuteRef": "ORC § 4735.09 (HB 238)"
  },
  {
    "id": "oh-8",
    "topic": "Licensing Requirements",
    "question": "Which type of institution is legally authorized to offer the required Ohio real estate salesperson pre-licensing courses under ORC § 4735.09?",
    "options": [
      "Any private brokerage firm that employs at least 10 agents",
      "Any national online test-prep website regardless of accreditation",
      "Local county boards of Realtors without higher-education affiliation",
      "An institution of higher education that awards at least an associate degree"
    ],
    "correctIndex": 3,
    "explanation": "ORC § 4735.09 requires Ohio real estate pre-licensing courses to be taken at an institution of higher education that awards a degree in at least a two-year program (associate degree or higher).",
    "statuteRef": "ORC § 4735.09"
  },
  {
    "id": "oh-9",
    "topic": "Licensing Requirements",
    "question": "Before an applicant can sit for the Ohio Real Estate Salesperson examination, what brokerage affiliation requirement applies under ORC § 4735.09?",
    "options": [
      "The applicant must already be sponsored by a licensed Ohio real estate broker on the application",
      "Applicants take the exam first and have 180 days afterward to find a broker",
      "Only broker applicants need sponsorship; salesperson applicants apply independently",
      "Sponsorship is required only after completing 20 hours of post-licensing education"
    ],
    "correctIndex": 0,
    "explanation": "Unlike many states where candidates test first and pick a broker later, Ohio requires salesperson applicants to have a sponsoring Ohio broker sign their application before ODRE authorizes them to sit for the PSI exam.",
    "statuteRef": "ORC § 4735.09"
  },
  {
    "id": "oh-10",
    "topic": "Licensing Requirements",
    "question": "How did House Bill 238 (effective April 9, 2025) change the college education requirement for Ohio Real Estate Broker applicants?",
    "options": [
      "It raised the requirement from an associate degree to a bachelor's degree",
      "It eliminated the prior 90-college-credit mandate while retaining the four 30-hour business courses",
      "It abolished all broker coursework and relies solely on transaction count",
      "It exempted broker applicants from taking the Ohio state exam portion"
    ],
    "correctIndex": 1,
    "explanation": "Under HB 238 (ORC § 4735.07), Ohio eliminated the longstanding 90-college-credit requirement for brokers. Applicants still must complete four 30-hour courses (Financial Management, Business Law, HR/Personnel Management, and Business Economics), though no longer for college credit.",
    "statuteRef": "ORC § 4735.07 (HB 238)"
  },
  {
    "id": "oh-11",
    "topic": "Licensing Requirements",
    "question": "What minimum active sales experience and transaction volume must an Ohio Real Estate Broker applicant demonstrate within the past 5 years?",
    "options": [
      "1 year as an active salesperson and 10 closed transactions",
      "3 years as an active salesperson and 30 closed transactions",
      "2 years as an active salesperson and 20 closed real estate transactions",
      "5 years as an active salesperson with no transaction minimum"
    ],
    "correctIndex": 2,
    "explanation": "Under ORC § 4735.07, Ohio broker applicants must have at least 2 years of active licensed salesperson experience within the past 5 years and have completed at least 20 real estate transactions (qualifying leases of 1+ year count as 0.5 transaction each).",
    "statuteRef": "ORC § 4735.07"
  },
  {
    "id": "oh-12",
    "topic": "Licensing Requirements",
    "question": "A newly licensed Ohio real estate salesperson receives their license on March 10. What post-licensing education must they complete to keep the license active?",
    "options": [
      "10 hours within 6 months of licensure",
      "30 hours of continuing education within 12 months of initial licensure",
      "No post-licensing education is required until the first 3-year renewal cycle",
      "20 hours of post-licensing education within 12 months of initial licensure"
    ],
    "correctIndex": 3,
    "explanation": "Under ORC § 4735.09 and ODRE rules, new Ohio salespersons must complete a 20-hour post-licensing course within 12 months of initial licensure, in addition to subsequent 3-year continuing education cycles.",
    "statuteRef": "ORC § 4735.09; ODRE Post-Licensing"
  },
  {
    "id": "oh-13",
    "topic": "Licensing Requirements",
    "question": "Every 3 years (by the licensee's birthday), how many hours of continuing education (CE) must an active Ohio salesperson under age 70 complete, and what core topics are mandatory?",
    "options": [
      "30 hours total, including 3 hours Core Law, 3 hours Civil Rights, and 3 hours Canons of Ethics",
      "15 hours total, including 3 hours of Ethics only",
      "24 hours total, including 6 hours of Ohio Law",
      "45 hours total, with no mandatory core topic breakdown"
    ],
    "correctIndex": 0,
    "explanation": "Under ORC § 4735.141, active Ohio licensees under age 70 must complete 30 hours of CE every 3 years by their birthday, including 9 mandatory core hours: 3 hours Core Law, 3 hours Civil Rights, and 3 hours Canons of Ethics. Licensees age 70+ need only the 9 core hours.",
    "statuteRef": "ORC § 4735.141"
  },
  {
    "id": "oh-14",
    "topic": "Licensing Requirements",
    "question": "An applicant passes the National portion of the Ohio Salesperson exam but fails the Ohio State portion. What is the correct procedure to retake only the failed State portion?",
    "options": [
      "Log directly into PSI and rebook the State portion immediately without notifying ODRE",
      "Submit an online Retake Application and fee to ODRE first, then schedule with PSI after ODRE re-authorizes eligibility",
      "Retake both National and State portions because partial passes expire after 30 days",
      "Mail a paper retake voucher signed by the sponsoring broker directly to PSI"
    ],
    "correctIndex": 1,
    "explanation": "Ohio preserves a passing single-portion score within the 12-month eligibility window, but candidates cannot book a retake directly through PSI. You must first submit an online Retake Application to ODRE (no paper applications) and wait for ODRE to notify PSI.",
    "statuteRef": "ODRE / PSI Candidate Bulletin"
  },
  {
    "id": "oh-15",
    "topic": "License Law & Commission Rules",
    "question": "Under ORC § 4735.01, which of the following individuals is REQUIRED to hold an Ohio real estate license?",
    "options": [
      "A property owner selling their own home without compensation from another party",
      "An attorney-at-law performing duties strictly incident to representing a client in a legal matter",
      "An auctioneer conducting a real estate auction for a fee without a real estate license",
      "A court-appointed executor selling estate property under a probate court order"
    ],
    "correctIndex": 2,
    "explanation": "Under ORC § 4735.01, auctioning real estate for another for a fee is a regulated real estate brokerage activity requiring an Ohio real estate license (in addition to auctioneer licensing). Owners, court-appointed fiduciaries, and attorneys acting strictly in legal representation are exempt.",
    "statuteRef": "ORC § 4735.01"
  },
  {
    "id": "oh-16",
    "topic": "License Law & Commission Rules",
    "question": "A licensed Ohio broker opens two satellite branch offices in neighboring counties. What physical signage rule applies under ORC § 4735.16?",
    "options": [
      "Only the main headquarters requires exterior brokerage signage",
      "Branch offices are exempt from signage rules if the broker lists their name online",
      "Branch offices may display only the local team name without the brokerage name",
      "Each branch office must display a sign clearly identifying the licensee as a real estate broker"
    ],
    "correctIndex": 3,
    "explanation": "Under ORC § 4735.16, every place of business maintained by an Ohio real estate broker—including every branch office—must maintain a sign identifying the holder as a real estate broker.",
    "statuteRef": "ORC § 4735.16"
  },
  {
    "id": "oh-17",
    "topic": "License Law & Commission Rules",
    "question": "A group of four Ohio salespersons forms 'Buckeye Premier Home Team' and runs social media ads. Under OAC 1301:5-1-02 and 1301:5-1-21, what MUST appear in every team advertisement?",
    "options": [
      "The brokerage name registered with ODRE in equal or greater prominence as required by OAC 1301:5-1-02, without implying the team is an independent brokerage",
      "Only the team name and the team leader's cell phone number",
      "The team's LLC registration number in place of the sponsoring broker's name",
      "The personal home address of each team member"
    ],
    "correctIndex": 0,
    "explanation": "Under OAC 1301:5-1-21 and 1301:5-1-02, team advertising must include the licensed brokerage name as registered with ODRE and may not mislead consumers into believing the team is a separate brokerage.",
    "statuteRef": "OAC 1301:5-1-02, 1301:5-1-21"
  },
  {
    "id": "oh-18",
    "topic": "License Law & Commission Rules",
    "question": "How long must an Ohio real estate broker retain complete copies of all listings, offers, earnest money receipts, trust account ledgers, and closing statements?",
    "options": [
      "1 year",
      "3 years",
      "2 years",
      "7 years"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC § 4735.18(A)(24) and OAC 1301:5-5-09, Ohio brokers must keep complete and accurate records of all real estate transactions and trust account ledgers for at least 3 years from the date of the transaction or termination.",
    "statuteRef": "ORC § 4735.18(A)(24); OAC 1301:5-5-09"
  },
  {
    "id": "oh-19",
    "topic": "License Law & Commission Rules",
    "question": "Under OAC 1301:5-5-08, how must an Ohio broker handle earnest money and client funds received in a real estate transaction?",
    "options": [
      "Deposit them into the brokerage's general operating account and track them on a spreadsheet",
      "Hold the uncashed check in the salesperson's desk drawer until the day of closing without written consent",
      "Deposit them into a separate, properly designated special or trust bank account, kept apart from personal or operating funds",
      "Transfer them directly to the seller's personal checking account upon offer acceptance"
    ],
    "correctIndex": 2,
    "explanation": "OAC 1301:5-5-08 requires brokers to maintain a separate, properly designated trust/special account for client funds. Mixing client earnest money with brokerage operating or personal funds is illegal commingling under ORC § 4735.18.",
    "statuteRef": "OAC 1301:5-5-08; ORC § 4735.18"
  },
  {
    "id": "oh-20",
    "topic": "License Law & Commission Rules",
    "question": "Which two protected classes are explicitly covered by Ohio Fair Housing law (ORC § 4112.02(H)) IN ADDITION to the seven federal Fair Housing Act classes?",
    "options": [
      "Age and marital status",
      "Source of income and student status",
      "Political affiliation and occupation",
      "Ancestry and military status"
    ],
    "correctIndex": 3,
    "explanation": "Ohio Fair Housing law (ORC § 4112.02(H)) covers 9 protected classes: the 7 federal classes (race, color, religion, sex, national origin, disability, familial status) plus ancestry and military status.",
    "statuteRef": "ORC § 4112.02(H)"
  },
  {
    "id": "oh-21",
    "topic": "License Law & Commission Rules",
    "question": "Which state agency investigates housing discrimination complaints filed under Ohio Revised Code Chapter 4112?",
    "options": [
      "Ohio Civil Rights Commission (OCRC)",
      "Ohio Department of Insurance",
      "Ohio Bureau of Workers' Compensation",
      "Ohio Attorney General Consumer Protection Division exclusively"
    ],
    "correctIndex": 0,
    "explanation": "The Ohio Civil Rights Commission (OCRC) investigates and enforces housing discrimination claims brought under ORC Chapter 4112 (in addition to private lawsuits in common pleas court).",
    "statuteRef": "ORC Chapter 4112"
  },
  {
    "id": "oh-22",
    "topic": "License Law & Commission Rules",
    "question": "A buyer signs a purchase contract for an Ohio 2-unit residential property BEFORE receiving the seller's Residential Property Disclosure Form. Two days later, the seller delivers the form. Under ORC § 5302.30, what is the buyer's statutory rescission window?",
    "options": [
      "24 hours from receipt",
      "3 business days after receipt of the form (capped at 30 days after acceptance or closing, whichever comes first)",
      "10 calendar days regardless of closing date",
      "No rescission right exists once the buyer signs the offer"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC § 5302.30, if a buyer does not receive the Residential Property Disclosure Form prior to signing the contract (or receives a late amendment), the buyer may rescind in writing within 3 business days after receipt—expiring at the earliest of closing, 30 days after seller acceptance, or 3 business days after receipt.",
    "statuteRef": "ORC § 5302.30"
  },
  {
    "id": "oh-23",
    "topic": "License Law & Commission Rules",
    "question": "If a buyer mails a signed written notice of rescission under ORC § 5302.30 via regular U.S. mail before the 3-business-day deadline, when is the rescission notice legally effective?",
    "options": [
      "Only when the seller physically signs a return receipt",
      "Three business days after the seller's broker opens the envelope",
      "On the date of the postmark",
      "Regular mail is invalid; rescission must be served by a county sheriff"
    ],
    "correctIndex": 2,
    "explanation": "Under ORC § 5302.30(K), a buyer's signed and dated rescission notice delivered by regular mail is effective on the date of the postmark (provided it is timely and prior to closing/30-day cap).",
    "statuteRef": "ORC § 5302.30(K)"
  },
  {
    "id": "oh-24",
    "topic": "License Law & Commission Rules",
    "question": "An Ohio buyer receives a late Residential Property Disclosure Form 29 days after the seller accepted the purchase contract, with closing set for Day 35. When does the buyer's statutory rescission right under ORC § 5302.30 expire?",
    "options": [
      "On Day 32 (full 3 business days after receipt)",
      "On Day 35 at closing",
      "Never, because the seller delivered the form late",
      "On Day 30 (30 days after seller acceptance—the earliest of the statutory cutoffs)"
    ],
    "correctIndex": 3,
    "explanation": "ORC § 5302.30 extinguishes the buyer's statutory rescission right at the EARLIEST of: (1) closing, (2) 30 days after seller acceptance, or (3) 3 business days after receipt. Because Day 30 arrives before the 3-business-day mark, the right expires at Day 30.",
    "statuteRef": "ORC § 5302.30"
  },
  {
    "id": "oh-25",
    "topic": "License Law & Commission Rules",
    "question": "Under ORC § 4735.18, an Ohio salesperson wants to sell their own personal residence as a For Sale By Owner (FSBO) without listing it through their brokerage. What must the salesperson do?",
    "options": [
      "Disclose their status as a licensed Ohio real estate agent in all advertising and in writing to prospective buyers",
      "Nothing—license law does not apply when selling personal property",
      "Place their license on inactive status before putting a yard sign up",
      "Pay a mandatory 3% referral fee to the Ohio Real Estate Commission"
    ],
    "correctIndex": 0,
    "explanation": "Under ORC § 4735.18 and OAC 1301:5-1-02, an Ohio licensee buying or selling property on their own behalf must disclose their licensed status in advertisements and in writing to the other party to avoid undisclosed self-dealing.",
    "statuteRef": "ORC § 4735.18; OAC 1301:5-1-02"
  },
  {
    "id": "oh-26",
    "topic": "License Law & Commission Rules",
    "question": "A grateful buyer hands an Ohio salesperson a $500 cash bonus at the closing table for going above and beyond. May the salesperson accept and pocket this $500 directly?",
    "options": [
      "Yes, because it is a voluntary gift after closing",
      "No—an Ohio salesperson may only receive real estate compensation from their sponsoring broker",
      "Yes, as long as the salesperson reports it on their personal tax return",
      "Yes, provided the title company notes it on the settlement statement"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC § 4735.20 and § 4735.18, a salesperson may never accept real estate compensation, bonuses, or referral fees directly from anyone other than their licensed sponsoring broker.",
    "statuteRef": "ORC §§ 4735.18, 4735.20"
  },
  {
    "id": "oh-27",
    "topic": "License Law & Commission Rules",
    "question": "An Ohio listing agent leaves a 'For Sale' sign on a property without the owner's authorization, hoping to generate buyer leads. What violation has occurred under ORC § 4735.18?",
    "options": [
      "No violation if the property is vacant",
      "A minor MLS rule issue that ODRE does not regulate",
      "Placing a sign or offering property for sale without the owner's knowledge or written consent is a disciplinable offense",
      "Permissible for up to 72 hours while awaiting a signed listing"
    ],
    "correctIndex": 2,
    "explanation": "ORC § 4735.18(A)(17) and (A)(20) strictly prohibit placing a sign on any property or offering real property for sale without the owner's authorization.",
    "statuteRef": "ORC § 4735.18(A)(17), (20)"
  },
  {
    "id": "oh-28",
    "topic": "License Law & Commission Rules",
    "question": "An Ohio brokerage advertises a 'guaranteed $250 gift card to any buyer who closes with us.' Under Ohio license law, when is a consumer rebate or inducement generally permissible?",
    "options": [
      "Never—all consumer rebates are banned in Ohio",
      "Only if paid in cash outside of closing so the lender does not see it",
      "Only when offered by a salesperson personally without broker knowledge",
      "When clearly disclosed to all parties (including the lender on the closing disclosure) and paid through the brokerage in compliance with ORC § 4735.20"
    ],
    "correctIndex": 3,
    "explanation": "Ohio permits brokerages to offer inducements/rebates to a party to the transaction (not unlicensed third-party finders) when properly disclosed to all parties and lenders and handled through the brokerage.",
    "statuteRef": "ORC § 4735.20"
  },
  {
    "id": "oh-29",
    "topic": "License Law & Commission Rules",
    "question": "A seller asks an Ohio listing agent to place an ad promising 'Free Home Warranty—No Strings Attached' even though the buyer must use the agent's affiliated mortgage company to qualify. Why does this violate ORC § 4735.18?",
    "options": [
      "It constitutes false, misleading, or inaccurate advertising by omitting a material condition",
      "Home warranties are illegal in Ohio",
      "Only buyers may advertise home warranties",
      "It violates the 100-hour HB 238 education rule"
    ],
    "correctIndex": 0,
    "explanation": "ORC § 4735.18(A)(21) prohibits publishing advertising that is misleading or inaccurate in any material particular or misrepresents any terms or conditions of an offer.",
    "statuteRef": "ORC § 4735.18(A)(21)"
  },
  {
    "id": "oh-30",
    "topic": "License Law & Commission Rules",
    "question": "When an Ohio salesperson transfers from Brokerage A to Brokerage B, what must happen before the salesperson may legally conduct real estate activities for Brokerage B?",
    "options": [
      "They may begin immediately as long as they email Brokerage A",
      "The transfer must be submitted to and processed by ODRE, and the license must be properly affiliated with Brokerage B",
      "They must retake the 40-question Ohio State exam",
      "They may continue working for both brokerages simultaneously during a 30-day transition"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC § 4735.13, a salesperson may be affiliated with only one Ohio broker at a time and may not perform licensed acts for a new broker until the transfer is properly filed and processed through ODRE.",
    "statuteRef": "ORC § 4735.13"
  },
  {
    "id": "oh-31",
    "topic": "License Law & Commission Rules",
    "question": "An Ohio broker pays a $300 'thank-you' referral fee to an unlicensed past client who introduced a new homebuyer. Is this legal under ORC § 4735.20?",
    "options": [
      "Yes, if the payment is under $600",
      "Yes, as long as the past client signed a W-9 form",
      "No—paying any commission, fee, or valuable consideration to an unlicensed person for procuring a real estate client is illegal",
      "Yes, if the broker calls it a marketing consulting fee"
    ],
    "correctIndex": 2,
    "explanation": "ORC § 4735.20 strictly prohibits paying a commission, fee, or other valuable consideration to an unlicensed person for performing real estate brokerage acts, including procuring prospects for a fee.",
    "statuteRef": "ORC § 4735.20"
  },
  {
    "id": "oh-32",
    "topic": "License Law & Commission Rules",
    "question": "A property manager in Ohio manages 12 single-family rental homes for three different investors, collecting rents and negotiating leases for a monthly percentage fee. Does this require an Ohio real estate license?",
    "options": [
      "No, property management is completely exempt from ORC Chapter 4735",
      "Only if the properties are commercial buildings",
      "No, as long as each lease is under 12 months",
      "Yes—leasing, renting, or collecting rent on real estate owned by others for a fee requires an Ohio real estate license"
    ],
    "correctIndex": 3,
    "explanation": "Under ORC § 4735.01, negotiating leases, renting, or offering to rent real estate for another for a fee requires an Ohio real estate license (with narrow statutory exceptions such as on-site salaried employees of an owner performing limited clerical tasks).",
    "statuteRef": "ORC § 4735.01"
  },
  {
    "id": "oh-33",
    "topic": "Brokerage Relationships & Agency",
    "question": "Under ORC § 4735.55, when MUST an Ohio licensee obtain a signed written agency agreement when representing a residential seller?",
    "options": [
      "Prior to marketing, advertising, or showing the residential property on the seller's behalf",
      "Only at the closing table so the title company can disburse commission",
      "Within 5 business days after listing the home on the MLS",
      "Written agency agreements are optional in Ohio as long as both sides agree verbally"
    ],
    "correctIndex": 0,
    "explanation": "Under ORC § 4735.55, a licensee must have a written agency agreement before marketing, advertising, or showing a residential property for a seller, before submitting a written offer for a buyer, or before submitting an offer on a residential lease exceeding 18 months.",
    "statuteRef": "ORC § 4735.55"
  },
  {
    "id": "oh-34",
    "topic": "Brokerage Relationships & Agency",
    "question": "Which mandatory element MUST be included in every written Ohio residential agency agreement under ORC § 4735.55?",
    "options": [
      "An automatic renewal clause that extends the contract every 90 days unless canceled",
      "A definite expiration date, federal/state fair housing and blockbusting notices, HUD Equal Housing logo, and a conspicuous statement that brokerage fees are negotiable",
      "A fixed 6% state-mandated commission rate",
      "A waiver of the seller's Residential Property Disclosure Form"
    ],
    "correctIndex": 1,
    "explanation": "ORC § 4735.55 mandates a definite expiration date (automatic renewal clauses are prohibited), state and federal fair housing statements, the definition/prohibition of blockbusting, the Equal Housing Opportunity logo/statement, and a conspicuous notice that commission rates are not set by law and are negotiable.",
    "statuteRef": "ORC § 4735.55"
  },
  {
    "id": "oh-35",
    "topic": "Brokerage Relationships & Agency",
    "question": "Under ORC § 4735.55, a written agency agreement is also required before submitting an offer on a residential lease if the lease term exceeds how many months?",
    "options": [
      "6 months",
      "12 months",
      "18 months",
      "24 months"
    ],
    "correctIndex": 2,
    "explanation": "Ohio's written agency agreement mandate under ORC § 4735.55 applies to residential leases with a term exceeding 18 months.",
    "statuteRef": "ORC § 4735.55"
  },
  {
    "id": "oh-36",
    "topic": "Brokerage Relationships & Agency",
    "question": "When must the Ohio Agency Disclosure Statement (separate from the Consumer Guide to Agency Relationships) be presented and signed in a typical residential purchase transaction under ORC § 4735.58?",
    "options": [
      "At the very first phone call before discussing any property",
      "Only after the home inspection contingency is satisfied",
      "Only if dual agency occurs; single-agency transactions never use it",
      "Prior to preparing or presenting a written offer to the seller (or as soon as practicable prior to the seller's review)"
    ],
    "correctIndex": 3,
    "explanation": "Under ORC § 4735.58, the Agency Disclosure Statement is a transaction-specific form confirming who represents whom and must be delivered/signed prior to presenting the offer to the seller (not simply equated to generic 'first substantive contact' rules from other states).",
    "statuteRef": "ORC § 4735.58"
  },
  {
    "id": "oh-37",
    "topic": "Brokerage Relationships & Agency",
    "question": "What is the purpose of Ohio's 'Consumer Guide to Agency Relationships' under ORC § 4735.56?",
    "options": [
      "It explains the brokerage's agency policies (seller, buyer, dual, and split agency) and must be provided before showing a property or discussing confidential information",
      "It is a binding listing contract that sets the brokerage commission",
      "It replaces the Residential Property Disclosure Form for FSBO sellers",
      "It is an internal ODRE audit form never shown to consumers"
    ],
    "correctIndex": 0,
    "explanation": "Under ORC § 4735.56, each brokerage must maintain a written brokerage policy on agency and provide the Consumer Guide to Agency Relationships to consumers early—before showing a home, gathering confidential financial info, or taking a listing.",
    "statuteRef": "ORC § 4735.56"
  },
  {
    "id": "oh-38",
    "topic": "Brokerage Relationships & Agency",
    "question": "When is Dual Agency legally permissible in an Ohio real estate transaction under ORC §§ 4735.70–4735.71?",
    "options": [
      "Dual agency is strictly illegal in Ohio under all circumstances",
      "Only when both buyer and seller receive full disclosure of dual agency limitations and give informed written consent on the Agency Disclosure Statement",
      "Whenever the managing broker verbally approves it before closing",
      "Automatically whenever two agents in different brokerages cooperate on the MLS"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC §§ 4735.70–4735.71, dual agency is permitted in Ohio only with full prior disclosure and informed written consent of both buyer and seller.",
    "statuteRef": "ORC §§ 4735.70–4735.71"
  },
  {
    "id": "oh-39",
    "topic": "Brokerage Relationships & Agency",
    "question": "An Ohio real estate licensee wants to purchase a home listed by their own brokerage and asks the seller to sign a Dual Agency consent so the licensee can represent both themselves and the seller. Is this allowed?",
    "options": [
      "Yes, if the seller signs the Agency Disclosure Statement",
      "Yes, provided the licensee waives their buyer-side commission",
      "No—under ORC § 4735.71, a licensee may NEVER act as a dual agent in a transaction in which the licensee is a party (buyer or seller)",
      "Yes, if the managing broker co-signs the purchase contract"
    ],
    "correctIndex": 2,
    "explanation": "ORC § 4735.71 expressly prohibits a licensee from acting as a dual agent when the licensee (or an entity in which the licensee has a controlling interest) is a party to the transaction.",
    "statuteRef": "ORC § 4735.71"
  },
  {
    "id": "oh-40",
    "topic": "Brokerage Relationships & Agency",
    "question": "In an Ohio brokerage, Agent Amy represents the seller and Agent Ben (in the same brokerage) represents the buyer on the same house. What is the agency status of the brokerage and its managing broker?",
    "options": [
      "Single agency—no dual agency exists because two different agents are involved",
      "Neither agent owes confidentiality to their respective client",
      "Agent Amy automatically becomes a subagent of the buyer",
      "The brokerage and managing broker are dual agents (split agency), requiring informed written consent from both parties"
    ],
    "correctIndex": 3,
    "explanation": "Under ORC § 4735.70, when two different licensees affiliated with the same brokerage represent opposite sides of a transaction, the brokerage and its management-level licensees act as dual agents and must obtain informed written consent from both parties.",
    "statuteRef": "ORC § 4735.70"
  },
  {
    "id": "oh-41",
    "topic": "Brokerage Relationships & Agency",
    "question": "During a disclosed dual agency transaction in Ohio, the buyer whispers to the dual agent, 'I'm willing to pay up to $20,000 above list price if needed.' What must the dual agent do?",
    "options": [
      "Keep the buyer's confidential price willingness private unless the buyer gives written permission to disclose it",
      "Immediately tell the seller so the seller gets the highest price",
      "Tell the seller only if the seller asks directly",
      "Withdraw from the transaction immediately and forfeit all duties"
    ],
    "correctIndex": 0,
    "explanation": "Under ORC § 4735.72, a dual agent may NOT disclose confidential information—such as a buyer's willingness to pay more or a seller's willingness to accept less—without the client's express written consent.",
    "statuteRef": "ORC § 4735.72"
  },
  {
    "id": "oh-42",
    "topic": "Brokerage Relationships & Agency",
    "question": "Under ORC § 4735.63, what duty does an Ohio seller's agent owe regarding written purchase offers received prior to closing?",
    "options": [
      "Hold back lowball offers so the seller does not get offended",
      "Present all written offers to the seller in a timely manner unless the seller has explicitly waived presentation in writing",
      "Stop presenting backup offers once the seller verbally agrees to an offer",
      "Present only offers accompanied by a 20% down payment"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC § 4735.63, a seller's agent must timely present all offers and counteroffers to the seller, even if the property is already subject to a contract, unless the seller instructs otherwise in writing.",
    "statuteRef": "ORC § 4735.63"
  },
  {
    "id": "oh-43",
    "topic": "Brokerage Relationships & Agency",
    "question": "An Ohio listing agent learns that the seller is going through a divorce and is desperate to sell within 30 days. The agent shares this with a buyer's agent to encourage a quick offer. Which statutory duty was breached?",
    "options": [
      "Duty to account for earnest money",
      "Duty to disclose material physical defects",
      "Fiduciary duty of confidentiality under ORC § 4735.62 (which continues even after agency terminates)",
      "No duty was breached because divorce is a public record"
    ],
    "correctIndex": 2,
    "explanation": "Under ORC § 4735.62, a licensee owes a statutory fiduciary duty to maintain client confidentiality (including personal motivation or financial urgency) unless the client authorizes disclosure—and this duty survives termination of the agency relationship.",
    "statuteRef": "ORC § 4735.62"
  },
  {
    "id": "oh-44",
    "topic": "Brokerage Relationships & Agency",
    "question": "Does an Ohio seller's agent breach the duty of confidentiality by disclosing a known, hidden foundation crack to an unrepresented buyer?",
    "options": [
      "Yes—all facts about the house are confidential client information",
      "Yes, unless the buyer hires a licensed home inspector first",
      "Only if the repair cost exceeds $10,000",
      "No—material physical defects are NOT protected confidential information and must be disclosed honestly to all parties"
    ],
    "correctIndex": 3,
    "explanation": "Under ORC §§ 4735.62 and 4735.67, material facts regarding the physical condition of the property are never protected as confidential client information; licensees must disclose known material defects honestly to prospective buyers.",
    "statuteRef": "ORC §§ 4735.62, 4735.67"
  },
  {
    "id": "oh-45",
    "topic": "Brokerage Relationships & Agency",
    "question": "If a buyer's agent in Ohio is paid their commission out of the seller's proceeds at closing (or via cooperative compensation from the listing brokerage), who does the buyer's agent represent?",
    "options": [
      "Still the buyer—under ORC § 4735.53(D), the source of compensation alone does not determine or alter agency relationships",
      "The seller, because whoever pays the commission creates the agency",
      "Both buyer and seller automatically as a dual agent",
      "Neither party; the agent becomes a transaction coordinator"
    ],
    "correctIndex": 0,
    "explanation": "Under ORC § 4735.53(D), payment of compensation by a seller or listing brokerage does not by itself create an agency relationship with the payer or change a buyer's agent into a seller's or dual agent.",
    "statuteRef": "ORC § 4735.53(D)"
  },
  {
    "id": "oh-46",
    "topic": "Brokerage Relationships & Agency",
    "question": "A buyer's agent shows a client a property listed by another brokerage. The buyer asks if the agent can also show three other homes to other buyer clients looking in the same neighborhood and price range. Under ORC § 4735.65, is this allowed?",
    "options": [
      "No—showing competing properties to other buyers violates loyalty",
      "Yes—a buyer's agent does not breach any duty by showing the same properties to other prospective buyers",
      "Only if the first buyer signs a dual agency waiver",
      "Only for commercial properties, never residential"
    ],
    "correctIndex": 1,
    "explanation": "Under ORC § 4735.65(B), a buyer's agent does not breach any duty or obligation to a client by showing properties in which the client is interested to other prospective buyers.",
    "statuteRef": "ORC § 4735.65"
  },
  {
    "id": "oh-47",
    "topic": "Brokerage Relationships & Agency",
    "question": "A seller's listing agreement with an Ohio brokerage expires on June 30 without a sale. On July 15, the former listing agent represents a buyer making an offer on that same home. What ongoing duty does the agent still owe the former seller?",
    "options": [
      "None—all duties ended on June 30",
      "The agent must still market the property for 90 more days",
      "Continuing confidentiality regarding any non-public confidential information learned during the prior listing (such as the seller's bottom-line price)",
      "The agent is permanently barred from ever showing the home"
    ],
    "correctIndex": 2,
    "explanation": "Under ORC § 4735.62, a licensee's duty to protect confidential client information continues indefinitely after the agency relationship ends, unless the former client gives written consent or the information becomes public through no fault of the licensee.",
    "statuteRef": "ORC § 4735.62"
  },
  {
    "id": "oh-48",
    "topic": "Brokerage Relationships & Agency",
    "question": "An unrepresented buyer walks into an Ohio listing agent's open house and asks, 'Do you think the seller would take $20,000 less?' Before answering or gathering confidential information, what must the listing agent do?",
    "options": [
      "Tell the buyer the seller's lowest acceptable price to close the deal",
      "Have the buyer sign an exclusive buyer representation agreement on the spot",
      "Refuse to let the buyer tour the open house",
      "Disclose that the agent represents the seller (provide the Consumer Guide to Agency Relationships) and avoid giving negotiation advice adverse to the seller"
    ],
    "correctIndex": 3,
    "explanation": "Under ORC §§ 4735.56 and 4735.63, a seller's agent must disclose their representation of the seller (and provide the Consumer Guide when moving beyond general open-house info) and may never advise an unrepresented buyer to offer less than list price against the seller's interests.",
    "statuteRef": "ORC §§ 4735.56, 4735.63"
  }
];

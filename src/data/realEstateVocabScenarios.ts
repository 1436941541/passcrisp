import type { VocabDomain } from "./realEstateVocab";

export interface VocabScenarioQuestion {
  id: string;
  domain: VocabDomain;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  rationale: string;
  distractorTraps: Record<number, string>;
  featured?: boolean;
}

export const VOCAB_SCENARIO_QUESTIONS: VocabScenarioQuestion[] = [
  // Property & Land Use (7)
  {
    id: "vs-01",
    domain: "Property & Land Use",
    featured: true,
    prompt:
      "A bakery tenant bolts a $28,000 commercial pizza oven into the floor of a leased retail unit. Two weeks before the 5-year lease expires, the tenant unbolts the oven and repairs the floor holes. The landlord sues to keep the oven. Under real estate law, what is the oven?",
    options: [
      "A residential fixture that passes with the real property",
      "A trade fixture that remains the tenant's personal property",
      "An appurtenance running with the land",
      "An illegal encroachment on the landlord's estate",
    ],
    correctIndex: 1,
    rationale:
      "Business equipment installed by a commercial tenant to run a trade is a trade fixture—personal property that the tenant may remove before lease expiration provided any removal damage is repaired.",
    distractorTraps: {
      0: "Ordinary fixtures become real property, but commercial business equipment installed by a tenant is carved out as a trade fixture.",
      2: "Appurtenances are rights or improvements attached to land (like easements), not removable commercial equipment.",
      3: "An encroachment is an unauthorized physical intrusion across a neighbor's boundary line.",
    },
  },
  {
    id: "vs-02",
    domain: "Property & Land Use",
    featured: true,
    prompt:
      "A homebuyer orders a boundary survey before closing and discovers that the neighbor's wooden privacy fence extends 18 inches across the property line onto the subject lot without any recorded agreement. What has the survey uncovered?",
    options: [
      "An easement appurtenant",
      "An easement in gross",
      "An encroachment",
      "A prescriptive license",
    ],
    correctIndex: 2,
    rationale:
      "An encroachment is an unauthorized physical intrusion of a structure or improvement onto another owner's land, normally revealed by a physical survey rather than a title search.",
    distractorTraps: {
      0: "An easement appurtenant is a legal right to use an adjacent parcel, not an unpermitted fence crossing the line.",
      1: "An easement in gross is a legal commercial or personal use right (like utility lines), not a physical boundary error.",
      3: "A license is revocable permission granted by an owner; here no permission or agreement exists.",
    },
  },
  {
    id: "vs-03",
    domain: "Property & Land Use",
    prompt:
      "Over 30 years, slow river currents deposit silt along the bank of a farmer's riverfront tract, adding half an acre of dry land to the property. By what legal process did the farmer gain title to this new soil?",
    options: ["Avulsion", "Accretion", "Escheat", "Condemnation"],
    correctIndex: 1,
    rationale:
      "Accretion is the gradual, imperceptible buildup of soil (alluvion) by natural water action, which legally increases the riparian owner's land.",
    distractorTraps: {
      0: "Avulsion is a sudden, violent tearing away of land (flood or earthquake) and does not immediately change boundaries.",
      2: "Escheat is the state reclaiming property when an owner dies without a will or heirs.",
      3: "Condemnation is the government's legal proceeding to take land under eminent domain.",
    },
  },
  {
    id: "vs-04",
    domain: "Property & Land Use",
    prompt:
      "A homeowner builds a single-family house on an oddly shaped cliffside lot. Because of a natural ravine, the home cannot meet the city's 25-foot side-yard setback unless the zoning board grants an exception. What must the owner request?",
    options: [
      "A nonconforming use permit",
      "A zoning variance",
      "A restrictive covenant release",
      "An easement by necessity",
    ],
    correctIndex: 1,
    rationale:
      "A variance is official zoning-board permission to deviate from a specific ordinance rule (like a setback) due to unique, non-self-created physical hardship.",
    distractorTraps: {
      0: "Nonconforming use applies to an existing lawful structure grandfathered in after zoning changes, not new construction.",
      2: "Restrictive covenants are private subdivision deed rules, not municipal zoning setbacks.",
      3: "An easement by necessity grants road access to a landlocked parcel.",
    },
  },
  {
    id: "vs-05",
    domain: "Property & Land Use",
    prompt:
      "A city rezones an older commercial strip to residential-only. A corner dry cleaner that operated legally for 22 years is allowed to stay open under the new ordinance, though it may not expand its footprint. How is the dry cleaner classified?",
    options: [
      "Variance",
      "Nonconforming use",
      "Spot zoning",
      "Conditional easement",
    ],
    correctIndex: 1,
    rationale:
      "A lawful pre-existing use that no longer matches a newly enacted zoning ordinance is grandfathered in as a nonconforming use.",
    distractorTraps: {
      0: "A variance grants permission for a new deviation due to physical hardship rather than grandfathering an existing business.",
      2: "Spot zoning is the arbitrary rezoning of a single parcel inconsistent with the comprehensive plan.",
      3: "Easements grant land-use rights across another's property, not municipal zoning status.",
    },
  },
  {
    id: "vs-06",
    domain: "Property & Land Use",
    prompt:
      "A utility company obtains a recorded right to run high-voltage transmission lines across 14 privately owned farms, even though the utility owns no adjacent parcel of land. What type of easement does the utility hold?",
    options: [
      "Easement appurtenant",
      "Easement in gross",
      "Easement by necessity",
      "Revocable license",
    ],
    correctIndex: 1,
    rationale:
      "An easement in gross gives a person or commercial entity (such as a utility) a legal right to use another's land without owning a neighboring dominant estate.",
    distractorTraps: {
      0: "An easement appurtenant requires two adjacent parcels (dominant and servient tenements).",
      2: "Easement by necessity applies to landlocked parcels needing road ingress/egress.",
      3: "A license is informal, revocable permission and is not a recorded property interest.",
    },
  },
  {
    id: "vs-07",
    domain: "Property & Land Use",
    prompt:
      "A landowner sells the back half of a 10-acre parcel to a buyer, leaving the buyer's new 5-acre lot completely surrounded by private land with zero road access. A court grants the buyer a legal driveway across the seller's front lot. What created this right?",
    options: [
      "Easement by prescription",
      "Easement by necessity",
      "License",
      "Adverse possession",
    ],
    correctIndex: 1,
    rationale:
      "When splitting commonly owned land leaves a parcel landlocked, courts imply an easement by necessity so the owner can reach a public road.",
    distractorTraps: {
      0: "Easement by prescription requires years of hostile, open use without permission.",
      2: "A license is revocable permission and would not permanently cure a landlocked parcel.",
      3: "Adverse possession transfers full ownership after statutory hostile occupancy, not a court-ordered access path.",
    },
  },

  // Ownership & Title (7)
  {
    id: "vs-08",
    domain: "Ownership & Title",
    featured: true,
    prompt:
      "Three sisters buy a lake house together at the same time under one deed, taking equal shares with right of survivorship. Five years later, one sister sells her one-third share to an outside investor. How does the outside investor hold title with the remaining two sisters?",
    options: [
      "As a joint tenant with right of survivorship",
      "As a tenant in common with the two sisters, who remain joint tenants with each other",
      "In severalty with full ownership",
      "As a tenant by the entirety",
    ],
    correctIndex: 1,
    rationale:
      "Selling a joint tenant's share breaks the unities of time and title for the buyer, so the investor becomes a tenant in common (1/3) while the two original sisters remain joint tenants with each other (2/3).",
    distractorTraps: {
      0: "The investor did not acquire title at the same time or by the same deed, violating PITT unities.",
      2: "Severalty means sole ownership by one person or entity, not co-ownership.",
      3: "Tenancy by the entirety is exclusively for legally married couples.",
    },
  },
  {
    id: "vs-09",
    domain: "Ownership & Title",
    prompt:
      "An elderly owner deeds her home 'to my nephew Marcus for the duration of his life, and upon his death to St. Jude Hospital.' What interest does St. Jude Hospital hold while Marcus is alive?",
    options: [
      "Reversionary interest",
      "Remainder interest",
      "Fee simple determinable",
      "Estate at sufferance",
    ],
    correctIndex: 1,
    rationale:
      "When a life estate names a third party (other than the grantor) to receive title after the life tenant dies, that third party holds a remainder interest.",
    distractorTraps: {
      0: "A reversionary interest returns title to the original grantor (or grantor's heirs), not to a named third party.",
      2: "Fee simple determinable ends upon violating a stated land-use condition, not a natural lifetime.",
      3: "Estate at sufferance is a holdover tenant staying past lease expiration.",
    },
  },
  {
    id: "vs-10",
    domain: "Ownership & Title",
    prompt:
      "A buyer purchases an apartment in a Manhattan building by buying 450 shares of stock in a housing corporation and signing a proprietary lease for Unit 8B. What form of ownership did the buyer acquire?",
    options: [
      "Condominium fee simple",
      "Cooperative (Co-op)",
      "Time-share freehold",
      "Tenancy in severalty",
    ],
    correctIndex: 1,
    rationale:
      "In a cooperative, the corporation owns the real estate while residents own personal-property stock shares coupled with a proprietary lease.",
    distractorTraps: {
      0: "Condominium owners receive an individual real estate deed to their unit's airspace, not corporate stock.",
      2: "A time-share grants fractional interval occupancy, not corporate shares plus a full-time proprietary lease.",
      3: "Severalty is sole real property ownership; here the corporation holds title to the building.",
    },
  },
  {
    id: "vs-11",
    domain: "Ownership & Title",
    prompt:
      "A bank forecloses on a defaulted home and later resells the REO property to an investor. The bank is willing to warrant that no title defects occurred while the bank owned the house, but refuses to guarantee anything from prior owners. Which deed should the bank use?",
    options: [
      "General warranty deed",
      "Special warranty deed",
      "Quitclaim deed",
      "Trustee's sheriff deed",
    ],
    correctIndex: 1,
    rationale:
      "A special warranty deed warrants title ONLY against defects that arose during the grantor's own period of ownership—standard for banks and corporations.",
    distractorTraps: {
      0: "A general warranty deed guarantees title all the way back to the original grant, which banks avoid on REO sales.",
      2: "A quitclaim deed gives zero warranties—not even for the grantor's own holding period.",
      3: "A sheriff's or trustee's deed transfers title at foreclosure auction, not a subsequent bank REO resale with limited warranties.",
    },
  },
  {
    id: "vs-12",
    domain: "Ownership & Title",
    prompt:
      "A title search reveals that a 1998 deed misspelled a previous owner's middle name, creating a cloud on title. The former owner agrees to sign a document releasing any possible claim without making any promises about title quality. Which instrument is best?",
    options: [
      "General warranty deed",
      "Quitclaim deed",
      "Bargain and sale deed",
      "Lis pendens",
    ],
    correctIndex: 1,
    rationale:
      "A quitclaim deed conveys whatever interest (if any) the grantor holds with zero covenants, making it the fastest voluntary tool to clear a cloud on title.",
    distractorTraps: {
      0: "The former owner refuses to make warranties, ruling out a general warranty deed.",
      2: "A bargain and sale deed implies the grantor currently holds title and possession to convey.",
      3: "Lis pendens is a public notice of pending litigation, not a deed curing a typo.",
    },
  },
  {
    id: "vs-13",
    domain: "Ownership & Title",
    prompt:
      "A tenant signs a 6-month residential lease running from May 1 through October 31. On November 1, the tenant refuses to leave and stops paying rent without the landlord's consent. What leasehold estate now exists?",
    options: [
      "Periodic tenancy",
      "Estate at will",
      "Estate at sufferance",
      "Estate for years",
    ],
    correctIndex: 2,
    rationale:
      "A tenant who lawfully entered under a lease but holds over past expiration without landlord consent holds an estate at sufferance.",
    distractorTraps: {
      0: "A periodic tenancy only arises if the landlord consents or accepts holdover rent.",
      1: "An estate at will requires mutual consent to an open-ended stay.",
      3: "The original 6-month term was an estate for years, but it ended on October 31.",
    },
  },
  {
    id: "vs-14",
    domain: "Ownership & Title",
    prompt:
      "For 15 continuous years (meeting the state's statutory period), a rancher openly fences, grazes cattle on, and pays property taxes on an unused 2-acre strip belonging to an absentee neighbor without permission. The rancher files suit to claim legal title. What doctrine applies?",
    options: [
      "Easement by prescription",
      "Adverse possession",
      "Escheat",
      "Accretion",
    ],
    correctIndex: 1,
    rationale:
      "Open, continuous, exclusive, hostile, and notorious occupancy (OCEAN) for the statutory period allows a claimant to seek full title via adverse possession.",
    distractorTraps: {
      0: "Prescription grants only a right to USE land (an easement), never full legal title.",
      2: "Escheat transfers ownerless property to the state, not to a private neighbor.",
      3: "Accretion is gradual soil addition by water.",
    },
  },

  // Value & Appraisal (6)
  {
    id: "vs-15",
    domain: "Value & Appraisal",
    prompt:
      "An appraiser values a 4-bedroom home built in 1965 that has only one small bathroom located off the kitchen. Buyers consistently demand a $25,000 discount because of the awkward layout. What type of depreciation is this?",
    options: [
      "Physical deterioration",
      "Functional obsolescence",
      "External (economic) obsolescence",
      "Principle of regression",
    ],
    correctIndex: 1,
    rationale:
      "Functional obsolescence is a loss in value caused by an outdated design or poor floor plan INSIDE the property boundaries.",
    distractorTraps: {
      0: "Physical deterioration is wear and tear (roof leaks, peeling paint), not floor-plan layout.",
      2: "External obsolescence comes from forces OUTSIDE the property line (highways, factories).",
      3: "Regression occurs when an overly expensive home is pulled down by cheaper neighboring homes.",
    },
  },
  {
    id: "vs-16",
    domain: "Value & Appraisal",
    prompt:
      "A spotless suburban home loses $40,000 in market value after the county opens a noisy waste-transfer station two blocks away. How does an appraiser classify this loss?",
    options: [
      "Curable functional obsolescence",
      "Incurable physical deterioration",
      "External (economic) obsolescence",
      "Principle of contribution",
    ],
    correctIndex: 2,
    rationale:
      "Value loss caused by negative influences outside the subject property's boundaries is external (economic) obsolescence and is almost always incurable by the owner.",
    distractorTraps: {
      0: "Functional obsolescence stems from defects inside the building, not neighboring land uses.",
      1: "The house itself is spotless—there is no physical wear or structural decay.",
      3: "Contribution measures how much an added feature increases value.",
    },
  },
  {
    id: "vs-17",
    domain: "Value & Appraisal",
    prompt:
      "A developer buys three adjacent $150,000 residential lots and combines them into a single commercial corner parcel now appraised at $620,000. What is the $170,000 gain in value called?",
    options: ["Assemblage", "Plottage", "Progression", "Anticipation"],
    correctIndex: 1,
    rationale:
      "Assemblage is the act of combining adjacent parcels; Plottage is the resulting bonus value created when the combined tract is worth more than the sum of its parts.",
    distractorTraps: {
      0: "Assemblage refers to the act of combining the lots, not the dollar increase in value.",
      2: "Progression is a modest home gaining value from pricier neighboring homes.",
      3: "Anticipation is value driven by expected future income or benefits.",
    },
  },
  {
    id: "vs-18",
    domain: "Value & Appraisal",
    prompt:
      "In the Sales Comparison Approach, a comparable home sold for $420,000 and has a newly built 2-car garage worth $20,000. The subject property has NO garage. How must the appraiser adjust the numbers?",
    options: [
      "Add $20,000 to the subject property",
      "Subtract $20,000 from the comparable property",
      "Add $20,000 to the comparable property",
      "Average the subject and comparable prices",
    ],
    correctIndex: 1,
    rationale:
      "Always adjust the comparable—never the subject. Because the comparable is superior (has a garage), subtract $20,000 from the comparable (CBS: Comparable Better, Subtract).",
    distractorTraps: {
      0: "Appraisers NEVER adjust the subject property; adjustments are always made to comparables.",
      2: "Adding $20,000 would make the superior comparable even higher instead of matching the subject.",
      3: "Reconciliation weighs comparables by reliability rather than blindly averaging.",
    },
  },
  {
    id: "vs-19",
    domain: "Value & Appraisal",
    prompt:
      "A municipality hires a certified appraiser to value a 10-year-old public library building that rarely trades on the open market and generates no rental income. Which appraisal approach is most appropriate?",
    options: [
      "Sales Comparison Approach",
      "Cost Approach",
      "Income Approach",
      "Gross Rent Multiplier",
    ],
    correctIndex: 1,
    rationale:
      "The Cost Approach (Land Value + Replacement/Reproduction Cost − Depreciation) is most reliable for special-purpose properties like libraries, schools, and churches with few comps and no rent.",
    distractorTraps: {
      0: "Sales Comparison fails when virtually no comparable libraries have sold recently.",
      2: "The Income Approach requires rental income (NOI), which a public library lacks.",
      3: "GRM is for 1–4 unit residential rental properties.",
    },
  },
  {
    id: "vs-20",
    domain: "Value & Appraisal",
    prompt:
      "After completing all three appraisal approaches—yielding $485,000 (Sales Comparison), $510,000 (Cost), and $460,000 (Income)—for a single-family residence, how does the appraiser determine the final value opinion?",
    options: [
      "Take the exact mathematical average ($485,000)",
      "Use reconciliation to weigh the most reliable approach (Sales Comparison) most heavily",
      "Always choose the lowest figure to protect the lender",
      "Use the Cost Approach because construction costs are objective",
    ],
    correctIndex: 1,
    rationale:
      "Reconciliation is the appraiser's judgment-based weighting of each approach's reliability for that property type—never a mechanical average.",
    distractorTraps: {
      0: "Simple averaging is explicitly prohibited in USPAP-compliant appraisal reconciliation.",
      2: "Appraisers must be unbiased and cannot intentionally lowball for a lender.",
      3: "For an existing single-family home, Sales Comparison—not Cost—is normally given primary weight.",
    },
  },

  // Contracts & Agency (7)
  {
    id: "vs-21",
    domain: "Contracts & Agency",
    featured: true,
    prompt:
      "A buyer enters a binding contract to buy a commercial warehouse, then negotiates a written three-party agreement substituting a new LLC as buyer and fully releasing the original buyer from all future liability. What legal mechanism occurred?",
    options: ["Assignment", "Novation", "Sublease", "Ratification"],
    correctIndex: 1,
    rationale:
      "Novation substitutes a new party or new contract with all parties' consent and completely releases the original party from liability.",
    distractorTraps: {
      0: "Assignment transfers contract rights to a new party, but the original assignor remains secondarily liable unless released.",
      2: "A sublease transfers part of a tenant's lease term while leaving the original tenant liable to the landlord.",
      3: "Ratification is a principal's after-the-fact approval of an unauthorized act.",
    },
  },
  {
    id: "vs-22",
    domain: "Contracts & Agency",
    prompt:
      "A 17-year-old signs a written contract to purchase a vacant lot from an adult seller. Before closing, the 17-year-old decides to back out. How is this contract classified prior to disaffirmance?",
    options: ["Void", "Voidable", "Unenforceable", "Executed"],
    correctIndex: 1,
    rationale:
      "A contract entered into by a minor is voidable at the minor's option—valid unless and until the minor chooses to rescind it.",
    distractorTraps: {
      0: "A void contract lacks legal effect from inception (such as an illegal purpose); here the minor could choose to enforce it.",
      2: "Unenforceable applies to contracts lacking statutory formality (e.g., oral land sales under Statute of Frauds).",
      3: "An executed contract has already been fully performed by both sides.",
    },
  },
  {
    id: "vs-23",
    domain: "Contracts & Agency",
    prompt:
      "Two neighbors shake hands over dinner and orally agree that one will sell his 2-acre pasture to the other for $95,000 next month. The next week, the seller changes his mind. What is the status of their oral agreement?",
    options: [
      "Void because it is illegal to discuss land sales orally",
      "Unenforceable under the Statute of Frauds",
      "Voidable only by the buyer",
      "A valid unilateral option contract",
    ],
    correctIndex: 1,
    rationale:
      "Under the Statute of Frauds, real estate purchase contracts must be in writing and signed to be enforceable in court—an oral land agreement is unenforceable, not illegal.",
    distractorTraps: {
      0: "Discussing or orally agreeing is not illegal; courts simply will not compel performance without a writing.",
      2: "Voidable requires minority, fraud, or duress—not simply a missing written document.",
      3: "An option contract for real estate also requires writing and consideration.",
    },
  },
  {
    id: "vs-24",
    domain: "Contracts & Agency",
    prompt:
      "A seller signs an Exclusive Agency listing with Broker A. Three weeks later, the seller's coworker tours the home on his own and buys it directly from the seller without any involvement from Broker A. How much commission does the seller owe Broker A?",
    options: [
      "The full listed commission",
      "$0, because the seller procured the buyer independently",
      "Half of the listed commission",
      "A statutory quantum meruit fee",
    ],
    correctIndex: 1,
    rationale:
      "Under an Exclusive Agency listing, only one broker may market the home, but the owner retains the right to sell the property independently and pay zero commission.",
    distractorTraps: {
      0: "Full commission regardless of who finds the buyer applies to an Exclusive Right-to-Sell listing, not Exclusive Agency.",
      2: "There is no automatic 50% split rule when an owner sells under an Exclusive Agency agreement.",
      3: "The contract explicitly reserves the owner's right to sell without owing brokerage compensation.",
    },
  },
  {
    id: "vs-25",
    domain: "Contracts & Agency",
    prompt:
      "A property management firm signs a 3-year agreement authorizing it to advertise apartments, screen tenants, sign 1-year leases, and hire maintenance vendors for an owner's 24-unit building. What type of agency exists?",
    options: [
      "Special agency",
      "General agency",
      "Universal agency",
      "Ostensible agency",
    ],
    correctIndex: 1,
    rationale:
      "A property manager with ongoing authority to conduct a continuous range of business tasks for a principal is a General Agent.",
    distractorTraps: {
      0: "A Special Agent (like a listing broker) is authorized for only one specific transaction.",
      2: "A Universal Agent has broad power of attorney over all of a principal's legal and financial affairs.",
      3: "Ostensible agency (estoppel) arises informally from misleading conduct, not a signed 3-year management contract.",
    },
  },
  {
    id: "vs-26",
    domain: "Contracts & Agency",
    prompt:
      "A buyer pays a developer $5,000 for a 90-day option to purchase a commercial corner lot for $500,000. During those 90 days, the developer cannot sell to anyone else, but the buyer is free to walk away. What type of contract is this option before exercise?",
    options: [
      "Bilateral executory contract",
      "Unilateral contract",
      "Implied contract",
      "Voidable listing",
    ],
    correctIndex: 1,
    rationale:
      "An option contract is unilateral until exercised: only the optionor (seller) is legally bound to perform if the optionee (buyer) chooses to exercise.",
    distractorTraps: {
      0: "A bilateral contract binds BOTH parties to mutual promises; here the buyer has no obligation to buy.",
      2: "The option is created by express written terms and $5,000 consideration, not implied conduct.",
      3: "An option is a valid purchase-right contract, not a voidable listing.",
    },
  },
  {
    id: "vs-27",
    domain: "Contracts & Agency",
    prompt:
      "A seller signs a valid purchase contract to sell a unique historic farmhouse, then refuses to convey title on closing day after receiving a higher backup offer. Because money damages cannot replicate the unique property, what court remedy will the buyer most likely seek?",
    options: [
      "Liquidated damages",
      "Specific performance",
      "Rescission",
      "Novation",
    ],
    correctIndex: 1,
    rationale:
      "Specific performance is an equitable court order compelling a breaching party to complete the exact terms of a real estate contract because every parcel of land is unique.",
    distractorTraps: {
      0: "Liquidated damages (keeping earnest money) is typically a seller's remedy when a buyer defaults.",
      2: "Rescission cancels the contract and returns parties to their pre-contract positions—the buyer wants the house.",
      3: "Novation requires mutual consent to substitute a new party or contract.",
    },
  },

  // Real Estate Practice (7)
  {
    id: "vs-28",
    domain: "Real Estate Practice",
    featured: true,
    prompt:
      "A real estate licensee tells a young couple with two toddlers that they should skip viewing a quiet condo complex because 'the older residents there prefer peace and quiet, and you'll be much happier near the elementary school.' What Fair Housing violation occurred?",
    options: ["Blockbusting", "Steering", "Redlining", "Puffing"],
    correctIndex: 1,
    rationale:
      "Directing prospective buyers toward or away from neighborhoods or buildings based on a protected class (here, familial status—children under 18) is illegal steering, even if framed politely.",
    distractorTraps: {
      0: "Blockbusting targets existing HOMEOWNERS to panic-sell by claiming demographic shifts.",
      2: "Redlining is discriminatory refusal of loans or insurance by lenders or insurers based on geography.",
      3: "Puffing is harmless sales exaggeration about property features, never protected-class steering.",
    },
  },
  {
    id: "vs-29",
    domain: "Real Estate Practice",
    prompt:
      "An investor-agent knocks on doors in an established neighborhood warning homeowners that 'property values are about to crash because new immigrant families are moving onto the next block—sell now while you still can.' What illegal practice is this?",
    options: ["Steering", "Blockbusting", "Redlining", "Market allocation"],
    correctIndex: 1,
    rationale:
      "Blockbusting (panic peddling) is inducing current owners to sell by claiming that the entry of a protected class will lower property values or change the neighborhood.",
    distractorTraps: {
      0: "Steering directs prospective buyers or renters, whereas here the agent is pressuring existing owners to sell.",
      2: "Redlining is committed by mortgage lenders or insurers denying coverage in certain zip codes.",
      3: "Market allocation is an antitrust conspiracy among competing brokerages dividing sales territories.",
    },
  },
  {
    id: "vs-30",
    domain: "Real Estate Practice",
    prompt:
      "A managing broker deposits a buyer's $15,000 earnest money check into the brokerage's general operating account to cover payroll until a pending commission check clears next week. What two violations—or primary severe violation—did the broker commit?",
    options: [
      "Only commingling, because the broker intends to pay it back",
      "Conversion (after commingling), because client trust funds were illegally spent for business use",
      "Puffing and blind advertising",
      "Legal escrow float under RESPA",
    ],
    correctIndex: 1,
    rationale:
      "Putting client funds into an operating account is commingling; actually spending those trust funds to pay payroll is conversion (misappropriation/theft), even if the broker plans to replace the money.",
    distractorTraps: {
      0: "Intending to pay the money back does NOT excuse spending client escrow funds—spending it is conversion.",
      2: "Puffing and blind ads relate to marketing statements, not trust-account theft.",
      3: "RESPA never permits brokers to use buyer earnest money to fund brokerage payroll.",
    },
  },
  {
    id: "vs-31",
    domain: "Real Estate Practice",
    prompt:
      "During a local networking breakfast, managing brokers from three competing firms agree that none of them will show listings offered by a new flat-fee discount brokerage. Which federal law have they violated?",
    options: [
      "Fair Housing Act — Steering",
      "Sherman Antitrust Act — Group Boycott",
      "RESPA Section 8",
      "Truth in Lending Act (Regulation Z)",
    ],
    correctIndex: 1,
    rationale:
      "Competing brokerages conspiring to refuse to do business with a discount competitor is an illegal group boycott under the Sherman Antitrust Act.",
    distractorTraps: {
      0: "Fair Housing protects buyers/renters by protected class, not competing brokerage business models.",
      2: "RESPA Section 8 bans unearned kickbacks and referral fees among settlement providers.",
      3: "TILA / Reg Z governs consumer mortgage credit disclosures and advertising trigger terms.",
    },
  },
  {
    id: "vs-32",
    domain: "Real Estate Practice",
    prompt:
      "A retail boutique signs a shopping-mall lease paying $3,200/month in base rent plus 4% of gross monthly sales exceeding $60,000. What type of commercial lease is this?",
    options: [
      "Gross lease",
      "Triple Net (NNN) lease",
      "Percentage lease",
      "Ground lease",
    ],
    correctIndex: 2,
    rationale:
      "A percentage lease pairs a fixed base rent with a percentage of the tenant's gross sales above a stated breakpoint—standard in retail malls.",
    distractorTraps: {
      0: "A gross lease charges a flat rent with the landlord paying operating costs and no sales percentage.",
      1: "A Triple Net lease passes property taxes, insurance, and maintenance to the tenant, not a slice of retail sales.",
      3: "A ground lease rents raw land separately from buildings constructed on it.",
    },
  },
  {
    id: "vs-33",
    domain: "Real Estate Practice",
    prompt:
      "A landlord ignores repeated written notices that a residential apartment's heating system failed in January, leaving indoor temperatures at 42°F. The tenant documents the violation, moves out, and stops paying rent. What legal defense protects the tenant?",
    options: [
      "Actual eviction",
      "Constructive eviction",
      "Estate at sufferance",
      "Liquidated damages",
    ],
    correctIndex: 1,
    rationale:
      "When a landlord's neglect renders leased premises uninhabitable and the tenant actually vacates, the tenant may terminate rent obligations under constructive eviction.",
    distractorTraps: {
      0: "Actual eviction is a court-ordered physical removal of a tenant by the landlord.",
      2: "Estate at sufferance is a holdover tenant staying past lease end; here the tenant moved out.",
      3: "Liquidated damages is a pre-agreed contract default sum, not a habitability defense.",
    },
  },
  {
    id: "vs-34",
    domain: "Real Estate Practice",
    prompt:
      "Under post-August 2024 U.S. REALTOR® practice rules (Industry Note), a buyer asks a licensee to tour three MLS-listed homes this afternoon. What must happen before touring the homes?",
    options: [
      "The buyer must view the seller's offered commission rate in the MLS compensation field",
      "The buyer and brokerage must enter a written buyer agreement stating specific, non-open-ended compensation and a not-set-by-law disclosure",
      "The buyer must sign a dual agency waiver with the listing broker",
      "No written agreement is allowed until an offer is accepted",
    ],
    correctIndex: 1,
    rationale:
      "Post-August 2024 NAR settlement practice requires a written buyer agreement before touring a home, specifying exact (not open-ended or range) compensation plus a conspicuous disclosure that commissions are negotiable and not set by law.",
    distractorTraps: {
      0: "Offers of buyer-broker compensation were removed from MLS listing fields in August 2024.",
      2: "Touring homes does not create or require dual agency.",
      3: "Waiting until offer acceptance violates the pre-touring written buyer agreement rule.",
    },
  },

  // Disclosures & Environment (6)
  {
    id: "vs-35",
    domain: "Disclosures & Environment",
    prompt:
      "A seller lists a 1968 ranch home 'as-is' and tells the listing agent, 'Don't mention the cracked septic drain field—we're selling as-is so the buyer takes all risk.' What is the listing agent's legal duty?",
    options: [
      "Obey the seller's confidentiality instruction because of the as-is clause",
      "Disclose the known latent material defect to prospective buyers (and comply with pre-1978 lead-paint disclosure)",
      "Wait until the buyer's inspector finds it so the agent stays neutral",
      "Fill out the seller's disclosure form personally without telling the seller",
    ],
    correctIndex: 1,
    rationale:
      "An 'as-is' clause only means the seller will not make repairs—it NEVER waives the duty to disclose known latent material defects (and pre-1978 homes also require federal lead-based paint disclosures).",
    distractorTraps: {
      0: "Fiduciary obedience and confidentiality NEVER permit concealing a known material defect.",
      2: "Material latent defects must be affirmatively disclosed even if a buyer plans an inspection.",
      3: "Licensees should never complete a seller's property disclosure form on the seller's behalf.",
    },
  },
  {
    id: "vs-36",
    domain: "Disclosures & Environment",
    prompt:
      "A buyer is purchasing a duplex built in 1974. Under federal Lead-Based Paint Disclosure rules, what inspection right must the seller offer the buyer?",
    options: [
      "A mandatory 30-day abatement performed at the seller's expense",
      "A 10-day opportunity to conduct a lead-based paint inspection (which the buyer may waive or modify by mutual agreement)",
      "No inspection right, because only homes built before 1960 are covered",
      "A 3-business-day TRID rescission window",
    ],
    correctIndex: 1,
    rationale:
      "For target residential housing built before 1978, federal law requires disclosing known lead hazards, delivering the EPA pamphlet, and offering a 10-day inspection window (waivable by the buyer)—it does not force sellers to test or remove paint.",
    distractorTraps: {
      0: "Federal disclosure law does NOT require sellers to test for or abate lead paint.",
      2: "The federal cutoff year is 1978, not 1960.",
      3: "TRID 3-day windows apply to mortgage Loan Estimates and Closing Disclosures, not lead paint.",
    },
  },
  {
    id: "vs-37",
    domain: "Disclosures & Environment",
    prompt:
      "An investor buys an old industrial warehouse and later discovers buried drums of toxic solvent left by a previous owner in 1984. Under CERCLA (Superfund), why can the EPA pursue the current innocent investor unless they completed a Phase I ESA?",
    options: [
      "Because CERCLA imposes strict, joint and several, and retroactive liability",
      "Because caveat emptor always shifts environmental fines to buyers",
      "Because RESPA requires Phase II soil drilling on all commercial loans",
      "Because brownfields cannot legally be sold to private investors",
    ],
    correctIndex: 0,
    rationale:
      "CERCLA establishes strict (regardless of fault), joint and several (any single owner can be held liable for 100% of cleanup), and retroactive liability—making Phase I ESA due diligence critical for the innocent landowner defense.",
    distractorTraps: {
      1: "Liability stems from the federal CERCLA statute, not common-law caveat emptor.",
      2: "RESPA governs residential 1–4 unit mortgages, not commercial environmental testing.",
      3: "Brownfields can be legally bought, cleaned up, and redeveloped.",
    },
  },
  {
    id: "vs-38",
    domain: "Disclosures & Environment",
    prompt:
      "During an inspection of a 1955 commercial building, intact 9x9 floor tiles containing asbestos are found firmly glued down and in good condition. Why do environmental specialists typically recommend leaving them alone or covering them?",
    options: [
      "Asbestos is only dangerous when friable (crumbled into airborne fibers); encapsulation avoids releasing dust",
      "Asbestos loses all toxicity after 50 years",
      "Federal law prohibits ever removing asbestos from commercial buildings",
      "Asbestos is a radioactive gas that dissipates through ventilation",
    ],
    correctIndex: 0,
    rationale:
      "Intact, non-friable asbestos poses minimal risk; tearing it out can make it friable and release microscopic fibers, so encapsulation is often safer.",
    distractorTraps: {
      1: "Asbestos is a mineral fiber and never loses its hazard with age.",
      2: "Licensed abatement contractors can legally remove asbestos when needed.",
      3: "Radioactive soil gas mitigated by ventilation describes RADON, not asbestos.",
    },
  },
  {
    id: "vs-39",
    domain: "Disclosures & Environment",
    prompt:
      "A home inspector places a 48-hour charcoal canister in a finished basement and records a reading of 6.4 pCi/L of an odorless radioactive gas. What hazard was found, and does it exceed the EPA action level?",
    options: [
      "Carbon monoxide; below EPA limits",
      "Radon; exceeds the EPA action level of 4.0 pCi/L",
      "UFFI; requires immediate wall demolition",
      "PCBs; caused by basement electrical panels",
    ],
    correctIndex: 1,
    rationale:
      "Radon is a colorless, odorless radioactive soil gas measured in pCi/L; the EPA recommends mitigation (typically sub-slab depressurization) at or above 4.0 pCi/L.",
    distractorTraps: {
      0: "Carbon monoxide is a combustion gas, not a radioactive gas measured in pCi/L.",
      2: "UFFI is urea-formaldehyde foam insulation, not a radioactive gas.",
      3: "PCBs are industrial transformer chemicals, not an indoor basement gas.",
    },
  },
  {
    id: "vs-40",
    domain: "Disclosures & Environment",
    prompt:
      "A listing agent learns that the previous homeowner died of AIDS-related complications inside the house last year. A prospective buyer directly asks the agent if anyone with HIV/AIDS lived in the home. How must the agent respond?",
    options: [
      "Disclose it truthfully as a material physical defect",
      "Decline to disclose because HIV/AIDS is a federally protected disability under the Fair Housing Act",
      "Whisper the answer off the record after closing",
      "Require the seller to put it on the Seller Property Disclosure",
    ],
    correctIndex: 1,
    rationale:
      "HIV/AIDS is protected as a disability under the federal Fair Housing Act—neither sellers nor agents may disclose a past occupant's HIV/AIDS status, even if asked directly.",
    distractorTraps: {
      0: "An occupant's medical condition is NOT a physical property defect and disclosing it violates federal Fair Housing law.",
      2: "Off-the-record disclosure is still an illegal Fair Housing violation.",
      3: "Sellers are likewise barred from being forced to disclose protected disability status.",
    },
  },

  // Financing & Settlement (6)
  {
    id: "vs-41",
    domain: "Financing & Settlement",
    prompt:
      "A homeowner misses four consecutive mortgage payments. The lender sends a formal notice demanding the entire $285,000 remaining principal balance immediately rather than waiting for future monthly installments. Which loan clause gives the lender this right?",
    options: [
      "Alienation (due-on-sale) clause",
      "Acceleration clause",
      "Defeasance clause",
      "Subordination clause",
    ],
    correctIndex: 1,
    rationale:
      "An acceleration clause allows the lender to call the entire unpaid loan balance immediately due upon borrower DEFAULT.",
    distractorTraps: {
      0: "An alienation (due-on-sale) clause is triggered when the borrower SELLS or transfers title, not by missed payments.",
      2: "A defeasance clause requires the lender to release the lien once the loan is paid in full.",
      3: "A subordination clause lowers a senior lien's priority behind a newer loan.",
    },
  },
  {
    id: "vs-42",
    domain: "Financing & Settlement",
    prompt:
      "A buyer applies for a conventional mortgage on Monday. Under TRID rules, when must the lender deliver the Loan Estimate (LE), and how early before closing must the buyer receive the Closing Disclosure (CD)?",
    options: [
      "LE within 10 days; CD at the closing table",
      "LE within 3 business days of application; CD at least 3 business days before consummation",
      "LE within 7 calendar days; CD 24 hours before closing",
      "LE at closing; CD within 30 days after closing",
    ],
    correctIndex: 1,
    rationale:
      "TRID requires lenders to provide the Loan Estimate within 3 business days of receiving a completed loan application and the Closing Disclosure at least 3 business days before closing.",
    distractorTraps: {
      0: "Delivering the CD at the closing table violates TRID's mandatory 3-business-day review period.",
      2: "Both TRID milestones are 3 business days—not 7 days or 24 hours.",
      3: "The LE is an upfront cost estimate given right after applying, never at closing.",
    },
  },
  {
    id: "vs-43",
    domain: "Financing & Settlement",
    prompt:
      "A title company offers a real estate brokerage a $200 'marketing gift card' for every residential homebuyer the brokerage refers to close with that title company. Which federal law does this violate?",
    options: [
      "TILA / Regulation Z",
      "RESPA Section 8",
      "ECOA",
      "Sherman Antitrust Act — Price Fixing",
    ],
    correctIndex: 1,
    rationale:
      "RESPA Section 8 strictly prohibits kickbacks, fee-splitting, and anything of value given for referring federally related residential mortgage settlement business.",
    distractorTraps: {
      0: "TILA / Reg Z governs APR disclosures and credit advertising trigger terms.",
      2: "ECOA prohibits credit discrimination by lenders.",
      3: "Price fixing involves competitors agreeing to standardize commission rates.",
    },
  },
  {
    id: "vs-44",
    domain: "Financing & Settlement",
    prompt:
      "A defaulting borrower's home is scheduled for foreclosure auction next Friday. On Wednesday, the borrower borrows money from family and pays the full overdue balance, accrued interest, and legal fees to stop the auction and keep the house. Which right did the borrower exercise?",
    options: [
      "Statutory redemption",
      "Equity of redemption",
      "Short sale",
      "Deed in lieu of foreclosure",
    ],
    correctIndex: 1,
    rationale:
      "Equity of redemption is the borrower's right to cure a default and reclaim the property BEFORE the foreclosure sale occurs.",
    distractorTraps: {
      0: "Statutory redemption occurs AFTER the foreclosure auction (where allowed by state law).",
      2: "A short sale sells the home to a third party for less than the loan balance.",
      3: "A deed in lieu voluntarily surrenders title to the lender instead of keeping the home.",
    },
  },
  {
    id: "vs-45",
    domain: "Financing & Settlement",
    prompt:
      "A real estate brokerage posts an online ad reading: 'Beautiful 3-bed condo! Put just 5% down and pay $1,650/month!' without listing the APR or full repayment terms. What federal rule did this ad violate?",
    options: [
      "RESPA Section 8",
      "TILA / Regulation Z trigger-term rules",
      "ECOA",
      "Fair Housing Act",
    ],
    correctIndex: 1,
    rationale:
      "Under TILA / Regulation Z, advertising specific credit 'trigger terms' (like a 5% down payment or $1,650/month payment) requires disclosing the full financing terms including APR.",
    distractorTraps: {
      0: "RESPA regulates settlement disclosures and bans referral kickbacks, not mortgage ad trigger terms.",
      2: "ECOA bars lending discrimination against protected credit classes.",
      3: "The ad does not express protected-class housing preferences.",
    },
  },
  {
    id: "vs-46",
    domain: "Financing & Settlement",
    prompt:
      "A homebuyer pays $1,800 at closing for an Owner's Title Insurance Policy. Two years later, a long-lost heir surfaces claiming a forged deed from 2014 invalidates the buyer's title. Why does the policy cover this claim?",
    options: [
      "Title insurance is a one-time premium policy covering hidden PAST defects in the title history",
      "Title insurance works like homeowners insurance and covers future boundary disputes",
      "Only the Lender's Policy covers forged deeds",
      "Title insurance only pays if the seller signed a quitclaim deed",
    ],
    correctIndex: 0,
    rationale:
      "Title insurance protects against undiscovered defects that occurred PRIOR to the policy date (such as forged deeds, undisclosed heirs, or recording errors) for a single one-time premium.",
    distractorTraps: {
      1: "Homeowners insurance covers future physical perils; title insurance covers past title defects.",
      2: "The Lender's Policy protects only the lender's loan balance; the Owner's Policy protects the buyer's equity.",
      3: "Title insurance applies regardless of deed type once title is examined and insured.",
    },
  },

  // Math & Calculations (4)
  {
    id: "vs-47",
    domain: "Math & Calculations",
    prompt:
      "A buyer signs a contract to purchase a home for $400,000, but the lender's appraisal comes in at $380,000. The lender approves an 80% LTV loan and charges 2 discount points. On what amount are the 2 discount points calculated?",
    options: [
      "$400,000 (the purchase price)",
      "$380,000 (the appraised value)",
      "$304,000 (80% of the lower $380,000 appraised value)",
      "$320,000 (80% of the $400,000 purchase price)",
    ],
    correctIndex: 2,
    rationale:
      "Lenders compute LTV on the LOWER of purchase price or appraised value (80% × $380,000 = $304,000 loan), and discount points are ALWAYS 1% of the loan amount—never the sale price.",
    distractorTraps: {
      0: "Discount points are never calculated on the full sale price.",
      1: "Appraised value determines the maximum loan, not the direct base for discount points.",
      3: "Because the appraisal ($380,000) is lower than the contract price ($400,000), LTV must use $380,000.",
    },
  },
  {
    id: "vs-48",
    domain: "Math & Calculations",
    prompt:
      "An investor evaluates a 12-unit apartment building. When computing Net Operating Income (NOI) to apply a 7% capitalization rate, which expense must be EXCLUDED from operating expenses?",
    options: [
      "Property taxes and hazard insurance",
      "Annual mortgage principal and interest (debt service)",
      "Property management fees and maintenance",
      "Trash collection and landscaping",
    ],
    correctIndex: 1,
    rationale:
      "NOI measures property performance independent of financing—so mortgage debt service (principal & interest), income taxes, and depreciation are NEVER deducted as operating expenses.",
    distractorTraps: {
      0: "Property taxes and hazard insurance are fixed operating expenses included in NOI.",
      2: "Management fees and repairs are variable operating expenses deducted to reach NOI.",
      3: "Utilities, trash, and landscaping are standard operating expenses.",
    },
  },
  {
    id: "vs-49",
    domain: "Math & Calculations",
    prompt:
      "A county assesses a home at $300,000 and levies an ad valorem tax rate of 24 mills. What does '1 mill' represent in property tax calculations?",
    options: [
      "$1 per $100 of assessed value (0.01)",
      "$1 per $1,000 of assessed value (0.001)",
      "$10 per $1,000 of market value",
      "1% of the mortgage balance",
    ],
    correctIndex: 1,
    rationale:
      "One mill equals one-thousandth of a dollar ($0.001), or $1 of tax per $1,000 of assessed value—so 24 mills on $300,000 equals 0.024 × $300,000 = $7,200.",
    distractorTraps: {
      0: "$1 per $100 is 1% (10 mills), which would overstate the tax by 10×.",
      2: "Millage is applied to ASSESSED value (after exemptions), not raw market value, and 1 mill is $1 per $1,000.",
      3: "Ad valorem property taxes are based on assessed property value, never mortgage balance.",
    },
  },
  {
    id: "vs-50",
    domain: "Math & Calculations",
    prompt:
      "A seller wants to net exactly $470,000 after paying a 6% brokerage commission (ignoring other closing costs). Which formula gives the exact required sale price?",
    options: [
      "$470,000 × 1.06 = $498,200",
      "$470,000 ÷ (1 − 0.06) = $500,000",
      "$470,000 ÷ 0.06 = $7,833,333",
      "$470,000 + ($470,000 × 0.06 ÷ 2) = $484,100",
    ],
    correctIndex: 1,
    rationale:
      "Because commission is taken from the gross sale price, the seller keeps 94% (1 − 0.06). Divide target net by 0.94 ($470,000 ÷ 0.94 = $500,000; check: 6% of $500,000 = $30,000, leaving $470,000).",
    distractorTraps: {
      0: "Multiplying by 1.06 takes 6% of the smaller net figure, leaving the seller $1,692 short after paying 6% of $498,200.",
      2: "Dividing by the commission rate (0.06) instead of the seller's retained share (0.94) solves for a totally different ratio.",
      3: "Halving the commission rate ignores the full 6% brokerage fee.",
    },
  },
];

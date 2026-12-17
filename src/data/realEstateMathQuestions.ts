export type MathCategory =
  | "Commissions & Splits"
  | "Net-to-Seller"
  | "Prorations (360 vs. 365)"
  | "Property Tax & Mills"
  | "LTV, Points & Interest"
  | "Cap Rate & GRM"
  | "Area, Acreage & Units";

export const MATH_CATEGORIES: MathCategory[] = [
  "Commissions & Splits",
  "Net-to-Seller",
  "Prorations (360 vs. 365)",
  "Property Tax & Mills",
  "LTV, Points & Interest",
  "Cap Rate & GRM",
  "Area, Acreage & Units",
];

export interface MathQuestion {
  id: string;
  category: MathCategory;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  formulaHint: string;
  tChartSetup: string;
  steps: string[];
  distractorTraps: Record<number, string>;
  featured?: boolean;
}

export const MATH_CONSTANTS_8 = [
  {
    label: "1 Acre",
    value: "43,560 sq ft",
    note: "Divide total square feet by 43,560 to find acreage.",
  },
  {
    label: "1 Mile",
    value: "5,280 linear ft",
    note: "Used for perimeter, fencing, and road-frontage problems.",
  },
  {
    label: "1 Section",
    value: "640 acres",
    note: "Divide 640 by each denominator in rectangular survey descriptions.",
  },
  {
    label: "1 Township",
    value: "36 sections",
    note: "6 miles × 6 miles = 36 square miles.",
  },
  {
    label: "1 Square Yard",
    value: "9 sq ft",
    note: "Divide square feet by 9 before multiplying by price per sq yd.",
  },
  {
    label: "1 Mill",
    value: "$0.001",
    note: "Equals $1 per $1,000 of taxable assessed value.",
  },
  {
    label: "1 Discount Point",
    value: "1% of Loan Amount",
    note: "Always apply to the LTV loan amount, never the sale price.",
  },
  {
    label: "Proration Year",
    value: "360 or 365 Days",
    note: "Follow the exact day-count and closing-day owner stated in the prompt.",
  },
];

export const MATH_FORMULA_TABLE = [
  {
    family: "Commission & Splits",
    equation: "Commission = Sale Price × Rate",
    tChart: "Part ($) on top; Total (Sale Price) × Rate (%) on bottom",
    trap: "Stopping at the brokerage split instead of multiplying by the agent's share",
  },
  {
    family: "Seller Net-to-Gross",
    equation: "Sale Price = (Target Net + Costs) ÷ (1 − Comm%)",
    tChart: "Target proceeds on top; (1 − Comm%) on bottom → divide",
    trap: "Multiplying target net by (1 + Comm%), which understates the required price",
  },
  {
    family: "Prorations (360 / 365)",
    equation: "Proration = (Annual Bill ÷ 360 or 365) × Days",
    tChart: "Daily rate × days owed by responsible party",
    trap: "Miscounting who owns the closing day or using 365 days on a 360-day prompt",
  },
  {
    family: "Property Tax & Mills",
    equation: "Annual Tax = (Taxable Assessed Value ÷ 1,000) × Mills",
    tChart: "Taxable value × (Mills × 0.001)",
    trap: "Applying the mill rate to market value instead of assessed value after exemptions",
  },
  {
    family: "LTV & Discount Points",
    equation: "Loan = Lower of Price or Appraisal × LTV%",
    tChart: "Points cost = Loan Amount × (Points × 0.01)",
    trap: "Using the higher appraised value or applying points to the full sale price",
  },
  {
    family: "Cap Rate & GRM",
    equation: "Value = NOI ÷ Cap Rate · GRM = Price ÷ Monthly Rent",
    tChart: "NOI on top; Value × Cap Rate on bottom",
    trap: "Deducting mortgage debt service from NOI or using annual rent in a monthly GRM",
  },
  {
    family: "Area & Acreage",
    equation: "Area = Length × Width · Acres = Sq Ft ÷ 43,560",
    tChart: "Total sq ft ÷ 43,560 for acres (or ÷ 9 for square yards)",
    trap: "Leaving flooring answers in square feet when priced per square yard",
  },
];

export const REAL_ESTATE_MATH_QUESTIONS: MathQuestion[] = [
  // =========================================================================
  // 1. Commissions & Splits (6 questions)
  // =========================================================================
  {
    id: "rem-01",
    category: "Commissions & Splits",
    prompt:
      "A home sells for $420,000 with a 6% total commission split 50/50 between the listing and buyer brokerages. The buyer's agent keeps 70% of their brokerage's share. How much does the buyer's agent earn?",
    options: ["$25,200", "$12,600", "$8,820", "$3,780"],
    correctIndex: 2,
    formulaHint: "Agent Share = Sale Price × Total Rate × Brokerage Split × Agent Split",
    tChartSetup:
      "Multiply across each tier: $420,000 × 0.06 (total) × 0.50 (brokerage) × 0.70 (agent).",
    steps: [
      "Total commission = $420,000 × 0.06 = $25,200",
      "Buyer brokerage share (50%) = $25,200 × 0.50 = $12,600",
      "Buyer's agent share (70%) = $12,600 × 0.70 = $8,820",
    ],
    distractorTraps: {
      0: "Trap: $25,200 is the gross 6% commission before splitting between brokerages and agents.",
      1: "Trap: $12,600 is the buyer brokerage's 50% share—you forgot to apply the agent's 70% split.",
      3: "Trap: $3,780 is the 30% the brokerage retains ($12,600 × 0.30), not the agent's 70% payout.",
    },
  },
  {
    id: "rem-02",
    category: "Commissions & Splits",
    prompt:
      "A listing broker earned a $16,500 total commission on a residential sale at a 5.5% commission rate. What was the property's sale price?",
    options: ["$90,750", "$275,000", "$300,000", "$330,000"],
    correctIndex: 2,
    formulaHint: "Sale Price = Commission ÷ Commission Rate",
    tChartSetup:
      "Part ($16,500) goes on top; Rate (0.055) goes on bottom → divide $16,500 by 0.055.",
    steps: [
      "Convert 5.5% to a decimal: 5.5% = 0.055",
      "Sale Price = $16,500 ÷ 0.055 = $300,000",
    ],
    distractorTraps: {
      0: "Trap: $90,750 comes from multiplying $16,500 × 5.5 instead of dividing by 0.055.",
      1: "Trap: $275,000 results from dividing by 6% (0.06) instead of 5.5%.",
      3: "Trap: $330,000 results from dividing by 5% (0.05) instead of 5.5%.",
    },
  },
  {
    id: "rem-03",
    category: "Commissions & Splits",
    prompt:
      "A commercial broker charges a tiered commission: 6% on the first $500,000 of the sale price and 4% on any amount above $500,000. What is the total commission on an $850,000 sale?",
    options: ["$51,000", "$44,000", "$34,000", "$42,500"],
    correctIndex: 1,
    formulaHint: "Total Commission = (Tier 1 × Rate 1) + (Excess Over Tier 1 × Rate 2)",
    tChartSetup:
      "Split $850,000 into $500,000 (× 0.06) and $350,000 (× 0.04), then add both results.",
    steps: [
      "First $500,000 at 6% = $500,000 × 0.06 = $30,000",
      "Amount above $500,000 = $850,000 − $500,000 = $350,000",
      "Remaining $350,000 at 4% = $350,000 × 0.04 = $14,000",
      "Total commission = $30,000 + $14,000 = $44,000",
    ],
    distractorTraps: {
      0: "Trap: $51,000 applies the flat 6% rate to the entire $850,000 sale price.",
      2: "Trap: $34,000 applies the lower 4% rate to the entire $850,000 instead of only the excess.",
      3: "Trap: $42,500 averages the rates to 5% across $850,000—tiered commissions are not simple averages.",
    },
  },
  {
    id: "rem-04",
    category: "Commissions & Splits",
    prompt:
      "A property sells for $360,000 and the total commission paid at closing is $19,800. What total commission percentage was charged?",
    options: ["5.0%", "5.5%", "6.0%", "18.2%"],
    correctIndex: 1,
    formulaHint: "Commission Rate = Commission ÷ Sale Price",
    tChartSetup:
      "Part ($19,800) goes on top; Total ($360,000) goes on bottom → divide $19,800 by $360,000.",
    steps: [
      "Rate = $19,800 ÷ $360,000 = 0.055",
      "Convert to percent: 0.055 × 100 = 5.5%",
    ],
    distractorTraps: {
      0: "Trap: 5.0% would produce an $18,000 commission, not $19,800.",
      2: "Trap: 6.0% would produce a $21,600 commission, not $19,800.",
      3: "Trap: 18.18 comes from flipping the fraction ($360,000 ÷ $19,800) instead of dividing part by total.",
    },
  },
  {
    id: "rem-05",
    category: "Commissions & Splits",
    prompt:
      "A sales associate earned $6,300 after taking a 60% split of their brokerage's half of a 50/50 co-broke deal. If the total commission rate was 6%, what was the home's sale price?",
    options: ["$175,000", "$210,000", "$350,000", "$420,000"],
    correctIndex: 2,
    formulaHint: "Work backward: Brokerage Share = Agent Pay ÷ Agent%; Total Comm = Brokerage Share ÷ 0.50; Sale Price = Total Comm ÷ Rate",
    tChartSetup:
      "Divide backward at every step: $6,300 ÷ 0.60 ÷ 0.50 ÷ 0.06.",
    steps: [
      "Brokerage's share = $6,300 ÷ 0.60 = $10,500",
      "Total commission (before 50/50 co-broke) = $10,500 ÷ 0.50 = $21,000",
      "Sale price = $21,000 ÷ 0.06 = $350,000",
    ],
    distractorTraps: {
      0: "Trap: $175,000 forgot to double the brokerage share for the 50/50 co-broke split ($10,500 ÷ 0.06).",
      1: "Trap: $210,000 divided $6,300 by 3% directly without reversing the agent's 60% split.",
      3: "Trap: $420,000 divided by 0.05 instead of the stated 6% commission rate.",
    },
  },
  {
    id: "rem-06",
    category: "Commissions & Splits",
    prompt:
      "A leasing agent earns 4% of the first year's gross rent and 2% of the second year's gross rent on a 2-year commercial lease priced at $3,500 per month. What is the agent's total commission?",
    options: ["$2,520", "$1,680", "$3,360", "$210"],
    correctIndex: 0,
    formulaHint: "Annual Rent = Monthly Rent × 12; Total = (Year 1 × 4%) + (Year 2 × 2%)",
    tChartSetup:
      "Convert monthly rent to annual rent first ($3,500 × 12 = $42,000), then multiply each year by its rate.",
    steps: [
      "Annual rent = $3,500 × 12 = $42,000",
      "Year 1 commission (4%) = $42,000 × 0.04 = $1,680",
      "Year 2 commission (2%) = $42,000 × 0.02 = $840",
      "Total commission = $1,680 + $840 = $2,520",
    ],
    distractorTraps: {
      1: "Trap: $1,680 is only Year 1's commission—you forgot to add Year 2's 2% ($840).",
      2: "Trap: $3,360 applies 4% to both years instead of dropping to 2% in Year 2.",
      3: "Trap: $210 applied 4% and 2% to a single month's rent ($3,500 × 0.06) instead of annual rent.",
    },
  },

  // =========================================================================
  // 2. Net-to-Seller (5 questions)
  // =========================================================================
  {
    id: "rem-07",
    category: "Net-to-Seller",
    featured: true,
    prompt:
      "A seller wants to net exactly $282,000 after paying a 6% brokerage commission (assume no other closing costs). What is the minimum sale price required?",
    options: ["$298,920", "$300,000", "$265,080", "$301,200"],
    correctIndex: 1,
    formulaHint: "Minimum Sale Price = Target Net ÷ (1 − Commission Rate)",
    tChartSetup:
      "Target net ($282,000) is 94% of the sale price → put $282,000 on top and 0.94 on bottom, then divide.",
    steps: [
      "Seller keeps 100% − 6% = 94% (0.94) of the sale price",
      "Required sale price = $282,000 ÷ 0.94 = $300,000",
      "Verify: $300,000 − ($300,000 × 0.06) = $300,000 − $18,000 = $282,000",
    ],
    distractorTraps: {
      0: "Trap: $298,920 multiplies $282,000 × 1.06—a classic trap that leaves the seller $1,015.20 short after a 6% commission.",
      2: "Trap: $265,080 multiplies $282,000 × 0.94 instead of dividing by 0.94.",
      3: "Trap: $301,200 overstates the commission by rounding inaccurately.",
    },
  },
  {
    id: "rem-08",
    category: "Net-to-Seller",
    prompt:
      "A seller needs to pay off a $180,000 mortgage, cover $4,000 in fixed closing costs, and still walk away with $101,000 in cash after paying a 5% commission. What minimum sale price is needed?",
    options: ["$299,250", "$300,000", "$285,000", "$304,000"],
    correctIndex: 1,
    formulaHint: "Sale Price = (Mortgage Payoff + Fixed Costs + Cash Net) ÷ (1 − Comm%)",
    tChartSetup:
      "Add all fixed dollar obligations first ($180,000 + $4,000 + $101,000 = $285,000), then divide by 0.95.",
    steps: [
      "Total pre-commission dollars needed = $180,000 + $4,000 + $101,000 = $285,000",
      "Seller retains 100% − 5% = 95% (0.95) after commission",
      "Required sale price = $285,000 ÷ 0.95 = $300,000",
    ],
    distractorTraps: {
      0: "Trap: $299,250 multiplied $285,000 × 1.05 instead of dividing by 0.95.",
      2: "Trap: $285,000 is the total fixed obligations before factoring in the 5% commission.",
      3: "Trap: $304,000 divided only part of the sum by 0.95 and added $4,000 afterward.",
    },
  },
  {
    id: "rem-09",
    category: "Net-to-Seller",
    prompt:
      "An investor bought a duplex for $240,000 and wants a 15% profit on their original purchase price after paying a 6% sales commission (no other costs). What must the duplex sell for (rounded to the nearest dollar)?",
    options: ["$292,560", "$293,617", "$276,000", "$303,797"],
    correctIndex: 1,
    formulaHint: "Target Net = Purchase Price × (1 + Profit%); Sale Price = Target Net ÷ (1 − Comm%)",
    tChartSetup:
      "Step 1: Find target net ($240,000 × 1.15). Step 2: Divide target net by (1 − 0.06 = 0.94).",
    steps: [
      "Desired profit = $240,000 × 0.15 = $36,000",
      "Target net proceeds = $240,000 + $36,000 = $276,000",
      "Required sale price = $276,000 ÷ 0.94 = $293,617.02 → $293,617",
    ],
    distractorTraps: {
      0: "Trap: $292,560 multiplied $276,000 × 1.06 instead of dividing by 0.94.",
      2: "Trap: $276,000 includes the 15% profit but ignores the 6% sales commission.",
      3: "Trap: $303,797 divided $240,000 by (1 − 0.21 = 0.79), wrongly combining profit% and comm%.",
    },
  },
  {
    id: "rem-10",
    category: "Net-to-Seller",
    prompt:
      "A property sells for $400,000. The seller pays a 5.5% commission, $2,200 in title and recording fees, and a $215,000 mortgage payoff. What are the seller's net proceeds at closing?",
    options: ["$182,800", "$160,800", "$163,000", "$165,200"],
    correctIndex: 1,
    formulaHint: "Seller Net = Sale Price − Commission − Closing Fees − Mortgage Payoff",
    tChartSetup:
      "Calculate commission ($400,000 × 0.055), then subtract all three seller debits from $400,000.",
    steps: [
      "Commission = $400,000 × 0.055 = $22,000",
      "Total deductions = $22,000 + $2,200 + $215,000 = $239,200",
      "Seller net proceeds = $400,000 − $239,200 = $160,800",
    ],
    distractorTraps: {
      0: "Trap: $182,800 forgot to deduct the $22,000 brokerage commission.",
      2: "Trap: $163,000 forgot to deduct the $2,200 title and recording fees.",
      3: "Trap: $165,200 added the $2,200 closing fees instead of subtracting them.",
    },
  },
  {
    id: "rem-11",
    category: "Net-to-Seller",
    prompt:
      "A homeowner sold their house for $320,000, which was 20% less than what they originally paid for it. What was their original purchase price?",
    options: ["$384,000", "$400,000", "$256,000", "$390,000"],
    correctIndex: 1,
    formulaHint: "Original Price = Sale Price ÷ (1 − Loss%)",
    tChartSetup:
      "$320,000 represents 80% (100% − 20%) of the original price → divide $320,000 by 0.80.",
    steps: [
      "Sale price equals 100% − 20% = 80% (0.80) of the original price",
      "Original purchase price = $320,000 ÷ 0.80 = $400,000",
      "Verify: $400,000 − 20% ($80,000) = $320,000",
    ],
    distractorTraps: {
      0: "Trap: $384,000 added 20% to $320,000 ($320,000 × 1.20) instead of dividing by 0.80.",
      2: "Trap: $256,000 multiplied $320,000 × 0.80, reducing the price a second time.",
      3: "Trap: $390,000 is an incorrect mental estimate rather than $320,000 ÷ 0.80.",
    },
  },

  // =========================================================================
  // 3. Prorations (360 vs. 365) (6 questions)
  // =========================================================================
  {
    id: "rem-12",
    category: "Prorations (360 vs. 365)",
    featured: true,
    prompt:
      "Annual property taxes of $3,600 are paid in arrears (unpaid at closing). Closing is on April 15. Using a 360-day Banker's Year (30-day months) where the seller owns the day of closing, how much is debited to the seller and credited to the buyer?",
    options: ["$1,040", "$1,050", "$2,550", "$1,035.62"],
    correctIndex: 1,
    formulaHint: "Seller Debit = (Annual Tax ÷ 360) × Seller Days (Jan 1 through Apr 15 inclusive)",
    tChartSetup:
      "Daily rate = $3,600 ÷ 360 = $10/day. Count seller days: 3 full months (90) + 15 days in April = 105 days.",
    steps: [
      "Daily tax rate (360-day year) = $3,600 ÷ 360 = $10.00 per day",
      "Seller owns Jan (30) + Feb (30) + Mar (30) + Apr 1–15 (15) = 105 days",
      "Seller debit / Buyer credit = 105 days × $10.00 = $1,050",
    ],
    distractorTraps: {
      0: "Trap: $1,040 counted 104 days—you excluded closing day (Apr 15), even though the prompt says the seller owns closing day.",
      2: "Trap: $2,550 is the buyer's remaining 255 days of the year, not the unpaid portion owed by the seller.",
      3: "Trap: $1,035.62 used a 365-day calendar (105 ÷ 365 × $3,600) instead of the specified 360-day Banker's Year.",
    },
  },
  {
    id: "rem-13",
    category: "Prorations (360 vs. 365)",
    prompt:
      "A seller prepaid the full $2,400 annual property tax bill for the calendar year. Closing takes place on September 15. Using a 360-day year (30-day months) where the buyer owns the day of closing, what credit is owed to the seller?",
    options: ["$700.00", "$706.67", "$1,700.00", "$693.33"],
    correctIndex: 1,
    formulaHint: "Seller Credit = (Annual Tax ÷ 360) × Buyer Days (Sep 15 through Dec 30 inclusive)",
    tChartSetup:
      "Buyer owns Sep 15–30 (16 days inclusive: 30 − 15 + 1 = 16) + Oct (30) + Nov (30) + Dec (30) = 106 days. Multiply by ($2,400 ÷ 360).",
    steps: [
      "Daily tax rate = $2,400 ÷ 360 = $6.666667 per day",
      "Buyer owns closing day Sep 15 through Sep 30 = (30 − 15) + 1 = 16 days",
      "Remaining full months: Oct (30) + Nov (30) + Dec (30) = 90 days",
      "Total buyer days = 16 + 90 = 106 days",
      "Seller credit = 106 × ($2,400 ÷ 360) = $706.67",
    ],
    distractorTraps: {
      0: "Trap: $700.00 used 105 days (30 − 15 = 15), forgetting that when the buyer owns closing day, Sep 15 through Sep 30 is 16 days inclusive.",
      2: "Trap: $1,700.00 is the seller's portion if counting 255 days (including closing day), not the unused prepaid days owed back by the buyer.",
      3: "Trap: $693.33 used 104 days—two days short of the buyer's actual ownership period.",
    },
  },
  {
    id: "rem-14",
    category: "Prorations (360 vs. 365)",
    prompt:
      "Using a 365-day year (non-leap year) where the seller owns the day of closing, how much unpaid annual tax of $4,380 is debited to the seller for a March 10 closing?",
    options: ["$828.00", "$816.00", "$840.00", "$851.67"],
    correctIndex: 0,
    formulaHint: "Seller Debit = (Annual Tax ÷ 365) × Actual Seller Days (Jan + Feb + Mar 1–10)",
    tChartSetup:
      "Daily rate = $4,380 ÷ 365 = $12/day. Actual days: Jan (31) + Feb (28) + Mar (10) = 69 days.",
    steps: [
      "Daily tax rate (365-day year) = $4,380 ÷ 365 = $12.00 per day",
      "Actual seller days: Jan (31) + Feb (28) + Mar 1–10 (10) = 69 days",
      "Seller debit = 69 × $12.00 = $828.00",
    ],
    distractorTraps: {
      1: "Trap: $816.00 counted 68 days—you excluded closing day (Mar 10), even though the seller owns it.",
      2: "Trap: $840.00 used 70 days (as if using 30-day months: 30 + 30 + 10) instead of actual calendar days.",
      3: "Trap: $851.67 used a 360-day denominator ($4,380 ÷ 360 × 70) instead of the stated 365-day year.",
    },
  },
  {
    id: "rem-15",
    category: "Prorations (360 vs. 365)",
    prompt:
      "A tenant paid $1,860 rent on May 1 for the entire month of May (31 days). The property closes on May 20, and the seller owns the day of closing. How much rent must the seller credit to the buyer?",
    options: ["$660", "$720", "$1,200", "$600"],
    correctIndex: 0,
    formulaHint: "Buyer Credit = (Monthly Rent ÷ Actual Days in Month) × Buyer's Remaining Days",
    tChartSetup:
      "Daily rent = $1,860 ÷ 31 = $60/day. Seller owns May 1–20 (20 days); buyer owns May 21–31 (11 days).",
    steps: [
      "Daily rent in May (31 days) = $1,860 ÷ 31 = $60.00 per day",
      "Buyer owns May 21 through May 31 = 31 − 20 = 11 days",
      "Credit to buyer (debit to seller) = 11 × $60.00 = $660",
    ],
    distractorTraps: {
      1: "Trap: $720 counted 12 buyer days—you gave closing day (May 20) to the buyer instead of the seller.",
      2: "Trap: $1,200 is the seller's earned rent for May 1–20 (20 days), not the buyer's credit.",
      3: "Trap: $600 assumed a 30-day month (10 remaining days) instead of May's actual 31 days.",
    },
  },
  {
    id: "rem-16",
    category: "Prorations (360 vs. 365)",
    prompt:
      "A buyer closes on June 10 on a new $300,000 mortgage at 6% annual interest using a 360-day year. Prepaid interim interest is charged from June 10 through June 30 inclusive (21 days). How much interim interest does the buyer owe at closing?",
    options: ["$1,050", "$1,000", "$1,500", "$500"],
    correctIndex: 0,
    formulaHint: "Interim Interest = (Loan × Annual Rate ÷ 360) × Days",
    tChartSetup:
      "Annual interest = $300,000 × 0.06 = $18,000. Daily interest = $18,000 ÷ 360 = $50/day × 21 days.",
    steps: [
      "Annual interest = $300,000 × 0.06 = $18,000",
      "Daily interest (360-day year) = $18,000 ÷ 360 = $50.00 per day",
      "Buyer interim interest (21 days) = 21 × $50.00 = $1,050",
    ],
    distractorTraps: {
      1: "Trap: $1,000 used 20 days (30 − 10) instead of 21 inclusive days (June 10 through June 30).",
      2: "Trap: $1,500 is a full 30-day month of interest rather than the 21-day interim period.",
      3: "Trap: $500 counted 10 days (June 1–10) before closing instead of the remaining days in June.",
    },
  },
  {
    id: "rem-17",
    category: "Prorations (360 vs. 365)",
    prompt:
      "An HOA charges $360 per quarter (90 days), paid in advance on January 1. Closing is on February 10, and the seller owns the day of closing. Using 30-day months, how much is credited to the seller?",
    options: ["$160", "$200", "$196", "$204"],
    correctIndex: 1,
    formulaHint: "Seller Credit = (Quarterly Fee ÷ 90) × Buyer's Remaining Days in Quarter",
    tChartSetup:
      "Daily HOA = $360 ÷ 90 = $4/day. Seller used Jan (30) + Feb 1–10 (10) = 40 days → buyer owes 50 days.",
    steps: [
      "Daily HOA fee = $360 ÷ 90 days = $4.00 per day",
      "Seller owned Jan (30) + Feb 1–10 (10) = 40 days",
      "Buyer owns remaining 90 − 40 = 50 days (Feb 11–30 + Mar 1–30)",
      "Seller credit = 50 × $4.00 = $200",
    ],
    distractorTraps: {
      0: "Trap: $160 is the 40 days the seller already used—not the 50 unused prepaid days owed back.",
      2: "Trap: $196 used 49 buyer days, miscounting the remaining days in February.",
      3: "Trap: $204 used 51 buyer days, wrongly charging the buyer for closing day (Feb 10).",
    },
  },

  // =========================================================================
  // 4. Property Tax & Mills (6 questions)
  // =========================================================================
  {
    id: "rem-18",
    category: "Property Tax & Mills",
    featured: true,
    prompt:
      "A home has a market value of $400,000, is assessed at 80% of market value, and qualifies for a $25,000 homestead exemption. If the local tax rate is 22 mills, what is the annual property tax?",
    options: ["$8,800", "$7,040", "$6,490", "$649"],
    correctIndex: 2,
    formulaHint: "Annual Tax = ((Market Value × Assessment%) − Exemption) ÷ 1,000 × Mills",
    tChartSetup:
      "Find Assessed Value ($400,000 × 0.80 = $320,000), subtract $25,000 exemption ($295,000), then multiply by 0.022.",
    steps: [
      "Assessed value = $400,000 × 0.80 = $320,000",
      "Taxable value = $320,000 − $25,000 = $295,000",
      "22 mills = 22 × $0.001 = 0.022 (or $22 per $1,000)",
      "Annual property tax = $295,000 × 0.022 = $6,490",
    ],
    distractorTraps: {
      0: "Trap: $8,800 applied 22 mills directly to the $400,000 market value, skipping both the 80% assessment ratio and exemption.",
      1: "Trap: $7,040 applied 22 mills to $320,000 but forgot to subtract the $25,000 homestead exemption.",
      3: "Trap: $649 misplaced the decimal point (used 0.0022 instead of 0.022 for 22 mills).",
    },
  },
  {
    id: "rem-19",
    category: "Property Tax & Mills",
    prompt:
      "A property has a taxable assessed value of $250,000 and an annual tax bill of $4,500. What is the tax rate expressed in mills?",
    options: ["1.8 mills", "18 mills", "55.6 mills", "180 mills"],
    correctIndex: 1,
    formulaHint: "Mills = (Annual Tax ÷ Taxable Value) × 1,000",
    tChartSetup:
      "Divide Tax ($4,500) by Value ($250,000) to get decimal rate (0.018), then divide by 0.001 (× 1,000) to get mills.",
    steps: [
      "Decimal tax rate = $4,500 ÷ $250,000 = 0.018",
      "Convert to mills (1 mill = 0.001): 0.018 ÷ 0.001 = 18 mills",
    ],
    distractorTraps: {
      0: "Trap: 1.8 is the percentage (1.8%), not mills—1.8% equals 18 mills.",
      2: "Trap: 55.6 flipped the division ($250,000 ÷ $4,500) instead of dividing tax by value.",
      3: "Trap: 180 mills shifted the decimal one place too far (18% tax rate).",
    },
  },
  {
    id: "rem-20",
    category: "Property Tax & Mills",
    prompt:
      "A county tax rate is $1.85 per $100 of assessed value. If a home's taxable assessed value is $340,000, what is the annual property tax?",
    options: ["$629", "$6,290", "$62,900", "$5,850"],
    correctIndex: 1,
    formulaHint: "Annual Tax = (Taxable Value ÷ 100) × Rate per $100",
    tChartSetup:
      "Divide $340,000 by 100 (= 3,400 units of $100), then multiply by $1.85.",
    steps: [
      "Units of $100 = $340,000 ÷ 100 = 3,400",
      "Annual tax = 3,400 × $1.85 = $6,290",
    ],
    distractorTraps: {
      0: "Trap: $629 divided by 1,000 instead of 100—watch whether the rate is per $100 or per $1,000.",
      2: "Trap: $62,900 misplaced the decimal by a factor of 10.",
      3: "Trap: $5,850 used an incorrect rate or subtracted $100 units erroneously.",
    },
  },
  {
    id: "rem-21",
    category: "Property Tax & Mills",
    prompt:
      "A city has a total tax base of $500,000,000 in taxable assessed property and needs to raise $12,500,000 in property tax revenue. What millage rate must the city set?",
    options: ["2.5 mills", "25 mills", "40 mills", "250 mills"],
    correctIndex: 1,
    formulaHint: "Tax Rate = Required Budget ÷ Total Assessed Tax Base; Mills = Rate × 1,000",
    tChartSetup:
      "Put Required Budget ($12,500,000) on top and Tax Base ($500,000,000) on bottom → divide, then × 1,000.",
    steps: [
      "Decimal rate = $12,500,000 ÷ $500,000,000 = 0.025",
      "Convert to mills: 0.025 × 1,000 = 25 mills",
    ],
    distractorTraps: {
      0: "Trap: 2.5 is the percentage rate (2.5%), not mills—remember 1% = 10 mills.",
      2: "Trap: 40 comes from flipping the fraction ($500M ÷ $12.5M = 40).",
      3: "Trap: 250 mills misplaced the decimal by one place.",
    },
  },
  {
    id: "rem-22",
    category: "Property Tax & Mills",
    prompt:
      "In a state with a documentary transfer tax of $0.70 per $100 (or fractional part of $100) of the sale price, what is the transfer tax on a $285,050 sale?",
    options: ["$1,995.00", "$1,995.35", "$1,995.70", "$1,996.40"],
    correctIndex: 2,
    formulaHint: "Tax Units = Ceiling(Sale Price ÷ 100); Transfer Tax = Tax Units × $0.70",
    tChartSetup:
      "Divide $285,050 by 100 = 2,850.50 → round UP any fractional part to 2,851 units, then × $0.70.",
    steps: [
      "Units of $100 = $285,050 ÷ 100 = 2,850.50",
      "Because fractional parts of $100 round up, use 2,851 units",
      "Transfer tax = 2,851 × $0.70 = $1,995.70",
    ],
    distractorTraps: {
      0: "Trap: $1,995.00 rounded DOWN to 2,850 units instead of rounding the $50 fraction up to the next $100.",
      1: "Trap: $1,995.35 multiplied exact $285,050 × 0.007 without applying the stepped 'fractional part' round-up rule.",
      3: "Trap: $1,996.40 added an extra $100 unit (2,852 × $0.70).",
    },
  },
  {
    id: "rem-23",
    category: "Property Tax & Mills",
    prompt:
      "A homeowner's annual property tax is $5,220, and the tax rate is 18 mills. Assuming no exemptions and a 100% assessment ratio, what is the property's assessed value?",
    options: ["$93,960", "$290,000", "$29,000", "$348,000"],
    correctIndex: 1,
    formulaHint: "Assessed Value = Annual Tax ÷ (Mills × 0.001)",
    tChartSetup:
      "Part ($5,220) on top; Rate (18 mills = 0.018) on bottom → divide $5,220 by 0.018.",
    steps: [
      "Convert 18 mills to a decimal: 18 × 0.001 = 0.018",
      "Assessed value = $5,220 ÷ 0.018 = $290,000",
    ],
    distractorTraps: {
      0: "Trap: $93,960 multiplied $5,220 × 18 instead of dividing by 0.018.",
      2: "Trap: $29,000 divided by 0.18 instead of 0.018 (decimal error).",
      3: "Trap: $348,000 divided by 15 mills (0.015) instead of 18 mills.",
    },
  },

  // =========================================================================
  // 5. LTV, Points & Interest (6 questions)
  // =========================================================================
  {
    id: "rem-24",
    category: "LTV, Points & Interest",
    featured: true,
    prompt:
      "A buyer agrees to pay $350,000 for a home that appraises for $340,000. The lender approves an 80% LTV loan and charges 2 discount points. What is the dollar cost of the discount points?",
    options: ["$7,000", "$5,600", "$5,440", "$6,800"],
    correctIndex: 2,
    formulaHint: "Loan = Lower of Sale Price or Appraisal × LTV%; Points = Loan × (Points × 0.01)",
    tChartSetup:
      "Lenders base LTV on the LOWER of price ($350k) or appraisal ($340k) → $340,000 × 0.80 = $272,000 loan × 0.02.",
    steps: [
      "Lower of sale price ($350,000) and appraisal ($340,000) = $340,000",
      "Loan amount (80% LTV) = $340,000 × 0.80 = $272,000",
      "2 discount points (2% of loan amount) = $272,000 × 0.02 = $5,440",
    ],
    distractorTraps: {
      0: "Trap: $7,000 applied 2% to the full $350,000 sale price instead of the loan amount.",
      1: "Trap: $5,600 calculated 80% LTV on the $350,000 sale price ($280,000) instead of the lower $340,000 appraisal.",
      3: "Trap: $6,800 applied 2% to the $340,000 appraisal without multiplying by 80% LTV first.",
    },
  },
  {
    id: "rem-25",
    category: "LTV, Points & Interest",
    prompt:
      "A buyer purchases a $400,000 home that appraises for $380,000 and obtains an 80% LTV loan. How much total cash down payment must the buyer bring to close (excluding closing costs)?",
    options: ["$80,000", "$76,000", "$96,000", "$100,000"],
    correctIndex: 2,
    formulaHint: "Loan = Lower Value × LTV%; Down Payment = Purchase Price − Loan Amount",
    tChartSetup:
      "Loan is 80% of $380,000 ($304,000). Buyer must cover the entire gap up to the $400,000 purchase price.",
    steps: [
      "Loan amount = $380,000 (lower appraisal) × 0.80 = $304,000",
      "Required down payment = $400,000 (contract price) − $304,000 = $96,000",
    ],
    distractorTraps: {
      0: "Trap: $80,000 is 20% of $400,000—it ignores the $20,000 appraisal shortfall the buyer must cover.",
      1: "Trap: $76,000 is 20% of $380,000—it assumes the seller reduced the price to the appraisal.",
      3: "Trap: $100,000 added the full $20,000 shortfall on top of $80,000, double-counting $4,000.",
    },
  },
  {
    id: "rem-26",
    category: "LTV, Points & Interest",
    prompt:
      "A borrower takes out a $240,000 amortizing mortgage at 6% annual interest with a monthly principal-and-interest (P&I) payment of $1,438.92. After the first monthly payment, what is the remaining loan balance?",
    options: ["$238,561.08", "$239,761.08", "$238,800.00", "$239,522.16"],
    correctIndex: 1,
    formulaHint: "Month 1 Interest = Balance × (Annual Rate ÷ 12); Principal Paid = P&I − Interest",
    tChartSetup:
      "Find Month 1 interest ($240,000 × 0.06 ÷ 12 = $1,200), subtract from P&I ($1,438.92) to get principal reduction.",
    steps: [
      "Annual interest = $240,000 × 0.06 = $14,400",
      "Month 1 interest = $14,400 ÷ 12 = $1,200.00",
      "Month 1 principal reduction = $1,438.92 − $1,200.00 = $238.92",
      "New loan balance = $240,000.00 − $238.92 = $239,761.08",
    ],
    distractorTraps: {
      0: "Trap: $238,561.08 subtracted the entire $1,438.92 P&I payment from principal without separating interest.",
      2: "Trap: $238,800.00 subtracted the $1,200 interest from the loan balance instead of the principal portion.",
      3: "Trap: $239,522.16 subtracted two months of principal reduction ($477.84) instead of one.",
    },
  },
  {
    id: "rem-27",
    category: "LTV, Points & Interest",
    prompt:
      "A borrower's monthly gross income is $8,000. Under a lender's 28% front-end (housing) ratio and 36% back-end (total debt) ratio, if the borrower has $720 in monthly car and student loan payments, what is the maximum monthly PITI payment they qualify for?",
    options: ["$2,240", "$2,160", "$2,880", "$1,520"],
    correctIndex: 1,
    formulaHint: "Max PITI = Lower of (Gross × 28%) or ((Gross × 36%) − Existing Monthly Debt)",
    tChartSetup:
      "Compute both caps: Front-end = $8,000 × 0.28 ($2,240); Back-end = ($8,000 × 0.36) − $720 ($2,160). Pick the LOWER cap.",
    steps: [
      "Front-end cap (28%) = $8,000 × 0.28 = $2,240",
      "Back-end total debt cap (36%) = $8,000 × 0.36 = $2,880",
      "Back-end max PITI = $2,880 − $720 existing debts = $2,160",
      "Lender uses the stricter (lower) limit = $2,160",
    ],
    distractorTraps: {
      0: "Trap: $2,240 is the 28% front-end limit—you forgot to check whether the 36% back-end ratio is stricter.",
      2: "Trap: $2,880 is the total 36% debt cap before subtracting the $720 in existing monthly obligations.",
      3: "Trap: $1,520 subtracted the $720 existing debts from the 28% front-end limit instead of the 36% back-end limit.",
    },
  },
  {
    id: "rem-28",
    category: "LTV, Points & Interest",
    prompt:
      "A borrower paid $4,500 in simple interest over 9 months on a straight (interest-only) loan carrying a 6% annual interest rate. What was the loan's principal balance?",
    options: ["$75,000", "$100,000", "$67,500", "$120,000"],
    correctIndex: 1,
    formulaHint: "Annualize interest first (9-month interest ÷ 9 × 12), then Principal = Annual Interest ÷ Rate",
    tChartSetup:
      "9 months = 0.75 years. Put $4,500 on top; (0.06 × 0.75 = 0.045) on bottom → divide $4,500 by 0.045.",
    steps: [
      "Monthly interest = $4,500 ÷ 9 = $500",
      "Annual interest = $500 × 12 = $6,000",
      "Principal balance = $6,000 ÷ 0.06 = $100,000",
    ],
    distractorTraps: {
      0: "Trap: $75,000 divided the 9-month interest directly by 6% ($4,500 ÷ 0.06) without annualizing it to 12 months.",
      2: "Trap: $67,500 multiplied by 0.75 instead of dividing by 0.75.",
      3: "Trap: $120,000 divided $6,000 by 5% instead of 6%.",
    },
  },
  {
    id: "rem-29",
    category: "LTV, Points & Interest",
    prompt:
      "A lender charges a 1% origination fee plus 1.5 discount points on a $260,000 mortgage. What is the combined dollar cost of the origination fee and discount points?",
    options: ["$3,900", "$2,600", "$6,500", "$650"],
    correctIndex: 2,
    formulaHint: "Combined Loan Fees = Loan Amount × (Origination% + Discount Points%)",
    tChartSetup:
      "Add both loan-based percentages (1% + 1.5% = 2.5% = 0.025), then multiply by $260,000.",
    steps: [
      "Origination fee (1%) = $260,000 × 0.01 = $2,600",
      "Discount points (1.5%) = $260,000 × 0.015 = $3,900",
      "Combined cost = $2,600 + $3,900 = $6,500",
    ],
    distractorTraps: {
      0: "Trap: $3,900 covers only the 1.5 discount points and omits the 1% origination fee.",
      1: "Trap: $2,600 covers only the 1% origination fee and omits the 1.5 discount points.",
      3: "Trap: $650 misplaced the decimal (0.25% instead of 2.5%).",
    },
  },

  // =========================================================================
  // 6. Cap Rate & GRM (6 questions)
  // =========================================================================
  {
    id: "rem-30",
    category: "Cap Rate & GRM",
    featured: true,
    prompt:
      "A 6-unit apartment building collects $114,000 in annual Effective Gross Income, has $34,000 in operating expenses, and carries $42,000 per year in mortgage debt service. At an 8% capitalization rate, what is the property's indicated market value?",
    options: ["$475,000", "$1,000,000", "$1,425,000", "$900,000"],
    correctIndex: 1,
    formulaHint: "NOI = Effective Gross Income − Operating Expenses (Exclude Mortgage Debt Service); Value = NOI ÷ Cap Rate",
    tChartSetup:
      "Ignore the $42,000 mortgage payment! NOI = $114,000 − $34,000 = $80,000. Put $80,000 on top, 0.08 on bottom → divide.",
    steps: [
      "NOI = $114,000 − $34,000 = $80,000 (mortgage debt service is never deducted from NOI)",
      "Indicated Value = $80,000 ÷ 0.08 = $1,000,000",
    ],
    distractorTraps: {
      0: "Trap: $475,000 wrongly subtracted the $42,000 mortgage debt service from NOI ($38,000 ÷ 0.08).",
      2: "Trap: $1,425,000 divided Gross Income ($114,000) by 8% without subtracting operating expenses.",
      3: "Trap: $900,000 subtracted $42,000 debt service instead of the $34,000 operating expenses ($72,000 ÷ 0.08).",
    },
  },
  {
    id: "rem-31",
    category: "Cap Rate & GRM",
    prompt:
      "A small retail strip center has a Potential Gross Income of $150,000, a 10% vacancy and collection loss, and $45,000 in annual operating expenses. If the property sells for $1,125,000, what is its capitalization rate?",
    options: ["9.3%", "8.0%", "12.0%", "13.3%"],
    correctIndex: 1,
    formulaHint: "EGI = PGI − Vacancy; NOI = EGI − Operating Expenses; Cap Rate = NOI ÷ Sale Price",
    tChartSetup:
      "Step 1: $150,000 − $15,000 vacancy = $135,000 EGI. Step 2: − $45,000 expenses = $90,000 NOI. Step 3: $90,000 ÷ $1,125,000.",
    steps: [
      "Vacancy loss (10%) = $150,000 × 0.10 = $15,000",
      "Effective Gross Income (EGI) = $150,000 − $15,000 = $135,000",
      "NOI = $135,000 − $45,000 = $90,000",
      "Cap Rate = $90,000 ÷ $1,125,000 = 0.08 = 8.0%",
    ],
    distractorTraps: {
      0: "Trap: 9.3% ($105,000 ÷ $1,125,000) forgot to deduct the 10% vacancy loss before computing NOI.",
      2: "Trap: 12.0% ($135,000 ÷ $1,125,000) forgot to subtract the $45,000 operating expenses.",
      3: "Trap: 13.3% ($150,000 ÷ $1,125,000) divided Potential Gross Income directly by the sale price.",
    },
  },
  {
    id: "rem-32",
    category: "Cap Rate & GRM",
    prompt:
      "A comparable rental house recently sold for $315,000 while renting for $2,100 per month. Using the monthly Gross Rent Multiplier (GRM), what is the estimated value of a similar subject house renting for $2,300 per month?",
    options: ["$345,000", "$287,500", "$330,000", "$28,750"],
    correctIndex: 0,
    formulaHint: "GRM = Comp Sale Price ÷ Comp Monthly Rent; Subject Value = Subject Monthly Rent × GRM",
    tChartSetup:
      "Find GRM ($315,000 ÷ $2,100 = 150), then multiply subject monthly rent ($2,300) × 150.",
    steps: [
      "Monthly GRM = $315,000 ÷ $2,100 = 150",
      "Estimated subject value = $2,300 × 150 = $345,000",
    ],
    distractorTraps: {
      1: "Trap: $287,500 multiplied by the wrong GRM (125) or reversed the ratio.",
      2: "Trap: $330,000 added an arbitrary $15,000 adjustment instead of applying the GRM.",
      3: "Trap: $28,750 divided by annual rent ($25,200 → GIM 12.5) and then multiplied by monthly rent ($2,300).",
    },
  },
  {
    id: "rem-33",
    category: "Cap Rate & GRM",
    prompt:
      "An investor pays $600,000 for an income property with $150,000 cash down and a $450,000 loan. After operating expenses and mortgage payments, annual before-tax cash flow is $13,500. What is the cash-on-cash return?",
    options: ["2.25%", "9.0%", "3.0%", "11.1%"],
    correctIndex: 1,
    formulaHint: "Cash-on-Cash Return = Annual Before-Tax Cash Flow ÷ Total Cash Invested",
    tChartSetup:
      "Part ($13,500 cash flow) on top; Cash Invested ($150,000 down payment, NOT $600,000 price) on bottom → divide.",
    steps: [
      "Cash-on-cash return = $13,500 ÷ $150,000 = 0.09 = 9.0%",
    ],
    distractorTraps: {
      0: "Trap: 2.25% divided cash flow by the full $600,000 purchase price instead of the $150,000 cash invested.",
      2: "Trap: 3.0% divided cash flow by the $450,000 loan amount instead of the buyer's cash invested.",
      3: "Trap: 11.1% flipped the ratio ($150,000 ÷ $13,500 = 11.11 years payback).",
    },
  },
  {
    id: "rem-34",
    category: "Cap Rate & GRM",
    prompt:
      "An investor buys an office building for $800,000 at a 7.5% cap rate. What annual Net Operating Income (NOI) must the property generate?",
    options: ["$60,000", "$5,000", "$106,667", "$64,000"],
    correctIndex: 0,
    formulaHint: "NOI = Value × Cap Rate",
    tChartSetup:
      "Both bottom T-chart pieces are given: Value ($800,000) × Rate (0.075) → multiply.",
    steps: [
      "NOI = $800,000 × 0.075 = $60,000",
    ],
    distractorTraps: {
      1: "Trap: $5,000 is the monthly NOI ($60,000 ÷ 12)—the question asks for annual NOI.",
      2: "Trap: $106,667 divided $800,000 by 7.5 instead of multiplying by 0.075.",
      3: "Trap: $64,000 used an 8% cap rate instead of 7.5%.",
    },
  },
  {
    id: "rem-35",
    category: "Cap Rate & GRM",
    prompt:
      "Under IRS straight-line depreciation for residential rental property (27.5 years), an investor purchases a rental house for $335,000 where the land value is $60,000. What is the annual depreciation deduction?",
    options: ["$12,182", "$10,000", "$7,051", "$8,590"],
    correctIndex: 1,
    formulaHint: "Depreciable Basis = Total Price − Land Value; Annual Depreciation = Basis ÷ 27.5",
    tChartSetup:
      "Land NEVER depreciates! Subtract $60,000 land first ($335,000 − $60,000 = $275,000), then divide by 27.5.",
    steps: [
      "Depreciable building basis = $335,000 − $60,000 (land) = $275,000",
      "Annual residential depreciation = $275,000 ÷ 27.5 years = $10,000",
    ],
    distractorTraps: {
      0: "Trap: $12,182 divided the full $335,000 by 27.5—you forgot to subtract the non-depreciable $60,000 land value.",
      2: "Trap: $7,051 divided $275,000 by 39 years (commercial schedule) instead of 27.5 years (residential).",
      3: "Trap: $8,590 divided $335,000 by 39 years, hitting both the land trap and the commercial-year trap.",
    },
  },

  // =========================================================================
  // 7. Area, Acreage & Units (5 questions)
  // =========================================================================
  {
    id: "rem-36",
    category: "Area, Acreage & Units",
    featured: true,
    prompt:
      "A homeowner wants to carpet a rectangular living room measuring 18 feet by 24 feet. If the carpet costs $27 per square yard installed, what is the total cost?",
    options: ["$11,664", "$1,296", "$3,888", "$432"],
    correctIndex: 1,
    formulaHint: "Sq Ft = Length × Width; Sq Yds = Sq Ft ÷ 9; Cost = Sq Yds × Price per Sq Yd",
    tChartSetup:
      "Find sq ft (18 × 24 = 432), divide by 9 (NOT 3!) to get 48 sq yds, then multiply by $27.",
    steps: [
      "Area in square feet = 18 ft × 24 ft = 432 sq ft",
      "Convert to square yards (1 sq yd = 9 sq ft): 432 ÷ 9 = 48 sq yds",
      "Total installed cost = 48 × $27 = $1,296",
    ],
    distractorTraps: {
      0: "Trap: $11,664 multiplied 432 sq ft × $27 without dividing by 9 to convert to square yards.",
      2: "Trap: $3,888 divided 432 sq ft by 3 (linear feet per yard) instead of 9 (square feet per square yard).",
      3: "Trap: $432 is the room's square footage (18 × 24), not the dollar cost of the carpet.",
    },
  },
  {
    id: "rem-37",
    category: "Area, Acreage & Units",
    prompt:
      "How many acres are contained in the N 1/2 of the SW 1/4 of the SE 1/4 of Section 14?",
    options: ["80 acres", "40 acres", "20 acres", "10 acres"],
    correctIndex: 2,
    formulaHint: "Acres = 640 ÷ (Denominator 1 × Denominator 2 × Denominator 3)",
    tChartSetup:
      "Start with 1 section = 640 acres, then divide sequentially by 2, 4, and 4 (or divide 640 by 32).",
    steps: [
      "1 section = 640 acres",
      "SE 1/4 = 640 ÷ 4 = 160 acres",
      "SW 1/4 of that = 160 ÷ 4 = 40 acres",
      "N 1/2 of that = 40 ÷ 2 = 20 acres",
    ],
    distractorTraps: {
      0: "Trap: 80 acres only divided by 4 and 2 (skipped one of the 1/4 quarters).",
      1: "Trap: 40 acres stopped after the two quarters (640 ÷ 4 ÷ 4) and forgot the final N 1/2.",
      3: "Trap: 10 acres divided by an extra factor of 2.",
    },
  },
  {
    id: "rem-38",
    category: "Area, Acreage & Units",
    prompt:
      "A rectangular parcel measures 330 feet wide by 660 feet deep. If comparable raw land sells for $42,000 per acre, what is the parcel's total value?",
    options: ["$210,000", "$180,000", "$252,000", "$217,800"],
    correctIndex: 0,
    formulaHint: "Sq Ft = Width × Depth; Acres = Sq Ft ÷ 43,560; Value = Acres × Price per Acre",
    tChartSetup:
      "Multiply 330 × 660 = 217,800 sq ft, divide by 43,560 sq ft/acre (= 5 acres), then multiply by $42,000.",
    steps: [
      "Total area = 330 ft × 660 ft = 217,800 sq ft",
      "Acreage = 217,800 ÷ 43,560 = 5.0 acres",
      "Total value = 5 × $42,000 = $210,000",
    ],
    distractorTraps: {
      1: "Trap: $180,000 miscalculated acreage as ~4.29 acres.",
      2: "Trap: $252,000 used 6 acres instead of 5 acres.",
      3: "Trap: $217,800 is the parcel's square footage (330 × 660), not its dollar value.",
    },
  },
  {
    id: "rem-39",
    category: "Area, Acreage & Units",
    prompt:
      "A commercial lot has 150 front feet and is 220 feet deep. If the buyer pays $660,000 for the lot, what was the price per front foot?",
    options: ["$20.00", "$4,400", "$3,000", "$1,783.78"],
    correctIndex: 1,
    formulaHint: "Price per Front Foot = Total Price ÷ Frontage Feet",
    tChartSetup:
      "Front footage uses ONLY the street-facing width (150 ft), not depth or square footage → $660,000 ÷ 150.",
    steps: [
      "Price per front foot = $660,000 ÷ 150 front feet = $4,400",
    ],
    distractorTraps: {
      0: "Trap: $20.00 is the price per square foot ($660,000 ÷ 33,000 sq ft), not per front foot.",
      2: "Trap: $3,000 divided by the 220-foot depth instead of the 150-foot street frontage.",
      3: "Trap: $1,783.78 divided by half the perimeter (150 + 220 = 370 ft) instead of frontage.",
    },
  },
  {
    id: "rem-40",
    category: "Area, Acreage & Units",
    prompt:
      "A developer purchases a 4-acre tract of land and sets aside 25% of the total area for roads and drainage. How many 10,890-square-foot residential lots can be subdivided from the remaining land?",
    options: ["16 lots", "12 lots", "4 lots", "15 lots"],
    correctIndex: 1,
    formulaHint: "Usable Sq Ft = (Acres × 43,560) × (1 − Set-Aside%); Lots = Usable Sq Ft ÷ Lot Size",
    tChartSetup:
      "Convert 4 acres to sq ft (× 43,560), keep 75% (× 0.75 = 130,680 sq ft), then divide by 10,890.",
    steps: [
      "Total tract area = 4 acres × 43,560 sq ft = 174,240 sq ft",
      "Usable lot area (75% after 25% set-aside) = 174,240 × 0.75 = 130,680 sq ft",
      "Number of lots = 130,680 ÷ 10,890 = 12 lots",
    ],
    distractorTraps: {
      0: "Trap: 16 lots divided the gross 174,240 sq ft by 10,890—forgetting to subtract the 25% road set-aside.",
      2: "Trap: 4 lots calculated the 25% set-aside area (43,560 ÷ 10,890) instead of the 75% buildable area.",
      3: "Trap: 15 lots misapplied the 25% reduction as a flat 1-lot deduction.",
    },
  },
];

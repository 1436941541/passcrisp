export interface ChangelogEntry {
  date: string;
  version?: string;
  title: string;
  summary: string;
  changes: string[];
  href?: string;
  linkLabel?: string;
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2027-01-02",
    version: "v1.24.0",
    title: "Launched Free 128-Question US Citizenship Test Audio Practice Player",
    summary:
      "Added /us-citizenship/audio-practice-test-2027 featuring a zero-login, zero-audio-ad browser hands-free player for all 128 official USCIS Form M-1778 (2025) civics questions with customizable 0–15s answer pause countdown, 0.75x–1.25x speed, Short Official vs. All Accepted vs. Question-Only modes, Repeat 2x, Hide Text blind listening, foreground Screen Wake Lock, auto-saved Missed Loop, and watermark-free audio script PDF export.",
    href: "/us-citizenship/audio-practice-test-2027",
    linkLabel: "Open 128 Civics Audio Practice Player →",
    changes: [
      "Built an interactive browser Web Speech audio player covering all 128 Form M-1778 questions across 3 sections / 7 topic clusters, with 0s–15s adjustable Answer Pause countdown, Skip Pause, 0.75x–1.25x playback speeds, Repeat 2x, Shuffle, Hide Text blind audio, and foreground Keep Screen Awake (Screen Wake Lock).",
      "Implemented Short Official spoken answers that strictly preserve minimum USCIS answer counts on multi-item questions (such as 5 original states for Q81, 3 rights for Q65, 3 holidays for Q126*, and 2 items for Q10/Q48/Q67/Q69) and strip raw URLs from dynamic officeholder prompts.",
      "Added an honest 2008 vs. 2025 official USCIS MP3 availability table, a 2027-01-02 Dynamic Officeholders verification table flagging the 120th Congress convening Jan 3, 2027, and one-click Print Audio Script PDF export for All 128 or Missed Loop questions.",
    ],
  },
  {
    date: "2027-01-01",
    version: "v1.23.0",
    title: "Launched Free 128-Question US Citizenship Test Flashcards & Mirrored Double-Sided Print Studio",
    summary:
      "Added /us-citizenship/civics-flashcards-2027 covering all 128 official USCIS Form M-1778 (2025) civics questions for 2027 interviews with zero-login localStorage mastery tracking, 1.0x/0.75x Web Speech read-aloud, 65/20 Starred (20) & Dynamic Officials (7) filters, and watermark-free Double-Sided Mirrored (Flip on Long Edge) or Single-Sided Fold & Cut PDF printing—including one-click printing of only your flagged Need Practice cards.",
    href: "/us-citizenship/civics-flashcards-2027",
    linkLabel: "Open 128 Civics Flashcards & Print PDF →",
    changes: [
      "Built an interactive zero-login flashcard studio for all 128 Form M-1778 questions across 3 sections / 7 topic groups (American Government 72, American History 46, Symbols & Holidays 10), with keyboard shortcuts (Space/1/2/Arrow keys), Shuffle, 1.0x/0.75x slow Read Aloud, Auto-Read, and Large Text (A+).",
      "Added a dedicated Print Flashcards engine supporting Double-Sided Mirrored (6 fixed-height cards/sheet with automatic row-mirroring and empty-slot padding for Flip on Long Edge), Single-Sided Fold & Cut (4 cards/page), a 2-Page Alignment Test Sheet, and one-click Flagged Need Practice Only export with write-in lines for Q23, Q29, Q61, and Q62.",
      "Added a 2027 Dynamic Officeholders verification table highlighting the 120th Congress convening on January 3, 2027 with direct official links to senate.gov, house.gov, usa.gov, and uscis.gov/citizenship/testupdates.",
    ],
  },
  {
    date: "2026-12-31",
    version: "v1.22.0",
    title: "Launched Interactive USCIS Reading & Writing Vocabulary Lists (All 98 Unique rev. 08/08 Entries)",
    summary:
      "Added /us-citizenship/reading-writing-vocabulary-list uniting all 64 official Reading entries and 75 Writing PDF entries (74 unique words, 98 combined unique entries) with zero-login mastery checkboxes, 1.0x/0.75x word pronunciation, 6-way list overlap filters, smart spelling-trap filters, quick word dictation & tablet handwriting pad, and 4 watermark-free PDF print layouts.",
    href: "/us-citizenship/reading-writing-vocabulary-list",
    linkLabel: "Open Official USCIS Vocabulary Lists →",
    changes: [
      "Published all 98 unique official rev. 08/08 entries (40 shared, 24 Reading-only, 34 Writing-only) across all 9 USCIS categories in both an interactive filterable workbench and static HTML directory, noting dual-listed Washington (People & Places) and Writing-sheet taxes classification.",
      "Added browser-local mastery tracking (Reading X/64 and Writing Y/74 progress bars) with Unmastered Only filtering, 1.0x/0.75x Web Speech word pronunciation, 4 smart trap capsules (Spelling Traps, Slash Variants, No-Abbrev Alerts, Proper Nouns), and a collapsible Quick Word Dictation & Tablet Pad drawer.",
      "Added 4 watermark-free Print / Save PDF templates (Complete Dual List, Unmastered Only, Cut-Out Flashcards, and Ruled Dictation Sheet) plus a 6-language spelling trap table and Reading/Writing vs. Civics vs. N-400 scope clarifier.",
    ],
  },
  {
    date: "2026-12-30",
    version: "v1.21.0",
    title: "Launched 45 USCIS Reading Test Sentences & Slow-Audio Card Studio (100% rev. 08/08 Vocabulary)",
    summary:
      "Added /us-citizenship/reading-test-sentences-2027 featuring 45 original interrogative reading sentences verified to cover 100% of all 64 official USCIS rev. 08/08 reading vocabulary entries (71 expanded forms, 0 out-of-vocabulary words), plus 0.75x slow audio, tap-any-word pronunciation, content-word highlighting, Hands-Free loop, 1-of-3 tablet self-check mock, 12 pronunciation traps, and watermark-free PDF.",
    href: "/us-citizenship/reading-test-sentences-2027",
    linkLabel: "Open 45 USCIS Reading Test Sentences →",
    changes: [
      "Published all 45 original interrogative USCIS reading test sentences grouped across 6 topics in static HTML and interactive reading cards, script-verified for 100% coverage of all 64 official rev. 08/08 Reading Vocabulary entries (71 expanded forms) and 0 out-of-vocabulary words.",
      "Added 1.0x/0.75x Web Speech audio with device voice selector, tap-any-word individual pronunciation, Highlight Content Words toggle, Large Text (A+), Hands-Free 4-second shadowing loop, and a 1-of-3 Tablet Exam Mock illustrating the official early-stop rule.",
      "Added a 12-word USCIS reading pronunciation traps table, 2025–2027 rule & 50/20·55/15 filing-date exemption clarification, and one-click watermark-free Print / Save 45-Sentence PDF export.",
    ],
  },
  {
    date: "2026-12-29",
    version: "v1.20.0",
    title: "Launched 50 USCIS Writing Test Sentences & Audio Dictation Studio (100% rev. 08/08 Vocabulary)",
    summary:
      "Added /us-citizenship/writing-test-sentences-2027 featuring 50 original dictation sentences verified to cover 100% of all 75 official USCIS rev. 08/08 writing vocabulary entries with 0 out-of-vocabulary words, plus 1-of-3 Exam Mock, illegal-abbreviation alerts, Draw on Tablet pad, 12 spelling traps table, and a watermark-free 50-sentence PDF worksheet.",
    href: "/us-citizenship/writing-test-sentences-2027",
    linkLabel: "Open 50 USCIS Writing Test Sentences →",
    changes: [
      "Published all 50 original USCIS writing test sentences grouped across 6 topics in static HTML and an interactive browser, script-verified for 100% coverage of all 75 official rev. 08/08 Writing Vocabulary entries and 0 out-of-vocabulary words.",
      "Added a dedicated Writing Dictation studio with topic and Spelling Traps Only filters, 1.0x/0.8x Web Speech audio with device voice selector, Ask Officer to Repeat (No Penalty), 1-of-3 Exam Mock, USCIS-Style Forgiving vs. Strict Spelling grading with illegal-abbreviation alerts, and an on-screen Draw on Tablet pad.",
      "Added a 12-item high-risk USCIS writing spelling traps reference table and one-click watermark-free Print / Save 50-Sentence PDF worksheet containing all 75 official words and 50 ruled writing lines.",
    ],
  },
  {
    date: "2026-12-29",
    version: "v1.19.0",
    title: "Launched Free US Citizenship Reading & Writing Practice Test (rev. 08/08 Vocab, Forgiving Grader & Tablet Pad)",
    summary:
      "Added /us-citizenship/reading-writing-practice-test built strictly from the official USCIS rev. 08/08 Reading (64 entries) and Writing (75 entries) vocabulary lists, featuring USCIS-style forgiving vs. strict grading, an on-screen digital tablet handwriting pad, 1-of-3 exam simulation, and watermark-free Print / Save as PDF study sheets.",
    href: "/us-citizenship/reading-writing-practice-test",
    linkLabel: "Open Reading & Writing Practice Test →",
    changes: [
      "Added 30 original Reading sentences and 36 original Writing dictation sentences constructed strictly from verified official USCIS rev. 08/08 vocabulary lists (separating Reading and Writing pools per USCIS M-1178), plus a Paired Q→A mode and Tricky 9 Words filter.",
      "Built a dual-mode USCIS-Style Forgiving vs. Strict Spelling grader (ignoring capitalization, punctuation, one harmless article omission, and 50/fifty or 100/one hundred equivalence while catching illegal abbreviations like Feb., Pres., and U.S. in writing, and whitelisting official Washington, D.C.).",
      "Added an on-screen Draw on Tablet handwriting practice pad (stylus/finger/mouse self-check with Undo and Clear), adjustable 1.0x/0.8x Web Speech audio with Ask Officer to Repeat (No Penalty), 1-of-3 early-stop Exam Simulation, and watermark-free Print / Save as PDF worksheets.",
    ],
  },
  {
    date: "2026-12-27",
    version: "v1.18.0",
    title: "Launched Full USCIS Form N-400 Interview Prep Suite (Interview Questions, Blind-Audio Mock Test & 54-Word Definitions)",
    summary:
      "Expanded the U.S. Citizenship hub with three dedicated Form N-400 prep tools mapped to the Dec 17, 2026 Edition 01/30/26 (Part 11, mandatory Jan 19, 2027) and Edition 01/20/25 (Part 9): /us-citizenship/n400-interview-questions, /us-citizenship/n400-practice-test, and /us-citizenship/n400-definitions.",
    href: "/us-citizenship/n400-interview-questions",
    linkLabel: "Open N-400 Interview Questions Guide →",
    changes: [
      "Added /us-citizenship/n400-interview-questions: a 6-section browsable Form N-400 question library with an interactive 01/30/26 (Part 11) vs. 01/20/25 (Part 9) toggle, 01/30/26 digital-vetting prompts (5-year social media, 5-year phone, 10-year email), Polarity Trap warnings, Web Speech playback, and non-punitive Yes follow-up panels with USCIS Form M-477 reference notes.",
      "Added /us-citizenship/n400-practice-test: an audio-first randomized N-400 simulator with a 2-second Filing-Date Router (2008 vs. 2025 civics and 01/20/25 vs. 01/30/26 Form N-400), Hide Question Text blind listening, 0.8x slow speed, Repeat / Rephrase in Simpler English controls, Oral Self-Check & Scenario Quiz modes, and a 4-domain Practice Readiness summary.",
      "Added /us-citizenship/n400-definitions: a 54-term plain-English N-400 glossary and 0.75x audio flashcards with spaced review, an official USCIS Test_Scoring_Guidelines.pdf (v.10_20_25) rule callout, 3 side-by-side high-confusion word ladders (Detained/Cited/Arrested, Bear Arms/Noncombatant/Civilian Work, Advocate/Engage/Incite), and watermark-free Print / Save PDF export.",
    ],
  },
  {
    date: "2026-12-26",
    version: "v1.17.0",
    title: "Launched Free Indiana Real Estate Exam Practice Test (50 1:1 Pearson VUE State Qs & 2024–2026 IPLA Updates)",
    summary:
      "Added /real-estate/indiana-practice-test with 50 statute-cited Indiana Broker state-law questions mapped 1:1 to all 5 official Pearson VUE / IREC state domains (#091501, eff. 02/2025) plus 20 national drills, HEA 1068 & 2026 MyLicense One / Managing Broker updates, and an 8-item Indiana hard-number statutory cheat sheet.",
    href: "/real-estate/indiana-practice-test",
    linkLabel: "Open Indiana Real Estate Practice Test →",
    changes: [
      "Added 50 original Indiana Broker state-law scenario questions matching the exact 1:1 item distribution of all 5 official Pearson VUE #091501 state domains (17 Statutes & Rules Governing Licensees, 12 Statutory & Regulatory Requirements, 9 Licensing, 7 Real Estate Office Procedures, 5 The Indiana Real Estate Commission) citing IC 25-34.1, IC 32-21-5, IC 32-21-6, IC 6-1.1-5.5, and 876 IAC.",
      "Covered verified 2024–2026 Indiana updates—HEA 1068 (IC 25-34.1-12, eff. July 1, 2024: mandatory written buyer/seller agency agreements with definite expiration dates and 3-business-day copy delivery, excluding leases), the March 19, 2026 MyLicense One portal migration for status changes/reassignments, and the December 1, 2026 launch of the standalone Managing Broker exam (ReIN-ManagingBroker).",
      "Verified exam specs directly against Pearson VUE Handbook #091500 and Outline #091501 ($58 ReIN-Broker fee / $55 ReIN-BrokerEnd; 145 total / 130 scored = 80 National + 50 State across 240 combined minutes; independent Scaled Score 75 under 876 IAC 6-6-3; no reciprocity; Pearson VUE $19.95 paid test National-only notice) plus an 8-item IN Hard-Number Statutory Cheat Sheet, 5-domain filter chips, and watermark-free Print IN Sheet.",
    ],
  },
  {
    date: "2026-12-26",
    version: "v1.16.0",
    title: "Launched Free Alabama Real Estate Exam Practice Test (40 1:1 AREC State Qs & Act 2025-59 / Act 2025-380 Updates)",
    summary:
      "Added /real-estate/alabama-practice-test with 40 statute-cited Alabama Salesperson state-law questions mapped 1:1 to all 10 official Pearson VUE / AREC state domains (#093300, Outlines pp. 09–10) plus 20 national drills, 2025–2026 RECAD & $5,000 fine updates, and an 8-item Alabama hard-number statutory cheat sheet.",
    href: "/real-estate/alabama-practice-test",
    linkLabel: "Open Alabama Real Estate Practice Test →",
    changes: [
      "Added 40 original Alabama state-law scenario questions matching the exact 1:1 item distribution of all 10 official Pearson VUE Alabama Salesperson state domains (15 Violations & Disciplinary Actions, 7 Licensing Requirements, 5 Broker/Company Licenses, 3 RECAD, 2 License Status, 2 Recovery Fund, 2 Disciplinary Process, 2 Trust Funds, 1 Role of Commission, 1 Estimated Closing Statement) citing Ala. Code Title 34 Ch. 27 and AREC Rules 790-X-2 / 790-X-3.",
      "Covered Alabama's verified 2025 statutory overhauls—Act 2025-59 (HB 230, eff. Apr 18, 2025: no mandatory written buyer agreement to tour a home under § 34-27-82) and Act 2025-380 (HB 382, eff. Oct 1, 2025: 'transaction facilitator' replacing 'transaction broker', Designated Single Agency & Dual Agency replacing 'Limited Consensual Dual Agency', subagency removal, statutory Real Estate Teams, and doubling AREC's max fine from $2,500 to $5,000).",
      "Verified exam specs directly against Pearson VUE Handbook #093300 ($73 fee eff. Aug 1, 2025; 120 scored = 80 General / 2.5h + 40 AL State / 1h + 10–15 pretest; 70 scaled score; all-or-nothing full retake rule; in-person test centers only with no OnVUE; Pearson VUE $19.95 paid test General-only notice) plus an 8-item AL Hard-Number Statutory Cheat Sheet, 10-domain filter chips, and watermark-free Print AL Sheet.",
    ],
  },
  {
    date: "2026-12-26",
    version: "v1.15.0",
    title: "Launched Free Tennessee Real Estate Exam Practice Test (40 1:1 PSI State Qs & Verified 2025–2026 TREC Rules)",
    summary:
      "Added /real-estate/tennessee-practice-test with 40 statute-cited Tennessee Affiliate Broker state-law questions mapped 1:1 to all 9 official PSI state domains (Updated 7/1/2025 CIB) plus 20 national drills, 5-myth statutory corrections, and an 8-item Tennessee hard-number cheat sheet.",
    href: "/real-estate/tennessee-practice-test",
    linkLabel: "Open Tennessee Real Estate Practice Test →",
    changes: [
      "Added 40 original Tennessee state-law scenario questions matching the exact 1:1 item distribution of all 9 official PSI Tennessee Affiliate Broker state domains (7 Advertising & Marketing, 6 Agency & Disclosure, 5 Broker/Affiliate Relationships, 4 TREC Duties & Powers, 4 Licensing Requirements, 4 Documents & Record Keeping, 4 Trust/Escrow Funds, 3 Improper Activities & Consumer Protection, 3 Special Areas of Practice) citing T.C.A. Title 62 Ch. 13, T.C.A. § 66-32-114, T.C.A. § 66-28-301, T.C.A. § 4-21-601, and TREC Rules 1260-01 / 1260-02.",
      "Verified exam specs directly against PSI's July 1, 2025 Tennessee Candidate Information Bulletin: 120 scored items (80 National / 160m + 40 TN State / 80m, 70% independent passing) + 5–10 unscored experimental items, $63 PSI fee ($37 Nat / $26 TN), 60h pre-exam + 30h pre-license education split, and transparent notation of PSI's 1-year vs. TN.gov FAQ's 6-month single-section retention discrepancy.",
      "Added an 8-item Tennessee Hard-Number Statutory Cheat Sheet & 5-Myth Corrections panel debunking outdated $39 fees, $50k/$100k Recovery Account rumors (actual cap: $15k/$30k under T.C.A. § 62-13-208), mythical '3-day' earnest money rules (Rule 1260-02-.09: promptly), 6-month application windows (T.C.A. § 62-13-304: 1 year), and 90-hour pre-exam myths, plus one-click 9-domain filters and watermark-free Print TN Sheet.",
    ],
  },
  {
    date: "2026-12-25",
    version: "v1.14.0",
    title: "Launched Free Colorado Real Estate Exam Practice Test (48 CO State-Law Qs & 2026 HB26-1426 Updates)",
    summary:
      "Added /real-estate/colorado-practice-test with 48 statute-cited Colorado broker state-law questions scaled proportionally across all 8 official PSI state domains plus 20 national drills, 2026 HB26-1426 & CREC form updates, and an 8-item Colorado hard-number statutory cheat sheet.",
    href: "/real-estate/colorado-practice-test",
    linkLabel: "Open Colorado Real Estate Practice Test →",
    changes: [
      "Added 48 original Colorado state-law scenario & math questions scaled proportionally to all 8 official PSI Colorado Broker state domains citing C.R.S. Title 12 Art. 10 (including § 12-10-403, § 12-10-404, § 12-10-407, § 12-10-408), 4 CCR 725-1 (Rules 2.2, 5.7/5.12, 5.14/5.15, 6.3, 6.10, 6.17, 6.18, 6.20, 7.1 / Rule F), C.R.S. § 38-38 (Public Trustee), § 39-13-102 (Documentary Fee), § 38-35-125 (Good Funds), and § 24-34-502 (Colorado Fair Housing).",
      "Added verified 2026 Colorado statutory & form updates covering HB26-1426 (effective August 12, 2026: ending unsigned default Transaction-Brokerage, requiring signed written agreements with explicit compensation disclosure, and streamlining AfBA signatures) and the January 1, 2026 CREC overhaul (21 revised forms + 2 new Manufactured Home forms, SPD delivery-date accuracy, and 2-month Post-Closing Occupancy deposit cap).",
      "Added an 8-item Colorado Hard-Number Statutory Cheat Sheet (60/80 75% Nat vs. 53/74 72% CO split scoring, 168h pre-licensing & 6 REC-33s, 3-day sales / 5-day PM trust deposits & 4-year retention, 110–125d Public Trustee foreclosure & 15-day Intent to Cure, $0.01/$100 Documentary Fee over $500, 24h CE / 12h ACU per 3-year cycle, CO Fair Housing additions, and mandatory E&O / 2-year upgrade rule) plus one-click 8-domain filters and watermark-free Print CO Sheet.",
    ],
  },
  {
    date: "2026-12-25",
    version: "v1.13.0",
    title: "Launched Free Virginia Real Estate Exam Practice Test (48 VA State-Law Qs & 2026 VREB Updates)",
    summary:
      "Added /real-estate/virginia-practice-test with 48 statute-cited Virginia state-law diagnostic questions plus 20 national drills, 6-domain PSI state-outline filtering, verified April/July 2026 VREB & DPOR fee updates, and an 8-item Virginia hard-number statutory cheat sheet.",
    href: "/real-estate/virginia-practice-test",
    linkLabel: "Open Virginia Real Estate Practice Test →",
    changes: [
      "Added 48 original Virginia state-law scenario questions aligned proportionally to all 6 official PSI Virginia Salesperson state domains citing Va. Code Title 54.1 Ch. 21 (§§ 54.1-2100–2139.1), Title 55.1 (§ 55.1-700+ RPDA, § 55.1-1226 VRLTA, § 55.1-1974 Condo Act, § 55.1-2312 Resale Disclosure Act), § 36-96.3 Virginia Fair Housing Law, and 18VAC135-20.",
      "Added verified 2026 Virginia updates covering the April 1, 2026 streamlined VREB regulations (18VAC135-20-190 end of 'one-click-away' ad rule, 18VAC135-20-335 per-transaction pay for unlicensed assistants, 90-day principal broker self-audit, seller/landlord ID verification) and the July 1, 2026 HB30 $7.25/yr DPOR technology fee ($244.50 initial application / $114.50 renewal).",
      "Added an 8-item Virginia Hard-Number Statutory Cheat Sheet (30/40 75% VA vs. 56/80 70% National split scoring, 5 banking days / 15-day escrow dispute notice, 90-day brokerage default, 3-day/up-to-7-day Resale Disclosure cancel, 2-month/45-day VRLTA deposit, $20k/$50k/$100k Recovery Fund, 60h/30h PLE/16h CE, and $244.50/$114.50/$60 fees) plus one-click 6-domain filters and watermark-free Print VA Sheet.",
    ],
  },
  {
    date: "2026-12-24",
    version: "v1.12.0",
    title: "Launched Free Michigan Real Estate Exam Practice Test (48 MI State-Law Qs & 5-Domain PSI Filter)",
    summary:
      "Added /real-estate/michigan-practice-test with 48 statute-cited Michigan state-law diagnostic questions plus 20 national drills, 5-domain PSI state-outline filtering, 2024–2026 Michigan CE & practice updates, and an 8-item Michigan hard-number statutory cheat sheet.",
    href: "/real-estate/michigan-practice-test",
    linkLabel: "Open Michigan Real Estate Practice Test →",
    changes: [
      "Added 48 original Michigan state-law scenario & math questions aligned proportionally to all 5 official PSI Michigan Salesperson state domains citing MCL 339.2501–339.2518 (Occupational Code Art. 25), MCL 339.602, R. 339.22313, MCL 565.951–565.966 (Seller Disclosure Act), MCL 559.184, MCL 207.525 & 207.504 (Transfer Taxes), MCL 211.27a & 211.7cc (Proposal A & PRE), MCL 37.2502 (Elliott-Larsen), MCL 554.602/609, and MCL 286.473.",
      "Added verified 2024–2026 Michigan updates covering the 18-hour CE mandate (2023 PA 246 / MCL 339.2504a eff. Feb 13, 2024; LARA General Rules eff. June 4, 2025), the Aug 2024 NAR written buyer agreement rule, 2026 Proposal A 1.027 inflation cap, combined 80/115 PSI scoring, and official pass-rate transparency.",
      "Added an 8-item Michigan Hard-Number Statutory Cheat Sheet (2 banking days / 3 yrs trust records, 72h/120h Seller Disclosure rescission, 9 business days new condo withdrawal, $4.30/$500 transfer tax rounded UP, 5% or CPI 1.027 & 18 mills PRE, 1.5x/30d security deposit, 40h/18h CE/$88+$79, and 18-month complaint / $10,000 fine / No Recovery Fund) plus one-click 5-domain filters and watermark-free Print MI Sheet.",
    ],
  },
  {
    date: "2026-12-24",
    version: "v1.11.0",
    title: "Launched Free Arizona Real Estate Exam Practice Test (48 AZ State-Law Qs & 2026 Two-Part Format)",
    summary:
      "Added /real-estate/arizona-practice-test with 48 statute-cited Arizona state-law diagnostic questions plus 20 national drills, 11-domain 2026 Pearson VUE state-outline filtering, 2026 two-part exam & three-exam distinction updates, and an 8-item Arizona hard-number statutory cheat sheet.",
    href: "/real-estate/arizona-practice-test",
    linkLabel: "Open Arizona Real Estate Practice Test →",
    changes: [
      "Added 48 original Arizona state-law scenario questions aligned to all 11 official 2026 Pearson VUE AZ Salesperson state domains citing A.R.S. Title 32 Ch. 20, Title 33 (§§ 33-807 to 33-814, 33-1101), A.R.S. § 25-214, A.R.S. § 45-576, and A.A.C. Title 4 Ch. 28.",
      "Added verified 2026 Arizona exam updates clarifying the Jan 1, 2026 split into two independently scored Pearson VUE exams (General 80+5/150m & State 60+5/90m at 75% each), the three-exam distinction (90h School Final vs. 6h Contract Writing 25 Qs/80% vs. Pearson VUE), and Pearson VUE's $19.95 General-only practice test limitation.",
      "Added an 8-item Arizona Hard-Number Statutory Cheat Sheet (Homestead $400k base / CPI-indexed ~$437.6k est. 2026 vs. $18k probate allowance, Public Report 7d/6m/10d/3yr rescission, Deed of Trust 91st-day sale / 5 PM reinstatement / 0 redemption, Recovery Fund $30k/$90k, immediate trust deposit & 5-year retention, 90h+6h/1yr/24h CE, 30-day PM auto-renewal notice, and $60 ADRE / $67 AZDPS fees) plus one-click 11-domain filters and watermark-free Print AZ Sheet.",
    ],
  },
  {
    date: "2026-12-23",
    version: "v1.10.0",
    title: "Launched Free Massachusetts Real Estate Exam Practice Test (48 MA State-Law Qs & 2025 Law Updates)",
    summary:
      "Added /real-estate/massachusetts-practice-test with 48 statute-cited Massachusetts state-law questions plus 20 national diagnostic drills, 9-domain PSI state-outline filtering, 2024–2026 MA statutory updates (rental broker fee ban, 760 CMR 74.00 home inspection waiver ban, $1M Homestead), and an 8-item Massachusetts hard-number statutory cheat sheet.",
    href: "/real-estate/massachusetts-practice-test",
    linkLabel: "Open Massachusetts Real Estate Practice Test →",
    changes: [
      "Added 48 original Massachusetts state-law scenario questions aligned to all 9 PSI MA Salesperson state domains citing M.G.L. c. 112, 254 CMR 3.00, M.G.L. c. 151B, M.G.L. c. 93A, M.G.L. c. 186 § 15B, Title 5 (310 CMR 15.000), M.G.L. c. 148 § 26F/26F½ (Nicole's Law), M.G.L. c. 64D § 1, and M.G.L. c. 188.",
      "Added verified 2024–2026 Massachusetts statutory updates covering the Aug 1, 2025 residential rental broker fee ban (M.G.L. c. 112 § 87DDD½), the Oct 15, 2025 home inspection waiver ban and 7 statutory exemptions (760 CMR 74.00 / 74.04), and the $1,000,000 declared Homestead doubling (G.L. c. 188).",
      "Added an 8-item Massachusetts Hard-Number Statutory Cheat Sheet (§ 15B 10d/15d/30d/5%/3x, Ch. 93A 30d/4yr/2x–3x, c. 151B 15 classes/300d, $2.28/$500 vs. Barnstable $6.48/$1,000 deed excise, Title 5 2yr/3yr, Nicole's Law 10ft/60d, 254 CMR 3.00 3-year retention, and Homestead $125k/$1M/$2M) plus one-click 9-domain filters and watermark-free Print MA Sheet.",
    ],
  },
  {
    date: "2026-12-22",
    version: "v1.9.0",
    title: "Launched Free Illinois Real Estate Exam Practice Test (48 IL State-Law Qs & 2026 IDFPR/PSI Rules)",
    summary:
      "Added /real-estate/illinois-practice-test with 48 statute-cited Illinois state-law questions plus 20 national drills, 4-domain 6/24/2026 PSI blueprint filtering, $150 fee & 2026 Endorsement updates, PSI $15 national-only warning, and an 8-item Illinois hard-number statutory cheat sheet.",
    href: "/real-estate/illinois-practice-test",
    linkLabel: "Open Illinois Real Estate Practice Test →",
    changes: [
      "Added 48 original Illinois state-law scenario questions aligned to the June 24, 2026 PSI Illinois Broker outline (License Act 40%, Additional IL Laws 25%, Disclosures & Agency 25%, Licensing Requirements 10%) citing 225 ILCS 454, 68 Ill. Adm. Code 1450, 765 ILCS 77, 775 ILCS 5, 420 ILCS 46, and 35 ILCS 200/31-10.",
      "Added verified 2025–2026 Illinois updates correcting outdated $121/$125 fee guides to $150 initial Broker application (68 Ill. Adm. Code 1450.130, eff. July 7, 2025), noting IDFPR's Jan 1, 2026 switch from Reciprocity to Endorsement, and clarifying PSI's 70% National (= scaled 75) / 75% State independent scoring across 240 minutes.",
      "Added an 8-item Illinois Hard-Number Statutory Cheat Sheet (next-business-day escrow deposit, $0.50/$500 state transfer tax, 1–4 unit disclosure, 4-attempt/2-year cliff, 75h/45h/12h education cycle, April 30 even-year renewal, and 5-year record retention) plus one-click 4-domain filters and watermark-free Print IL Sheet.",
    ],
  },
  {
    date: "2026-12-21",
    version: "v1.8.0",
    title: "Launched Free Washington Real Estate Exam Practice Test (48 WA State-Law Qs, SB 5191 & 2027 REET)",
    summary:
      "Added /real-estate/washington-practice-test with 48 statute-cited Washington state-law questions plus 20 national drills, 4-domain WA state filtering, SB 5191 agency law (RCW 18.86) and 2027-01-01 REET threshold updates, PSI store national-only warning, and an 8-item Washington hard-number statutory cheat sheet.",
    href: "/real-estate/washington-practice-test",
    linkLabel: "Open Washington Real Estate Practice Test →",
    changes: [
      "Added 48 original Washington state-law scenario questions aligned to the 4 WA DOL / PSI state content areas (Licensee Activity & Trust Accounts, Licensing Requirements, General Rules & WA REET, Brokerage Relationships & Agency) citing RCW 18.85, RCW 18.86 (SB 5191), RCW 64.06 (Form 17), RCW 82.45 (REET), and WAC 308-124A/C/E.",
      "Added SB 5191 (effective Jan 1, 2024) agency reforms and WA Department of Revenue's Jan 1, 2027 graduated REET threshold adjustment ($525k→$551k, $1.525M→$1.551M, $3.025M→$3.051M) so candidates master both 2026 and 2027 brackets.",
      "Added an 8-item Washington Hard-Number Statutory Cheat Sheet (Next Banking Day vs. 2/5 Business Days, Form 17 5/3 Business Days, $10,000 pooled housing trust fund, 3-year records, 60-day buyer agreement default, 6-month retake window, and 90h first-renewal CE) plus one-click 4-domain filters and watermark-free Print WA Sheet.",
    ],
  },
  {
    date: "2026-12-20",
    version: "v1.7.0",
    title: "Launched Free Ohio Real Estate Exam Practice Test (48 OH State-Law Qs & HB 238)",
    summary:
      "Added /real-estate/ohio-practice-test with 48 statute-cited Ohio state-law questions plus 20 national drills, 4-domain ODRE/PSI blueprint filtering, HB 238 100-hour pre-licensing & Broker reform updates, ODRE online retake workflow guidance, and an 8-item Ohio hard-number statutory cheat sheet.",
    href: "/real-estate/ohio-practice-test",
    linkLabel: "Open Ohio Real Estate Practice Test →",
    changes: [
      "Added 48 original Ohio state-law scenario questions aligned to the 4 official ODRE/PSI state domains (License Law & Commission Rules 16/40, Brokerage Relationships & Agency 14/40, Licensing Requirements 6/40, State Governance 4/40) citing ORC Ch. 4735, ORC § 4112.02(H), ORC § 5302.30, and OAC 1301:5.",
      "Added HB 238 (effective April 9, 2025) statutory updates correcting outdated 120-hour salesperson rules to 100 hours and detailing Ohio Broker licensing changes (eliminated 90-college-credit mandate, 75+40 exam at 75% pass).",
      "Added an 8-item Ohio Hard-Number Statutory Cheat Sheet (Recovery Fund $40k/$250k/$10, 9 Fair Housing classes, 3-business-day/30-day disclosure rescission cutoff, 3-year record retention, 20h post-licensing & 30h CE) plus one-click 4-domain filters and watermark-free Print OH Sheet.",
    ],
  },
  {
    date: "2026-12-19",
    version: "v1.6.0",
    title: "Launched Free Pennsylvania Real Estate Exam Practice Test (48 PA State-Law Qs)",
    summary:
      "Added /real-estate/pennsylvania-practice-test with 48 statute-cited PA state-law questions plus 20 national drills, 5-domain PA blueprint filtering, verified Pearson VUE 2026 specs ($52 combined fee, 210 min, 10–20 unscored pretest explanation), and a PA hard-number statutory cheat sheet.",
    href: "/real-estate/pennsylvania-practice-test",
    linkLabel: "Open Pennsylvania Real Estate Practice Test →",
    changes: [
      "Added 48 original Pennsylvania state-law scenario questions aligned to the PA State Real Estate Commission / Pearson VUE 03/2026 outline (RELRA 63 P.S., 49 Pa. Code Ch. 35, RESDL 68 Pa. C.S. Ch. 73, PHRA, and Act 52 of 2024).",
      "Added one-click 5-Domain PA Blueprint Filter capsules inside the simulator alongside PA State-Law Only (48), Timed Exam, auto-saved Missed Bank, and watermark-free Print PA Sheet.",
      "Added a statute-verified 8-item PA Hard-Number Cheat Sheet plus a clearly labeled non-outline recent PA legislation watch box.",
    ],
  },
  {
    date: "2026-12-18",
    version: "v1.5.0",
    title: "Upgraded 6 State Real Estate Exams & USCIS 128 / 65-20 Simulators",
    summary:
      "Added State-Law Only isolated drill mode, official USCIS oral early-stop simulation (12-right/9-wrong & 6-right/5-wrong), browser Read Aloud (1.0x/0.85x slow), Large Text (A+) default for 65/20 seniors, watermark-free 2025 Large-Print sheets, and static Quick Specs tables across all 8 exam pages.",
    href: "/us-citizenship/65-20-exemption-practice-test",
    linkLabel: "Try 65/20 Senior Large-Print & Audio Mode →",
    changes: [
      "USCIS 65/20 Exemption: enabled Large Text (A+) by default, added 0.85x slow browser Read Aloud audio, 10-question 6-right/5-wrong early-stop mock exam, and a 2025 Large-Print Sheet with Governor write-in lines.",
      "USCIS 128-Question Civics Test: combined 20-question randomized early-stop simulation (stops at 12 right or 9 wrong) with one-click browser Read Aloud audio on the same zero-login page.",
      "6 State Real Estate Exams (FL, TX, CA, NY, GA, NC): added one-click State-Law Only drill buttons, watermark-free Print Sheets, static Quick Specs tables with governing statute citations, and transparent NY DOS weight disclosure.",
    ],
  },
  {
    date: "2026-12-18",
    version: "v1.4.0",
    title: "Launched Free 200-Term Real Estate Vocabulary Quiz & 50 Exam Scenarios",
    summary:
      "Added /real-estate/vocabulary-quiz with 200 verified national terms across all 8 Pearson VUE content domains, 50 long-stem Exam Scenario trap questions with distractor diagnostics, Flashcards with Reverse Mode, Timed Match, Type Spelling, and watermark-free printable study sheets.",
    href: "/real-estate/vocabulary-quiz",
    linkLabel: "Open Real Estate Vocabulary Quiz →",
    changes: [
      "Unlocked all 5 study modes free with zero login: Quiz (Recall), Exam Scenario (50 Qs), Flashcards (+ Reverse Mode), Timed Match, and active Type Spelling.",
      "Added a side-by-side 12 High-Trap Confusing Term Pairs reference matrix (Steering vs. Blockbusting vs. Redlining, Easement vs. Encroachment, Novation vs. Assignment, etc.) plus 3 clearly labeled post-August 2024 industry practice notes.",
      "Added local Missed Bank persistence and watermark-free printing for the 12 Confusing Pairs sheet, active domain glossary, and personal Missed Terms list.",
    ],
  },
  {
    date: "2026-12-17",
    version: "v1.3.0",
    title: "Launched Free 40-Question Real Estate Math Practice Test & Scratchpad Calculators",
    summary:
      "Added /real-estate/math-practice-test with 40 verified calculation problems across 7 formula families, two-step T-chart setup hints, wrong-answer trap diagnostics, a basic 4-function calculator with history tape, and zero-email-gate printable worksheets.",
    href: "/real-estate/math-practice-test",
    linkLabel: "Open Real Estate Math Practice Test →",
    changes: [
      "Added Topic Drill (7 formula families) and Timed Exam presets (7 Qs, 20 Qs, 40 Qs) with per-formula-family score breakdown.",
      "Added Trap-Distractor Autopsy explaining the exact setup or arithmetic mistake behind every wrong option.",
      "Added 4-tab Step-by-Step Scratchpad Calculators (360 vs. 365-day proration with closing-day owner toggle, Commission & Net-to-Seller, Cap Rate & GRM, and Property Tax & Mills) plus instant Print / Save as PDF worksheets and personal Missed Bank printing.",
    ],
  },
  {
    date: "2026-12-14",
    version: "v1.2.0",
    title: "Complete 128 Official USCIS Form M-1778 Civics Question Bank",
    summary:
      "Expanded the U.S. Citizenship practice bank from 40 to all 128 official public-domain USCIS Form M-1778 questions, including all 20 starred (*) 65/20 Special Consideration items.",
    changes: [
      "Added every single official question (Q1–Q128) across Principles of American Government, System of Government, Rights & Responsibilities, Colonial Period & Independence, 1800s & Recent U.S. History, and Symbols & Holidays.",
      "Aligned the 65/20 Special Consideration exam directly to all 20 official starred (*) Form M-1778 questions with dynamic officeholder interview reminders.",
      "Total free practice bank across PassCrisp now stands at 210 verified statute- and M-1778-backed questions with automatic local progress saving and Missed Bank review.",
    ],
  },
  {
    date: "2026-12-14",
    version: "v1.1.0",
    title: "Local Auto-Save, Persistent Missed-Question Bank & 142-Question Expansion",
    summary:
      "Upgraded all 10 exam pages with browser-local progress saving, a persistent Missed Bank, question bookmarking, and expanded state-specific & USCIS Form M-1778 banks.",
    changes: [
      "Added automatic browser-local progress saving (answers, current question, Missed Bank, and Saved bookmarks) with zero login required.",
      "Added 'Previously Missed' badges on questions you missed in earlier sessions and a one-click Missed Bank review mode.",
      "Expanded Real Estate question banks across FL, TX, CA, NY, GA, and NC (10–12 state-specific statute drills each + 20 national scenario/math questions) and USCIS Citizenship to 40 Form M-1778 questions + complete 20-question 65/20 pool.",
    ],
  },
  {
    date: "2026-12-10",
    version: "v1.0.0",
    title: "PassCrisp Launch — Real Estate (10 States) & 2025/2026 U.S. Citizenship Prep",
    summary:
      "Launched PassCrisp with free, no-signup timed practice exams, instant statute-backed answer explanations, and official blueprint specifications.",
    changes: [
      "Added Real Estate License Exam Hub plus 10 state-specific practice tests (FL, TX, CA, NY, GA, NC, IL, PA, OH, AZ).",
      "Added U.S. Citizenship Civics Hub supporting the 2025/2026 128-question naturalization blueprint and 65/20 exemption test.",
      "Launched dual-mode quiz engine: Study Mode (instant explanations) and Exam Mode (timed simulation + domain breakdown + missed-question retry).",
    ],
  },
];

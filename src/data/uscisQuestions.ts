import type { QuizQuestion } from "./stateQuestions";

// 40 Authentic Public-Domain USCIS Civics Questions aligned to the 2025/2026 128-Question Bank (Form M-1778)
// Includes dynamic officeholder guidance and mandatory keyword tips from USCIS interview standards.
export const USCIS_CIVICS_QUESTIONS: QuizQuestion[] = [
  {
    id: "civ-1",
    topic: "Principles of American Government",
    question: "What is the form of government of the United States?",
    options: [
      "Direct parliamentary democracy",
      "Republic / Constitution-based federal republic / Representative democracy",
      "Constitutional monarchy",
      "Unitary socialist state",
    ],
    correctIndex: 1,
    explanation:
      "Form M-1778 Q1 accepts 'Republic', 'Constitution-based federal republic', or 'Representative democracy'.",
    statuteRef: "USCIS Form M-1778 (128-Q Bank)",
  },
  {
    id: "civ-2",
    topic: "Principles of American Government",
    question: "What is the supreme law of the land?",
    options: [
      "The Declaration of Independence",
      "The U.S. Constitution",
      "The Federalist Papers",
      "Acts of Congress",
    ],
    correctIndex: 1,
    explanation:
      "The U.S. Constitution (Article VI Supremacy Clause) is the supreme law of the land. Also a starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 · U.S. Const. Art. VI",
  },
  {
    id: "civ-3",
    topic: "Principles of American Government",
    question: "What does the U.S. Constitution do?",
    options: [
      "Creates political parties and sets tax brackets",
      "Forms the government, defines powers of government, defines the parts of government, and protects the rights of the people",
      "Declares independence from Great Britain",
      "Establishes state driver's licensing rules",
    ],
    correctIndex: 1,
    explanation:
      "Any one of the official answers is accepted: forms the government, defines powers of government, defines the parts of government, or protects the rights of the people.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-4",
    topic: "Principles of American Government",
    question: "The U.S. Constitution starts with the words 'We the People.' What does 'We the People' mean?",
    options: [
      "Only federal judges make laws",
      "Self-government, popular sovereignty, consent of the governed, and people should govern themselves",
      "Only landowners may vote",
      "Power belongs solely to the President",
    ],
    correctIndex: 1,
    explanation:
      "Acceptable answers include self-government, popular sovereignty, consent of the governed, people should govern themselves, or (example of) social contract.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-5",
    topic: "Principles of American Government",
    question: "How are changes made to the U.S. Constitution?",
    options: [
      "By executive order of the President",
      "Through amendments (the amendment process)",
      "By a simple majority vote of the Supreme Court",
      "By state governors signing a petition",
    ],
    correctIndex: 1,
    explanation:
      "Changes to the Constitution are made through amendments (proposed by 2/3 of Congress or a convention and ratified by 3/4 of the states).",
    statuteRef: "USCIS Form M-1778 · Art. V",
  },
  {
    id: "civ-6",
    topic: "Principles of American Government",
    question: "What does the Bill of Rights protect?",
    options: [
      "Only the powers of the President",
      "The basic rights of Americans and the basic rights of people living in the United States",
      "Only citizens over age 21",
      "International trade agreements",
    ],
    correctIndex: 1,
    explanation:
      "The Bill of Rights (the first 10 amendments) protects the basic rights of Americans and people living in the United States.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-7",
    topic: "Principles of American Government",
    question: "How many amendments does the U.S. Constitution have?",
    options: ["10", "21", "27", "50"],
    correctIndex: 2,
    explanation:
      "The U.S. Constitution has 27 amendments (the first 10 are the Bill of Rights; the 27th was ratified in 1992). Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-8",
    topic: "Principles of American Government",
    question: "Why is the Declaration of Independence important?",
    options: [
      "It created the Supreme Court and Senate",
      "It says America is free from British control, says all people are created equal, and identifies inherent rights",
      "It ended the American Civil War",
      "It established the 50 states",
    ],
    correctIndex: 1,
    explanation:
      "Any official phrasing is accepted: says America is free from British control, says all people are created equal, identifies inherent rights, or identifies individual freedoms.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-9",
    topic: "Principles of American Government",
    question: "What is the economic system of the United States?",
    options: [
      "Command economy",
      "Capitalism / Free market economy",
      "Feudalism",
      "Barter economy",
    ],
    correctIndex: 1,
    explanation:
      "USCIS accepts 'Capitalism' or 'Free market economy'. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-10",
    topic: "Principles of American Government",
    question: "What is the rule of law?",
    options: [
      "Only citizens must obey federal statutes",
      "Everyone must follow the law; leaders and government must obey the law; no one is above the law",
      "The President may suspend laws at will",
      "Laws apply only inside federal courthouses",
    ],
    correctIndex: 1,
    explanation:
      "Any one of the four official statements is accepted: everyone must follow the law, leaders must obey the law, government must obey the law, or no one is above the law.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-11",
    topic: "System of Government",
    question: "Name the three branches of the U.S. government.",
    options: [
      "Federal, state, and local",
      "Legislative, executive, and judicial",
      "Senate, House, and Cabinet",
      "Military, diplomatic, and treasury",
    ],
    correctIndex: 1,
    explanation:
      "The three branches are legislative (Congress), executive (President), and judicial (the courts). Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-12",
    topic: "System of Government",
    question: "What are the two parts of the U.S. Congress?",
    options: [
      "The Cabinet and the Supreme Court",
      "The Senate and the House of Representatives",
      "The Governors and the Mayors",
      "The Federal Reserve and the Treasury",
    ],
    correctIndex: 1,
    explanation:
      "Congress is bicameral: the Senate (100 Senators) and the House of Representatives (435 voting members). Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-13",
    topic: "System of Government",
    question: "How many U.S. Senators are there, and how long is a U.S. Senator's term?",
    options: [
      "50 Senators · 4-year term",
      "100 Senators · 6-year term",
      "435 Senators · 2-year term",
      "100 Senators · 4-year term",
    ],
    correctIndex: 1,
    explanation:
      "There are 100 U.S. Senators (two per state), each elected for a 6-year term.",
    statuteRef: "USCIS Form M-1778 · U.S. Const. Art. I, § 3",
  },
  {
    id: "civ-14",
    topic: "System of Government",
    question: "How many voting members are in the House of Representatives, and how long is a Representative's term?",
    options: [
      "100 members · 6-year term",
      "435 voting members · 2-year term",
      "538 members · 4-year term",
      "200 members · 2-year term",
    ],
    correctIndex: 1,
    explanation:
      "The House of Representatives has 435 voting members, each serving a 2-year term so they stay closely accountable to voters.",
    statuteRef: "USCIS Form M-1778",
  },
  {
    id: "civ-15",
    topic: "System of Government — Dynamic Officeholder",
    question: "Who is the Speaker of the House of Representatives now?",
    options: [
      "Mike Johnson (verify current officeholder on interview day)",
      "John Roberts",
      "JD Vance",
      "Marco Rubio",
    ],
    correctIndex: 0,
    explanation:
      "Per USCIS testupdates snapshots, Mike Johnson (James Michael Johnson) is Speaker of the House. Always confirm current officeholders at uscis.gov/citizenship/testupdates right before your interview. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q30*",
  },
  {
    id: "civ-16",
    topic: "System of Government — Dynamic Officeholder",
    question: "What is the name of the President of the United States now?",
    options: [
      "Donald J. Trump (verify current officeholder on interview day)",
      "JD Vance",
      "Mike Johnson",
      "John Roberts",
    ],
    correctIndex: 0,
    explanation:
      "Donald J. Trump (Donald Trump / Trump) is the current U.S. President. Always answer with who serves on your actual interview date. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q38*",
  },
  {
    id: "civ-17",
    topic: "System of Government — Dynamic Officeholder",
    question: "What is the name of the Vice President of the United States now?",
    options: [
      "Mike Johnson",
      "JD Vance (verify current officeholder on interview day)",
      "John Roberts",
      "Scott Bessent",
    ],
    correctIndex: 1,
    explanation:
      "JD Vance (Vance) is the current Vice President of the United States. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q39*",
  },
  {
    id: "civ-18",
    topic: "System of Government",
    question: "If the President can no longer serve, who becomes President?",
    options: [
      "The Chief Justice of the Supreme Court",
      "The Vice President of the United States",
      "The Secretary of State",
      "The President pro tempore of the Senate",
    ],
    correctIndex: 1,
    explanation:
      "If the President can no longer serve, the Vice President becomes President (25th Amendment). If both cannot serve, the Speaker of the House becomes President.",
    statuteRef: "USCIS Form M-1778 · 25th Amendment",
  },
  {
    id: "civ-19",
    topic: "System of Government",
    question: "Why is the Electoral College important?",
    options: [
      "It appoints all federal judges",
      "It decides who is elected President and provides a compromise between the popular election of the President and congressional selection",
      "It writes federal tax legislation",
      "It approves state constitutions",
    ],
    correctIndex: 1,
    explanation:
      "Newer 128-question bank item: the Electoral College decides who is elected President and represents the constitutional compromise between popular vote and congressional selection.",
    statuteRef: "USCIS Form M-1778 Q49",
  },
  {
    id: "civ-20",
    topic: "System of Government",
    question: "How many Supreme Court Justices are usually needed to decide a case, and how many seats are on the Supreme Court?",
    options: [
      "7 seats · 4 needed",
      "9 seats · 5 needed",
      "12 seats · 7 needed",
      "15 seats · 8 needed",
    ],
    correctIndex: 1,
    explanation:
      "There are 9 seats on the U.S. Supreme Court, and 5 Justices are usually needed to form a majority decision. Supreme Court Justices serve for life (or until retirement).",
    statuteRef: "USCIS Form M-1778 Q53–Q55",
  },
  {
    id: "civ-21",
    topic: "System of Government — Dynamic Officeholder",
    question: "Who is the Chief Justice of the United States now?",
    options: [
      "John Roberts (John G. Roberts, Jr.)",
      "Clarence Thomas",
      "Sonia Sotomayor",
      "Elena Kagan",
    ],
    correctIndex: 0,
    explanation:
      "John Roberts (John G. Roberts, Jr. / Roberts) is the Chief Justice of the United States.",
    statuteRef: "USCIS Form M-1778 Q57",
  },
  {
    id: "civ-22",
    topic: "System of Government",
    question: "Under the U.S. Constitution, which power belongs exclusively to the FEDERAL government?",
    options: [
      "Issuing driver's licenses",
      "Printing paper money, declaring war, creating an army, and making treaties",
      "Operating local public school districts",
      "Enforcing city zoning codes",
    ],
    correctIndex: 1,
    explanation:
      "Federal powers include printing paper money, minting coins, declaring war, creating an army, making treaties, and setting foreign policy. States handle schooling, police, fire, driver's licenses, and zoning.",
    statuteRef: "USCIS Form M-1778 Q58–Q59",
  },
  {
    id: "civ-23",
    topic: "Rights & Responsibilities",
    question: "What is the purpose of the 10th Amendment?",
    options: [
      "Abolishes slavery nationwide",
      "States that powers not given to the federal government belong to the states or to the people",
      "Grants women the right to vote",
      "Limits the President to two terms",
    ],
    correctIndex: 1,
    explanation:
      "The 10th Amendment reserves powers not delegated to the federal government to the states or to the people.",
    statuteRef: "USCIS Form M-1778 Q60",
  },
  {
    id: "civ-24",
    topic: "Rights & Responsibilities",
    question: "What are the four amendments to the U.S. Constitution about who can vote?",
    options: [
      "1st, 2nd, 4th, and 5th Amendments",
      "15th (any race), 19th (women), 24th (no poll tax), and 26th (citizens 18 and older)",
      "13th, 14th, 16th, and 18th Amendments",
      "10th, 12th, 22nd, and 25th Amendments",
    ],
    correctIndex: 1,
    explanation:
      "On the interview, you only need to describe ONE: citizens 18 and older can vote, you don't have to pay a poll tax to vote, any citizen (women and men) can vote, or a male citizen of any race can vote.",
    statuteRef: "USCIS Form M-1778 Q63",
  },
  {
    id: "civ-25",
    topic: "Rights & Responsibilities",
    question: "Which of the following is a right reserved ONLY for U.S. citizens (not non-citizen residents)?",
    options: [
      "Freedom of speech",
      "Voting in a federal election and running for federal office",
      "Freedom of religion",
      "Right to petition the government",
    ],
    correctIndex: 1,
    explanation:
      "Voting in federal elections, running for federal office, serving on a federal jury, and applying for a U.S. passport are citizen-only rights/responsibilities. First Amendment freedoms belong to everyone living in the U.S. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q64–Q65*",
  },
  {
    id: "civ-26",
    topic: "Rights & Responsibilities",
    question: "What is required of all men living in the United States between ages 18 and 26?",
    options: [
      "Serving 2 years in Congress",
      "Registering for the Selective Service",
      "Passing a state bar exam",
      "Joining a political party",
    ],
    correctIndex: 1,
    explanation:
      "Male U.S. citizens and male immigrants ages 18 through 25 (between 18 and 26) must register for the Selective Service.",
    statuteRef: "USCIS Form M-1778 Q72",
  },
  {
    id: "civ-27",
    topic: "American History — Colonial Period",
    question: "When was the Declaration of Independence adopted, and who wrote it?",
    options: [
      "July 4, 1776 · Thomas Jefferson",
      "September 17, 1787 · James Madison",
      "April 19, 1775 · George Washington",
      "November 11, 1781 · Benjamin Franklin",
    ],
    correctIndex: 0,
    explanation:
      "The Declaration of Independence was written by Thomas Jefferson and adopted on July 4, 1776. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q77–Q78*",
  },
  {
    id: "civ-28",
    topic: "American History — Founding",
    question: "The American Revolution had many important events. What happened at the Constitutional Convention in 1787?",
    options: [
      "The Declaration of Independence was signed",
      "The U.S. Constitution was written",
      "The Louisiana Purchase was approved",
      "The Civil War ended",
    ],
    correctIndex: 1,
    explanation:
      "The U.S. Constitution was written at the Constitutional Convention in Philadelphia in 1787. Note: James Madison is known as the 'Father of the Constitution.'",
    statuteRef: "USCIS Form M-1778 Q81–Q83",
  },
  {
    id: "civ-29",
    topic: "American History — Founding",
    question: "The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.",
    options: [
      "Thomas Jefferson",
      "James Madison, Alexander Hamilton, John Jay, or Publius",
      "Abraham Lincoln",
      "George Washington",
    ],
    correctIndex: 1,
    explanation:
      "The Federalist Papers were written by James Madison, Alexander Hamilton, and John Jay under the pen name 'Publius.'",
    statuteRef: "USCIS Form M-1778 Q84",
  },
  {
    id: "civ-30",
    topic: "American History — Founding",
    question: "Why is George Washington famous?",
    options: [
      "He wrote the Emancipation Proclamation",
      "He is the 'Father of Our Country' and the first President of the United States",
      "He invented the light bulb",
      "He led the Civil Rights Movement",
    ],
    correctIndex: 1,
    explanation:
      "USCIS accepts: 'Father of Our Country', first President of the United States, General of the Continental Army, or President of the Constitutional Convention. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q86*",
  },
  {
    id: "civ-31",
    topic: "American History — 1800s",
    question: "What territory did the United States buy from France in 1803?",
    options: ["Alaska", "The Louisiana Territory (Louisiana)", "Texas", "Florida"],
    correctIndex: 1,
    explanation:
      "The United States bought the Louisiana Territory from France in 1803, doubling the nation's size.",
    statuteRef: "USCIS Form M-1778 Q91",
  },
  {
    id: "civ-32",
    topic: "American History — 1800s",
    question: "What was one important thing that Abraham Lincoln did?",
    options: [
      "Signed the Voting Rights Act of 1965",
      "Freed the slaves (Emancipation Proclamation), saved/preserved the Union, and led the U.S. during the Civil War",
      "Purchased Alaska from Russia",
      "Wrote the U.S. Constitution",
    ],
    correctIndex: 1,
    explanation:
      "Acceptable answers: freed the slaves (Emancipation Proclamation), saved (or preserved) the Union, led the U.S. during the Civil War, or 16th President of the U.S. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q96*",
  },
  {
    id: "civ-33",
    topic: "American History — 1800s",
    question: "What did the Emancipation Proclamation do?",
    options: [
      "Gave women the right to vote",
      "Freed the slaves (freed slaves in the Confederacy / most Southern states)",
      "Ended World War I",
      "Created the Federal Reserve",
    ],
    correctIndex: 1,
    explanation:
      "Issued by President Lincoln in 1863, the Emancipation Proclamation freed enslaved people in the Confederate states.",
    statuteRef: "USCIS Form M-1778 Q97",
  },
  {
    id: "civ-34",
    topic: "American History — 1900s",
    question: "Who was President during the Great Depression and World War II?",
    options: [
      "Woodrow Wilson",
      "Franklin D. Roosevelt",
      "Dwight D. Eisenhower",
      "Theodore Roosevelt",
    ],
    correctIndex: 1,
    explanation:
      "Franklin D. Roosevelt (FDR) served as President during both the Great Depression and World War II.",
    statuteRef: "USCIS Form M-1778 Q106",
  },
  {
    id: "civ-35",
    topic: "American History — 1900s",
    question: "During the Cold War, what was one main concern of the United States?",
    options: [
      "British taxation of tea",
      "Communism and nuclear war",
      "The Spanish-American War",
      "Secession of southern states",
    ],
    correctIndex: 1,
    explanation:
      "During the Cold War, the main concerns of the United States were Communism and nuclear war. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q112*",
  },
  {
    id: "civ-36",
    topic: "American History — Civil Rights",
    question: "What did Martin Luther King, Jr. do?",
    options: [
      "Served as Chief Justice of the Supreme Court",
      "Fought for civil rights and worked for equality for all Americans",
      "Wrote the Star-Spangled Banner",
      "Commanded Allied forces in Europe",
    ],
    correctIndex: 1,
    explanation:
      "Martin Luther King, Jr. fought for civil rights and worked for equality for all Americans. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q115*",
  },
  {
    id: "civ-37",
    topic: "American History — Recent",
    question: "What major event happened on September 11, 2001, in the United States?",
    options: [
      "The Berlin Wall fell",
      "Terrorists attacked the United States (hijacked planes struck the World Trade Center, the Pentagon, and crashed in Pennsylvania)",
      "The U.S. landed on the Moon",
      "World War II ended",
    ],
    correctIndex: 1,
    explanation:
      "The shortest official answer is 'Terrorists attacked the United States.' Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q116*",
  },
  {
    id: "civ-38",
    topic: "Symbols & Holidays",
    question: "Why does the U.S. flag have 13 stripes? (Watch mandatory keyword!)",
    options: [
      "Because there are 13 states today",
      "Because there were 13 original colonies (the stripes represent the original colonies)",
      "Because 13 presidents signed the Constitution",
      "Because there are 13 Supreme Court districts",
    ],
    correctIndex: 1,
    explanation:
      "Interview tip: Always include the word 'original' ('13 original colonies'). Saying just '13 states' or '13 colonies' can be marked incomplete by strict officers. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q121*",
  },
  {
    id: "civ-39",
    topic: "Symbols & Holidays",
    question: "What is the name of the national anthem?",
    options: [
      "America the Beautiful",
      "The Star-Spangled Banner",
      "God Bless America",
      "My Country, 'Tis of Thee",
    ],
    correctIndex: 1,
    explanation:
      "The Star-Spangled Banner (written by Francis Scott Key during the War of 1812) is the U.S. national anthem.",
    statuteRef: "USCIS Form M-1778 Q123",
  },
  {
    id: "civ-40",
    topic: "Symbols & Holidays",
    question: "When is Independence Day celebrated, and what is the capital of the United States?",
    options: [
      "July 4 · Washington, D.C.",
      "November 11 · New York City",
      "May 30 · Philadelphia",
      "June 19 · Boston",
    ],
    correctIndex: 0,
    explanation:
      "Independence Day is July 4, and the capital of the United States is Washington, D.C. Starred (*) 65/20 question.",
    statuteRef: "USCIS Form M-1778 Q120* & Q126*",
  },
];

// Complete 20-Question 65/20 Special Consideration Pool (10 asked orally in native language, 6 correct to pass)
export const USCIS_65_20_QUESTIONS: QuizQuestion[] = [
  USCIS_CIVICS_QUESTIONS[1],  // Supreme law of the land
  USCIS_CIVICS_QUESTIONS[6],  // How many amendments (27)
  USCIS_CIVICS_QUESTIONS[8],  // Economic system (Capitalism / Free market)
  USCIS_CIVICS_QUESTIONS[10], // Three branches of government
  USCIS_CIVICS_QUESTIONS[11], // Two parts of Congress
  USCIS_CIVICS_QUESTIONS[14], // Current Speaker of the House
  USCIS_CIVICS_QUESTIONS[15], // Current President
  USCIS_CIVICS_QUESTIONS[16], // Current Vice President
  USCIS_CIVICS_QUESTIONS[24], // Right only for U.S. citizens
  USCIS_CIVICS_QUESTIONS[26], // Declaration of Independence date/author
  USCIS_CIVICS_QUESTIONS[29], // George Washington
  USCIS_CIVICS_QUESTIONS[31], // Abraham Lincoln
  USCIS_CIVICS_QUESTIONS[34], // Cold War main concern
  USCIS_CIVICS_QUESTIONS[35], // Martin Luther King, Jr.
  USCIS_CIVICS_QUESTIONS[36], // September 11, 2001
  USCIS_CIVICS_QUESTIONS[37], // 13 stripes = 13 original colonies
  USCIS_CIVICS_QUESTIONS[39], // Independence Day & Capital
  {
    id: "civ65-18",
    topic: "65/20 Special Consideration — Dynamic Officeholder",
    question: "Who is the Governor of your state now?",
    options: [
      "Answers vary by state (D.C. residents answer: 'D.C. does not have a Governor')",
      "Always the Vice President",
      "Always the Speaker of the House",
      "Always the Chief Justice",
    ],
    correctIndex: 0,
    explanation:
      "65/20 applicants must name the current Governor of their state of residence on interview day. Verify at usa.gov/state-governor before your interview.",
    statuteRef: "USCIS Form M-1778 Q61* (65/20)",
  },
  {
    id: "civ65-19",
    topic: "65/20 Special Consideration — Voting",
    question: "In what month do Americans vote for President?",
    options: ["January", "July", "November", "December"],
    correctIndex: 2,
    explanation:
      "Americans vote for President in November (the first Tuesday after the first Monday in November).",
    statuteRef: "USCIS Form M-1778 (65/20)",
  },
  {
    id: "civ65-20",
    topic: "65/20 Special Consideration — Geography",
    question: "Where is the Statue of Liberty located?",
    options: [
      "Washington, D.C.",
      "New York Harbor / Liberty Island (also acceptable: New Jersey, near New York City, or on the Hudson River)",
      "Boston Harbor",
      "San Francisco Bay",
    ],
    correctIndex: 1,
    explanation:
      "USCIS accepts 'New York (Harbor)' or 'Liberty Island' (and also accepts New Jersey, near New York City, or on the Hudson River).",
    statuteRef: "USCIS Form M-1778 Q120* (65/20)",
  },
];

export const quizCategories = [
  { id: "timeline", title: "Election Timeline", icon: "📊", color: "#FF9933" },
  { id: "voting", title: "Voting Process", icon: "🗳️", color: "#138808" },
  { id: "eligibility", title: "Eligibility & Rights", icon: "✅", color: "#000080" },
  { id: "general", title: "General Knowledge", icon: "🧠", color: "#B8860B" },
];

export const quizQuestions = [
  // Timeline
  {
    id: 1,
    category: "timeline",
    question: "Who announces the election schedule in India?",
    options: [
      "The Prime Minister",
      "The President",
      "The Election Commission of India",
      "The Supreme Court",
    ],
    correctIndex: 2,
    explanation:
      "The Election Commission of India (ECI) is the independent constitutional body that announces and conducts elections.",
  },
  {
    id: 2,
    category: "timeline",
    question: "What comes into effect as soon as elections are announced?",
    options: [
      "Emergency Provisions",
      "Model Code of Conduct",
      "National Holiday",
      "Curfew",
    ],
    correctIndex: 1,
    explanation:
      "The Model Code of Conduct (MCC) is a set of guidelines for political parties and candidates to ensure free and fair elections.",
  },
  {
    id: 3,
    category: "timeline",
    question:
      "How many hours before polling must all campaigning stop?",
    options: ["12 hours", "24 hours", "48 hours", "72 hours"],
    correctIndex: 2,
    explanation:
      "A 'silence period' of 48 hours before voting ensures voters can make their decision without last-minute influence.",
  },
  {
    id: 4,
    category: "timeline",
    question: "In which phase are postal ballots counted?",
    options: [
      "After EVM counting",
      "Before EVM counting",
      "Simultaneously with EVM counting",
      "Postal ballots are not counted",
    ],
    correctIndex: 1,
    explanation:
      "Postal ballots are counted first, followed by round-by-round EVM counting.",
  },
  {
    id: 5,
    category: "timeline",
    question: "What is the security deposit for a Lok Sabha nomination?",
    options: ["₹10,000", "₹25,000", "₹50,000", "₹1,00,000"],
    correctIndex: 1,
    explanation:
      "General category candidates must deposit ₹25,000 (₹12,500 for SC/ST candidates) when filing nominations for Lok Sabha elections.",
  },
  // Voting Process
  {
    id: 6,
    category: "voting",
    question: "What does EVM stand for?",
    options: [
      "Electronic Voting Machine",
      "Election Verification Method",
      "Electronic Vote Manager",
      "Election Voting Mechanism",
    ],
    correctIndex: 0,
    explanation:
      "EVM stands for Electronic Voting Machine — a portable device used in Indian elections since 2004 nationwide.",
  },
  {
    id: 7,
    category: "voting",
    question: "What is VVPAT?",
    options: [
      "Very Valid Paper Audit Trail",
      "Voter Verifiable Paper Audit Trail",
      "Vote Verification Process and Technology",
      "Voter Validated Print and Tally",
    ],
    correctIndex: 1,
    explanation:
      "VVPAT allows voters to verify that their vote was recorded correctly by displaying a printed slip for 7 seconds.",
  },
  {
    id: 8,
    category: "voting",
    question: "What is the indelible ink used for during voting?",
    options: [
      "To mark the ballot paper",
      "To mark the voter's finger to prevent repeat voting",
      "To seal the EVM",
      "To sign the voter register",
    ],
    correctIndex: 1,
    explanation:
      "Indelible ink is applied to the voter's left index finger to prevent the same person from voting more than once.",
  },
  {
    id: 9,
    category: "voting",
    question: "What does NOTA stand for on the EVM?",
    options: [
      "No Option To Agree",
      "None of the Above",
      "Not Our Type of Action",
      "National Option for Transparency in Allotment",
    ],
    correctIndex: 1,
    explanation:
      "NOTA (None of the Above) allows voters to reject all candidates. It was introduced in 2013 following a Supreme Court order.",
  },
  {
    id: 10,
    category: "voting",
    question: "What are the typical polling station hours?",
    options: [
      "6 AM to 4 PM",
      "7 AM to 6 PM",
      "8 AM to 5 PM",
      "9 AM to 7 PM",
    ],
    correctIndex: 1,
    explanation:
      "Polling stations generally operate from 7:00 AM to 6:00 PM, though timings may vary by region.",
  },
  // Eligibility
  {
    id: 11,
    category: "eligibility",
    question: "What is the minimum age to vote in Indian elections?",
    options: ["16 years", "18 years", "21 years", "25 years"],
    correctIndex: 1,
    explanation:
      "An Indian citizen must be at least 18 years old on the qualifying date to be eligible to vote.",
  },
  {
    id: 12,
    category: "eligibility",
    question: "Which document is primary proof for voter identification?",
    options: [
      "PAN Card",
      "EPIC (Voter ID Card)",
      "Driving License",
      "Ration Card",
    ],
    correctIndex: 1,
    explanation:
      "The Electors Photo Identity Card (EPIC) is the primary voter ID, though other documents like Aadhaar and Passport are also accepted.",
  },
  {
    id: 13,
    category: "eligibility",
    question: "Can NRIs (Non-Resident Indians) vote in Indian elections?",
    options: [
      "No, never",
      "Yes, but only by postal ballot",
      "Yes, they must vote in person at their registered constituency",
      "Yes, they can vote online",
    ],
    correctIndex: 2,
    explanation:
      "NRIs can vote in Indian elections but must be present in person at their registered polling station. Amendments for postal voting for NRIs have been proposed.",
  },
  {
    id: 14,
    category: "eligibility",
    question:
      "Who is NOT eligible to vote in Indian elections?",
    options: [
      "A person declared of unsound mind by a court",
      "A retired government employee",
      "A person with a disability",
      "An unemployed citizen",
    ],
    correctIndex: 0,
    explanation:
      "A person declared of unsound mind by a competent court is disqualified from voting under the Representation of the People Act.",
  },
  {
    id: 15,
    category: "eligibility",
    question: "What is the minimum age to contest Lok Sabha elections?",
    options: ["18 years", "21 years", "25 years", "30 years"],
    correctIndex: 2,
    explanation:
      "A candidate must be at least 25 years old to contest elections to the Lok Sabha or State Legislative Assembly.",
  },
  // General Knowledge
  {
    id: 16,
    category: "general",
    question: "How many seats are there in the Lok Sabha?",
    options: ["435", "500", "543", "600"],
    correctIndex: 2,
    explanation:
      "The Lok Sabha has 543 elected seats. A party or coalition needs 272 seats to form the government.",
  },
  {
    id: 17,
    category: "general",
    question:
      "What is the term of the Lok Sabha?",
    options: ["4 years", "5 years", "6 years", "7 years"],
    correctIndex: 1,
    explanation:
      "The Lok Sabha has a term of 5 years, unless dissolved earlier by the President.",
  },
  {
    id: 18,
    category: "general",
    question: "When was the first general election held in India?",
    options: ["1947", "1950", "1951-52", "1955"],
    correctIndex: 2,
    explanation:
      "India's first general election was held in 1951-52, making it the largest democratic election in the world at that time.",
  },
  {
    id: 19,
    category: "general",
    question: "What is the symbol of the Election Commission of India?",
    options: ["Ashoka Pillar", "National Flag", "Lotus", "None specific — it's not a party"],
    correctIndex: 3,
    explanation:
      "The ECI is a constitutional body, not a political party, and does not have an election symbol. Symbols are assigned to parties and candidates.",
  },
  {
    id: 20,
    category: "general",
    question: "Who was the first Chief Election Commissioner of India?",
    options: [
      "T.N. Seshan",
      "Sukumar Sen",
      "S.P. Sen Varma",
      "R.K. Trivedi",
    ],
    correctIndex: 1,
    explanation:
      "Sukumar Sen served as the first Chief Election Commissioner of India (1950-1958) and successfully conducted the first two general elections.",
  },
];

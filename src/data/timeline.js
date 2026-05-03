export const timelineStages = [
  {
    id: 1,
    title: "Announcement of Elections",
    shortTitle: "Announcement",
    icon: "📢",
    date: "~6-8 weeks before voting",
    color: "#FF9933",
    description:
      "The Election Commission of India (ECI) announces the election schedule, including dates for nomination, campaigning, and voting. The Model Code of Conduct comes into effect immediately.",
    details: [
      "The President or Governor dissolves the current legislature, triggering elections.",
      "The Election Commission issues a press conference with the full schedule.",
      "Model Code of Conduct (MCC) is enforced — no government can announce new schemes, make promises using public funds, or misuse official machinery.",
      "Political parties begin strategizing and selecting candidates.",
    ],
    funFact:
      "The 2024 Lok Sabha election was the largest democratic exercise in history, with over 960 million eligible voters!",
  },
  {
    id: 2,
    title: "Nomination Filing",
    shortTitle: "Nominations",
    icon: "📝",
    date: "~5-6 weeks before voting",
    color: "#E67300",
    description:
      "Candidates file their nominations with the Returning Officer. Each nomination is scrutinized, and candidates can withdraw within the allowed period.",
    details: [
      "Candidates must file nomination papers with a security deposit (₹25,000 for general, ₹12,500 for SC/ST candidates for Lok Sabha).",
      "Nomination papers are scrutinized for eligibility (age, citizenship, criminal record disclosures).",
      "Candidates can withdraw their nominations within the withdrawal period.",
      "Final list of contesting candidates is published.",
      "Election symbols are allotted to candidates by the ECI.",
    ],
    funFact:
      "Independent candidates can choose from a list of 'free symbols' provided by the Election Commission, including things like a gas cylinder, a bucket, or an autorickshaw!",
  },
  {
    id: 3,
    title: "Campaign Period",
    shortTitle: "Campaigning",
    icon: "📣",
    date: "~2-4 weeks before voting",
    color: "#138808",
    description:
      "Political parties and candidates campaign across constituencies through rallies, advertisements, door-to-door visits, and social media. Campaigning must stop 48 hours before polling begins.",
    details: [
      "Parties release their election manifestos outlining promises and policies.",
      "Candidates hold rallies, roadshows, and public meetings.",
      "There are strict spending limits — ₹95 lakh per candidate for Lok Sabha (2024).",
      "TV debates, social media campaigns, and print ads are widely used.",
      "A 'silence period' of 48 hours before voting day when all campaigning must cease.",
      "The ECI monitors hate speech, fake news, and violations of the MCC.",
    ],
    funFact:
      "India has one of the strictest campaign expenditure monitoring systems. The ECI deploys expenditure observers and flying squads to check for violations!",
  },
  {
    id: 4,
    title: "Voting Day",
    shortTitle: "Voting",
    icon: "🗳️",
    date: "The designated polling day(s)",
    color: "#000080",
    description:
      "Citizens cast their votes at designated polling stations using Electronic Voting Machines (EVMs). Voting is conducted in multiple phases across different states for large elections.",
    details: [
      "Polling stations open from 7:00 AM to 6:00 PM (timings may vary by region).",
      "Voters must carry a valid photo ID (EPIC, Aadhaar, Passport, etc.).",
      "Each voter's identity is verified, finger is inked with indelible ink, and they are directed to the EVM.",
      "The EVM has a ballot unit with candidate names, party symbols, and buttons.",
      "After pressing the button, a VVPAT slip is generated for verification (visible for 7 seconds).",
      "NOTA (None of the Above) option is available on every EVM.",
    ],
    funFact:
      "India has set up polling stations in the most remote locations — including a booth in Gir Forest for a single voter, and stations at 15,000+ feet in Ladakh!",
  },
  {
    id: 5,
    title: "Counting & Results",
    shortTitle: "Results",
    icon: "🏆",
    date: "~3-4 days after final phase of voting",
    color: "#B8860B",
    description:
      "Votes are counted at designated counting centers under strict security. Results are declared constituency by constituency, and the party or coalition with a majority forms the government.",
    details: [
      "Counting begins with postal ballots, followed by EVM counting round by round.",
      "Each round counts votes from a set of EVMs; trends emerge quickly.",
      "VVPAT slips from randomly selected 5 booths per assembly segment are matched with EVM counts.",
      "Results are uploaded live on the ECI website (results.eci.gov.in).",
      "The party/coalition crossing the majority mark (272 for Lok Sabha) is invited to form the government.",
      "Winning candidates receive a 'Certificate of Election' from the Returning Officer.",
    ],
    funFact:
      "The entire counting process for India's general elections — with over 600 million votes — is usually completed in a single day!",
  },
];

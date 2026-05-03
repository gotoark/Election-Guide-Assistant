// Smart chat response engine — pattern-matched Q&A for election-related queries
// Designed to be easily replaced with a real Dialogflow/Vertex AI webhook

const responses = [
  {
    patterns: ["how do i vote", "how to vote", "voting process", "how can i vote", "steps to vote"],
    response:
      "🗳️ **Here's how to vote in Indian elections:**\n\n1. **Check your registration** — Visit nvsp.in or your state election website.\n2. **Find your polling booth** — Use the booth locator on this app or the Voter Helpline app.\n3. **Carry valid ID** — EPIC (Voter ID), Aadhaar, Passport, or any approved photo ID.\n4. **Go to your polling station** on voting day (7 AM – 6 PM).\n5. **Get verified** — Show your ID, get your finger inked.\n6. **Cast your vote** — Press the button next to your candidate on the EVM.\n7. **Verify on VVPAT** — Check the printed slip (visible for 7 seconds).\n\nThat's it! Your vote is cast. 🎉",
  },
  {
    patterns: ["what is evm", "evm", "electronic voting machine", "how does evm work"],
    response:
      "🖥️ **EVM (Electronic Voting Machine)** is a portable device used for voting in India.\n\n**Key facts:**\n- Has two units: **Ballot Unit** (in the voting compartment) and **Control Unit** (with the officer).\n- Each button on the ballot unit corresponds to a candidate and their party symbol.\n- Runs on a **battery** — no electricity needed!\n- **Cannot be hacked** — it's a standalone device, not connected to any network.\n- Used nationwide since **2004**.\n- Paired with a **VVPAT** machine that prints a paper receipt for verification.\n\nEVMs have made voting faster, reduced invalid votes, and are tamper-proof!",
  },
  {
    patterns: ["documents needed", "what documents", "voter id", "id proof", "which id", "documents for voting"],
    response:
      "📄 **Accepted ID documents for voting:**\n\n1. ✅ **EPIC** (Voter ID / Electors Photo Identity Card) — Primary ID\n2. ✅ Aadhaar Card\n3. ✅ Passport\n4. ✅ Driving License\n5. ✅ PAN Card\n6. ✅ Service ID (Central/State Govt.)\n7. ✅ Student ID (with photo, issued by school/college)\n8. ✅ MNREGA Job Card\n9. ✅ Bank Passbook with photo\n\n💡 **Tip:** Carry your EPIC (Voter ID) as it's the quickest for verification at the polling booth!",
  },
  {
    patterns: ["eligibility", "am i eligible", "can i vote", "who can vote", "voter eligibility"],
    response:
      "✅ **To be eligible to vote in India, you must:**\n\n1. Be an **Indian citizen**\n2. Be at least **18 years old** (on the qualifying date — January 1 of the year)\n3. Be **registered as a voter** in your constituency\n4. Not be **disqualified** under any law (e.g., declared of unsound mind by a court)\n\n**To register:** Visit **nvsp.in** or download the **Voter Helpline App** and fill Form 6.\n\nYou can check your eligibility using our **Eligibility Checker** feature! 🎯",
  },
  {
    patterns: ["register", "voter registration", "how to register", "register to vote", "form 6"],
    response:
      "📝 **How to register as a voter:**\n\n**Online:**\n1. Visit **nvsp.in** (National Voters' Service Portal)\n2. Click **'New Voter Registration'**\n3. Fill **Form 6** with your details\n4. Upload photo, age proof, and address proof\n5. Submit and note your reference number\n\n**Offline:**\n1. Visit your nearest **Electoral Registration Office (ERO)**\n2. Fill Form 6 in person\n3. Submit with documents\n\n**Via App:** Download the **Voter Helpline App** from Play Store or App Store.\n\n⏰ Make sure to register well before the election deadline!",
  },
  {
    patterns: ["nota", "none of the above", "reject all candidates"],
    response:
      "🚫 **NOTA (None of the Above)**\n\nNOTA is an option available on every EVM that allows you to **reject all candidates** if you don't find any suitable.\n\n**Key points:**\n- Introduced in **2013** following a Supreme Court order.\n- It's the **last button** on the EVM.\n- NOTA votes are **counted** but a candidate who receives the most votes still wins, even if NOTA gets more votes.\n- It's a way to express **democratic dissent** without abstaining.\n\n🗣️ Using NOTA is your right — it sends a message to political parties about voter dissatisfaction!",
  },
  {
    patterns: ["election commission", "eci", "who conducts elections"],
    response:
      "🏛️ **Election Commission of India (ECI)**\n\nThe ECI is an **autonomous constitutional body** responsible for conducting free and fair elections in India.\n\n**Key facts:**\n- Established on **25 January 1950** (celebrated as National Voters' Day)\n- Headed by the **Chief Election Commissioner (CEC)** and two **Election Commissioners**\n- Located in **New Delhi**\n- Conducts elections for **Lok Sabha, Rajya Sabha, State Assemblies, and the President & Vice President**\n- Enforces the **Model Code of Conduct**\n- Assigns **election symbols** to parties\n\nWebsite: **eci.gov.in**",
  },
  {
    patterns: ["model code of conduct", "mcc", "code of conduct"],
    response:
      "📜 **Model Code of Conduct (MCC)**\n\nThe MCC is a set of **guidelines** that political parties and candidates must follow during elections.\n\n**Key rules:**\n- No government can announce **new policies/schemes** to influence voters\n- No use of **official machinery** for campaigning\n- No **hate speech** or appeals to caste/communal feelings\n- Must get permission for **rallies and public meetings**\n- Campaigning must **stop 48 hours** before polling\n- No distribution of **liquor, money, or gifts** to voters\n\nThe MCC comes into effect from the **announcement of elections** until results are declared.",
  },
  {
    patterns: ["vvpat", "paper audit", "paper trail"],
    response:
      "🧾 **VVPAT (Voter Verifiable Paper Audit Trail)**\n\nVVPAT is a machine attached to the EVM that prints a **paper slip** showing the candidate's name and symbol after you vote.\n\n**How it works:**\n1. You press the button on the EVM\n2. The VVPAT shows a **printed slip** behind a glass window\n3. The slip is visible for **7 seconds**\n4. It then drops into a **sealed box**\n\n**Purpose:** Provides a physical record to verify EVM accuracy. In case of disputes, VVPAT slips from **5 randomly selected booths** per assembly segment are matched with EVM counts.\n\nUsed nationwide since **2019** general elections!",
  },
  {
    patterns: ["hello", "hi", "hey", "good morning", "good evening", "namaste"],
    response:
      "🙏 **Namaste!** Welcome to the Election Guide Assistant!\n\nI'm here to help you understand everything about Indian elections. You can ask me about:\n\n- 🗳️ How to vote\n- 📄 Documents needed\n- ✅ Eligibility to vote\n- 📝 Voter registration\n- 🖥️ What is EVM/VVPAT\n- 📜 Model Code of Conduct\n- 🏛️ Election Commission\n\nJust type your question and I'll help! 😊",
  },
  {
    patterns: ["thank", "thanks", "thank you", "dhanyavaad"],
    response:
      "🙏 You're welcome! Happy to help you learn about elections. Remember — **every vote counts!** 🗳️\n\nFeel free to ask if you have more questions!",
  },
  {
    patterns: ["bye", "goodbye", "see you"],
    response:
      "👋 Goodbye! Remember to exercise your right to vote. **Democracy works best when everyone participates!** 🇮🇳\n\nSee you again! 🙏",
  },
];

const fallbackResponse =
  "🤔 I'm not sure about that. I can help you with:\n\n- How to vote\n- Documents needed for voting\n- Voter eligibility\n- Voter registration process\n- EVM & VVPAT information\n- Election Commission details\n- Model Code of Conduct\n\nTry asking one of these! 😊";

export function getChatResponse(userMessage) {
  const message = userMessage.toLowerCase().trim();

  for (const item of responses) {
    for (const pattern of item.patterns) {
      if (message.includes(pattern)) {
        return item.response;
      }
    }
  }

  return fallbackResponse;
}

export const quickReplies = [
  "How do I vote?",
  "What is EVM?",
  "Documents needed?",
  "Am I eligible?",
  "How to register?",
  "What is NOTA?",
];

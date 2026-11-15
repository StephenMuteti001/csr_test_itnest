export interface MultipleChoiceQuestion {
  id: number;
  question: string;
  options: { label: string; text: string }[];
  answer: string;
}

export interface WrittenQuestion {
  id: number;
  question: string;
  task?: string;
}

export interface CaseQuestion {
  id: number;
  question: string;
  context: string;
  task: string;
}

export const sectionAQuestions: MultipleChoiceQuestion[] = [
  {
    id: 1,
    question: "A transaction is much larger than the account's usual activity. What should you do first?",
    options: [
      { label: "A", text: "Conclude that fraud has occurred" },
      { label: "B", text: "Check the transaction against reliable records and the review procedure" },
      { label: "C", text: "Delete it to prevent further activity" },
      { label: "D", text: "Contact the customer using an unverified number" },
    ],
    answer: "B",
  },
  {
    id: 2,
    question: "Two operational records show different dates for the same payment. Which is the best next step?",
    options: [
      { label: "A", text: "Choose the date that appears most often" },
      { label: "B", text: "Change both records to today's date" },
      { label: "C", text: "Check the source documents, record the discrepancy, and follow the correction process" },
      { label: "D", text: "Ignore the difference if the amount matches" },
    ],
    answer: "C",
  },
  {
    id: 3,
    question: "What makes an investigation note most useful to another reviewer?",
    options: [
      { label: "A", text: "A clear timeline separating observed facts from assumptions" },
      { label: "B", text: "A brief conclusion without supporting details" },
      { label: "C", text: "Informal comments about the people involved" },
      { label: "D", text: "Only the final outcome" },
    ],
    answer: "A",
  },
  {
    id: 4,
    question: "A colleague shares a spreadsheet containing sensitive customer details. How should you handle it?",
    options: [
      { label: "A", text: "Forward it to your personal email so you can review it later" },
      { label: "B", text: "Share it with the whole team for transparency" },
      { label: "C", text: "Store and share it only through approved channels with people who need access" },
      { label: "D", text: "Copy the details into an unprotected document" },
    ],
    answer: "C",
  },
  {
    id: 5,
    question: "Which approach is most appropriate when a review identifies a possible policy breach?",
    options: [
      { label: "A", text: "Follow the escalation procedure and document the evidence objectively" },
      { label: "B", text: "Accuse the person involved before checking the facts" },
      { label: "C", text: "Resolve it privately without keeping a record" },
      { label: "D", text: "Wait until the next annual review" },
    ],
    answer: "A",
  },
  {
    id: 6,
    question: "You notice the same data-entry error across several records. What does this most reasonably suggest?",
    options: [
      { label: "A", text: "The records should be removed" },
      { label: "B", text: "A pattern worth documenting and checking for a common process cause" },
      { label: "C", text: "The error was definitely intentional" },
      { label: "D", text: "The review can be closed without further checks" },
    ],
    answer: "B",
  },
  {
    id: 7,
    question: "When checking a record, why is it important to use the original source document where available?",
    options: [
      { label: "A", text: "It avoids needing to record your work" },
      { label: "B", text: "It helps verify the information against its source" },
      { label: "C", text: "It guarantees there is no fraud" },
      { label: "D", text: "It allows you to change the source if it looks wrong" },
    ],
    answer: "B",
  },
  {
    id: 8,
    question: "A review deadline is approaching, but one important fact is still unverified. What should you do?",
    options: [
      { label: "A", text: "Mark the review complete to meet the deadline" },
      { label: "B", text: "State what remains unverified, update the reviewer, and follow the escalation process" },
      { label: "C", text: "Assume the most likely explanation is correct" },
      { label: "D", text: "Remove the unresolved item from the report" },
    ],
    answer: "B",
  },
  {
    id: 9,
    question: "Which statement is the most objective way to report a discrepancy?",
    options: [
      { label: "A", text: "The operator was clearly careless" },
      { label: "B", text: "This looks suspicious to me" },
      { label: "C", text: "The recorded amount differs from the source receipt by Ksh. 4,500" },
      { label: "D", text: "Someone must have changed the figures" },
    ],
    answer: "C",
  },
  {
    id: 10,
    question: "You are unsure whether a finding meets the threshold for escalation. What is the best response?",
    options: [
      { label: "A", text: "Use the documented criteria and ask your supervisor for guidance if uncertain" },
      { label: "B", text: "Make a personal judgment and leave no note" },
      { label: "C", text: "Escalate every record without checking the criteria" },
      { label: "D", text: "Wait for someone else to notice" },
    ],
    answer: "A",
  },
];

export const sectionBQuestions: MultipleChoiceQuestion[] = [
  {
    id: 11,
    question: "A daily report lists the same payment twice, but the two entries have different reference numbers. What should you do?",
    options: [
      { label: "A", text: "Remove one entry immediately" },
      { label: "B", text: "Compare supporting records and trace both references before recording a finding" },
      { label: "C", text: "Assume the second entry is fraudulent" },
      { label: "D", text: "Ignore it because the references differ" },
    ],
    answer: "B",
  },
  {
    id: 12,
    question: "A staff member asks you to mark a required check complete before the supporting document arrives. What do you do?",
    options: [
      { label: "A", text: "Mark it complete to keep work moving" },
      { label: "B", text: "Record that evidence is pending and explain the next step under the review process" },
      { label: "C", text: "Ask them to send the document through a personal messaging account" },
      { label: "D", text: "Close the review without a note" },
    ],
    answer: "B",
  },
  {
    id: 13,
    question: "A customer name in a flagged record matches another person's name. No other details match. What is the fairest next step?",
    options: [
      { label: "A", text: "Treat the match as proof of wrongdoing" },
      { label: "B", text: "Verify using approved identifiers and record only confirmed details" },
      { label: "C", text: "Share both names with colleagues to ask who seems suspicious" },
      { label: "D", text: "Close the case without reviewing it" },
    ],
    answer: "B",
  },
  {
    id: 14,
    question: "While reconciling a log, you find a missing approval for a routine transaction. What should you do?",
    options: [
      { label: "A", text: "Add an approval yourself so the record is complete" },
      { label: "B", text: "Check the approval trail, document what is missing, and follow the agreed process" },
      { label: "C", text: "Assume verbal approval was given" },
      { label: "D", text: "Delete the transaction from the log" },
    ],
    answer: "B",
  },
  {
    id: 15,
    question: "A manager asks you to change a finding, but you cannot find evidence supporting the change. What should you do?",
    options: [
      { label: "A", text: "Change it because the request came from a manager" },
      { label: "B", text: "Keep the record accurate, ask for supporting evidence, and use the appropriate escalation channel" },
      { label: "C", text: "Delete the finding and the original notes" },
      { label: "D", text: "Discuss the request publicly with other teams" },
    ],
    answer: "B",
  },
  {
    id: 16,
    question: "A transaction is unusual but supported by complete and valid documentation. What should you conclude?",
    options: [
      { label: "A", text: "Document the checks and assess it against the criteria without assuming wrongdoing" },
      { label: "B", text: "Report it as fraud because it is unusual" },
      { label: "C", text: "Discard the documentation" },
      { label: "D", text: "Ignore all future activity on the account" },
    ],
    answer: "A",
  },
  {
    id: 17,
    question: "You find a possible error that may affect several reports due today. How should you prioritize it?",
    options: [
      { label: "A", text: "Set it aside until all routine reports are finished" },
      { label: "B", text: "Assess its impact and deadline, alert the relevant lead, and track follow-up" },
      { label: "C", text: "Correct every report without preserving the original values" },
      { label: "D", text: "Send an unverified warning to the whole company" },
    ],
    answer: "B",
  },
  {
    id: 18,
    question: "An evidence file contains personal information unrelated to the review. What should you do?",
    options: [
      { label: "A", text: "Copy all of it into your report for completeness" },
      { label: "B", text: "Handle it under the data-access rules, limiting use to information relevant to the review" },
      { label: "C", text: "Share the file with colleagues for a second opinion" },
      { label: "D", text: "Keep a personal copy in case it is useful later" },
    ],
    answer: "B",
  },
];

export const sectionCQuestions: WrittenQuestion[] = [
  {
    id: 19,
    question: "You find a mismatch between a transaction log and a supporting receipt. Describe the steps you would take to verify and document it.",
    task: "Use a clear, objective sequence of steps.",
  },
  {
    id: 20,
    question: "How would you organize a spreadsheet-based review of many records so another analyst can check your work?",
    task: "Mention tracking, source references, and quality checks.",
  },
  {
    id: 21,
    question: "Describe how you would handle sensitive information discovered during a compliance review.",
    task: "Explain access, storage, sharing, and professional discretion.",
  },
  {
    id: 22,
    question: "A record appears unusual, but you do not yet have enough evidence to explain why. How would you report it fairly?",
    task: "Separate confirmed facts, open questions, and recommended follow-up.",
  },
  {
    id: 23,
    question: "Tell us how you would manage several review tasks with different deadlines and levels of risk.",
    task: "Describe how you would prioritize, track, and communicate progress.",
  },
];

export const sectionDQuestions: CaseQuestion[] = [
  {
    id: 24,
    question: "You are reviewing four items near the end of the workday:",
    context:
      "• A high-value transaction has no matching approval record.\n• A routine report contains a small total that differs from its source spreadsheet.\n• Several transactions show the same unexplained reference number.\n• A scheduled low-risk record check is due tomorrow.",
    task: "Rank these items for follow-up. Explain what you would verify first, what you would document, and when you would escalate.",
  },
  {
    id: 25,
    question: "A monthly review shows a rise in duplicate entries and missing approvals across several teams:",
    context:
      "• Duplicate-entry exceptions: 3 last month, 11 this month\n• Missing approvals: 2 last month, 7 this month\n• No confirmed fraud findings so far\n• A reporting-process change was introduced this month",
    task: "Describe the patterns you notice, the checks you would perform before reaching a conclusion, and how you would report recommended follow-up.",
  },
];
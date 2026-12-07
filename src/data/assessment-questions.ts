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
    question: "A project tracker shows a task as complete, but the linked deliverable is missing. What should you do first?",
    options: [
      { label: "A", text: "Trust the tracker and report the task as complete" },
      { label: "B", text: "Check the deliverable with its owner, record the mismatch, and update the status through the agreed process" },
      { label: "C", text: "Change the task to incomplete without checking with anyone" },
      { label: "D", text: "Tell the client the deliverable has been lost" },
    ],
    answer: "B",
  },
  {
    id: 2,
    question: "The same type of customer issue appears in several weekly reports. What is the most useful next step?",
    options: [
      { label: "A", text: "Track the cases by category and date, then look for a recurring process issue" },
      { label: "B", text: "Remove the older cases so the latest report is shorter" },
      { label: "C", text: "Assume one team member caused all of the issues" },
      { label: "D", text: "Close the reports because the issue has already been mentioned" },
    ],
    answer: "A",
  },
  {
    id: 3,
    question: "A quality checklist is missing a required field. How should you handle the record?",
    options: [
      { label: "A", text: "Fill in the most likely value so the record can be completed" },
      { label: "B", text: "Leave the gap undocumented and move to the next item" },
      { label: "C", text: "Note the missing information, verify it with the source, and follow the correction process" },
      { label: "D", text: "Delete the checklist and create a replacement from memory" },
    ],
    answer: "C",
  },
  {
    id: 4,
    question: "A task handoff arrives without a clear owner or due date. What should you do?",
    options: [
      { label: "A", text: "Start the task and decide the due date yourself" },
      { label: "B", text: "Confirm the owner and deadline with the sending team, then record the agreed handoff" },
      { label: "C", text: "Leave it untouched until someone follows up" },
      { label: "D", text: "Assign it to the busiest available teammate" },
    ],
    answer: "B",
  },
  {
    id: 5,
    question: "Several tasks have deadlines on the same day. How should you prioritize them?",
    options: [
      { label: "A", text: "Complete the shortest tasks first, regardless of impact" },
      { label: "B", text: "Wait until the teams request updates" },
      { label: "C", text: "Prioritize by impact, urgency, and dependencies, then confirm the plan with the relevant lead" },
      { label: "D", text: "Move every deadline to the next day" },
    ],
    answer: "C",
  },
  {
    id: 6,
    question: "A sample quality review finds similar formatting errors in many records. What is the best next step?",
    options: [
      { label: "A", text: "Record examples, check how widespread the issue is, and look for a shared process cause" },
      { label: "B", text: "Correct the samples without preserving the original information" },
      { label: "C", text: "Assume the errors do not matter because the content is readable" },
      { label: "D", text: "Escalate every record as an individual staff performance issue" },
    ],
    answer: "A",
  },
  {
    id: 7,
    question: "A new work method appears to differ from the current standard operating procedure. What should you do?",
    options: [
      { label: "A", text: "Replace the written procedure with the new method immediately" },
      { label: "B", text: "Follow the approved procedure for now and ask its owner to clarify and review the difference" },
      { label: "C", text: "Use whichever method is faster without telling the team" },
      { label: "D", text: "Stop all related work until the next team meeting" },
    ],
    answer: "B",
  },
  {
    id: 8,
    question: "You need to share a schedule with an internal partner, but it contains personal details they do not need. How should you proceed?",
    options: [
      { label: "A", text: "Send the full schedule so the partner has complete context" },
      { label: "B", text: "Copy it into a personal document and remove details later" },
      { label: "C", text: "Share only the information needed for the handoff through an approved channel" },
      { label: "D", text: "Post it in a team-wide channel to avoid access requests" },
    ],
    answer: "C",
  },
  {
    id: 9,
    question: "A customer asks for a delivery update, but the latest status has not been confirmed. What is the best response?",
    options: [
      { label: "A", text: "Check the tracker with the task owner, share only confirmed information, and record any follow-up" },
      { label: "B", text: "Promise the original delivery date to reassure the customer" },
      { label: "C", text: "Forward the question to every team without context" },
      { label: "D", text: "Wait until the customer contacts you again" },
    ],
    answer: "A",
  },
  {
    id: 10,
    question: "You are asked to test a new internal task-tracking template. How can you provide the most useful feedback?",
    options: [
      { label: "A", text: "Use agreed test scenarios, compare the results with expectations, and document issues and suggestions" },
      { label: "B", text: "Move all live tasks into it before checking how it works" },
      { label: "C", text: "Test only the easiest example and report that it is ready" },
      { label: "D", text: "Ask colleagues to use it without explaining that it is a test" },
    ],
    answer: "A",
  },
];

export const sectionBQuestions: MultipleChoiceQuestion[] = [
  {
    id: 11,
    question: "A daily report lists the same task twice with different reference numbers. What should you do before changing the report?",
    options: [
      { label: "A", text: "Remove one entry because the descriptions look similar" },
      { label: "B", text: "Compare the source records and trace both references to confirm whether it is a duplicate" },
      { label: "C", text: "Keep both entries and make no note" },
      { label: "D", text: "Ask the client to decide which entry is correct" },
    ],
    answer: "B",
  },
  {
    id: 12,
    question: "An overdue task has no status update and may delay another team's deliverable. What should you do?",
    options: [
      { label: "A", text: "Mark it complete so the dependent work can continue" },
      { label: "B", text: "Contact the owner, confirm the status and impact, then update the tracker and relevant lead" },
      { label: "C", text: "Reassign it without checking with the current owner" },
      { label: "D", text: "Wait until the dependent team reports a delay" },
    ],
    answer: "B",
  },
  {
    id: 13,
    question: "A client-facing report shows a different completion date from the source record. What is the fairest next step?",
    options: [
      { label: "A", text: "Choose the date that makes the team look most on schedule" },
      { label: "B", text: "Change both dates to today's date" },
      { label: "C", text: "Verify the source, document the discrepancy, and correct the report through the agreed process" },
      { label: "D", text: "Ignore the mismatch if the task is now complete" },
    ],
    answer: "C",
  },
  {
    id: 14,
    question: "Several tasks are reopened because handoff notes repeatedly miss the same details. What should you do?",
    options: [
      { label: "A", text: "Review examples with the team, identify the missing information, and propose a checklist improvement" },
      { label: "B", text: "Close reopened tasks without checking their handoff notes" },
      { label: "C", text: "Ask each recipient to create a different handoff format" },
      { label: "D", text: "Remove the notes field from the tracker" },
    ],
    answer: "A",
  },
  {
    id: 15,
    question: "A colleague asks you to mark a deliverable complete before its quality check has been done. What should you do?",
    options: [
      { label: "A", text: "Mark it complete to keep the progress report on schedule" },
      { label: "B", text: "Keep the status accurate, record that the quality check is pending, and follow up on its owner and timing" },
      { label: "C", text: "Remove the quality-check step from the tracker" },
      { label: "D", text: "Wait until the next reporting period to update it" },
    ],
    answer: "B",
  },
  {
    id: 16,
    question: "You have a customer-impacting issue awaiting another team's input, an internal report due today, and routine data cleanup. How should you proceed?",
    options: [
      { label: "A", text: "Complete the data cleanup first because it is self-contained" },
      { label: "B", text: "Assess impact and deadlines, prompt the team dependency, and keep owners updated on the plan" },
      { label: "C", text: "Ignore the customer issue until the other team responds" },
      { label: "D", text: "Send the same urgent message to every team member" },
    ],
    answer: "B",
  },
  {
    id: 17,
    question: "An instruction in the current procedure is unclear for a task you are coordinating. What should you do?",
    options: [
      { label: "A", text: "Choose an interpretation and update the procedure yourself" },
      { label: "B", text: "Ask the procedure owner for clarification, document the confirmed direction, and share it with affected teammates" },
      { label: "C", text: "Ask different teammates to use their preferred approach" },
      { label: "D", text: "Skip the step and mark the task complete" },
    ],
    answer: "B",
  },
  {
    id: 18,
    question: "A new internal tool produces an unexpected handoff file during testing. What is the best response?",
    options: [
      { label: "A", text: "Use the file for live work and correct any issues later" },
      { label: "B", text: "Repeat the test with an agreed sample, record the steps and result, and notify the tool owner" },
      { label: "C", text: "Delete the file without noting what happened" },
      { label: "D", text: "Tell the team the tool is unusable without checking the issue" },
    ],
    answer: "B",
  },
];

export const sectionCQuestions: WrittenQuestion[] = [
  {
    id: 19,
    question: "You find a mismatch between a task tracker and its source record. How would you verify and document it?",
    task: "Describe a clear sequence, including who you would contact and how you would record any correction.",
  },
  {
    id: 20,
    question: "How would you organize a spreadsheet or task tracker so several teammates can monitor progress reliably?",
    task: "Mention owners, due dates, status, source references, and a way to check for missing or inconsistent information.",
  },
  {
    id: 21,
    question: "You notice the same type of delay or quality issue appearing across several tasks. What would you do?",
    task: "Explain how you would track the pattern, check possible causes, and share a practical improvement suggestion.",
  },
  {
    id: 22,
    question: "Describe how you would manage a handoff when important information is missing and another team is waiting to proceed.",
    task: "Include how you would confirm responsibility, communicate the next step, and keep the record accurate.",
  },
  {
    id: 23,
    question: "How would you help a team adopt a revised checklist or workflow while maintaining service quality?",
    task: "Describe how you would communicate the change, gather feedback, and monitor whether it improves the process.",
  },
];

export const sectionDQuestions: CaseQuestion[] = [
  {
    id: 24,
    question: "You are coordinating four items near the end of the workday:",
    context:
      "• A client deliverable due today is waiting for its final quality check.\n• Two schedule records show different times for the same handoff.\n• Several project updates have incomplete owner details.\n• A routine documentation tidy-up is due tomorrow.",
    task: "Rank the items for follow-up. Explain what you would verify first, what you would document, who you would contact, and when you would escalate.",
  },
  {
    id: 25,
    question: "A monthly quality review shows more rework and delayed handoffs across several teams:",
    context:
      "• Deliverables returned for rework: 4 last month, 12 this month\n• Handoffs delayed: 3 last month, 9 this month\n• A checklist changed during the current month\n• No confirmed root cause has been identified",
    task: "Describe the patterns you notice, the checks you would make before drawing conclusions, and how you would report a practical improvement and monitor its effect.",
  },
];
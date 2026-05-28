import type { AssignmentItem, QuestionPaper } from "./types";

export const sampleAssignments: AssignmentItem[] = [
  {
    id: "asmt-1",
    title: "Quiz on Electricity",
    subject: "Science",
    assignedOn: "20-06-2025",
    dueOn: "21-06-2025",
    status: "Scheduled",
  },
  {
    id: "asmt-2",
    title: "Quiz on Electricity",
    subject: "Science",
    assignedOn: "20-06-2025",
    dueOn: "21-06-2025",
    status: "Sent",
  },
  {
    id: "asmt-3",
    title: "Quiz on Electricity",
    subject: "Science",
    assignedOn: "20-06-2025",
    dueOn: "21-06-2025",
    status: "Draft",
  },
  {
    id: "asmt-4",
    title: "Quiz on Electricity",
    subject: "Science",
    assignedOn: "20-06-2025",
    dueOn: "21-06-2025",
    status: "Scheduled",
  },
  {
    id: "asmt-5",
    title: "Quiz on Electricity",
    subject: "Science",
    assignedOn: "20-06-2025",
    dueOn: "21-06-2025",
    status: "Scheduled",
  },
  {
    id: "asmt-6",
    title: "Quiz on Electricity",
    subject: "Science",
    assignedOn: "20-06-2025",
    dueOn: "21-06-2025",
    status: "Scheduled",
  },
];

export const samplePaper: QuestionPaper = {
  id: "paper-sample",
  title: "Question Paper",
  subject: "English",
  grade: "5th",
  timeAllowed: "45 minutes",
  maxMarks: 20,
  sections: [
    {
      id: "section-a",
      title: "Section A",
      instruction: "Short Answer Questions. Attempt all questions. Each question carries 2 marks.",
      questions: [
        {
          id: "q-a1",
          text: "Define electroplating. Explain its purpose.",
          difficulty: "Easy",
          marks: 2,
        },
        {
          id: "q-a2",
          text: "What is the role of a conductor in the process of electrolysis?",
          difficulty: "Moderate",
          marks: 2,
        },
        {
          id: "q-a3",
          text: "Why does a solution of copper sulfate conduct electricity?",
          difficulty: "Easy",
          marks: 2,
        },
        {
          id: "q-a4",
          text: "Describe one example of the chemical effect of electric current in daily life.",
          difficulty: "Moderate",
          marks: 2,
        },
        {
          id: "q-a5",
          text: "Explain why electric current is said to have chemical effects.",
          difficulty: "Moderate",
          marks: 2,
        },
        {
          id: "q-a6",
          text: "How is sodium hydroxide prepared during the electrolysis of brine?",
          difficulty: "Hard",
          marks: 2,
        },
        {
          id: "q-a7",
          text: "What happens at the cathode and anode during the electrolysis of water?",
          difficulty: "Hard",
          marks: 2,
        },
        {
          id: "q-a8",
          text: "Mention the type of current used in electroplating and justify why it is used.",
          difficulty: "Easy",
          marks: 2,
        },
        {
          id: "q-a9",
          text: "What is the importance of electric current in the field of metallurgy?",
          difficulty: "Moderate",
          marks: 2,
        },
        {
          id: "q-a10",
          text: "Explain with a chemical equation how copper is deposited during electroplating.",
          difficulty: "Hard",
          marks: 2,
        },
      ],
    },
  ],
};

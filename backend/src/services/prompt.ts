import type { AssignmentSpec } from "../models/Assignment.js";

export function buildPrompt(assignment: AssignmentSpec) {
  const subjectLine = assignment.subject ? `Subject: ${assignment.subject}` : "Subject: General";
  const totalQuestions = assignment.questionTypes.reduce(
    (sum, item) => sum + item.count,
    0
  );
  const totalMarks = assignment.questionTypes.reduce(
    (sum, item) => sum + item.count * item.marks,
    0
  );
  const questionLines = assignment.questionTypes
    .map(
      (item) =>
        `- ${item.type}: ${item.count} questions, ${item.marks} marks each`
    )
    .join("\n");
  const sourceText = assignment.inputText
    ? `Source material:\n${assignment.inputText}`
    : "Source material: none provided.";
  const instructionText = assignment.instructions
    ? `Teacher instructions: ${assignment.instructions}`
    : "Teacher instructions: none provided.";
  const titleLine = assignment.title ? `Assignment title: ${assignment.title}` : "Assignment title: Untitled";
  const dueDateLine = assignment.dueDate ? `Due date: ${assignment.dueDate.toISOString()}` : "Due date: none";

  return [
    "You are an exam paper generator for teachers.",
    "Return strictly valid JSON only. Do not include markdown or code fences.",
    "Use difficulty values: easy, medium, hard.",
    "Create one section per question type in the same order as provided.",
    "Each section must include exactly the requested number of questions and marks per question.",
    "Use full-sentence questions; do not include numbering or marks inside the question text.",
    "Balance difficulty per section (about 40% easy, 35% medium, 25% hard).",
    titleLine,
    subjectLine,
    dueDateLine,
    instructionText,
    `Total questions: ${totalQuestions}`,
    `Total marks: ${totalMarks}`,
    "Question types:",
    questionLines,
    sourceText,
    "JSON schema:",
    "{",
    "  \"sections\": [",
    "    {",
    "      \"title\": \"Section A - <Question Type>\",",
    "      \"instruction\": \"Attempt all questions in this section.\",",
    "      \"questions\": [",
    "        { \"text\": \"...\", \"difficulty\": \"easy\", \"marks\": 2 }",
    "      ]",
    "    }",
    "  ],",
    "  \"meta\": { \"totalQuestions\": 10, \"totalMarks\": 50 }",
    "}"
  ].join("\n");
}

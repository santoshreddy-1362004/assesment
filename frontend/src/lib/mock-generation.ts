import type { QuestionPaper, QuestionSection, QuestionType, Difficulty } from "./types";

export type PromptPayload = {
  title: string;
  subject: string;
  dueDate: string;
  instructions: string;
  fileName?: string | null;
  totalQuestions: number;
  totalMarks: number;
  blueprint: Array<{
    type: string;
    count: number;
    marks: number;
  }>;
};

export const buildPromptPayload = (input: {
  title: string;
  subject: string;
  dueDate: string;
  instructions: string;
  fileName?: string | null;
  questionTypes: QuestionType[];
}): PromptPayload => {
  const totalQuestions = input.questionTypes.reduce(
    (total, item) => total + (Number.isFinite(item.count) ? item.count : 0),
    0
  );
  const totalMarks = input.questionTypes.reduce(
    (total, item) => total + item.count * item.marks,
    0
  );

  return {
    title: input.title.trim() || "Untitled Assessment",
    subject: input.subject.trim() || "General",
    dueDate: input.dueDate,
    instructions: input.instructions.trim(),
    fileName: input.fileName ?? null,
    totalQuestions,
    totalMarks,
    blueprint: input.questionTypes.map((item) => ({
      type: item.label,
      count: item.count,
      marks: item.marks,
    })),
  };
};

const difficultyForIndex = (index: number, total: number): Difficulty => {
  if (index <= Math.floor(total * 0.4)) return "Easy";
  if (index <= Math.floor(total * 0.75)) return "Moderate";
  return "Hard";
};

const sectionTitles = ["Section A", "Section B", "Section C", "Section D"];

const buildSection = (
  payload: PromptPayload,
  questionType: QuestionType,
  sectionIndex: number
): QuestionSection => {
  const questions = Array.from({ length: questionType.count }).map((_, idx) => ({
    id: `${questionType.id}-q-${idx + 1}`,
    text: `${questionType.label} question on ${payload.subject}: prompt ${idx + 1}.`,
    difficulty: difficultyForIndex(idx + 1, questionType.count),
    marks: questionType.marks,
  }));

  return {
    id: `${questionType.id}-section`,
    title: sectionTitles[sectionIndex] ?? `Section ${sectionIndex + 1}`,
    instruction: "Attempt all questions in this section.",
    questions,
  };
};

export const parseMockResponse = (raw: string): QuestionPaper => {
  const parsed = JSON.parse(raw) as QuestionPaper;
  return parsed;
};

export const generateQuestionPaper = (payload: PromptPayload): QuestionPaper => {
  const sections: QuestionSection[] = payload.blueprint.map((item, index) =>
    buildSection(
      payload,
      {
        id: `qt-${index}`,
        label: item.type,
        count: item.count,
        marks: item.marks,
      },
      index
    )
  );

  const response: QuestionPaper = {
    id: `paper-${payload.title.toLowerCase().replace(/\s+/g, "-")}`,
    title: payload.title,
    subject: payload.subject,
    grade: "Grade 10",
    timeAllowed: "60 Minutes",
    maxMarks: payload.totalMarks || 40,
    sections,
  };

  const rawResponse = JSON.stringify(response);
  return parseMockResponse(rawResponse);
};

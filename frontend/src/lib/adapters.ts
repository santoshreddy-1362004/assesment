import type {
  AssignmentRecord,
  AssignmentResult,
  BackendDifficulty,
  QuestionPaper,
  QuestionSection
} from "./types";

const difficultyLabels: Record<BackendDifficulty, QuestionPaper["sections"][number]["questions"][number]["difficulty"]> = {
  easy: "Easy",
  medium: "Moderate",
  hard: "Hard"
};

const defaults = {
  grade: "Grade 10",
  timeAllowed: "60 Minutes"
};

export const toQuestionPaper = (
  assignment: AssignmentRecord,
  result: AssignmentResult
): QuestionPaper => {
  const sections: QuestionSection[] = result.sections.map((section, sectionIndex) => ({
    id: `section-${sectionIndex + 1}`,
    title: section.title,
    instruction: section.instruction || "Attempt all questions.",
    questions: section.questions.map((question, questionIndex) => ({
      id: `q-${sectionIndex + 1}-${questionIndex + 1}`,
      text: question.text,
      difficulty: difficultyLabels[question.difficulty],
      marks: question.marks
      ,
      // map optional choices from backend
      options: (question as any).choices || undefined
    }))
  }));

  return {
    id: `paper-${assignment._id}`,
    title: assignment.title,
    subject: assignment.subject || "General",
    grade: defaults.grade,
    timeAllowed: defaults.timeAllowed,
    maxMarks: result.meta.totalMarks,
    sections
  };
};

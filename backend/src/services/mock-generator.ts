import type { AssignmentSpec } from "../models/Assignment.js";
import type { AssessmentPayload } from "./schema.js";

const difficultyCycle: AssessmentPayload["sections"][number]["questions"][number]["difficulty"][] = [
  "easy",
  "medium",
  "hard"
];

export function mockAssessmentFromAssignment(
  assignment: AssignmentSpec
): AssessmentPayload {
  let questionIndex = 0;

  const sections = assignment.questionTypes.map((item, index) => {
    const sectionTitle = `Section ${String.fromCharCode(65 + index)}`;
    const questions = Array.from({ length: item.count }, (_value, idx) => {
      const difficulty = difficultyCycle[questionIndex % difficultyCycle.length];
      questionIndex += 1;
      const baseText = `${item.type} question ${idx + 1} based on the provided material.`;
      // If this is a multiple choice type, generate placeholder options
      if (/choice/i.test(item.type)) {
        const correct = `${baseText} (correct)`;
        const choices = [correct, `${baseText} option B`, `${baseText} option C`, `${baseText} option D`].slice(0, 4);
        return {
          text: baseText,
          difficulty,
          marks: item.marks,
          choices,
          correctIndex: 0
        };
      }

      return {
        text: baseText,
        difficulty,
        marks: item.marks
      };
    });

    return {
      title: sectionTitle,
      instruction: "Attempt all questions.",
      questions
    };
  });

  const totalQuestions = assignment.questionTypes.reduce(
    (sum, item) => sum + item.count,
    0
  );
  const totalMarks = assignment.questionTypes.reduce(
    (sum, item) => sum + item.count * item.marks,
    0
  );

  return {
    sections,
    meta: {
      totalMarks,
      totalQuestions
    }
  };
}

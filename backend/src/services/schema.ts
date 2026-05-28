import { z } from "zod";

export const difficultySchema = z.enum(["easy", "medium", "hard"]);

export const questionSchema = z.object({
  text: z.string().min(1),
  difficulty: difficultySchema,
  marks: z.number().int().positive(),
  // Optional choices for multiple choice questions
  choices: z.array(z.string()).min(2).max(6).optional(),
  correctIndex: z.number().int().nonnegative().optional()
});

export const sectionSchema = z.object({
  title: z.string().min(1),
  instruction: z.string().optional(),
  questions: z.array(questionSchema).min(1)
});

export const assessmentSchema = z.object({
  sections: z.array(sectionSchema).min(1),
  meta: z.object({
    totalMarks: z.number().int().positive(),
    totalQuestions: z.number().int().positive()
  })
});

export type AssessmentPayload = z.infer<typeof assessmentSchema>;

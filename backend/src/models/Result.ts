import { Schema, model } from "mongoose";

const questionSchema = new Schema(
  {
    text: { type: String, required: true },
    difficulty: { type: String, required: true },
    marks: { type: Number, required: true },
    // Optional choices for multiple choice questions
    choices: { type: [String] },
    // Optional index of the correct choice in `choices`
    correctIndex: { type: Number }
  },
  { _id: false }
);

const sectionSchema = new Schema(
  {
    title: { type: String, required: true },
    instruction: { type: String },
    questions: { type: [questionSchema], required: true }
  },
  { _id: false }
);

const resultSchema = new Schema(
  {
    assignmentId: { type: Schema.Types.ObjectId, ref: "Assignment", required: true },
    sections: { type: [sectionSchema], required: true },
    meta: {
      totalMarks: { type: Number, required: true },
      totalQuestions: { type: Number, required: true }
    },
    generatedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Result = model("Result", resultSchema);

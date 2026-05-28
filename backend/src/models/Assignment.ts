import { Schema, model } from "mongoose";

export interface QuestionTypeSpec {
  type: string;
  count: number;
  marks: number;
}

export interface AssignmentFile {
  originalName: string;
  mimeType: string;
  path: string;
  size: number;
}

export type AssignmentStatus = "queued" | "processing" | "completed" | "failed";

export interface AssignmentSpec {
  title: string;
  subject: string;
  dueDate: Date;
  instructions?: string;
  inputText?: string;
  questionTypes: QuestionTypeSpec[];
  file?: AssignmentFile;
  status?: AssignmentStatus;
  resultId?: Schema.Types.ObjectId;
  lastError?: string;
}

const questionTypeSchema = new Schema<QuestionTypeSpec>(
  {
    type: { type: String, required: true },
    count: { type: Number, required: true },
    marks: { type: Number, required: true }
  },
  { _id: false }
);

const fileSchema = new Schema<AssignmentFile>(
  {
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    path: { type: String, required: true },
    size: { type: Number, required: true }
  },
  { _id: false }
);

const assignmentSchema = new Schema(
  {
    title: { type: String, required: true },
    subject: { type: String, required: true },
    dueDate: { type: Date, required: true },
    instructions: { type: String },
    inputText: { type: String },
    questionTypes: { type: [questionTypeSchema], required: true },
    file: { type: fileSchema },
    status: {
      type: String,
      enum: ["queued", "processing", "completed", "failed"],
      default: "queued"
    },
    resultId: { type: Schema.Types.ObjectId, ref: "Result" },
    lastError: { type: String }
  },
  { timestamps: true }
);

export const Assignment = model("Assignment", assignmentSchema);

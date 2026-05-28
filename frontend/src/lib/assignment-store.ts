import { create } from "zustand";
import type { QuestionPaper, QuestionType } from "./types";

const makeId = () => `qt-${Math.random().toString(36).slice(2, 9)}`;

const defaultQuestionTypes: QuestionType[] = [
  { id: makeId(), label: "Multiple Choice Questions", count: 4, marks: 1 },
  { id: makeId(), label: "Short Questions", count: 3, marks: 2 },
  { id: makeId(), label: "Diagram/Graph-Based Questions", count: 5, marks: 5 },
  { id: makeId(), label: "Numerical Problems", count: 5, marks: 5 },
];

export type AssignmentStatus = "idle" | "queued" | "generating" | "done" | "failed";
export type SocketStatus = "disconnected" | "connecting" | "connected";

type AssignmentState = {
  title: string;
  subject: string;
  dueDate: string;
  instructions: string;
  inputText: string;
  file: File | null;
  fileName: string | null;
  questionTypes: QuestionType[];
  status: AssignmentStatus;
  socketStatus: SocketStatus;
  progress: number;
  output: QuestionPaper | null;
  assignmentId: string | null;
  lastError: string | null;
  errors: Record<string, string>;
  questionTypeErrors: Record<string, string>;
  setField: (
    field: "title" | "subject" | "dueDate" | "instructions" | "inputText" | "fileName",
    value: string
  ) => void;
  setFile: (file: File | null) => void;
  setQuestionType: (id: string, patch: Partial<QuestionType>) => void;
  addQuestionType: () => void;
  removeQuestionType: (id: string) => void;
  validate: () => boolean;
  startGeneration: () => void;
  setStatus: (status: AssignmentStatus) => void;
  setSocketStatus: (status: SocketStatus) => void;
  setProgress: (value: number) => void;
  setOutput: (paper: QuestionPaper | null) => void;
  setAssignmentId: (value: string | null) => void;
  setLastError: (value: string | null) => void;
};

export const useAssignmentStore = create<AssignmentState>((set, get) => ({
  title: "Quiz on Electricity",
  subject: "Science",
  dueDate: "",
  instructions: "Focus on real-life applications and include at least one numerical.",
  inputText: "",
  file: null,
  fileName: null,
  questionTypes: defaultQuestionTypes,
  status: "idle",
  socketStatus: "disconnected",
  progress: 0,
  output: null,
  assignmentId: null,
  lastError: null,
  errors: {},
  questionTypeErrors: {},
  setField: (field, value) => set({ [field]: value } as Partial<AssignmentState>),
  setFile: (file) => set({ file, fileName: file ? file.name : null }),
  setQuestionType: (id, patch) =>
    set((state) => ({
      questionTypes: state.questionTypes.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    })),
  addQuestionType: () =>
    set((state) => ({
      questionTypes: [
        ...state.questionTypes,
        { id: makeId(), label: "Short Questions", count: 2, marks: 2 },
      ],
    })),
  removeQuestionType: (id) =>
    set((state) => ({
      questionTypes: state.questionTypes.filter((item) => item.id !== id),
    })),
  validate: () => {
    const { title, subject, dueDate, questionTypes } = get();
    const errors: Record<string, string> = {};
    const questionTypeErrors: Record<string, string> = {};

    if (!title.trim()) {
      errors.title = "Assignment title is required.";
    }

    if (!subject.trim()) {
      errors.subject = "Subject is required.";
    }

    if (!dueDate) {
      errors.dueDate = "Due date is required.";
    }

    if (questionTypes.length === 0) {
      errors.questionTypes = "Add at least one question type.";
    }

    questionTypes.forEach((item) => {
      if (!item.label.trim()) {
        questionTypeErrors[item.id] = "Select a question type.";
      }
      if (item.count <= 0) {
        questionTypeErrors[item.id] = "Question count must be greater than 0.";
      }
      if (item.marks <= 0) {
        questionTypeErrors[item.id] = "Marks must be greater than 0.";
      }
    });

    set({ errors, questionTypeErrors });
    return Object.keys(errors).length === 0 && Object.keys(questionTypeErrors).length === 0;
  },
  startGeneration: () =>
    set({
      status: "queued",
      socketStatus: "connecting",
      progress: 0,
      output: null,
      lastError: null,
    }),
  setStatus: (status) => set({ status }),
  setSocketStatus: (socketStatus) => set({ socketStatus }),
  setProgress: (progress) => set({ progress }),
  setOutput: (output) => set({ output }),
  setAssignmentId: (assignmentId) => set({ assignmentId }),
  setLastError: (lastError) => set({ lastError }),
}));

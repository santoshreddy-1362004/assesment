export type Difficulty = "Easy" | "Moderate" | "Hard";
export type BackendDifficulty = "easy" | "medium" | "hard";

export type Question = {
  id: string;
  text: string;
  difficulty: Difficulty;
  marks: number;
  options?: string[];
};

export type QuestionSection = {
  id: string;
  title: string;
  instruction: string;
  questions: Question[];
};

export type QuestionPaper = {
  id: string;
  title: string;
  subject: string;
  grade: string;
  timeAllowed: string;
  maxMarks: number;
  sections: QuestionSection[];
};

export type AssignmentRecord = {
  _id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: "queued" | "processing" | "completed" | "failed";
  createdAt?: string;
  updatedAt?: string;
  lastError?: string;
};

export type AssignmentResult = {
  _id: string;
  assignmentId: string;
  sections: Array<{
    title: string;
    instruction?: string;
    questions: Array<{
      text: string;
      difficulty: BackendDifficulty;
      marks: number;
      choices?: string[];
      correctIndex?: number;
    }>;
  }>;
  meta: {
    totalMarks: number;
    totalQuestions: number;
  };
};

export type AssignmentResponse = {
  assignment: AssignmentRecord;
  result: AssignmentResult | null;
};

export type QuestionType = {
  id: string;
  label: string;
  count: number;
  marks: number;
};

export type AssignmentItem = {
  id: string;
  title: string;
  subject: string;
  assignedOn: string;
  dueOn: string;
  status: "Draft" | "Scheduled" | "Sent";
};

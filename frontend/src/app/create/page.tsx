"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { useAssignmentStore } from "@/lib/assignment-store";
import { createAssignment } from "@/lib/api";
import { useAssignmentSocket } from "@/lib/use-assignment-socket";

const questionTypeOptions = [
  "Multiple Choice Questions",
  "Short Questions",
  "Diagram/Graph-Based Questions",
  "Numerical Problems",
  "Long Answer Questions",
  "True or False",
];

export default function CreateAssignmentPage() {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const title = useAssignmentStore((state) => state.title);
  const subject = useAssignmentStore((state) => state.subject);
  const dueDate = useAssignmentStore((state) => state.dueDate);
  const instructions = useAssignmentStore((state) => state.instructions);
  const inputText = useAssignmentStore((state) => state.inputText);
  const file = useAssignmentStore((state) => state.file);
  const fileName = useAssignmentStore((state) => state.fileName);
  const questionTypes = useAssignmentStore((state) => state.questionTypes);
  const status = useAssignmentStore((state) => state.status);
  const progress = useAssignmentStore((state) => state.progress);
  const assignmentId = useAssignmentStore((state) => state.assignmentId);
  const lastError = useAssignmentStore((state) => state.lastError);
  const errors = useAssignmentStore((state) => state.errors);
  const questionTypeErrors = useAssignmentStore((state) => state.questionTypeErrors);

  const setField = useAssignmentStore((state) => state.setField);
  const setFile = useAssignmentStore((state) => state.setFile);
  const setQuestionType = useAssignmentStore((state) => state.setQuestionType);
  const addQuestionType = useAssignmentStore((state) => state.addQuestionType);
  const removeQuestionType = useAssignmentStore((state) => state.removeQuestionType);
  const validate = useAssignmentStore((state) => state.validate);
  const startGeneration = useAssignmentStore((state) => state.startGeneration);
  const setAssignmentId = useAssignmentStore((state) => state.setAssignmentId);
  const setStatus = useAssignmentStore((state) => state.setStatus);
  const setSocketStatus = useAssignmentStore((state) => state.setSocketStatus);
  const setLastError = useAssignmentStore((state) => state.setLastError);

  useAssignmentSocket();

  const totals = useMemo(() => {
    const totalQuestions = questionTypes.reduce((sum, item) => sum + item.count, 0);
    const totalMarks = questionTypes.reduce((sum, item) => sum + item.count * item.marks, 0);
    return { totalQuestions, totalMarks };
  }, [questionTypes]);


  const handleGenerate = async () => {
    if (!validate()) return;
    startGeneration();
    setLastError(null);
    setAssignmentId(null);

    try {
      const questionPayload = questionTypes.map((item) => ({
        type: item.label,
        count: item.count,
        marks: item.marks
      }));

      const created = await createAssignment({
        title,
        subject,
        dueDate,
        instructions,
        inputText,
        questionTypes: questionPayload,
        file
      });

      setAssignmentId(created._id);
      setStatus("queued");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create assignment";
      setStatus("failed");
      setSocketStatus("disconnected");
      setLastError(message);
    }
  };

  const handleFileSelect = (file?: File) => {
    if (!file) return;
    setFile(file);
  };

  return (
    <AppShell activeNav="assignments" breadcrumb="Create Assignment">
      <section className="space-y-6 fade-up">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#45c878]" />
          <div>
            <h1 className="font-display text-2xl">Create Assignment</h1>
            <p className="text-sm text-black/50">Set up a new assignment for your students</p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-5xl rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(0,0,0,0.1)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg">Assignment Details</h2>
              <p className="text-xs text-black/40">Basic information about your assignment</p>
            </div>
            <div className="h-0.5 w-32 rounded-full bg-black/20" />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-black/60">Assignment Title</label>
              <input
                className="input mt-2"
                value={title}
                onChange={(event) => setField("title", event.target.value)}
                placeholder="Quiz on Electricity"
              />
              {errors.title ? <p className="mt-1 text-xs text-[#b23b2b]">{errors.title}</p> : null}
            </div>
            <div>
              <label className="text-xs font-semibold text-black/60">Subject</label>
              <input
                className="input mt-2"
                value={subject}
                onChange={(event) => setField("subject", event.target.value)}
                placeholder="Physics"
              />
              {errors.subject ? <p className="mt-1 text-xs text-[#b23b2b]">{errors.subject}</p> : null}
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-dashed border-black/20 bg-white/80 px-6 py-8 text-center">
            <div
              className={`mx-auto flex max-w-xs cursor-pointer flex-col items-center gap-2 ${
                isDragging ? "text-black" : "text-black/50"
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setIsDragging(false);
                const file = event.dataTransfer.files?.[0];
                handleFileSelect(file);
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
                <path d="M12 5v10" />
                <path d="M8 9l4-4 4 4" />
                <path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
              </svg>
              <p className="text-sm font-semibold">Choose a file or drag & drop it here</p>
              <p className="text-xs">PDF or TXT, up to 10MB</p>
              <span className="rounded-full bg-[#1c1c1c] px-4 py-1 text-xs font-semibold text-white">Browse Files</span>
              {fileName ? <p className="text-xs text-black/60">Selected: {fileName}</p> : null}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.txt"
              onChange={(event) => handleFileSelect(event.target.files?.[0])}
            />
            <p className="mt-3 text-xs text-black/40">Upload reference material (text files are parsed).</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div>
              <label className="text-xs font-semibold text-black/60">Due Date</label>
              <div className="relative mt-2">
                <input
                  type="date"
                  className="input pr-10"
                  value={dueDate}
                  onChange={(event) => setField("dueDate", event.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-black/40">+</span>
              </div>
              {errors.dueDate ? <p className="mt-1 text-xs text-[#b23b2b]">{errors.dueDate}</p> : null}
            </div>
          </div>

          <div className="mt-6">
            <div className="grid gap-3 text-xs font-semibold text-black/50 md:grid-cols-[1.6fr_0.6fr_0.6fr_auto]">
              <span>Question Type</span>
              <span>No. of Questions</span>
              <span>Marks</span>
              <span />
            </div>
            <div className="mt-3 space-y-3">
              {questionTypes.map((item) => (
                <div
                  key={item.id}
                  className="grid items-center gap-3 rounded-3xl border border-white/80 bg-white/80 px-4 py-2 md:grid-cols-[1.6fr_0.6fr_0.6fr_auto]"
                >
                  <select
                    className="input h-10"
                    value={item.label}
                    onChange={(event) => setQuestionType(item.id, { label: event.target.value })}
                  >
                    {questionTypeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    className="input h-10 text-center"
                    value={item.count}
                    onChange={(event) => setQuestionType(item.id, { count: Number(event.target.value) })}
                  />
                  <input
                    type="number"
                    min={1}
                    className="input h-10 text-center"
                    value={item.marks}
                    onChange={(event) => setQuestionType(item.id, { marks: Number(event.target.value) })}
                  />
                  <button
                    className="rounded-full border border-black/10 px-3 py-2 text-xs font-semibold text-black/60"
                    onClick={() => removeQuestionType(item.id)}
                  >
                    x
                  </button>
                </div>
              ))}
            </div>
            {questionTypeErrors && Object.keys(questionTypeErrors).length > 0 ? (
              <p className="mt-2 text-xs text-[#b23b2b]">Please review question type inputs.</p>
            ) : null}
            {errors.questionTypes ? <p className="mt-2 text-xs text-[#b23b2b]">{errors.questionTypes}</p> : null}
            <button
              className="mt-3 flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-xs font-semibold text-black/60"
              onClick={addQuestionType}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1c1c1c] text-white">+</span>
              Add Question Type
            </button>
          </div>

          <div className="mt-4 flex justify-end text-xs text-black/50">
            <div className="space-y-1 text-right">
              <p>Total Questions: {totals.totalQuestions}</p>
              <p>Total Marks: {totals.totalMarks}</p>
            </div>
          </div>

          <div className="mt-6">
            <label className="text-xs font-semibold text-black/60">Additional Instructions (for better output)</label>
            <textarea
              className="input mt-2 min-h-[120px]"
              value={instructions}
              onChange={(event) => setField("instructions", event.target.value)}
              placeholder="e.g Generate a question paper for 3 hour exam duration..."
            />
          </div>

          <div className="mt-6">
            <label className="text-xs font-semibold text-black/60">Source Text (optional)</label>
            <textarea
              className="input mt-2 min-h-[140px]"
              value={inputText}
              onChange={(event) => setField("inputText", event.target.value)}
              placeholder="Paste a syllabus outline, chapter summary, or reference passage."
            />
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between text-xs text-black/50">
              <span>Status: {status}</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-black/10">
              <div className="h-2 rounded-full bg-[#1c1c1c] transition-all" style={{ width: `${progress}%` }} />
            </div>
            {lastError ? <p className="text-xs text-[#b23b2b]">{lastError}</p> : null}
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-4xl items-center justify-between">
          <button className="button-secondary">
            Previous
          </button>
          <div className="flex items-center gap-3">
            {status === "done" ? (
              <Link
                href={assignmentId ? `/output?assignmentId=${assignmentId}` : "/output"}
                className="button-secondary"
              >
                View Output
              </Link>
            ) : null}
            <button
              className="button-primary"
              onClick={handleGenerate}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

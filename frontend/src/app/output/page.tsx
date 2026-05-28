"use client";

import { Suspense, useCallback, useEffect, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import DifficultyBadge from "@/components/DifficultyBadge";
import { useAssignmentStore } from "@/lib/assignment-store";
import { getAssignment } from "@/lib/api";
import { toQuestionPaper } from "@/lib/adapters";
import { useAssignmentSocket } from "@/lib/use-assignment-socket";
import { samplePaper } from "@/lib/sample-data";

export const dynamic = "force-dynamic";

const OutputPageContent = () => {
  const output = useAssignmentStore((state) => state.output);
  const status = useAssignmentStore((state) => state.status);
  const assignmentId = useAssignmentStore((state) => state.assignmentId);
  const lastError = useAssignmentStore((state) => state.lastError);
  const setAssignmentId = useAssignmentStore((state) => state.setAssignmentId);
  const setOutput = useAssignmentStore((state) => state.setOutput);
  const setStatus = useAssignmentStore((state) => state.setStatus);
  const setLastError = useAssignmentStore((state) => state.setLastError);

  const searchParams = useSearchParams();

  const isPending = Boolean(assignmentId) && !output;
  const showSample = !assignmentId && !output;
  const paper = showSample ? samplePaper : output;
  const isLive = Boolean(output);

  const totals = useMemo(() => {
    const sections = paper?.sections ?? [];
    const totalQuestions = sections.reduce((sum, section) => sum + section.questions.length, 0);
    return { totalQuestions };
  }, [paper]);

  const statusLabel = useMemo(() => {
    if (status === "queued") return "Queued";
    if (status === "generating") return "Generating";
    if (status === "done") return "Ready";
    if (status === "failed") return "Failed";
    return "Idle";
  }, [status]);

  const handleDownload = useCallback(() => {
    if (typeof window === "undefined" || !paper) return;
    const previousTitle = document.title;
    document.title = `${paper.title} - ${paper.subject}`;
    window.print();
    window.setTimeout(() => {
      document.title = previousTitle;
    }, 800);
  }, [paper]);

  useAssignmentSocket();

  useEffect(() => {
    const queryId = searchParams.get("assignmentId");
    if (queryId && queryId !== assignmentId) {
      setAssignmentId(queryId);
    }
  }, [assignmentId, searchParams, setAssignmentId]);

  useEffect(() => {
    if (!assignmentId) return;

    let isActive = true;
    getAssignment(assignmentId)
      .then((response) => {
        if (!isActive) return;

        if (response.result) {
          setOutput(toQuestionPaper(response.assignment, response.result));
        }

        if (response.assignment.status === "processing") {
          setStatus("generating");
        } else if (response.assignment.status === "queued") {
          setStatus("queued");
        } else if (response.assignment.status === "completed") {
          setStatus("done");
        } else if (response.assignment.status === "failed") {
          setStatus("failed");
          setLastError(response.assignment.lastError ?? "Generation failed");
        }
      })
      .catch((error) => {
        if (!isActive) return;
        const message = error instanceof Error ? error.message : "Failed to load result";
        setLastError(message);
      });

    return () => {
      isActive = false;
    };
  }, [assignmentId, setLastError, setOutput, setStatus]);

  return (
    <section className="space-y-6 fade-up">
      <div className="print-hide rounded-3xl bg-gradient-to-br from-[#1f1f1f] to-[#3a3a3a] px-6 py-5 text-white shadow-[0_20px_40px_rgba(0,0,0,0.25)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold">Assessment output</p>
            <p className="text-xs text-white/70">
              {isLive
                ? "Generated from your latest assignment."
                : isPending
                  ? "Waiting for the generator to finish."
                  : "Previewing a sample paper."}
            </p>
          </div>
          <button
            className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold disabled:opacity-50"
            onClick={handleDownload}
            disabled={!paper}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
              <path d="M12 3v12" />
              <path d="M8 11l4 4 4-4" />
              <path d="M4 21h16" />
            </svg>
            Download as PDF
          </button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-white/70">
          <span className="rounded-full bg-white/15 px-3 py-1">Status: {statusLabel}</span>
          <span className="rounded-full bg-white/15 px-3 py-1">Total Questions: {totals.totalQuestions}</span>
          <span className="rounded-full bg-white/15 px-3 py-1">Max Marks: {paper?.maxMarks ?? "-"}</span>
        </div>
      </div>

      {paper ? (
        <div className="print-area rounded-3xl border border-white/80 bg-white/85 px-10 py-8 shadow-[0_20px_45px_rgba(0,0,0,0.1)]">
          {lastError ? <p className="mb-4 text-sm text-[#b23b2b]">{lastError}</p> : null}
          <div className="text-center">
            <h2 className="font-display text-2xl">Delhi Public School, Sector-4, Bokaro</h2>
            <p className="mt-1 text-sm text-black/70">Paper: {paper.title}</p>
            <p className="text-sm text-black/70">Subject: {paper.subject}</p>
            <p className="text-sm text-black/70">Class: {paper.grade}</p>
          </div>

          <div className="mt-6 flex items-center justify-between text-sm text-black/70">
            <span>Time Allowed: {paper.timeAllowed}</span>
            <span>Maximum Marks: {paper.maxMarks}</span>
          </div>

          <p className="mt-4 text-sm text-black/70">All questions are compulsory unless stated otherwise.</p>

          <div className="mt-6 space-y-2 text-sm">
            <p>Name: ____________________</p>
            <p>Roll Number: ____________________</p>
            <p>Class: {paper.grade} Section: ____________________</p>
          </div>

          <div className="mt-8 space-y-8">
            {paper.sections.map((section) => {
              const sectionMarks = section.questions.reduce((sum, question) => sum + question.marks, 0);
              return (
                <div key={section.id} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl">{section.title}</h3>
                      <p className="text-sm text-black/60">{section.instruction}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-black/50">
                      <span className="rounded-full bg-[#fff2d6] px-3 py-1">{section.questions.length} questions</span>
                      <span className="rounded-full bg-[#dff3e6] px-3 py-1">{sectionMarks} marks</span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-white/70">
                    <div className="hidden grid-cols-[52px_1fr_140px_80px] gap-3 border-b border-black/10 px-5 py-3 text-[11px] font-semibold text-black/50 md:grid">
                      <span>Q.No</span>
                      <span>Question</span>
                      <span>Difficulty</span>
                      <span className="text-right">Marks</span>
                    </div>
                    <div className="divide-y divide-black/10">
                      {section.questions.map((question, index) => (
                        <div
                          key={question.id}
                          className="grid gap-2 px-5 py-4 text-sm md:grid-cols-[52px_1fr_140px_80px] md:items-center"
                        >
                          <span className="text-xs font-semibold text-black/60">{index + 1}</span>
                          <div>
                            <div className="font-semibold text-black/80">{question.text}</div>
                            {question.options && question.options.length ? (
                              <ul className="mt-2 space-y-1 text-sm">
                                {question.options.map((opt, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="w-5 font-semibold">{String.fromCharCode(65 + i)}.</span>
                                    <span className="text-black/85">{opt}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                          <div className="md:justify-self-start">
                            <DifficultyBadge difficulty={question.difficulty} />
                          </div>
                          <span className="text-right text-xs font-semibold text-black/60">{question.marks}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="print-area rounded-3xl border border-white/80 bg-white/85 px-10 py-8 text-sm text-black/60 shadow-[0_20px_45px_rgba(0,0,0,0.1)]">
          {lastError ? (
            <p className="text-[#b23b2b]">{lastError}</p>
          ) : (
            <p>We are generating your question paper. This panel will update once the result is ready.</p>
          )}
        </div>
      )}

      <div className="print-hide flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-black/50">
          {isLive ? "Live result from generator" : isPending ? "Generation in progress" : "Sample preview"}
        </span>
        <Link href="/create" className="rounded-full bg-[#1c1c1c] px-5 py-2 text-sm font-semibold text-white">
          Regenerate
        </Link>
      </div>
    </section>
  );
};

export default function OutputPage() {
  return (
    <AppShell activeNav="toolkit" breadcrumb="AI Teacher's Toolkit">
      <Suspense
        fallback={
          <section className="space-y-6 fade-up">
            <div className="rounded-3xl border border-white/80 bg-white/85 px-10 py-8 text-sm text-black/60 shadow-[0_20px_45px_rgba(0,0,0,0.1)]">
              Loading question paper...
            </div>
          </section>
        }
      >
        <OutputPageContent />
      </Suspense>
    </AppShell>
  );
}

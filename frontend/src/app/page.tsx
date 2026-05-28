"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { deleteAssignment, listAssignments } from "@/lib/api";
import type { AssignmentRecord } from "@/lib/types";

const statusMeta: Record<AssignmentRecord["status"], { label: string; tone: string }> = {
  queued: { label: "Queued", tone: "bg-[#fff2d6] text-[#a36a00]" },
  processing: { label: "Generating", tone: "bg-[#dff3e6] text-[#247d4b]" },
  completed: { label: "Ready", tone: "bg-[#e0efff] text-[#215a94]" },
  failed: { label: "Failed", tone: "bg-[#ffe0dd] text-[#b23b2b]" },
};

export default function Home() {
  const [assignments, setAssignments] = useState<AssignmentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | AssignmentRecord["status"]>("all");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    setLoadError(null);
    listAssignments()
      .then((data) => {
        if (!isActive) return;
        setAssignments(data);
      })
      .catch((error) => {
        if (!isActive) return;
        const message = error instanceof Error ? error.message : "Failed to load assignments";
        setLoadError(message);
        setAssignments([]);
      })
      .finally(() => {
        if (!isActive) return;
        setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  const filteredAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const matchesQuery = assignment.title.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = filterStatus === "all" || assignment.status === filterStatus;
      return matchesQuery && matchesStatus;
    });
  }, [assignments, filterStatus, query]);

  const stats = useMemo(() => {
    const total = assignments.length;
    const queued = assignments.filter((item) => item.status === "queued").length;
    const processing = assignments.filter((item) => item.status === "processing").length;
    const completed = assignments.filter((item) => item.status === "completed").length;
    return { total, queued, processing, completed };
  }, [assignments]);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("Remove this assignment? This cannot be undone.");
    if (!confirmed) return;
    setDeletingId(id);
    try {
      await deleteAssignment(id);
      setAssignments((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to delete assignment";
      setLoadError(message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AppShell activeNav="assignments" breadcrumb="Assignments">
      <section className="space-y-6 fade-up">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#45c878]" />
              <h1 className="font-display text-2xl">Assignments</h1>
            </div>
            <p className="text-sm text-black/50">Track, generate, and share assessments in minutes.</p>
          </div>
          <Link href="/create" className="button-primary flex items-center gap-2">
            <span className="text-lg">+</span>
            Create Assignment
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <div className="glass-panel px-4 py-4">
            <p className="text-xs text-black/50">Total assignments</p>
            <p className="mt-1 font-display text-2xl">{stats.total}</p>
          </div>
          <div className="glass-panel px-4 py-4">
            <p className="text-xs text-black/50">Queued</p>
            <p className="mt-1 font-display text-2xl">{stats.queued}</p>
          </div>
          <div className="glass-panel px-4 py-4">
            <p className="text-xs text-black/50">Generating</p>
            <p className="mt-1 font-display text-2xl">{stats.processing}</p>
          </div>
          <div className="glass-panel px-4 py-4">
            <p className="text-xs text-black/50">Ready</p>
            <p className="mt-1 font-display text-2xl">{stats.completed}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/70 px-4 py-3 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full md:w-[220px]">
              <input
                className="input pl-10"
                placeholder="Search assignments"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
              </span>
            </div>
            <select
              className="input h-10 md:w-[200px]"
              value={filterStatus}
              onChange={(event) => setFilterStatus(event.target.value as typeof filterStatus)}
            >
              <option value="all">All statuses</option>
              <option value="queued">Queued</option>
              <option value="processing">Generating</option>
              <option value="completed">Ready</option>
              <option value="failed">Failed</option>
            </select>
          </div>
          <button className="button-secondary flex items-center gap-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
              <path d="M3 5h18l-7 8v6l-4-2v-4L3 5z" />
            </svg>
            Filters
          </button>
        </div>

        {isLoading ? (
          <div className="glass-panel px-5 py-4 text-sm text-black/50">Loading assignments...</div>
        ) : loadError ? (
          <div className="glass-panel px-5 py-4 text-sm text-[#b23b2b]">{loadError}</div>
        ) : filteredAssignments.length === 0 ? (
          <div className="glass-panel px-5 py-6 text-center text-sm text-black/50">
            No assignments yet. Create your first assignment to see it here.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredAssignments.map((assignment) => {
              const meta = statusMeta[assignment.status];
              return (
                <div key={assignment._id} className="glass-panel px-5 py-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{assignment.title}</h3>
                      <p className="mt-1 text-xs text-black/50">Subject: {assignment.subject}</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${meta.tone}`}>
                      {meta.label}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-black/50">
                    <span>
                      <span className="font-semibold text-black/70">Created:</span>{" "}
                      {assignment.createdAt ? new Date(assignment.createdAt).toLocaleDateString() : "-"}
                    </span>
                    <span>
                      <span className="font-semibold text-black/70">Due:</span>{" "}
                      {new Date(assignment.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  {assignment.lastError ? (
                    <p className="mt-2 text-xs text-[#b23b2b]">{assignment.lastError}</p>
                  ) : null}
                  <div className="mt-4 flex items-center justify-between">
                    <Link
                      href={`/output?assignmentId=${assignment._id}`}
                      className="text-xs font-semibold text-[#1c1c1c]"
                    >
                      View output
                    </Link>
                    <div className="flex items-center gap-2">
                      <Link
                        href="/create"
                        className="rounded-full border border-black/10 bg-white/90 px-3 py-1 text-[11px] font-semibold text-black/60"
                      >
                        Duplicate
                      </Link>
                      <button
                        className="rounded-full border border-[#b23b2b]/40 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#b23b2b]"
                        onClick={() => handleDelete(assignment._id)}
                        disabled={deletingId === assignment._id}
                      >
                        {deletingId === assignment._id ? "Removing..." : "Remove"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </AppShell>
  );
}

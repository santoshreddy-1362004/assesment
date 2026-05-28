"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";

type LibraryItem = {
  id: string;
  title: string;
  category: string;
  updatedAt: string;
};

const libraryItems: LibraryItem[] = [
  { id: "lib-1", title: "Grade 10 Physics - Motion MCQs", category: "Question Bank", updatedAt: "2 days ago" },
  { id: "lib-2", title: "CBSE Rubric: Long Answer", category: "Rubrics", updatedAt: "1 week ago" },
  { id: "lib-3", title: "Periodic Table Diagram Pack", category: "Visuals", updatedAt: "3 days ago" },
  { id: "lib-4", title: "Chemistry Practical Checklist", category: "Templates", updatedAt: "5 days ago" },
  { id: "lib-5", title: "Grade 9 English Comprehension", category: "Passages", updatedAt: "2 weeks ago" },
];

const templateCards = [
  { id: "tmp-1", title: "Question Paper Template", subtitle: "CBSE 2024 format" },
  { id: "tmp-2", title: "Weekly Assessment Pack", subtitle: "Auto-split by difficulty" },
  { id: "tmp-3", title: "Lab Evaluation Sheet", subtitle: "Printable rubric" },
];

export default function LibraryPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return libraryItems.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <AppShell activeNav="library" breadcrumb="My Library">
      <section className="space-y-6 fade-up">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl">My Library</h1>
            <p className="mt-2 text-sm text-black/50">Curate reusable questions, rubrics, and templates.</p>
          </div>
          <input
            className="input w-full max-w-xs"
            placeholder="Search library"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {templateCards.map((card) => (
            <div key={card.id} className="glass-panel px-5 py-4">
              <p className="text-xs text-black/50">Template</p>
              <h3 className="mt-2 text-sm font-semibold">{card.title}</h3>
              <p className="mt-1 text-xs text-black/50">{card.subtitle}</p>
              <button className="button-secondary mt-4">Open template</button>
            </div>
          ))}
        </div>

        <div className="glass-panel px-6 py-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg">Recent resources</h2>
            <span className="text-xs text-black/50">{filtered.length} items</span>
          </div>
          <div className="mt-4 space-y-3">
            {filtered.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white/80 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-black/50">{item.category}</p>
                </div>
                <div className="text-xs text-black/50">Updated {item.updatedAt}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}

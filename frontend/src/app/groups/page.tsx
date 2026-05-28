"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";

type GroupItem = {
  id: string;
  name: string;
  subject: string;
  students: number;
};

const seedGroups: GroupItem[] = [
  { id: "grp-1", name: "Grade 10 Science", subject: "Physics", students: 42 },
  { id: "grp-2", name: "Grade 9 English", subject: "Literature", students: 38 },
  { id: "grp-3", name: "Grade 8 Biology", subject: "Biology", students: 36 },
];

export default function GroupsPage() {
  const [groups, setGroups] = useState<GroupItem[]>(seedGroups);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [students, setStudents] = useState(25);

  const handleAdd = () => {
    if (!name.trim() || !subject.trim()) return;
    setGroups((prev) => [
      {
        id: `grp-${Date.now()}`,
        name: name.trim(),
        subject: subject.trim(),
        students,
      },
      ...prev,
    ]);
    setName("");
    setSubject("");
    setStudents(25);
  };

  return (
    <AppShell activeNav="groups" breadcrumb="My Groups">
      <section className="space-y-6 fade-up">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl">My Groups</h1>
            <p className="mt-2 text-sm text-black/50">Organize classes, sections, and cohorts for batch publishing.</p>
          </div>
          <div className="glass-panel px-4 py-3 text-xs text-black/60">
            {groups.length} active groups
          </div>
        </div>

        <div className="glass-panel px-6 py-5">
          <h2 className="font-display text-lg">Create a new group</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-black/60">Group name</label>
              <input className="input mt-2" value={name} onChange={(e) => setName(e.target.value)} placeholder="Grade 11 Chemistry" />
            </div>
            <div>
              <label className="text-xs font-semibold text-black/60">Subject focus</label>
              <input className="input mt-2" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Chemistry" />
            </div>
            <div>
              <label className="text-xs font-semibold text-black/60">Students</label>
              <input
                type="number"
                min={1}
                className="input mt-2"
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
              />
            </div>
          </div>
          <button className="button-primary mt-4" onClick={handleAdd}>
            Add Group
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.id} className="glass-panel px-5 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{group.name}</h3>
                  <p className="text-xs text-black/50">Subject: {group.subject}</p>
                </div>
                <span className="soft-pill">{group.students} students</span>
              </div>
              <div className="mt-3 flex items-center gap-3 text-xs text-black/50">
                <span>Last assignment: 2 days ago</span>
                <span>Next review: Friday</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

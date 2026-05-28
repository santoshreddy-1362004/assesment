"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [autoGrade, setAutoGrade] = useState(false);

  return (
    <AppShell activeNav="settings" breadcrumb="Settings">
      <section className="space-y-6 fade-up">
        <div>
          <h1 className="font-display text-2xl">Settings</h1>
          <p className="mt-2 text-sm text-black/50">Manage your profile, preferences, and integrations.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel px-6 py-5">
            <h2 className="font-display text-lg">Profile</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-black/60">Full name</label>
                <input className="input mt-2" defaultValue="John Doe" />
              </div>
              <div>
                <label className="text-xs font-semibold text-black/60">School</label>
                <input className="input mt-2" defaultValue="Delhi Public School" />
              </div>
              <div>
                <label className="text-xs font-semibold text-black/60">Role</label>
                <input className="input mt-2" defaultValue="Science Teacher" />
              </div>
              <div>
                <label className="text-xs font-semibold text-black/60">Time zone</label>
                <input className="input mt-2" defaultValue="Asia/Kolkata" />
              </div>
            </div>
            <button className="button-primary mt-4">Save changes</button>
          </div>

          <div className="glass-panel px-6 py-5">
            <h2 className="font-display text-lg">Preferences</h2>
            <div className="mt-4 space-y-4 text-sm">
              <label className="flex items-center justify-between rounded-2xl border border-black/10 bg-white/80 px-4 py-3">
                <span>Notifications for assignment status</span>
                <input
                  type="checkbox"
                  className="h-4 w-4"
                  checked={notifications}
                  onChange={(event) => setNotifications(event.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between rounded-2xl border border-black/10 bg-white/80 px-4 py-3">
                <span>Auto-grade multiple choice answers</span>
                <input
                  type="checkbox"
                  className="h-4 w-4"
                  checked={autoGrade}
                  onChange={(event) => setAutoGrade(event.target.checked)}
                />
              </label>
              <div className="rounded-2xl border border-black/10 bg-white/80 px-4 py-3">
                <p className="text-xs text-black/50">Default grading scale</p>
                <p className="mt-1 text-sm font-semibold">CBSE 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

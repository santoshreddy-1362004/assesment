import Link from "next/link";
import AppShell from "@/components/AppShell";

export default function HomePage() {
  return (
    <AppShell activeNav="home" breadcrumb="Home">
      <section className="space-y-8 fade-up">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-black/40">Teacher workspace</p>
              <h1 className="font-display text-3xl">
                Plan lessons, generate assessments, and publish faster.
              </h1>
              <p className="text-sm text-black/60">
                VedaAI keeps your question banks, rubrics, and AI generation in one focused studio.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/create" className="button-primary">
                Start a new assignment
              </Link>
              <Link href="/" className="button-secondary">
                Review assignments
              </Link>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="glass-panel px-4 py-4">
                <p className="text-xs text-black/50">Average turn-around</p>
                <p className="mt-1 font-display text-xl">12 min</p>
              </div>
              <div className="glass-panel px-4 py-4">
                <p className="text-xs text-black/50">Templates ready</p>
                <p className="mt-1 font-display text-xl">24</p>
              </div>
              <div className="glass-panel px-4 py-4">
                <p className="text-xs text-black/50">Active classes</p>
                <p className="mt-1 font-display text-xl">6</p>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="glass-panel relative overflow-hidden p-6">
              <div className="pointer-events-none absolute -top-24 right-[-10%] h-48 w-48 rounded-full bg-[radial-gradient(circle,_rgba(255,122,59,0.35)_0%,_rgba(255,122,59,0)_70%)] blur-2xl" />
              <div className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-44 w-44 rounded-full bg-[radial-gradient(circle,_rgba(47,111,107,0.3)_0%,_rgba(47,111,107,0)_70%)] blur-2xl" />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between text-xs text-black/50">
                  <span className="uppercase tracking-[0.3em]">Studio board</span>
                  <span className="rounded-full bg-white/70 px-3 py-1 text-[10px] font-semibold">Live</span>
                </div>
                <div className="grid gap-3">
                  <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                    <p className="text-xs text-black/50">Draft in progress</p>
                    <p className="mt-1 text-sm font-semibold">Grade 10 Physics: Electricity</p>
                  </div>
                  <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                    <p className="text-xs text-black/50">Upcoming</p>
                    <p className="mt-1 text-sm font-semibold">Mid-term papers (3 sections)</p>
                  </div>
                  <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                    <p className="text-xs text-black/50">AI focus</p>
                    <p className="mt-1 text-sm font-semibold">Balanced difficulty distribution</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="glass-panel px-5 py-4">
                <p className="text-xs text-black/50">Checklist</p>
                <div className="mt-3 space-y-2 text-xs text-black/60">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#2f6f6b]" />
                    Finalize rubric
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#ff7a3b]" />
                    Verify marks total
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#1c1c1c]" />
                    Schedule distribution
                  </div>
                </div>
              </div>
              <div className="glass-panel px-5 py-4">
                <p className="text-xs text-black/50">Today</p>
                <p className="mt-2 text-sm font-semibold">3 papers generated</p>
                <p className="mt-2 text-xs text-black/50">Average AI time: 2m 14s</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="glass-panel px-6 py-5">
            <p className="text-xs text-black/50">Next action</p>
            <p className="mt-2 text-sm font-semibold">Finalize Grade 10 Science paper</p>
            <p className="mt-2 text-xs text-black/50">Review and publish by tomorrow, 4:00 PM.</p>
          </div>
          <div className="glass-panel px-6 py-5">
            <p className="text-xs text-black/50">AI focus</p>
            <p className="mt-2 text-sm font-semibold">Balanced difficulty distribution</p>
            <p className="mt-2 text-xs text-black/50">Keep 40% easy, 35% moderate, 25% hard.</p>
          </div>
          <div className="glass-panel px-6 py-5">
            <p className="text-xs text-black/50">Library shortcut</p>
            <p className="mt-2 text-sm font-semibold">Browse CBSE-style templates</p>
            <p className="mt-2 text-xs text-black/50">Find reusable rubrics and marking schemes.</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

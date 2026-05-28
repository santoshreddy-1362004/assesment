import Link from "next/link";
import AppShell from "@/components/AppShell";

const tools = [
  {
    title: "Question Paper Generator",
    description: "Build multi-section assessments with balanced difficulty.",
    href: "/create",
  },
  {
    title: "Rubric Builder",
    description: "Create grading rubrics that map to learning outcomes.",
    href: "/library",
  },
  {
    title: "Answer Key Draft",
    description: "Draft keys and marking hints for long answers.",
    href: "/output",
  },
];

export default function ToolkitPage() {
  return (
    <AppShell activeNav="toolkit" breadcrumb="AI Teacher's Toolkit">
      <section className="space-y-6 fade-up">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl">AI Teacher&apos;s Toolkit</h1>
            <p className="mt-2 text-sm text-black/50">Launch AI-powered workflows and reusable templates.</p>
          </div>
          <Link href="/create" className="button-primary">
            Generate new paper
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {tools.map((tool) => (
            <div key={tool.title} className="glass-panel px-5 py-4">
              <h3 className="text-sm font-semibold">{tool.title}</h3>
              <p className="mt-2 text-xs text-black/50">{tool.description}</p>
              <Link href={tool.href} className="button-secondary mt-4 inline-flex">
                Open
              </Link>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel relative overflow-hidden p-6">
            <div className="pointer-events-none absolute -top-20 right-[-10%] h-40 w-40 rounded-full bg-[radial-gradient(circle,_rgba(255,122,59,0.35)_0%,_rgba(255,122,59,0)_70%)] blur-2xl" />
            <div className="pointer-events-none absolute bottom-[-25%] left-[-10%] h-36 w-36 rounded-full bg-[radial-gradient(circle,_rgba(47,111,107,0.3)_0%,_rgba(47,111,107,0)_70%)] blur-2xl" />
            <div className="relative space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/40">Generator preview</p>
              <div className="space-y-3">
                <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                  <p className="text-xs text-black/50">Question set</p>
                  <p className="mt-1 text-sm font-semibold">32 questions · 3 sections</p>
                </div>
                <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
                  <p className="text-xs text-black/50">Difficulty mix</p>
                  <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] text-black/60">
                    <span className="rounded-full bg-[#dff3e6] px-2 py-1 text-center">40% easy</span>
                    <span className="rounded-full bg-[#fff2d6] px-2 py-1 text-center">35% mod</span>
                    <span className="rounded-full bg-[#ffe0dd] px-2 py-1 text-center">25% hard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="glass-panel px-5 py-4">
              <p className="text-xs text-black/50">Toolkit queue</p>
              <div className="mt-3 space-y-2 text-xs text-black/60">
                <div className="flex items-center justify-between">
                  <span>Answer key draft</span>
                  <span>2 mins</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Rubric builder</span>
                  <span>5 mins</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Paper formatting</span>
                  <span>Pending</span>
                </div>
              </div>
            </div>
            <div className="glass-panel px-5 py-4">
              <p className="text-xs text-black/50">Saved presets</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="soft-pill">CBSE 2024</span>
                <span className="soft-pill">Term 2</span>
                <span className="soft-pill">Lab practice</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

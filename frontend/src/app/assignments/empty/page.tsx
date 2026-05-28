import Link from "next/link";
import AppShell from "@/components/AppShell";

const EmptyIllustration = () => (
  <div className="relative h-48 w-72">
    <div className="absolute left-8 top-6 h-28 w-40 rounded-3xl border border-white/80 bg-white/80 shadow-[0_18px_35px_rgba(0,0,0,0.08)]" />
    <div className="absolute right-4 top-4 h-24 w-24 rounded-3xl border border-white/70 bg-white/70 shadow-[0_18px_30px_rgba(0,0,0,0.08)]" />
    <div className="absolute right-10 top-10 h-16 w-16 rounded-full border-8 border-[#ffd3bd]" />
    <div className="absolute left-6 bottom-8 h-10 w-24 rounded-full bg-[#2f6f6b]/20" />
    <div className="absolute left-10 bottom-12 h-2 w-28 rounded-full bg-black/10" />
    <div className="absolute left-10 bottom-6 h-2 w-20 rounded-full bg-black/10" />
    <div className="absolute right-1 top-20 h-12 w-12 rotate-12 rounded-xl bg-[#ff7a3b]/30" />
    <div className="absolute left-2 top-10 h-10 w-10 rounded-full bg-white/80 shadow-sm" />
    <div className="absolute left-5 top-13 h-4 w-4 rounded-full bg-[#ff7a3b]" />
  </div>
);

export default function EmptyAssignmentsPage() {
  return (
    <AppShell activeNav="assignments" breadcrumb="Assignments">
      <section className="flex min-h-[520px] items-center justify-center fade-up">
        <div className="flex w-full max-w-3xl flex-col items-center gap-6 rounded-3xl border border-white/70 bg-white/70 px-8 py-12 text-center shadow-[0_20px_45px_rgba(0,0,0,0.1)]">
          <EmptyIllustration />
          <div>
            <h1 className="font-display text-2xl">No assignments yet</h1>
            <p className="mt-3 text-sm text-black/50">
              Create your first assignment to start collecting and grading student submissions. You can set up rubrics,
              define marking criteria, and let AI assist with grading.
            </p>
          </div>
          <Link href="/create" className="button-primary flex items-center gap-2">
            <span className="text-lg">+</span>
            Create Your First Assignment
          </Link>
        </div>
      </section>
    </AppShell>
  );
}

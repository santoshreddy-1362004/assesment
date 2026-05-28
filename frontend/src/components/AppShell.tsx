"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { listAssignments } from "@/lib/api";

const navItems = [
  { key: "home", label: "Home", href: "/home" },
  { key: "groups", label: "My Groups", href: "/groups" },
  { key: "assignments", label: "Assignments", href: "/" },
  { key: "toolkit", label: "AI Teacher's Toolkit", href: "/toolkit" },
  { key: "library", label: "My Library", href: "/library", badge: "32" },
];

const mobileNavItems = [
  { key: "home", label: "Home", href: "/home" },
  { key: "assignments", label: "Assignments", href: "/" },
  { key: "library", label: "Library", href: "/library" },
  { key: "toolkit", label: "AI Toolkit", href: "/toolkit" },
];

const iconClasses = "h-4 w-4";

const navIcon = (key: string) => {
  switch (key) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={iconClasses}>
          <path d="M3 11l9-7 9 7v8a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2v-8z" />
        </svg>
      );
    case "groups":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={iconClasses}>
          <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
          <path d="M17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
          <path d="M2 20a6 6 0 0 1 12 0" />
          <path d="M14 20a6 6 0 0 1 8 0" />
        </svg>
      );
    case "assignments":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={iconClasses}>
          <path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    case "toolkit":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={iconClasses}>
          <path d="M12 2l1.8 4.5L18 8l-4.2 1.5L12 14l-1.8-4.5L6 8l4.2-1.5L12 2z" />
          <path d="M5 16l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" />
        </svg>
      );
    case "library":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={iconClasses}>
          <path d="M4 5h12a4 4 0 0 1 4 4v10H8a4 4 0 0 0-4 4V5z" />
          <path d="M8 5v14" />
        </svg>
      );
    case "settings":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={iconClasses}>
          <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V22a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H2a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H8a1.7 1.7 0 0 0 1-1.5V2a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h.1a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V8c0 .7.4 1.3 1.1 1.5H22a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
        </svg>
      );
    default:
      return null;
  }
};

type AppShellProps = {
  children: ReactNode;
  activeNav: string;
  breadcrumb: string;
};

export default function AppShell({ children, activeNav, breadcrumb }: AppShellProps) {
  const router = useRouter();
  const [assignmentCount, setAssignmentCount] = useState<number | null>(null);
  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/");
  };

  useEffect(() => {
    let active = true;
    listAssignments()
      .then((list) => {
        if (!active) return;
        setAssignmentCount(list.length);
      })
      .catch(() => {
        /* ignore errors */
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden text-[color:var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.85)_0%,_rgba(246,241,232,0.7)_52%,_rgba(230,220,208,0.65)_100%)]" />
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(255,122,59,0.35)_0%,_rgba(255,122,59,0)_70%)] blur-3xl float-slow" />
      <div className="pointer-events-none absolute left-[-5%] top-[35%] h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(47,111,107,0.25)_0%,_rgba(47,111,107,0)_70%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-8%] right-[15%] h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(255,211,189,0.6)_0%,_rgba(255,211,189,0)_75%)] blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-[1400px] gap-6 px-4 py-6 lg:py-10">
        <aside className="hidden w-[270px] shrink-0 flex-col rounded-[30px] border border-white/80 bg-white/75 p-4 shadow-[0_25px_45px_rgba(25,20,18,0.12)] lg:flex">
          <div className="flex items-center gap-3 rounded-2xl bg-white/85 px-3 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1c1c1c] text-white">
              <span className="font-display text-lg">V</span>
            </div>
            <div>
              <p className="font-display text-lg">VedaAI</p>
              <p className="text-[11px] text-black/50">Assessment studio</p>
            </div>
          </div>

          <Link
            href="/create"
            className="mt-4 flex items-center justify-center gap-2 rounded-full border-2 border-[#ff7a3b] bg-[#1c1c1c] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.2)]"
          >
            <span className="text-lg">+</span>
            Create Assignment
          </Link>

          <nav className="mt-6 space-y-2">
            {navItems.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition ${
                    isActive ? "bg-white/90 text-black shadow-sm" : "text-black/60 hover:bg-white/60"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {navIcon(item.key)}
                    {item.label}
                  </span>
                  {item.key === "assignments" && assignmentCount !== null ? (
                    <span className="rounded-full bg-[#ff7a3b] px-2 py-0.5 text-[10px] font-semibold text-white">
                      {assignmentCount}
                    </span>
                  ) : item.badge ? (
                    <span className="rounded-full bg-[#ff7a3b] px-2 py-0.5 text-[10px] font-semibold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto space-y-4">
            <Link
              href="/settings"
              className={`flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium transition ${
                activeNav === "settings" ? "bg-white/90 text-black" : "text-black/60 hover:bg-white/60"
              }`}
            >
              {navIcon("settings")}
              Settings
            </Link>
            <div className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm">
              <p className="text-xs font-semibold text-black/60">Delhi Public School</p>
              <p className="text-[11px] text-black/40">Bokaro Steel City</p>
            </div>
          </div>
        </aside>

        <div className="flex-1 space-y-6">
          <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white/80"
                onClick={handleBack}
                aria-label="Go back"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-black/40">Workspace</p>
                <p className="font-display text-lg">{breadcrumb}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white/80">
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#ff6b4a]" />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 6 3 8H3c0-2 3-1 3-8" />
                </svg>
              </button>
              <div className="flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 text-xs">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1c1c1c] text-white shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                    <path d="M12 12a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 12 12z" />
                    <path d="M5 20a7 7 0 0 1 14 0" />
                  </svg>
                </div>
                <span className="font-semibold">John Doe</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3 w-3">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>
          </header>

          {children}
        </div>
      </div>

      <div className="mobile-nav fixed bottom-4 left-1/2 z-30 flex w-[92%] -translate-x-1/2 items-center justify-between rounded-full bg-[#1c1c1c] px-6 py-3 text-white shadow-lg lg:hidden">
        {mobileNavItems.map((item) => {
          const isActive = activeNav === item.key;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex flex-col items-center gap-1 text-[11px] ${isActive ? "text-white" : "text-white/50"}`}
            >
              {navIcon(item.key)}
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Squares from "@/components/Squares";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "/#events", label: "Events" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function AchievementsPage() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
    setDark(true);
  }, []);

  const toggleTheme = () => {};

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <header className="fixed top-3 inset-x-0 z-50">
        <div className="relative w-full">
          <nav className="relative mx-auto w-[min(1100px,95%)] backdrop-blur-xl bg-transparent border border-white/40 dark:border-white/10 rounded-full shadow-md px-4 sm:px-6 py-2 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/assets/club.png" alt="CS Club Logo" width={40} height={40} className="rounded-full object-contain" />
            </Link>

            <div className="absolute left-1/2 -translate-x-1/2 inset-y-0 hidden md:flex items-center">
              <ul className="flex items-center gap-10">
                {NAV_LINKS.map((l) => (
                  <li key={l.label} className="text-center">
                    <Link href={l.href} className={`text-base md:text-lg font-semibold transition-colors ${l.href === "/achievements" ? "text-[var(--cs-cyan)]" : "text-foreground/80 hover:text-[var(--cs-cyan)]"}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Image src="/assets/col.png" alt="IIITDMK Logo" width={40} height={40} className="rounded-full object-contain" />
          </nav>
          <button aria-label="Theme locked to dark" className="pointer-events-none opacity-60 absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/40 backdrop-blur w-11 h-11 md:w-12 md:h-12 flex items-center justify-center">
            {dark ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M20 12h-2M6 12H4M17.657 17.657l-1.414-1.414M7.757 7.757L6.343 6.343m12.728 0l-1.414 1.414M7.757 16.243l-1.414 1.414" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main className="pt-32 pb-16 min-h-screen relative">
        {/* Animated grid background */}
        <div className="absolute inset-0 z-0">
          <Squares
            speed={0.5}
            squareSize={40}
            direction="diagonal"
            borderColor={dark ? "#ffffff22" : "#0f172a33"}
            hoverFillColor={dark ? "#ffffff18" : "#11182714"}
          />
        </div>

        <div className="mx-auto w-[min(1100px,95%)] relative z-10">
          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">Club Achievements</h1>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">Highlights from 2024– and beyond</p>
          </div>

          {/* Bento summary */}
          <section className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 card-surface backdrop-blur text-center transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl">
                <h3 className="text-4xl font-extrabold text-[var(--cs-cyan)]">20+</h3>
                <p className="mt-2 text-foreground/80">Competitions Conducted</p>
              </div>
              <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 card-surface backdrop-blur text-center transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl">
                <h3 className="text-4xl font-extrabold text-[var(--cs-cyan)]">30+</h3>
                <p className="mt-2 text-foreground/80">Sessions Conducted</p>
              </div>
              <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 card-surface backdrop-blur text-center transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl">
                <h3 className="text-4xl font-extrabold text-[var(--cs-cyan)]">1000+</h3>
                <p className="mt-2 text-foreground/80">Participants Engaged</p>
              </div>
            </div>
          </section>

          {/* About the Club */}
          <section className="mb-12">
            <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl">
              <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-4">About the Club</h2>
              <p className="text-foreground/80 leading-7">
                CS Club IIITDMK is the official computing club of IIITDM Kancheepuram. With 30+ active leads and coordinators,
                the club serves the entire student community. We promote a self-learning ecosystem through technical sessions,
                contests, industry talks, and hands-on workshops aimed at preparing students for real-world computing challenges.
              </p>
            </div>
          </section>

          {/* Events Conducted */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-6 text-center">Events Conducted</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "CP Contest for Second Years", date: "22-Aug-2024", participants: "50+", desc: "A beginner-friendly programming contest focused on improving problem-solving skills among second-year students." },
                { title: "Intro to AI Session", date: "18-Oct-2024", participants: "40+", desc: "An introductory session on the fundamentals and applications of artificial intelligence." },
                { title: "Mock ICPC Contest", date: "28-Oct-2024", participants: "150+", desc: "Simulated ICPC-style contest organized to train students under real-time constraints." },
                { title: "Session for First Years on Competitive Programming", date: "3-Feb-2025", participants: "100+", desc: "An orientation session introducing first-year students to the world of CP." },
                { title: "First Year Exclusive CP Contest", date: "4-Feb-2025", participants: "120+", desc: "A contest tailored for first-years to apply what they learned and experience competitive programming firsthand." },
              ].map((e) => (
                <div key={e.title} className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur overflow-hidden transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl">
                  <div className="h-40 bg-section-2 flex items-center justify-center text-foreground/50">image placeholder</div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[var(--cs-cyan)]">{e.title}</h3>
                    <p className="text-sm text-foreground/70 mt-1">{e.date} • Participants: {e.participants}</p>
                    <p className="text-foreground/80 mt-3 leading-6">{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Member Achievements */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-6 text-center">CS Club Member Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: "Avinaash A", role: "Head Core 2025-", details: ["SEP Intern @ JP Morgan Chase", "JP Morgan Code for Good", "Knight @ Leetcode — 3★ @ CodeChef", "Graduating batch 2026" ] },
                { name: "Mohammed Shoaib", role: "Core,CP wing 2024-", details: ["SDE Intern @ Switch iT", "Graduating batch 2026"] },
                { name: "Nivedh Biju", role: "Tech Lead 2025-", details: ["Research Intern @ TCS", "Graduating batch 2026"] },
                { name: "Rishit Rastogi", role: "Core,AI wing 2024-", details: ["Data Science Intern @ M2P Fintech", "Graduating batch 2026"] },
                { name: "Dhanya Venkatesh", role: "Core,CP wing 2025-", details: ["DESIS Ascend Fellow ‘24 @ D. E. Shaw", "Hackathon Winner – 1st Place", "Mentee @ Codess.Cafe", "Specialist (1450+) @ Codeforces", "Graduating batch 2027"] },
                { name: "Anvita Prasad", role: "Joint Core,CP wing 2024-", details: ["C4GT’25 @ SugarLabs", "GHC Scholar ’24 — SheFi Scholar", "Graduating batch 2027"] },
              ].map((m) => (
                <div key={m.name} className="rounded-2xl p-6 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-20 rounded-2xl overflow-hidden bg-section-2 flex items-center justify-center text-foreground/50">img</div>
                    <div>
                      <h3 className="text-xl font-bold text-[var(--cs-cyan)]">{m.name}</h3>
                      <p className="text-sm text-foreground/70">{m.role}</p>
                      <ul className="mt-2 list-disc list-inside text-foreground/80 space-y-1">
                        {m.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Looking Ahead */}
          <section>
            <div className="rounded-2xl p-6 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl">
              <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-4">Looking Ahead</h2>
              <p className="text-foreground/80 leading-7">
                We continue to grow as a community of passionate learners and problem solvers. Upcoming plans include advanced workshops,
                inter-club collaborations, alumni sessions, and open-source initiatives.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

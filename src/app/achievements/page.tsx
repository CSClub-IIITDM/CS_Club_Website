"use client";

import Image from "next/image";
import Link from "next/link";
import Squares from "@/components/Squares";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "/#events", label: "Events" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function AchievementsPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [overlayShown, setOverlayShown] = useState(false);
  const [expandedMemberIndex, setExpandedMemberIndex] = useState<number | null>(null);

  // Lock scroll and close on Escape when a card is expanded
  useEffect(() => {
    if (expandedIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setOverlayShown(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeOverlay();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      setOverlayShown(false);
    };
  }, [expandedIndex]);

  const closeOverlay = () => {
    // play closing animation then unmount
    setOverlayShown(false);
    setTimeout(() => setExpandedIndex(null), 280);
  };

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
        </div>
      </header>

      <main className="pt-32 pb-16 min-h-screen relative">
        {/* Animated grid background */}
        <div className="absolute inset-0 z-0">
          <Squares
            speed={0.5}
            squareSize={40}
            direction="diagonal"
            borderColor="#ffffff22"
            hoverFillColor="#ffffff18"
          />
        </div>

        <div className="mx-auto w-[min(1100px,95%)] relative z-10">
          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">Club Achievements</h1>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">Highlights from 2024– and beyond</p>
          </div>

          {/* Stats - styled like reference image, content unchanged */}
          <section className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">By the Numbers</h2>
              <p className="text-foreground/70 mt-2">A snapshot of what we've achieved together.</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              {(
                [
                  { title: "Competitions Conducted", value: "20+", bg: "#00BFFF", text: "#FFFFFF" },
                  { title: "Sessions Conducted", value: "30+", bg: "#FFD700", text: "#000000" },
                  { title: "Participants Engaged", value: "1000+", bg: "#00BFFF", text: "#FFFFFF" },
                ] as { title: string; value: string; bg: string; text: string }[]
              ).map((card) => {
                const isLightText = card.text.toLowerCase() === "#ffffff";
                const numberShadow = isLightText
                  ? "0 0 16px rgba(255,255,255,0.35)"
                  : "0 0 16px rgba(0,0,0,0.25)";
                return (
                  <div
                    key={card.title}
                    className="w-full sm:w-[340px] md:w-[360px] lg:w-[360px] h-[120px] rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center transform transition-transform duration-200 hover:scale-105 hover:shadow-xl"
                    style={{ backgroundColor: card.bg, color: card.text }}
                  >
                    <div
                      className="font-extrabold text-3xl sm:text-4xl md:text-5xl leading-none"
                      style={{ color: card.text, textShadow: numberShadow }}
                    >
                      {card.value}
                    </div>
                    <div className="mt-3 text-xs sm:text-sm md:text-base font-semibold opacity-90 uppercase tracking-wide" style={{ color: card.text }}>
                      {card.title}
                    </div>
                  </div>
                );
              })}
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
              ].map((e, idx) => (
                <div
                  key={e.title}
                  className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur overflow-hidden transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl cursor-pointer"
                  onClick={() => setExpandedIndex(idx)}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") setExpandedIndex(idx);
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div className="h-40 bg-section-2 flex items-center justify-center text-foreground/50">image placeholder</div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[var(--cs-cyan)]">{e.title}</h3>
                    <p className="text-sm text-foreground/70 mt-1">{e.date} • Participants: {e.participants}</p>
                    <p className="text-foreground/80 mt-3 leading-6">{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Centered overlay for expanded card with blurred background */}
            {expandedIndex !== null && (() => {
              const e = [
                { title: "CP Contest for Second Years", date: "22-Aug-2024", participants: "50+", desc: "A beginner-friendly programming contest focused on improving problem-solving skills among second-year students." },
                { title: "Intro to AI Session", date: "18-Oct-2024", participants: "40+", desc: "An introductory session on the fundamentals and applications of artificial intelligence." },
                { title: "Mock ICPC Contest", date: "28-Oct-2024", participants: "150+", desc: "Simulated ICPC-style contest organized to train students under real-time constraints." },
                { title: "Session for First Years on Competitive Programming", date: "3-Feb-2025", participants: "100+", desc: "An orientation session introducing first-year students to the world of CP." },
                { title: "First Year Exclusive CP Contest", date: "4-Feb-2025", participants: "120+", desc: "A contest tailored for first-years to apply what they learned and experience competitive programming firsthand." },
              ][expandedIndex];
              return (
                <div
                  className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-md flex items-center justify-center p-4 transition-opacity duration-300 ease-out ${overlayShown ? "opacity-100" : "opacity-0"}`}
                  onClick={closeOverlay}
                  aria-modal="true"
                  role="dialog"
                >
                  <div
                    className={`relative max-w-4xl w-full rounded-2xl border border-white/10 bg-[rgba(17,24,39,0.95)] shadow-2xl overflow-hidden cursor-pointer transform transition-all duration-300 ease-out ${overlayShown ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                  onClick={closeOverlay}
                  >
                    <button
                      aria-label="Close"
                      onClick={closeOverlay}
                      className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white"
                    >
                      ×
                    </button>
                    <div className="h-64 sm:h-80 bg-section-2 flex items-center justify-center text-foreground/50">larger image</div>
                    <div className={`p-6 sm:p-8 transition-opacity duration-300 ease-out ${overlayShown ? 'opacity-100' : 'opacity-0'}`}>
                      <h3 className="text-2xl font-bold text-[var(--cs-cyan)]">{e.title}</h3>
                      <p className="text-sm text-foreground/70 mt-1">{e.date} • Participants: {e.participants}</p>
                      <p className="text-foreground/80 mt-3 leading-6">{e.desc}</p>

                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-white mb-2">Overview</h4>
                        <p className="text-foreground/80">
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                          interdum, leo id cursus luctus, neque quam tincidunt tortor, sed
                          fermentum justo augue in mauris.
                        </p>
                        <h4 className="text-lg font-semibold text-white mt-6 mb-2">Highlights</h4>
                        <p className="text-foreground/80">
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
                          volutpat, arcu in faucibus facilisis, elit purus rutrum nunc, non
                          dapibus justo risus sed massa.
                        </p>
                        <h4 className="text-lg font-semibold text-white mt-6 mb-2">What Participants Learned</h4>
                        <p className="text-foreground/80">
                          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                          eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </section>

          {/* Member Achievements */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-6 text-center">CS Club Member Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: "Avinaash A", role: "Head Core 2025-2026", details: ["SEP Intern @ JP Morgan Chase", "JP Morgan Code for Good", "Knight @ Leetcode — 3★ @ CodeChef", "Graduating batch 2026" ] },
                { name: "Mohammed Shoaib", role: "Core,CP wing 2024-2025", details: ["SDE Intern @ Switch iT", "Graduating batch 2026"] },
                { name: "Nivedh Biju", role: "Tech Lead 2025-2026", details: ["Research Intern @ TCS", "Graduating batch 2026"] },
                { name: "Rishit Rastogi", role: "Core,AI wing 2024-2025", details: ["Data Science Intern @ M2P Fintech", "Graduating batch 2026"] },
                { name: "Dhanya Venkatesh", role: "Core,CP wing 2025-2026", details: ["DESIS Ascend Fellow ‘24 @ D. E. Shaw", "Hackathon Winner – 1st Place", "Mentee @ Codess.Cafe", "Specialist (1450+) @ Codeforces", "Graduating batch 2027"] },
                { name: "Anvita Prasad", role: "Joint Core,CP wing 2024-2025", details: ["C4GT’25 @ SugarLabs", "GHC Scholar ’24 — SheFi Scholar", "Graduating batch 2027"] },
              ].map((m, idx) => {
                const isOpen = expandedMemberIndex === idx;
                const graduating = m.details.find((d) => d.toLowerCase().includes("graduating batch"));
                return (
                  <div
                    key={m.name}
                    className={`rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all duration-300 cursor-pointer px-6 md:px-8 ${
                      isOpen ? "py-6 md:py-8" : "py-4 md:py-6"
                    } ${
                      isOpen ? "shadow-2xl ring-1 ring-[var(--cs-cyan)]" : "hover:scale-[1.01] hover:shadow-xl"
                    }`}
                    onClick={() => setExpandedMemberIndex(isOpen ? null : idx)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setExpandedMemberIndex(isOpen ? null : idx);
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-24 sm:w-20 sm:h-28 md:w-24 md:h-32 rounded-2xl overflow-hidden bg-section-2 flex items-center justify-center text-foreground/50 flex-shrink-0">img</div>
                      <div className="flex-1">
                        <h3 className="text-lg md:text-xl font-bold text-[var(--cs-cyan)] leading-tight">{m.name}</h3>
                        <p className="text-sm text-foreground/70 leading-snug">
                          {m.role}
                          {graduating ? <span> • {graduating}</span> : null}
                        </p>

                        {/* Collapsible achievements and adaptive space below the header */}
                        <div
                          className={`overflow-hidden transition-[max-height,opacity,margin] duration-300 ease-out ${
                            isOpen ? "max-h-[500px] opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
                          }`}
                        >
                          <ul className="list-disc list-inside text-foreground/80 space-y-1">
                            {m.details.map((d) => (
                              <li key={d}>{d}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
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

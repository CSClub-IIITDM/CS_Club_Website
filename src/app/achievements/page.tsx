"use client";

import Image from "next/image";
import Link from "next/link";
import Squares from "@/components/Squares";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";

export default function AchievementsPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [overlayShown, setOverlayShown] = useState(false);
  const [expandedMemberIndex, setExpandedMemberIndex] = useState<number | null>(null);

  // Lock scroll, hide navbar, and handle keyboard events when a card is expanded
  useEffect(() => {
    if (expandedIndex === null) return;
    
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add('modal-open');
    
    setOverlayShown(true);
    
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeOverlay();
    };
    
    document.addEventListener("keydown", onKeyDown);
    
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.classList.remove('modal-open');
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
          

          {/* Stats - styled like reference image, content unchanged */}
          <section className=" pt-10 min-h-screen">
            <div className="text-center">
              <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">Club Achievements</h1>
            </div>
            <div className="text-center pt-10 mb-8">
              <h2 className="pt-5 text-3xl md:text-4xl font-extrabold text-white">By the Numbers</h2>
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
                    className="w-full sm:w-[260px] md:w-[300px] lg:w-[300px] h-[180px] rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center transform transition-transform duration-200 hover:scale-105 hover:shadow-xl"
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

          {/* Events Conducted */}
          <section className="mb-12 mt-[-15vh]">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-6 text-center">Events Conducted</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-auto w-[min(100vw,95%)] justify-items-center items-center">
              {[
                { 
                  title: "Data Science Workshop", 
                  date: "13-Aug-2025", 
                  by: "EdITH Wing", 
                  image: "/assets/events/DS_stage_1.jpg",
                  desc: "The CS Club hosted a Data Science Workshop exclusively for second-year students. The workshop's highlights included an introduction to data science, a roadmap for beginners, and practical tutorials on using the Jupyter notebook. The session also covered Python essentials for data analysis, with a focus on the popular libraries, NumPy and Pandas.",
                  overview: "The workshop served as a comprehensive introduction to data science, covering fundamental concepts and practical applications. It was structured to help students understand the data science workflow and its real-world implications.",
                  highlights: [
                    "Interactive Jupyter Notebook tutorials with live coding demonstrations",
                    "Step-by-step guide through the data analysis pipeline",
                    "Hands-on exercises with NumPy and Pandas libraries",
                    "Career roadmap and learning resources for aspiring data scientists"
                  ]
                },
                { 
                  title: "Exploratory Data Analysis", 
                  date: "20-Aug-2025", 
                  by: "AI wing",
                  image: "/assets/events/EDA_stage_1.jpg",
                  desc: "The AI Wing of the CS Club organized a 24-Hour Exploratory Data Analysis (EDA) Contest. The event was open to students from all years. The contest focused on exploring the NFHS-5 dataset through data cleaning, analysis, and visualization. Submissions were evaluated on creativity, clarity of insights, visualization quality, and code implementation.",
                  overview: "The EDA contest provided a platform for students to showcase their analytical skills by working with real-world demographic and health survey data. Participants were tasked with uncovering patterns and presenting actionable insights.",
                  highlights: [
                    "Real-world NFHS-5 dataset for practical learning",
                    "24-hour time frame to encourage in-depth analysis",
                    "Evaluation based on creativity, visualization quality, and code implementation",
                    "Open to all years to foster cross-batch collaboration"
                  ]
                },
                { 
                  title: "Back to College CP Contest", 
                  date: "11-Aug-2025", 
                  by: "CP wing",
                  image: "/assets/events/BTCPC_people_1.jpg",
                  desc: "The contest was an exclusive event for second-year students. The contest was held on the HackerRank platform and spanned a duration of 1.5 hours. It featured a set of 6 challenging problems with varying difficulty levels.",
                  overview: "The contest was structured to provide a balanced mix of problems, from basic to advanced, allowing participants to gauge their programming abilities and learn new concepts.",
                  highlights: [
                    "6 carefully curated problems with varying difficulty levels",
                    "1.5-hour time-constrained competition on HackerRank",
                    "Exclusive to second-year students to encourage participation",
                    "Real-time leaderboard for healthy competition"
                  ]
                },
                { 
                  title: "CP Solution Session", 
                  date: "21-Aug-2025", 
                  by: "CP wing",
                  image: "/assets/events/CPSS_stage_1.jpg",
                  desc: "The CP Contest Solutions + Surprise Challenges was a follow-up session to the exclusive second-year 'Back to College' CP Contest. It featured detailed problem solution discussions along with surprise live challenges.",
                  overview: "This session provided valuable learning opportunities by walking through optimal solutions and alternative approaches to the contest problems, helping students improve their problem-solving techniques.",
                  highlights: [
                    "Detailed walkthrough of contest problem solutions",
                    "Live coding demonstrations of optimal approaches",
                    "Surprise challenges to reinforce learning",
                    "Q&A session with experienced competitive programmers"
                  ]
                },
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
                  <div className="h-40 w-full relative overflow-hidden">
                    <Image 
                      src={e.image} 
                      alt={`${e.title} event`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[var(--cs-cyan)]">{e.title}</h3>
                    <p className="text-sm text-foreground/70 mt-1">{e.date}</p>
                    <p className="text-m text-foreground/70 mt-1">by {e.by}</p>
                    <p className="text-foreground/80 mt-3 leading-6">{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Centered overlay for expanded card with blurred background */}
            {expandedIndex !== null && (() => {
              const e = [
                { 
                  title: "Data Science Workshop", 
                  date: "13-Aug-2025", 
                  by: "EdITH Wing", 
                  image: "/assets/events/DS_people_1.jpg",
                  desc: "The CS Club hosted a Data Science Workshop exclusively for second-year students. The workshop's highlights included an introduction to data science, a roadmap for beginners, and practical tutorials on using the Jupyter notebook. The session also covered Python essentials for data analysis, with a focus on the popular libraries, NumPy and Pandas.",
                  overview: "The workshop served as a comprehensive introduction to data science, covering fundamental concepts and practical applications. It was structured to help students understand the data science workflow and its real-world implications.",
                  highlights: [
                    "Interactive Jupyter Notebook tutorials with live coding demonstrations",
                    "Step-by-step guide through the data analysis pipeline",
                    "Hands-on exercises with NumPy and Pandas libraries",
                    "Career roadmap and learning resources for aspiring data scientists"
                  ]
                },
                { 
                  title: "Exploratory Data Analysis", 
                  date: "20-Aug-2025", 
                  by: "AI wing",
                  image: "/assets/events/EDA_people_1.jpg",
                  desc: "The AI Wing of the CS Club organized a 24-Hour Exploratory Data Analysis (EDA) Contest. The event was open to students from all years. The contest focused on exploring the NFHS-5 dataset through data cleaning, analysis, and visualization. Submissions were evaluated on creativity, clarity of insights, visualization quality, and code implementation.",
                  overview: "The EDA contest provided a platform for students to showcase their analytical skills by working with real-world demographic and health survey data. Participants were tasked with uncovering patterns and presenting actionable insights.",
                  highlights: [
                    "Real-world NFHS-5 dataset for practical learning",
                    "24-hour time frame to encourage in-depth analysis",
                    "Evaluation based on creativity, visualization quality, and code implementation",
                    "Open to all years to foster cross-batch collaboration"
                  ]
                },
                { 
                  title: "Back to College CP Contest", 
                  date: "11-Aug-2025", 
                  by: "CP wing",
                  image: "/assets/events/BTCPC_stage_1.jpg",
                  desc: "The contest was an exclusive event for second-year students. The contest was held on the HackerRank platform and spanned a duration of 1.5 hours. It featured a set of 6 challenging problems with varying difficulty levels.",
                  overview: "The contest was structured to provide a balanced mix of problems, from basic to advanced, allowing participants to gauge their programming abilities and learn new concepts.",
                  highlights: [
                    "6 carefully curated problems with varying difficulty levels",
                    "1.5-hour time-constrained competition on HackerRank",
                    "Exclusive to second-year students to encourage participation",
                    "Real-time leaderboard for healthy competition"
                  ]
                },
                { 
                  title: "CP Solution Session", 
                  date: "21-Aug-2025", 
                  by: "CP wing",
                  image: "/assets/events/CPSS_stage_1.jpg",
                  desc: "The CP Contest Solutions + Surprise Challenges was a follow-up session to the exclusive second-year 'Back to College' CP Contest. It featured detailed problem solution discussions along with surprise live challenges.",
                  overview: "This session provided valuable learning opportunities by walking through optimal solutions and alternative approaches to the contest problems, helping students improve their problem-solving techniques.",
                  highlights: [
                    "Detailed walkthrough of contest problem solutions",
                    "Live coding demonstrations of optimal approaches",
                    "Surprise challenges to reinforce learning",
                    "Q&A session with experienced competitive programmers"
                  ]
                },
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
                    <div className="h-64 sm:h-80 w-full relative">
                      <Image 
                        src={e.image}
                        alt={`${e.title} event`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className={`p-6 sm:p-8 transition-opacity duration-300 ease-out ${overlayShown ? 'opacity-100' : 'opacity-0'}`}>
                      <h3 className="text-2xl font-bold text-[var(--cs-cyan)]">{e.title}</h3>
                      <p className="text-sm text-foreground/70 mt-1">{e.date}</p>
                      <p className="text-m text-foreground/70 mt-1">by {e.by}</p>
                      <p className="text-foreground/80 mt-3 leading-6">{e.desc}</p>

                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-white mb-2">Overview</h4>
                        <p className="text-foreground/80">
                          {e.overview}
                        </p>
                        <h4 className="text-lg font-semibold text-white mt-6 mb-2">Highlights</h4>
                        <ul className="list-disc list-inside space-y-2">
                          {e.highlights?.map((highlight: string, i: number) => (
                            <li key={i} className="text-foreground/80">{highlight}</li>
                          ))}
                        </ul>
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
                { name: "Avinaash A", role: "Head Core 2025-2026", image: "/assets/team/avinaash.jpg", details: ["SEP Intern @ JP Morgan Chase", "JP Morgan Code for Good", "Knight @ Leetcode — 3★ @ CodeChef", "Graduating batch 2026" ] },
                { name: "Mohammed Shoaib", role: "Core,CP wing 2024-2025", image: "/assets/team/mohmad.jpg", details: ["SDE Intern @ Switch iT", "Graduating batch 2026"] },
                { name: "Nivedh Biju", role: "Tech Lead 2025-2026", image: "/assets/team/nivedh.jpg", details: ["Research Intern @ TCS", "Graduating batch 2026"] },
                { name: "Rishit Rastogi", role: "Core,AI wing 2024-2025", image: "/assets/team/rishit.jpg", details: ["Data Science Intern @ M2P Fintech", "Graduating batch 2026"] },
                { name: "Dhanya Venkatesh", role: "Core,CP wing 2025-2026", image: "/assets/team/dhanya.jpg", details: ["DESIS Ascend Fellow '24 @ D. E. Shaw", "Hackathon Winner – 1st Place", "Mentee @ Codess.Cafe", "Specialist (1450+) @ Codeforces", "Graduating batch 2027"] },
                { name: "Anvita Prasad", role: "Joint Core,CP wing 2024-2025", image: "/assets/team/anvitha.jpg", details: ["C4GT'25 @ SugarLabs", "GHC Scholar '24 — SheFi Scholar", "Graduating batch 2027"] },
                { name: "Dheeraj Singh", role: "Head Core 2024-2025", image: "/assets/team/dheeraj.jpg", details: ["Ex Intern @ Congruent Solutions @ 4Climate", "SWE @ VISA", "Graduating batch 2025"] },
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
                      <div className="w-16 h-24 sm:w-20 sm:h-28 md:w-24 md:h-32 rounded-2xl overflow-hidden flex-shrink-0 relative">
                        <Image 
                          src={m.image} 
                          alt={m.name} 
                          fill 
                          className="object-cover"
                          sizes="(max-width: 640px) 4rem, (max-width: 768px) 5rem, 6rem"
                        />
                      </div>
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

          
        </div>
      </main>
      <Footer />
    </div>
  );
}

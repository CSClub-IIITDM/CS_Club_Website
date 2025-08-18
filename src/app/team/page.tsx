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
  { href: "/#achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function TeamPage() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
    setDark(true);
  }, []);

  const toggleTheme = () => {};

  const teamData = {
    leadership: [
      {
        name: "Dr. Masilamani",
        role: "Mentor",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Dr.+Masilamani",
        wing: "Mentor"
      },
      {
        name: "Avinaash",
        role: "Head Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Avinaash",
        wing: "Leadership"
      },
      {
        name: "Nivedh",
        role: "Technical Head",
        image: "https://placehold.co/400x500/FFF200/000000?text=Nivedh",
        wing: "Leadership"
      },
      {
        name: "Sharad Kumar",
        role: "Manager",
        image: "https://placehold.co/400x500/16a34a/FFFFFF?text=Sharad+Kumar",
        wing: "Management"
      }
    ],
    prit: [
      {
        name: "Krishna",
        role: "PRIT Core",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Krishna",
        wing: "PRIT"
      },
      {
        name: "Shishir",
        role: "PRIT Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Shishir",
        wing: "PRIT"
      },
      {
        name: "Joint Core 1",
        role: "PRIT Joint Core",
        image: "https://placehold.co/400x500/FFF200/000000?text=Joint+Core+1",
        wing: "PRIT"
      },
      {
        name: "Joint Core 2",
        role: "PRIT Joint Core",
        image: "https://placehold.co/400x500/16a34a/FFFFFF?text=Joint+Core+2",
        wing: "PRIT"
      },
      {
        name: "Joint Core 3",
        role: "PRIT Joint Core",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Joint+Core+3",
        wing: "PRIT"
      },
      {
        name: "Joint Core 4",
        role: "PRIT Joint Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Joint+Core+4",
        wing: "PRIT"
      }
    ],
    ai: [
      {
        name: "Shashank",
        role: "AI Core",
        image: "https://placehold.co/400x500/FFF200/000000?text=Shashank",
        wing: "AI"
      },
      {
        name: "Jatin",
        role: "AI Core",
        image: "https://placehold.co/400x500/16a34a/FFFFFF?text=Jatin",
        wing: "AI"
      },
      {
        name: "Joint Core 1",
        role: "AI Joint Core",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Joint+Core+1",
        wing: "AI"
      },
      {
        name: "Joint Core 2",
        role: "AI Joint Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Joint+Core+2",
        wing: "AI"
      },
      {
        name: "Joint Core 3",
        role: "AI Joint Core",
        image: "https://placehold.co/400x500/FFF200/000000?text=Joint+Core+3",
        wing: "AI"
      },
      {
        name: "Joint Core 4",
        role: "AI Joint Core",
        image: "https://placehold.co/400x500/16a34a/FFFFFF?text=Joint+Core+4",
        wing: "AI"
      }
    ],
    cp: [
      {
        name: "Dhanya",
        role: "CP Core",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Dhanya",
        wing: "CP"
      },
      {
        name: "Indra Kumar",
        role: "CP Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Indra+Kumar",
        wing: "CP"
      },
      {
        name: "Joint Core 1",
        role: "CP Joint Core",
        image: "https://placehold.co/400x500/FFF200/000000?text=Joint+Core+1",
        wing: "CP"
      },
      {
        name: "Joint Core 2",
        role: "CP Joint Core",
        image: "https://placehold.co/400x500/16a34a/FFFFFF?text=Joint+Core+2",
        wing: "CP"
      },
      {
        name: "Joint Core 3",
        role: "CP Joint Core",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Joint+Core+3",
        wing: "CP"
      },
      {
        name: "Joint Core 4",
        role: "CP Joint Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Joint+Core+4",
        wing: "CP"
      }
    ],
    edith: [
      {
        name: "Aayush",
        role: "EdITH Core",
        image: "https://placehold.co/400x500/FFF200/000000?text=Aayush",
        wing: "EdITH"
      },
      {
        name: "Subhashree",
        role: "EdITH Core",
        image: "https://placehold.co/400x500/16a34a/FFFFFF?text=Subhashree",
        wing: "EdITH"
      },
      {
        name: "Joint Core 1",
        role: "EdITH Joint Core",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Joint+Core+1",
        wing: "EdITH"
      },
      {
        name: "Joint Core 2",
        role: "EdITH Joint Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Joint+Core+2",
        wing: "EdITH"
      },
      {
        name: "Joint Core 3",
        role: "EdITH Joint Core",
        image: "https://placehold.co/400x500/FFF200/000000?text=Joint+Core+3",
        wing: "EdITH"
      },
      {
        name: "Joint Core 4",
        role: "EdITH Joint Core",
        image: "https://placehold.co/400x500/16a34a/FFFFFF?text=Joint+Core+4",
        wing: "EdITH"
      }
    ],
    networking: [
      {
        name: "Parth",
        role: "Networking Core",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Parth",
        wing: "Networking"
      },
      {
        name: "Tarun",
        role: "Networking Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Tarun",
        wing: "Networking"
      },
      {
        name: "Joint Core 1",
        role: "Networking Joint Core",
        image: "https://placehold.co/400x500/FFF200/000000?text=Joint+Core+1",
        wing: "Networking"
      },
      {
        name: "Joint Core 2",
        role: "Networking Joint Core",
        image: "https://placehold.co/400x500/16a34a/FFFFFF?text=Joint+Core+2",
        wing: "Networking"
      },
      {
        name: "Joint Core 3",
        role: "Networking Joint Core",
        image: "https://placehold.co/400x500/0047AB/FFFFFF?text=Joint+Core+3",
        wing: "Networking"
      },
      {
        name: "Joint Core 4",
        role: "Networking Joint Core",
        image: "https://placehold.co/400x500/00AEEF/FFFFFF?text=Joint+Core+4",
        wing: "Networking"
      }
    ]
  };

  const getWingColor = (wing: string) => {
    switch (wing) {
      case "PRIT": return "border-[var(--cs-blue)] bg-[var(--cs-blue)]/10";
      case "AI": return "border-[var(--cs-cyan)] bg-[var(--cs-cyan)]/10";
      case "CP": return "border-[var(--cs-yellow)] bg-[var(--cs-yellow)]/10";
      case "EdITH": return "border-[var(--cs-green)] bg-[var(--cs-green)]/10";
      case "Networking": return "border-purple-500 bg-purple-500/10";
      case "Leadership": return "border-orange-500 bg-orange-500/10";
      case "Management": return "border-red-500 bg-red-500/10";
      case "Mentor": return "border-gray-600 bg-gray-600/10";
      default: return "border-gray-400 bg-gray-400/10";
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <header className="fixed top-3 inset-x-0 z-50">
        <div className="relative w-full">
          <nav className="relative mx-auto w-[min(1100px,95%)] backdrop-blur-xl bg-transparent border border-white/40 dark:border-white/10 rounded-full shadow-md px-4 sm:px-6 py-2 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/assets/club.png"
                alt="CS Club Logo"
                width={40}
                height={40}
                className="rounded-full object-contain"
              />
            </Link>

            {/* Centered nav links */}
            <div className="absolute left-1/2 -translate-x-1/2 inset-y-0 hidden md:flex items-center">
              <ul className="flex items-center gap-10">
                {NAV_LINKS.map((l) => (
                  <li key={l.label} className="text-center">
                    <Link
                      href={l.href}
                      className={`nav-link text-base md:text-lg font-semibold transition-colors ${
                        l.href === "/team" 
                          ? "text-[var(--cs-cyan)]" 
                          : "text-foreground/80 hover:text-[var(--cs-cyan)]"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Image
              src="/assets/col.png"
              alt="IIITDMK Logo"
              width={40}
              height={40}
              className="rounded-full object-contain"
            />
          </nav>
          <button
            aria-label="Theme locked to dark"
            className="pointer-events-none opacity-60 absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/40 backdrop-blur w-11 h-11 md:w-12 md:h-12 flex items-center justify-center"
          >
            {dark ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-6 h-6 md:w-7 md:h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-6 h-6 md:w-7 md:h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M20 12h-2M6 12H4M17.657 17.657l-1.414-1.414M7.757 7.757L6.343 6.343m12.728 0l-1.414 1.414M7.757 16.243l-1.414 1.414" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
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
          {/* Gradient Title */}
          <div className="text-center mb-12">
            <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">
              Our Team
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Meet the passionate individuals driving innovation and excellence at CS Club
            </p>
          </div>

          {/* Mentor Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">Mentor</h2>
            <div className="flex justify-center">
              <div
                className="rounded-2xl p-8 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-72 h-96"
                style={{ borderColor: "#6b7280" }}
              >
                <div className="text-center h-full flex flex-col justify-center">
                  <div className="w-32 h-40 mx-auto mb-6 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg">
                    <Image 
                      src={teamData.leadership[0].image} 
                      alt={teamData.leadership[0].name} 
                      width={128} 
                      height={160} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--cs-blue)] mb-3">{teamData.leadership[0].name}</h3>
                  <p className="text-foreground/70 font-medium text-lg">{teamData.leadership[0].role}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Leadership Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">Leadership</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.leadership.slice(1, 3).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-64 h-80"
                  style={{ borderColor: "#f97316" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-24 h-32 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={96} 
                        height={128} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-xl font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-foreground/70 font-medium">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <div
                className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-64 h-80"
                style={{ borderColor: "#ef4444" }}
              >
                <div className="text-center h-full flex flex-col justify-center">
                  <div className="w-24 h-32 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                    <Image 
                      src={teamData.leadership[3].image} 
                      alt={teamData.leadership[3].name} 
                      width={96} 
                      height={128} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--cs-blue)] mb-2">{teamData.leadership[3].name}</h3>
                  <p className="text-foreground/70 font-medium">{teamData.leadership[3].role}</p>
                </div>
              </div>
            </div>
          </section>

          {/* PRIT Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">PRIT Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.prit.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#0047AB" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.prit.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-48 h-64"
                  style={{ borderColor: "#0047AB" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-16 h-24 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* AI Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">AI Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.ai.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#00AEEF" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.ai.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-48 h-64"
                  style={{ borderColor: "#00AEEF" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-16 h-24 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CP Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">CP Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.cp.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#FFF200" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.cp.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-48 h-64"
                  style={{ borderColor: "#FFF200" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-16 h-24 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EdITH Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">EdITH Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.edith.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#16a34a" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.edith.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-48 h-64"
                  style={{ borderColor: "#16a34a" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-16 h-24 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Networking Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">Networking Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.networking.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#a855f7" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                        />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.networking.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-48 h-64"
                  style={{ borderColor: "#a855f7" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-16 h-24 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Back to Home Button */}
          <div className="text-center">
            <Link 
              href="/" 
              className="btn btn-primary px-8 py-3 text-lg hover:scale-105 transition-transform"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

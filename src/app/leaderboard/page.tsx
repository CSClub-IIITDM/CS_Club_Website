"use client";

import Image from "next/image";
import Link from "next/link";
import Squares from "@/components/Squares";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "/#events", label: "Events" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function LeaderboardPage() {

  const leaderboardData = [
    {
      title: "Competitive Programming Rankings",
      items: [
        { name: "Aarav Patel", score: 2150, rank: 1 },
        { name: "Priya Sharma", score: 2080, rank: 2 },
        { name: "Rohan Mehta", score: 2010, rank: 3 },
        { name: "Diya Nair", score: 1950, rank: 4 },
        { name: "Karthik Rao", score: 1890, rank: 5 },
        { name: "Isha Verma", score: 1820, rank: 6 },
        { name: "Arjun Singh", score: 1750, rank: 7 },
        { name: "Zara Khan", score: 1680, rank: 8 },
      ]
    },
    {
      title: "Open Source Contributions",
      items: [
        { name: "Diya Nair", score: 1890, rank: 1 },
        { name: "Karthik Rao", score: 1820, rank: 2 },
        { name: "Isha Verma", score: 1750, rank: 3 },
        { name: "Aarav Patel", score: 1680, rank: 4 },
        { name: "Priya Sharma", score: 1610, rank: 5 },
        { name: "Rohan Mehta", score: 1540, rank: 6 },
        { name: "Arjun Singh", score: 1470, rank: 7 },
        { name: "Zara Khan", score: 1400, rank: 8 },
      ]
    },
    {
      title: "Most Recent Hackathon",
      items: [
        { name: "Rohan Mehta", score: 1950, rank: 1 },
        { name: "Priya Sharma", score: 1880, rank: 2 },
        { name: "Aarav Patel", score: 1810, rank: 3 },
        { name: "Diya Nair", score: 1740, rank: 4 },
        { name: "Karthik Rao", score: 1670, rank: 5 },
        { name: "Isha Verma", score: 1600, rank: 6 },
        { name: "Arjun Singh", score: 1530, rank: 7 },
        { name: "Zara Khan", score: 1460, rank: 8 },
      ]
    }
  ];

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
                        l.href === "/leaderboard" 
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
            borderColor="#ffffff22"
            hoverFillColor="#ffffff18"
          />
        </div>

        <div className="mx-auto w-[min(1100px,95%)] relative z-10">
          {/* Gradient Title */}
          <div className="text-center mb-12">
            <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">
              Leaderboards
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Track your progress and compete with fellow CS Club members across various domains
            </p>
          </div>

          {/* Leaderboard Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {leaderboardData.map((category, categoryIndex) => (
              <div
                key={category.title}
                className={`rounded-2xl p-6 border border-white/40 dark:border-white/10 backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] ${
                  category.title === "Most Recent Hackathon" ? "md:col-span-2" : ""
                }`}
              >
                <h2 className="text-2xl font-bold text-[var(--cs-cyan)] text-center mb-6">
                  {category.title}
                </h2>
                <div className="space-y-3">
                  {category.items.map((item, index) => (
                    <div
                      key={item.name}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 border transition-all duration-200 ${
                        index === 0
                          ? "border-[var(--cs-yellow)] bg-[var(--cs-yellow)]/10 dark:bg-[var(--cs-yellow)]/20"
                          : index === 1
                          ? "border-[#C0C0C0] bg-[#C0C0C0]/10 dark:bg-[#C0C0C0]/20"
                          : index === 2
                          ? "border-[#CD7F32] bg-[#CD7F32]/10 dark:bg-[#CD7F32]/20"
                          : "border-black/5 dark:border-white/10 bg-white/50 dark:bg-black/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                          index === 0
                            ? "bg-[var(--cs-yellow)] text-[var(--cs-blue)]"
                            : index === 1
                            ? "bg-[#C0C0C0] text-gray-800"
                            : index === 2
                            ? "bg-[#CD7F32] text-white"
                            : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                        }`}>
                          {item.rank}
                        </div>
                        <span className="font-semibold text-foreground/90">{item.name}</span>
                      </div>
                      <span className="text-[var(--cs-cyan)] font-bold text-lg">
                        {item.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Back to Home Button */}
          <div className="mt-12 text-center">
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



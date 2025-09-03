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

export default function PRITPage() {

  const sessionsData = [
    {
      title: "Machine Learning Workshop",
      date: "March 15, 2024",
      image: "/assets/team.jpeg",
      description: "Introduction to ML algorithms and practical implementation"
    },
    {
      title: "AI Research Symposium",
      date: "February 28, 2024",
      image: "/assets/team.jpeg",
      description: "Showcasing cutting-edge AI research from our members"
    },
    {
      title: "Data Science Bootcamp",
      date: "January 20, 2024",
      image: "/assets/team.jpeg",
      description: "Intensive 3-day bootcamp on data analysis and visualization"
    }
  ];

  const hackathonsData = [
    {
      title: "PRIT Innovation Challenge 2024",
      date: "April 10-12, 2024",
      image: "/assets/team.jpeg",
      description: "48-hour hackathon focused on sustainable technology solutions"
    },
    {
      title: "AI for Social Good",
      date: "December 15-17, 2023",
      image: "/assets/team.jpeg",
      description: "Hackathon addressing real-world social challenges with AI"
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
                src="/assets/CS_club_logo.svg"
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
                      className="nav-link text-base md:text-lg font-semibold text-foreground/80 hover:text-[var(--cs-cyan)] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Image
              src="/assets/IIITDM _logo.svg"
              alt="IIITDMK Logo"
              width={40}
              height={40}
              className="rounded-full object-contain"
            />
          </nav>
        </div>
      </header>

      {/* Hero Section - Full Screen with Square Background */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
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
        
        <div className="mx-auto w-[min(1100px,95%)] p-0 relative z-10 text-center">
          <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6">
            PRIT
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Projects, Research and Industrial talks
          </p>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mt-4">
            Driving innovation through cutting-edge research, collaborative projects, and industry connections
          </p>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 min-h-[90vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)] grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-6">About PRIT</h2>
            <p className="text-foreground/80 leading-7 mb-4">
              PRIT (Projects, Research and Innovation Initiatives) is the innovation powerhouse of CS Club, 
              where ideas transform into reality. We focus on cutting-edge research, collaborative projects, 
              and breakthrough initiatives that push the boundaries of technology.
            </p>
            <p className="text-foreground/80 leading-7 mb-4">
              Our wing brings together passionate researchers, innovative thinkers, and creative problem-solvers 
              to work on projects that have real-world impact. From AI and machine learning to sustainable 
              technology solutions, we're building the future, one project at a time.
            </p>
            <p className="text-foreground/80 leading-7">
              Join us in exploring the frontiers of computer science and engineering, where innovation meets 
              implementation and research drives progress.
            </p>
          </div>
          <div className="justify-self-end">
            <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 card-surface w-full max-w-md">
              <Image 
                src="/assets/team.jpeg" 
                alt="PRIT Team" 
                width={640} 
                height={400} 
                className="object-cover w-full h-80" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sessions Section */}
      <section className="py-20 min-h-[90vh] bg-section-1">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-10 text-center">Recent Sessions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sessionsData.map((session, index) => (
              <div
                key={session.title}
                className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ring-brand-hover overflow-hidden"
              >
                <div className="relative">
                  <Image 
                    src={session.image} 
                    alt={session.title} 
                    width={400} 
                    height={250} 
                    className="w-full h-48 object-cover" 
                  />
                  {/* <div className="absolute top-3 right-3 bg-[var(--cs-cyan)] text-white text-sm px-3 py-1 rounded-full font-semibold">
                    Session
                  </div> */}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[var(--cs-blue)] mb-2">{session.title}</h3>
                  <p className="text-foreground/70 text-sm mb-3">{session.date}</p>
                  <p className="text-foreground/80 leading-relaxed">{session.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hackathons Section */}
      <section className="py-20 min-h-[90vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-10 text-center">Hackathons & Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hackathonsData.map((hackathon, index) => (
              <div
                key={hackathon.title}
                className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ring-brand-yellow-hover overflow-hidden"
              >
                <div className="relative">
                  <Image 
                    src={hackathon.image} 
                    alt={hackathon.title} 
                    width={600} 
                    height={300} 
                    className="w-full h-56 object-cover" 
                  />
                  {/* <div className="absolute top-3 right-3 bg-[var(--cs-yellow)] text-black text-sm px-3 py-1 rounded-full font-semibold">
                    Hackathon
                  </div> */}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[var(--cs-blue)] mb-2">{hackathon.title}</h3>
                  <p className="text-foreground/70 text-sm mb-3">{hackathon.date}</p>
                  <p className="text-foreground/80 leading-relaxed">{hackathon.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back to Home Button */}
      {/* <section className="py-16 bg-section-1">
        <div className="mx-auto w-[min(1100px,95%)] text-center">
          <Link 
            href="/" 
            className="btn btn-primary px-8 py-3 text-lg hover:scale-105 transition-transform"
          >
            ← Back to Home
          </Link>
        </div>
      </section> */}
    </div>
  );
}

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

export default function EdITHPage() {

  const sessionsData = [
    {
      title: "Git & GitHub Mastery",
      date: "March 25, 2024",
      image: "/assets/team.jpeg",
      description: "Complete guide to version control, branching strategies, and collaborative development"
    },
    {
      title: "Docker & Containerization",
      date: "February 28, 2024",
      image: "/assets/team.jpeg",
      description: "Understanding containers, Docker basics, and deployment strategies"
    },
    {
      title: "Linux Command Line",
      date: "January 15, 2024",
      image: "/assets/team.jpeg",
      description: "Essential Linux commands, shell scripting, and system administration basics"
    }
  ];

  const hackathonsData = [
    {
      title: "DevOps Challenge 2024",
      date: "April 25-27, 2024",
      image: "/assets/team.jpeg",
      description: "48-hour hackathon focused on automation, CI/CD, and infrastructure as code"
    },
    {
      title: "Tool Integration Workshop",
      date: "December 10, 2023",
      image: "/assets/team.jpeg",
      description: "Hands-on session integrating various development tools and workflows"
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
            EdITH
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Workshops on software, hardware and tools
          </p>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mt-4">
            Empowering developers with essential tools, technologies, and practical skills for modern software development
          </p>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 min-h-[90vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)] grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-6">About EdITH</h2>
            <p className="text-foreground/80 leading-7 mb-4">
              EdITH (Education in Technology and Hardware) is the technical skills powerhouse of CS Club, 
              focusing on practical workshops and hands-on training in software development tools, 
              hardware integration, and modern development workflows.
            </p>
            <p className="text-foreground/80 leading-7 mb-4">
              We cover everything from version control and DevOps practices to hardware prototyping and 
              tool integration. Our workshops are designed to bridge the gap between theoretical knowledge 
              and practical application, ensuring students are industry-ready.
            </p>
            <p className="text-foreground/80 leading-7">
              Join us in mastering the tools and technologies that power modern software development, 
              from basic utilities to advanced automation and deployment strategies.
            </p>
          </div>
          <div className="justify-self-end">
            <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 card-surface w-full max-w-md">
              <Image 
                src="/assets/team.jpeg" 
                alt="EdITH Team" 
                width={640} 
                height={400} 
                className="object-cover w-full h-80" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      <section className="py-20 min-h-[90vh] bg-section-1">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-10 text-center">Recent Workshops</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sessionsData.map((workshop, index) => (
              <div
                key={workshop.title}
                className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ring-brand-hover overflow-hidden"
              >
                <div className="relative">
                  <Image 
                    src={workshop.image} 
                    alt={workshop.title} 
                    width={400} 
                    height={250} 
                    className="w-full h-48 object-cover" 
                  />
                  {/* <div className="absolute top-3 right-3 bg-[var(--cs-cyan)] text-white text-sm px-3 py-1 rounded-full font-semibold">
                    Workshop
                  </div> */}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[var(--cs-blue)] mb-2">{workshop.title}</h3>
                  <p className="text-foreground/70 text-sm mb-3">{workshop.date}</p>
                  <p className="text-foreground/80 leading-relaxed">{workshop.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 min-h-[90vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-10 text-center">Technical Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hackathonsData.map((challenge, index) => (
              <div
                key={challenge.title}
                className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ring-brand-yellow-hover overflow-hidden"
              >
                <div className="relative">
                  <Image 
                    src={challenge.image} 
                    alt={challenge.title} 
                    width={600} 
                    height={300} 
                    className="w-full h-56 object-cover" 
                  />
                  {/* <div className="absolute top-3 right-3 bg-[var(--cs-yellow)] text-black text-sm px-3 py-1 rounded-full font-semibold">
                    Challenge
                  </div> */}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[var(--cs-blue)] mb-2">{challenge.title}</h3>
                  <p className="text-foreground/70 text-sm mb-3">{challenge.date}</p>
                  <p className="text-foreground/80 leading-relaxed">{challenge.description}</p>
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

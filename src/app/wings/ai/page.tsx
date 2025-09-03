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

export default function AIPage() {

  const sessionsData = [
    {
      title: "Deep Learning Fundamentals",
      date: "March 20, 2024",
      image: "/assets/team.jpeg",
      description: "Introduction to neural networks, backpropagation, and modern DL architectures"
    },
    {
      title: "Computer Vision Workshop",
      date: "February 15, 2024",
      image: "/assets/team.jpeg",
      description: "Hands-on session on image processing, object detection, and CNN implementation"
    },
    {
      title: "NLP & Transformers",
      date: "January 25, 2024",
      image: "/assets/team.jpeg",
      description: "Understanding BERT, GPT, and transformer architectures for text processing"
    }
  ];

  const hackathonsData = [
    {
      title: "AI Innovation Challenge 2024",
      date: "April 15-17, 2024",
      image: "/assets/team.jpeg",
      description: "72-hour hackathon focused on AI solutions for healthcare and education"
    },
    {
      title: "ML Model Competition",
      date: "December 20-22, 2023",
      image: "/assets/team.jpeg",
      description: "Competition to build the most accurate machine learning models"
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
            AI
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Exploring ML/AI through projects and papers
          </p>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mt-4">
            Pioneering the future through machine learning, artificial intelligence, and cutting-edge research
          </p>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 min-h-[90vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)] grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-6">About AI Wing</h2>
            <p className="text-foreground/80 leading-7 mb-4">
              The AI Wing is at the forefront of artificial intelligence and machine learning research at CS Club. 
              We explore the latest developments in deep learning, computer vision, natural language processing, 
              and other AI domains through hands-on projects and research papers.
            </p>
            <p className="text-foreground/80 leading-7 mb-4">
              Our members work on cutting-edge AI projects, from developing neural networks to implementing 
              state-of-the-art algorithms. We focus on both theoretical understanding and practical applications, 
              ensuring our research has real-world impact.
            </p>
            <p className="text-foreground/80 leading-7">
              Join us in shaping the future of AI technology through innovative research, collaborative learning, 
              and breakthrough discoveries in machine intelligence.
            </p>
          </div>
          <div className="justify-self-end">
            <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 card-surface w-full max-w-md">
              <Image 
                src="/assets/team.jpeg" 
                alt="AI Team" 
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
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-10 text-center">AI Hackathons & Competitions</h2>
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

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

export default function NetworkingPage() {

  const designProjects = [
    {
      title: "CS Club Brand Identity",
      date: "March 2024",
      image: "/assets/team.jpeg",
      description: "Complete brand redesign including logo, color scheme, and visual guidelines"
    },
    {
      title: "Event Poster Collection",
      date: "February 2024",
      image: "/assets/team.jpeg",
      description: "Creative poster designs for workshops, hackathons, and club events"
    },
    {
      title: "Social Media Templates",
      date: "January 2024",
      image: "/assets/team.jpeg",
      description: "Reusable design templates for Instagram, LinkedIn, and Twitter posts"
    }
  ];

  const socialMediaData = [
    {
      title: "Instagram Campaign Strategy",
      date: "Ongoing",
      image: "/assets/team.jpeg",
      description: "Comprehensive social media strategy and content calendar for CS Club"
    },
    {
      title: "LinkedIn Professional Presence",
      date: "Ongoing",
      image: "/assets/team.jpeg",
      description: "Building and maintaining professional online presence for the club"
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
                      className="nav-link text-base md:text-lg font-semibold text-foreground/80 hover:text-[var(--cs-cyan)] transition-colors"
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
            Networking
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Connecting peers and industry mentors
          </p>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mt-4">
            Building bridges between students, alumni, and industry professionals for career growth and opportunities
          </p>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 min-h-[90vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)] grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-6">About Networking Wing</h2>
            <p className="text-foreground/80 leading-7 mb-4">
              The Networking Wing is the creative and publicity powerhouse of CS Club, responsible for 
              all visual communication, social media presence, and promotional activities. We handle 
              everything from poster design to brand identity, ensuring the club maintains a professional 
              and engaging public image.
            </p>
            <p className="text-foreground/80 leading-7 mb-4">
              Our wing creates stunning designs for events, manages social media campaigns, and develops 
              marketing materials that effectively communicate CS Club's activities and achievements. 
              We work closely with all other wings to promote their events and initiatives.
            </p>
            <p className="text-foreground/80 leading-7">
              Join us in shaping CS Club's visual identity and digital presence, while developing 
              valuable skills in graphic design, social media marketing, and brand communication.
            </p>
          </div>
          <div className="justify-self-end">
            <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 card-surface w-full max-w-md">
              <Image 
                src="/assets/team.jpeg" 
                alt="Networking Team" 
                width={640} 
                height={400} 
                className="object-cover w-full h-80" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Projects Section */}
      <section className="py-20 min-h-[90vh] bg-section-1">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-10 text-center">Design Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designProjects.map((project, index) => (
              <div
                key={project.title}
                className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ring-brand-hover overflow-hidden"
              >
                <div className="relative">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    width={400} 
                    height={250} 
                    className="w-full h-48 object-cover" 
                  />
                  {/* <div className="absolute top-3 right-3 bg-[var(--cs-cyan)] text-white text-sm px-3 py-1 rounded-full font-semibold">
                    Design
                  </div> */}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[var(--cs-blue)] mb-2">{project.title}</h3>
                  <p className="text-foreground/70 text-sm mb-3">{project.date}</p>
                  <p className="text-foreground/80 leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 min-h-[90vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-blue)] mb-10 text-center">Social Media & Publicity</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {socialMediaData.map((project, index) => (
              <div
                key={project.title}
                className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ring-brand-yellow-hover overflow-hidden"
              >
                <div className="relative">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    width={600} 
                    height={300} 
                    className="w-full h-56 object-cover" 
                  />
                  {/* <div className="absolute top-3 right-3 bg-[var(--cs-yellow)] text-black text-sm px-3 py-1 rounded-full font-semibold">
                    Major Event
                  </div> */}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[var(--cs-blue)] mb-2">{project.title}</h3>
                  <p className="text-foreground/70 text-sm mb-3">{project.date}</p>
                  <p className="text-foreground/80 leading-relaxed">{project.description}</p>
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

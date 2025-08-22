"use client";

import Image from "next/image";
import Link from "next/link";
import Squares from "@/components/Squares";

type EventCardProps = {
  title: string;
  description: string;
  image: string;
  stats?: string[];
  isHighlight?: boolean;
};

const EventCard = ({ title, description, image, stats, isHighlight = false }: EventCardProps) => (
  <div className={`rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 card-surface ${isHighlight ? 'ring-2 ring-yellow-400' : ''}`}>
    <div className="relative h-48 w-full">
      <Image 
        src={image} 
        alt={title} 
        fill 
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 text-[var(--cs-cyan)]">{title}</h3>
      <p className="text-foreground/80 mb-4">{description}</p>
      {stats && (
        <div className="mt-4 space-y-2">
          {stats.map((stat, i) => (
            <div key={i} className="bg-black/5 dark:bg-white/5 p-2 rounded text-sm">
              {stat}
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

export default function EventsPage() {
  const events = {
    highlights: [
      {
        title: "Introduction to CP First Years",
        description: "An introductory session for first-year students to explore the basics of Competitive Programming, understand problem-solving strategies, and get started with platforms like Codeforces and LeetCode.",
        image: "/assets/events/intro-cp.jpg",
        stats: [
          "Over 100 students attended the session",
          "Over 120 contestants"
        ]
      },
      {
        title: "CP Contest for Second Years",
        description: "A competitive programming contest designed specifically for second-year students to test their skills and improve their problem-solving abilities.",
        image: "/assets/events/cp-contest.jpg",
        stats: [
          "80+ contestants"
        ]
      },
      {
        title: "Intro to AI Session",
        description: "An introductory session to understand the fundamentals of Artificial Intelligence, its real-world applications, and how to begin their journey in AI.",
        image: "/assets/events/ai-session.jpg"
      }
    ],
    vashisth: [
      {
        title: "AI Analytics Hackathon",
        description: "A 24-hour hackathon focused on solving real-world problems using AI and data analytics.",
        image: "/assets/events/ai-hackathon.jpg"
      },
      {
        title: "Bug Byte",
        description: "A debugging competition where participants race to find and fix bugs in provided code snippets.",
        image: "/assets/events/bug-byte.jpg"
      },
      {
        title: "Retro-Revamp",
        description: "A challenge to modernize legacy systems or applications with new technologies and best practices.",
        image: "/assets/events/retro-revamp.jpg"
      },
      {
        title: "Algorithm Exchange",
        description: "A knowledge-sharing session where participants present and discuss different algorithms and their applications.",
        image: "/assets/events/algo-exchange.jpg"
      },
      {
        title: "Last Flag Flying",
        description: "A Capture The Flag (CTF) competition focusing on cybersecurity challenges and problem-solving.",
        image: "/assets/events/ctf.jpg"
      },
      {
        title: "Mock ICPC Contest",
        description: "A practice ICPC-style coding contest open to all students, designed to simulate the real ICPC experience and sharpen problem-solving skills in a competitive environment.",
        image: "/assets/events/icpc-mock.jpg"
      }
    ]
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
          <div className="text-center mb-12">
            <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">Our Events</h1>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">Highlights from 2024 and beyond</p>
          </div>

          {/* 2024-25 Highlights */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--cs-cyan)]">2024-25 Highlights</h2>
              <p className="text-foreground/70 mt-2">Our flagship events and activities</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.highlights.map((event, index) => (
                <EventCard 
                  key={index}
                  title={event.title}
                  description={event.description}
                  image={event.image}
                  stats={event.stats}
                  isHighlight={true}
                />
              ))}
            </div>
          </section>

          {/* Vashisth Events */}
          <section>
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--cs-cyan)]">Vashisth TechFest 2024</h2>
              <p className="text-foreground/70 mt-2">Annual technical festival events</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.vashisth.map((event, index) => (
                <EventCard 
                  key={index}
                  title={event.title}
                  description={event.description}
                  image={event.image}
                />
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-4">Want to stay updated on upcoming events?</h3>
            <p className="text-foreground/80 mb-6 max-w-2xl mx-auto">
              Join our community to get notifications about upcoming workshops, competitions, and other exciting events.
            </p>
            <Link 
              href="/contact" 
              className="inline-block bg-[var(--cs-cyan)] hover:bg-[var(--cs-cyan-dark)] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

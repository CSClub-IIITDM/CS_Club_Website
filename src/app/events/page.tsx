"use client";

import { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import Squares from "@/components/Squares";
import { PAST_EVENTS, UPCOMING_EVENTS } from "@/data/events";

const EventCarouselCard = ({
  title,
  previews,
  ringClass,
  cta,
}: {
  title: string;
  previews: typeof PAST_EVENTS | typeof UPCOMING_EVENTS;
  ringClass: string;
  cta: string;
}) => {
  const [index, setIndex] = useState(0);
  const onPrev = () => setIndex((p) => (p - 1 + previews.length) % previews.length);
  const onNext = () => setIndex((p) => (p + 1) % previews.length);
  const current = previews[index];
  
  return (
    <div className={`relative rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ${ringClass}`}>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-[var(--cs-cyan)] text-center">{title}</h3>
        <p className="mt-2 text-foreground/80 text-center">Swipe through a quick preview.</p>
      </div>
      <div className="relative">
        <Image 
          src={current.img} 
          alt={current.title} 
          width={1280} 
          height={720} 
          className="w-full h-56 object-cover" 
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 flex items-center justify-between px-2">
          <button 
            aria-label="Previous" 
            onClick={onPrev} 
            className="rounded-full bg-black/40 text-white p-2 hover:bg-black/60 dark:bg-white/20 dark:hover:bg-white/30"
          >
            ◀
          </button>
          <button 
            aria-label="Next" 
            onClick={onNext} 
            className="rounded-full bg-black/40 text-white p-2 hover:bg-black/60 dark:bg-white/20 dark:hover:bg-white/30"
          >
            ▶
          </button>
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-2 py-1 rounded">
          {current.title} • {current.date}
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-foreground/80 mb-4">{current.description}</p>
        <Link 
          href={current.href || '#'} 
          className="btn btn-primary w-full justify-center"
        >
          {cta}
        </Link>
      </div>
    </div>
  );
};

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

          {/* Past and Upcoming Events Carousel */}
          <section className="mb-16">
            <div className="grid md:grid-cols-2 gap-6">
              <EventCarouselCard
                title="Past Events"
                previews={PAST_EVENTS}
                ringClass="ring-brand-hover"
                cta="View Event Details"
              />
              <EventCarouselCard
                title="Upcoming Events"
                previews={UPCOMING_EVENTS}
                ringClass="ring-brand-hover"
                cta="Register Now"
              />
            </div>
          </section>

          {/* 2024-25 Highlights */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-6 text-center">2024-25 Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.highlights.map((event, index) => (
                <div
                  key={index}
                  className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur overflow-hidden transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl cursor-pointer"
                >
                  <div className="h-40 bg-section-2 flex items-center justify-center overflow-hidden">
                    <Image 
                      src={event.image} 
                      alt={event.title} 
                      width={600}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[var(--cs-cyan)]">{event.title}</h3>
                    {event.stats && (
                      <p className="text-sm text-foreground/70 mt-1">
                        {event.stats.join(' • ')}
                      </p>
                    )}
                    <p className="text-foreground/80 mt-3 leading-6">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Vashisth Events */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-6 text-center">Vashisth TechFest 2024</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.vashisth.map((event, index) => (
                <div
                  key={index}
                  className="rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur overflow-hidden transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl cursor-pointer"
                >
                  <div className="h-40 bg-section-2 flex items-center justify-center overflow-hidden">
                    <Image 
                      src={event.image} 
                      alt={event.title} 
                      width={600}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[var(--cs-cyan)]">{event.title}</h3>
                    <p className="text-foreground/80 mt-3 leading-6">{event.description}</p>
                  </div>
                </div>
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

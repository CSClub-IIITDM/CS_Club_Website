"use client";

import { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import Squares from "@/components/Squares";
import { PAST_EVENTS, UPCOMING_EVENTS } from "@/data/events";
import Footer from '@/components/Footer';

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
        image: "/assets/events/ICPFY_best_1.jpeg",
        stats: [
          "Over 100 students attended the session",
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
        image: "/assets/events/ITAS_best_1.jpg"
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
        image: "/assets/events/MICPC_best_1.jpg"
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
          <div className="text-center pb-10">
            <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">Our Events</h1>
          </div>

          {/* Past and Upcoming Events Carousel */}
          <section id="events" className="min-h-[70vh] ">
                  <div className="mx-auto w-[min(1100px,95%)]">          
                    {/* Small carousel card component */}
                    {/* Using placeholder images; replace with real event thumbnails later */}
                    <div className="grid md:grid-cols-1 gap-6">
                      {(() => {
                        type EventPreview = { title: string; date: string; img: string };
          
                        const past: EventPreview[] = [
                          { title: "Intro to CP", date: "Jan 2025", img: "https://placehold.co/640x360/0047AB/FFFFFF?text=Past+1" },
                          { title: "Git & OSS", date: "Feb 2025", img: "https://placehold.co/640x360/00AEEF/FFFFFF?text=Past+2" },
                          { title: "AI Workshop", date: "Mar 2025", img: "https://placehold.co/640x360/0047AB/FFFFFF?text=Past+3" },
                        ];
                        // const upcoming: EventPreview[] = [
                        //   { title: "Hack Night", date: "Sep 2025", img: "https://placehold.co/640x360/FFF200/0A0A0A?text=Upcoming+1" },
                        //   { title: "CF Ladder", date: "Oct 2025", img: "https://placehold.co/640x360/00AEEF/FFFFFF?text=Upcoming+2" },
                        //   { title: "OSS Sprint", date: "Nov 2025", img: "https://placehold.co/640x360/FFF200/0A0A0A?text=Upcoming+3" },
                        // ];
          
                        const EventCarouselCard = ({
                          title,
                          previews,
                          ringClass,
                          cta,
                        }: {
                          title: string;
                          previews: EventPreview[];
                          ringClass: string;
                          cta: string;
                        }) => {
                          const [index, setIndex] = useState(0);
                          const onPrev = () => setIndex((p) => (p - 1 + previews.length) % previews.length);
                          const onNext = () => setIndex((p) => (p + 1) % previews.length);
                          const current = previews[index];
                          return (
                            <div>
                            <div className={`relative rounded-2xl overflow-hidden card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ${ringClass}`}>
                              <div className="relative h-80 w-full flex justify-center items-center">
                                <Image 
                                  src={current.img} 
                                  alt={current.title} 
                                  fill 
                                  className="object-cover" 
                                  unoptimized 
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent">
                                  <div className="p-6">
                                    <h3 className="text-2xl font-bold text-white text-center drop-shadow-md">{title}</h3>
                                    <p className="mt-2 text-white/90 text-center drop-shadow-md">Swipe through a quick preview.</p>
                                  </div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-between px-2">
                                  <button aria-label="Previous" onClick={onPrev} className="rounded-full bg-black/40 p-2 hover:bg-black/60 dark:bg-white/20 dark:hover:bg-white/30">
                                    <img src="/assets/arrow-svg-left.svg" alt="Previous" className="w-6 h-6 hover:text-white" />
                                  </button>
                                  <button aria-label="Next" onClick={onNext} className="rounded-full bg-black/40 p-2 hover:bg-black/60 dark:bg-white/20 dark:hover:bg-white/30">
                                    <img src="/assets/arrow-svg-right.svg" alt="Next" className="w-6 h-6 hover:text-white" />
                                  </button>
                                </div>
                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                                  {current.title} • {current.date}
                                </div>
                              </div>
                            </div>
                              <div className="p-6">
                                <a href="#" className="btn btn-primary w-full justify-center">{cta}</a>
                              </div>
                            </div>
                          );
                        };
          
                        return [
                          <EventCarouselCard
                            key="past"
                            title="Past Events"
                            previews={past}
                            ringClass="ring-brand-hover"
                            cta="All past events"
                          />,
                          // <EventCarouselCard
                          //   key="upcoming"
                          //   title="Upcoming Events"
                          //   previews={upcoming}
                          //   ringClass="ring-brand-yellow-hover"
                          //   cta="All upcoming events"
                          // />,
                        ];
                      })()}
                    </div>
                  </div>
                </section>

          {/* 2024-25 Highlights */}
          <section className="mb-16">
            <h2 className="pb-5 text-3xl font-bold text-[var(--cs-cyan)] mb-6 text-center">2024-25 Highlights</h2>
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

          
        </div>
      </main>
      <Footer />
    </div>
  );
}

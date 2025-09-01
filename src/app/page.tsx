"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import Squares from "@/components/Squares";
import LeaderboardSection from "@/components/Leaderboard";

const NAV_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "#events", label: "Events" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function Home() {
  const [showNavLinks, setShowNavLinks] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      if (!hero) return;
      const threshold = hero.offsetHeight * 0.7;
      setShowNavLinks(window.scrollY > threshold);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section id="hero" className="relative min-h-[100svh] flex items-center overflow-hidden">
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
        <div className="mx-auto w-[min(1100px,95%)] p-0 relative z-10">
          {/* Fixed social buttons cluster */}
          <div className="hidden md:flex flex-col gap-3 fixed right-4 top-1/2 -translate-y-1/2 z-20">
            <a className="hero-social" href="#" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M12 .5C5.73.5.9 5.33.9 11.6c0 4.87 3.16 9 7.54 10.45.55.1.76-.24.76-.54v-1.93c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.12.08 1.7 1.15 1.7 1.15.98 1.68 2.58 1.2 3.21.91.1-.71.39-1.2.7-1.47-2.45-.28-5.01-1.23-5.01-5.46 0-1.2.43-2.18 1.14-2.95-.12-.28-.5-1.44.11-3 0 0 .95-.3 3.1 1.13.9-.25 1.86-.38 2.82-.38.96 0 1.93.13 2.83.38 2.14-1.43 3.08-1.13 3.08-1.13.62 1.56.23 2.72.12 3 .71.77 1.13 1.75 1.13 2.95 0 4.24-2.57 5.17-5.02 5.44.4.34.76 1 .76 2.02v2.99c0 .31.2.65.77.54A10.994 10.994 0 0023.1 11.6C23.1 5.33 18.27.5 12 .5z" /></svg>
            </a>
            <a className="hero-social" href="#" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            <a className="hero-social" href="#" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 01-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 01-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 011.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418zM15.194 12L10 15V9l5.194 3z" clipRule="evenodd" />
              </svg>
            </a>
            <a className="hero-social" href="#" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
            </a>
          </div>
          <div className="grid grid-cols-1 items-center justify-items-center gap-10">
            <div className="space-y-6 max-w-2xl text-center mx-auto">
              <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold">
                CS Club @ IIITDM Kancheepuram
              </h1>
              <div className="flex justify-center gap-4">
                <a href="#events" className="btn btn-primary px-6 py-3 text-base">
                  Explore Events
                </a>
                <a href="/team" className="btn btn-yellow px-6 py-3 text-base">
                  View Team
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 min-h-screen bg-section-2 flex justify-center items-center flex-col">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-cyan)] mb-4 text-center flex justify-center items-center">About Us</h2>
          <p className="text-foreground/80 leading-7 px-80 text-lg text-center">
            We are a student-driven community fostering programming excellence,
            research, and collaboration. From competitive programming to AI and
            hands-on hardware, we learn by doing and grow together.
          </p>
          <section id="achievements" className="py-5 bg-section-2">
            <div className="mx-auto w-[min(1100px,95%)] relative z-10">
              <div className="text-center mt-5 mb-5">
                <p className="text-foreground/80 text-lg">A snapshot of what we've achieved together.</p>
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

              <div className="text-center mt-12">
                <Link href="/achievements" className="btn btn-primary">View our Achievements</Link>
              </div>
            </div>
          </section>
          {/* <div className="justify-self-end">
            <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 card-surface w-full max-w-md">
              <Image src="/assets/club.png" alt="CS Club Logo" width={640} height={400} className="object-contain bg-white dark:bg-black p-6" />
            </div>
          </div> */}
        </div>
      </section>

      {/* Wings */}
      <section id="wings" className="py-40 min-h-[90vh] bg-section-1">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-cyan)] mb-6 text-center">Our Wings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { title: "AI", desc: "Exploring ML/AI through projects and papers.", href: "/wings/ai" },
              { title: "PRIT", desc: "Projects, research and industrial talks.", href: "/wings/prit" },
              { title: "CP", desc: "Sharpening problem-solving for contests.", href: "/wings/cp" },
              { title: "EdITH", desc: "Workshops on software, hardware and tools.", href: "/wings/edith" },
              { title: "Networking", desc: "Connecting peers and industry mentors.", href: "/wings/networking" },
            ].map((w, idx) => {
              const isYellow = idx % 2 === 0; // 0,2,4 -> yellow; 1,3 -> blue
              const base =
                "rounded-xl p-5 sm:p-6 min-h-[180px] flex flex-col justify-center items-center transition-all hover:-translate-y-0.5 hover:shadow-xl hover:border-white/40 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] text-center cursor-pointer border border-white/10";
              const color = isYellow
                ? "bg-[var(--cs-yellow)] text-black"
                : "bg-[var(--cs-blue)] text-white";
              let positionLg = "lg:col-span-2";
              if (idx === 3) positionLg += " lg:col-start-2 lg:row-start-2";
              if (idx === 4) positionLg += " lg:col-start-4 lg:row-start-2";
              return (
                <Link key={w.title} href={w.href} className={`${base} ${color} ${positionLg}`}>
                  <h3 className="text-xl font-bold mb-2">{w.title}</h3>
                  <p className="text-sm opacity-90">{w.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="py-20 min-h-[90vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-cyan)] mb-10 text-center">Events</h2>

          {/* Small carousel card component */}
          {/* Using placeholder images; replace with real event thumbnails later */}
          <div className="grid md:grid-cols-2 gap-6">
            {(() => {
              type EventPreview = { title: string; date: string; img: string };

              const past: EventPreview[] = [
                { title: "Intro to CP", date: "Jan 2025", img: "https://placehold.co/640x360/0047AB/FFFFFF?text=Past+1" },
                { title: "Git & OSS", date: "Feb 2025", img: "https://placehold.co/640x360/00AEEF/FFFFFF?text=Past+2" },
                { title: "AI Workshop", date: "Mar 2025", img: "https://placehold.co/640x360/0047AB/FFFFFF?text=Past+3" },
              ];
              const upcoming: EventPreview[] = [
                { title: "Hack Night", date: "Sep 2025", img: "https://placehold.co/640x360/FFF200/0A0A0A?text=Upcoming+1" },
                { title: "CF Ladder", date: "Oct 2025", img: "https://placehold.co/640x360/00AEEF/FFFFFF?text=Upcoming+2" },
                { title: "OSS Sprint", date: "Nov 2025", img: "https://placehold.co/640x360/FFF200/0A0A0A?text=Upcoming+3" },
              ];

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
                  <div
                    className={`relative rounded-2xl p-0 border border-black/10 dark:border-white/10 card-surface backdrop-blur transition-all hover:shadow-xl hover:ring-4 ${ringClass}`}
                  >
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-[var(--cs-blue)] text-center">{title}</h3>
                      <p className="mt-2 text-foreground/80 text-center">Swipe through a quick preview.</p>
                    </div>
                    <div className="relative">
                      <Image src={current.img} alt={current.title} width={1280} height={720} className="w-full h-56 object-cover" unoptimized />
                      <div className="absolute inset-0 flex items-center justify-between px-2">
                        <button aria-label="Previous" onClick={onPrev} className="rounded-full bg-black/40 text-white p-2 hover:bg-black/60 dark:bg-white/20 dark:hover:bg-white/30">◀</button>
                        <button aria-label="Next" onClick={onNext} className="rounded-full bg-black/40 text-white p-2 hover:bg-black/60 dark:bg-white/20 dark:hover:bg-white/30">▶</button>
                      </div>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                        {current.title} • {current.date}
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
                <EventCarouselCard
                  key="upcoming"
                  title="Upcoming Events"
                  previews={upcoming}
                  ringClass="ring-brand-yellow-hover"
                  cta="All upcoming events"
                />,
              ];
            })()}
          </div>
        </div>
      </section>

      {/* Leaderboard CTA */}
      <section id="leaderboard" className="py-20 min-h-[90vh] bg-section-1">
        <div className="mx-auto w-[min(1100px,95%)]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--cs-cyan)] mb-10 text-center">Leaderboard</h2>
          {(() => {
            const categories = [
              {
                title: "Competitive Programming Rankings",
                items: [
                  { name: "Aarav Patel", score: 2100, rank: 1 },
                  { name: "Priya Sharma", score: 2080, rank: 2 },
                  { name: "Rohan Mehta", score: 2060, rank: 3 },
                ],
              },
              {
                title: "Open Source Contributions",
                items: [
                  { name: "Diya Nair", score: 2100, rank: 1 },
                  { name: "Karthik Rao", score: 2080, rank: 2 },
                  { name: "Isha Verma", score: 2060, rank: 3 },
                ],
              },
            ];
            return <LeaderboardSection categories={categories} />;
          })()}
          <div className="mt-6 text-center">
            <Link href="/leaderboard" className="btn btn-primary">View full leaderboards</Link>
          </div>
        </div>
      </section>

      {/* Achievements (By the Numbers) */}
      <section id="achievements" className="py-16 min-h-[70vh] bg-section-2">
        <div className="mx-auto w-[min(1100px,95%)] relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] text-center mb-2">Achievements</h2>
            <p className="text-foreground/70">A snapshot of what we've achieved together.</p>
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
                  className="w-full sm:w-[340px] md:w-[360px] lg:w-[360px] h-[120px] rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center transform transition-transform duration-200 hover:scale-105 hover:shadow-xl"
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

          <div className="text-center mt-12">
            <Link href="/achievements" className="btn btn-primary">View full achievements</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

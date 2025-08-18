"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Squares from '@/components/Squares';

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/team", label: "Team" },
  { href: "/#events", label: "Events" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/#achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    content: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the email
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ email: '', subject: '', content: '' });
  };

  const socialMediaLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: '/github.svg',
      color: 'hover:text-[var(--cs-yellow)]'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: '/linkedin.svg',
      color: 'hover:text-[var(--cs-yellow)]'
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com',
      icon: '/twitter.svg',
      color: 'hover:text-[var(--cs-yellow)]'
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com',
      icon: '/instagram.svg',
      color: 'hover:text-[var(--cs-yellow)]'
    },
    {
      name: 'Discord',
      url: 'https://discord.com',
      icon: '/discord.svg',
      color: 'hover:text-[var(--cs-yellow)]'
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
                      className={`text-base md:text-lg font-semibold transition-colors ${
                        l.href === "/contact" 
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
              Get In Touch
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Have questions or want to collaborate? We'd love to hear from you!
            </p>
          </div>

        {/* Contact Form Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="backdrop-blur-xl bg-white/10 dark:bg-black/20 rounded-2xl p-8 border border-white/20 shadow-xl">
            <h2 className="text-3xl font-bold text-[var(--cs-blue)] mb-8 text-center">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">
                  Your Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/20 dark:bg-black/30 backdrop-blur-sm text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-[var(--cs-yellow)] focus:border-transparent transition-all"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground/80 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/20 dark:bg-black/30 backdrop-blur-sm text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-[var(--cs-yellow)] focus:border-transparent transition-all"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="content" className="block text-sm font-medium text-foreground/80 mb-2">
                  Message
                </label>
                <textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/20 dark:bg-black/30 backdrop-blur-sm text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-[var(--cs-yellow)] focus:border-transparent transition-all resize-none"
                  placeholder="Tell us more about your message..."
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="px-8 py-3 bg-[var(--cs-yellow)] text-[var(--cs-blue)] font-bold rounded-xl hover:bg-[var(--cs-yellow)]/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Social Media Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[var(--cs-blue)] mb-8">Connect With Us</h2>
            <p className="text-lg text-foreground/70 mb-12 max-w-2xl mx-auto">
              Follow us on social media to stay updated with our latest events, projects, and announcements.
            </p>
            
            <div className="flex justify-center items-center gap-8 flex-wrap">
              {socialMediaLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-4 rounded-2xl backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 hover:border-[var(--cs-yellow)] transition-all duration-300 hover:scale-110 ${social.color}`}
                >
                  <div className="w-12 h-12 flex items-center justify-center">
                    <div className="text-3xl font-bold text-foreground/70 group-hover:text-[var(--cs-yellow)] transition-colors">
                      {social.name.charAt(0)}
                    </div>
                  </div>
                  <p className="text-sm font-medium mt-2 text-foreground/70 group-hover:text-[var(--cs-yellow)] transition-colors">
                    {social.name}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Back to Home Button */}
        <div className="text-center mb-16">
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

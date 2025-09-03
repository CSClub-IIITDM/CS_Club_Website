'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Team', href: '/team' },
  { label: 'Events', href: '/events' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Leaderboard', href: '/leaderboard' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  // Always show nav links
  const showNavLinks = true;

  return (
    <header className="fixed top-3 inset-x-0 z-50">
      <div className="relative w-full">
        <nav className="relative mx-auto w-[min(1100px,95%)] backdrop-blur-xl bg-transparent border border-white/40 dark:border-white/10 rounded-full shadow-md px-4 sm:px-6 py-2 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 h-10">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <Image
                src="/assets/CS_club_logo.svg"
                alt="CS Club Logo"
                width={36}
                height={36}
                className="object-contain max-h-full"
              />
            </div>
          </Link>

          {/* Centered nav links */}
          <div className="absolute left-1/2 -translate-x-1/2 inset-y-0 hidden md:flex items-center">
            <ul className="flex items-center gap-10">
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="text-center">
                  <Link
                    href={link.href}
                    className="text-base md:text-lg font-semibold text-foreground/80 hover:text-[var(--cs-cyan)] transition-colors"
                  >
                    {link.label}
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
  );
}

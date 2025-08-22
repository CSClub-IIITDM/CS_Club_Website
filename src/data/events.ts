type EventPreview = { 
  title: string; 
  date: string; 
  img: string;
  href?: string;
  description?: string;
};

export const PAST_EVENTS: EventPreview[] = [
  { 
    title: "Intro to CP", 
    date: "Jan 2025", 
    img: "https://placehold.co/640x360/0047AB/FFFFFF?text=Intro+to+CP",
    description: "Introduction to Competitive Programming for beginners",
    href: "/events#intro-cp"
  },
  { 
    title: "Git & OSS", 
    date: "Feb 2025", 
    img: "https://placehold.co/640x360/00AEEF/FFFFFF?text=Git+%26+OSS",
    description: "Learn version control and open source contributions",
    href: "/events#git-oss"
  },
  { 
    title: "AI Workshop", 
    date: "Mar 2025", 
    img: "https://placehold.co/640x360/0047AB/FFFFFF?text=AI+Workshop",
    description: "Introduction to Artificial Intelligence and Machine Learning",
    href: "/events#ai-workshop"
  },
];

export const UPCOMING_EVENTS: EventPreview[] = [
  { 
    title: "Hack Night", 
    date: "Sep 2025", 
    img: "https://placehold.co/640x360/FFF200/0A0A0A?text=Hack+Night",
    description: "24-hour hackathon with exciting prizes",
    href: "/events#hack-night"
  },
  { 
    title: "CF Ladder", 
    date: "Oct 2025", 
    img: "https://placehold.co/640x360/00AEEF/FFFFFF?text=CF+Ladder",
    description: "Codeforces ladder competition for all skill levels",
    href: "/events#cf-ladder"
  },
  { 
    title: "OSS Sprint", 
    date: "Nov 2025", 
    img: "https://placehold.co/640x360/FFF200/0A0A0A?text=OSS+Sprint",
    description: "Contribute to open source projects with mentors",
    href: "/events#oss-sprint"
  },
];

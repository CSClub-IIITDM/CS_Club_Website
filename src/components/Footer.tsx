import Link from 'next/link';
import { SocialLinks, SocialPlatform } from './ui/social';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading and Contact */}
        <div className="text-center mb-8">
          <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">We value your feedback and are here to help. Reach out to us with any questions or suggestions.</p>
          <button className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-semibold py-2 px-6 rounded-lg transition-colors">
            Contact Us
          </button>
        </div>
        {/* Navigation and Social Links */}
        <div className="flex flex-col items-center space-y-3">
          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 w-full">
            {[
              { name: 'Team', href: '/team' },
              { name: 'Events', href: '/events' },
              { name: 'Achievements', href: '/achievements' },
              { name: 'Leaderboard', href: '/leaderboard' },
              { name: 'Contact', href: '/contact' }
            ].map((item) => (
              <Link 
                key={item.name}
                href={item.href}
                className="text-blue-100 hover:text-yellow-300 transition-colors text-lg"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="border-t border-blue-400 pt-6 pb-6 text-center text-blue-100 text-sm mt-4">
          <p>© {new Date().getFullYear()} CS Club IIITDM Kancheepuram. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

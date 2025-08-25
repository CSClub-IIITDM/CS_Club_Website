import Link from 'next/link';
import { SocialLinks, SocialPlatform } from './ui/social';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading and Contact */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4">CS CLUB</h2>
          <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">We value your feedback and are here to help. Reach out to us with any questions or suggestions.</p>
          <button className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-semibold py-2 px-6 rounded-lg transition-colors">
            Contact Us
          </button>
        </div>
        {/* Navigation and Social Links */}
        <div className="flex flex-col items-center space-y-6">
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

          {/* Social Icons */}
          <div className="flex flex-col items-center space-y-4 mt-4">
            <div className="flex items-center text-blue-100">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <span>contact@csclubiiitdm.com</span>
            </div>
            <SocialLinks 
              platforms={['github', 'linkedin', 'instagram', 'youtube'] as SocialPlatform[]}
              className="justify-center"
              size={6}
            />
          </div>
        </div>
        
        <div className="border-t border-blue-400 pt-6 pb-6 text-center text-blue-100 text-sm mt-8">
          <p>© {new Date().getFullYear()} CS Club IIITDM Kancheepuram. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

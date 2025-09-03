import React from 'react';

// ======================
// 1. Types and Configuration
// ======================

export type SocialPlatform = 'github' | 'linkedin' | 'instagram' | 'youtube';

interface SocialConfig {
  url: string;
  displayName: string;
  color: string;
  icon: React.ReactNode;
}

// ======================
// 2. Social Links Configuration
// ======================

const SOCIAL_CONFIG: Record<SocialPlatform, SocialConfig> = {
  github: {
    url: 'https://github.com/CSClub-IIITDM',
    displayName: 'GitHub',
    color: 'hover:text-[#333] dark:hover:text-[#f5f5f5]',
    icon: (
      <path 
        fillRule="evenodd" 
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C20.566 20.115 24 16.379 24 12.017 24 6.484 19.522 2 12 2z" 
        clipRule="evenodd" 
      />
    ),
  },
  linkedin: {
    url: 'https://www.linkedin.com/company/cs-club-iiitdm-kancheepuram/',
    displayName: 'LinkedIn',
    color: 'hover:text-[#0077b5]',
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    ),
  },
  instagram: {
    url: 'https://www.instagram.com/cs.club.iiitdm/?hl=en',
    displayName: 'Instagram',
    color: 'hover:text-[#e1306c]',
    icon: (
      <path 
        fillRule="evenodd" 
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" 
        clipRule="evenodd" 
      />
    ),
  },
  youtube: {
    url: 'https://www.youtube.com/@csclubiiitdm8734',
    displayName: 'YouTube',
    color: 'hover:text-[#ff0000]',
    icon: (
      <path 
        fillRule="evenodd" 
        d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 01-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 01-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 011.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418zM15.194 12L10 15V9l5.194 3z" 
        clipRule="evenodd" 
      />
    ),
  },
};

// ======================
// 3. Helper Functions
// ======================

export const getSocialConfig = (platform: SocialPlatform): SocialConfig => {
  return SOCIAL_CONFIG[platform];
};

export const getActiveSocialConfigs = (platforms: SocialPlatform[] = []): SocialConfig[] => {
  return platforms.map(platform => SOCIAL_CONFIG[platform]);
};

// ======================
// 4. Social Icon Component
// ======================

interface SocialIconProps {
  platform: SocialPlatform;
  className?: string;
  size?: number;
}

export const SocialIcon = ({ platform, className = '', size = 6 }: SocialIconProps) => {
  const config = SOCIAL_CONFIG[platform];
  return (
    <svg 
      className={`w-${size} h-${size} ${className}`} 
      viewBox="0 0 24 24" 
      fill="currentColor"
      aria-hidden="true"
    >
      {config.icon}
    </svg>
  );
};

// ======================
// 5. Social Link Component
// ======================

interface SocialLinkProps {
  platform: SocialPlatform;
  className?: string;
  iconClassName?: string;
  url?: string; // Optional override
  size?: number;
}

export const SocialLink = ({ 
  platform, 
  className = '', 
  iconClassName = '',
  url,
  size = 6
}: SocialLinkProps) => {
  const config = SOCIAL_CONFIG[platform];
  
  return (
    <a
      href={url || config.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center ${config.color} ${className}`}
      aria-label={config.displayName}
    >
      <span className="sr-only">{config.displayName}</span>
      <SocialIcon platform={platform} className={iconClassName} size={size} />
    </a>
  );
};

// ======================
// 6. Social Links Component
// ======================

interface SocialLinksProps {
  platforms: SocialPlatform[];
  className?: string;
  iconClassName?: string;
  size?: number;
}

export const SocialLinks = ({ 
  platforms, 
  className = '', 
  iconClassName = '',
  size = 6 
}: SocialLinksProps) => {
  const validPlatforms = platforms.filter(platform => platform in SOCIAL_CONFIG) as SocialPlatform[];
  
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      {validPlatforms.map((platform) => (
        <SocialLink
          key={platform}
          platform={platform}
          className={iconClassName}
          size={size}
        />
      ))}
    </div>
  );
};

export default SocialIcon;

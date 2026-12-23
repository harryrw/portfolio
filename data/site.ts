export interface NavItem {
  label: string;
  href: '/' | '/projects' | '/logs' | '/about';
}

export interface SiteConfig {
  name: string;
  fullName: string;
  role: string;
  title: string;
  seoTitle: string;
  description: string;
  siteUrl: string;
  twitterHandle: string;
  skipLinkLabel: string;
  navAriaLabel: string;
  mobileMenuOpenLabel: string;
  mobileMenuCloseLabel: string;
  themeToggleLightLabel: string;
  themeToggleDarkLabel: string;
  navItems: NavItem[];
  hero: {
    eyebrow: string;
    heading: string;
    summary?: string;
    primaryCta: {
      label: string;
      href: '/projects';
    };
    secondaryCta: {
      label: string;
      href: '/logs';
    };
  };
  sections: {
    projectsHeading: string;
    projectsSubheading: string;
    viewAllProjectsLabel: string;
    logsHeading: string;
    logsSubheading: string;
    viewAllLogsLabel: string;
    featuredBadge: string;
    recommendedBadge: string;
  };
  pages: {
    projects: {
      title: string;
      eyebrow: string;
      heading: string;
      description: string;
    };
    logs: {
      title: string;
      eyebrow: string;
      heading: string;
      description: string;
      searchPlaceholder: string;
      allTab: string;
      filmsTab: string;
      gamesTab: string;
      booksTab: string;
      musicTab: string;
      noResultsMessage: string;
    };
    about: {
      title: string;
      eyebrow: string;
      heading: string;
      description: string;
      downloadResumeLabel: string;
      experienceTitle: string;
      educationTitle: string;
      skillsTitle: string;
    };
  };
  footer: {
    builtWith: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'Harry',
  fullName: 'Harry Rogers Woollett',
  role: 'Systems Developer',
  title: "Harry's MySpace",
  seoTitle: 'Harry Rogers Woollett — Systems & Full-Stack Developer',
  description:
    'Systems Developer building public-sector financial reporting web systems, full-stack web apps, and test automation—plus curated film, game, book, and music logs.',
  siteUrl: 'https://portfoliohrw-xi.vercel.app',
  twitterHandle: '@harryrw',
  skipLinkLabel: 'Skip to main content',
  navAriaLabel: 'Primary',
  mobileMenuOpenLabel: 'Open navigation menu',
  mobileMenuCloseLabel: 'Close navigation menu',
  themeToggleLightLabel: 'Switch to light theme',
  themeToggleDarkLabel: 'Switch to dark theme',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Productions', href: '/projects' },
    { label: 'Consumptions', href: '/logs' },
    { label: 'About', href: '/about' },
  ],
  hero: {
    eyebrow: 'Systems Developer · Portfolio & Cultural Index',
    heading: "I'm here to chew gum and push directly to main, and I'm all out of gum.",
    primaryCta: {
      label: 'Explore Productions',
      href: '/projects',
    },
    secondaryCta: {
      label: 'Browse Consumptions',
      href: '/logs',
    },
  },
  sections: {
    projectsHeading: 'Featured Productions',
    projectsSubheading: 'Enterprise financial systems and upcoming personal builds.',
    viewAllProjectsLabel: 'All productions',
    logsHeading: 'Recent Consumptions',
    logsSubheading: 'What I put into my eyes and ears.',
    viewAllLogsLabel: 'All consumptions',
    featuredBadge: 'Featured',
    recommendedBadge: 'Recommended',
  },
  pages: {
    projects: {
      title: 'Productions',
      eyebrow: 'Engineering Portfolio',
      heading: 'Production Systems & Concepts',
      description:
        'Public-sector financial and reporting web systems built for 1,500+ Victorian schools, alongside full-stack web app concepts and test automation work.',
    },
    logs: {
      title: 'Consumptions',
      eyebrow: 'Cultural Archive',
      heading: 'Watching, Playing, Reading & Listening',
      description:
        'Personal catalog of films, games, books, and music consumptions, featuring ratings, analytical impressions, and creative takeaways.',
      searchPlaceholder: 'Search title, creator, or tag...',
      allTab: 'All Media',
      filmsTab: 'Films & Series',
      gamesTab: 'Games',
      booksTab: 'Books',
      musicTab: 'Music',
      noResultsMessage: 'No consumptions found matching your filter criteria.',
    },
    about: {
      title: 'About & Resume',
      eyebrow: 'Background & Profile',
      heading: 'Harry Rogers Woollett',
      description:
        'Systems Developer at the Department of Education (Financial Services Division) based in Melbourne, Australia. Building public-sector financial reporting web systems, full-stack web apps, and automated testing suites.',
      downloadResumeLabel: 'Download Resume (PDF)',
      experienceTitle: 'Professional Experience',
      educationTitle: 'Education',
      skillsTitle: 'Skills & Technologies',
    },
  },
  footer: {
    builtWith: 'Built with love',
  },
};

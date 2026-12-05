const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://shankar-adhikaryportfolio-2026.netlify.app';

export const config = {
    siteUrl,
    rssApiUrl: process.env.NEXT_PUBLIC_RSS_API_URL || 'https://api.rss2json.com/v1/api.json',
    externalLinks: {
        github: process.env.NEXT_PUBLIC_GITHUB_URL || '',
        linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/adhikaryxshankar',
        twitter: process.env.NEXT_PUBLIC_TWITTER_URL || '',
        medium: process.env.NEXT_PUBLIC_MEDIUM_URL || 'https://medium.com/@adhikaryshankar04',
        mediumRss: process.env.NEXT_PUBLIC_MEDIUM_RSS_URL || '',
        portfolio: siteUrl,
        tryHackMe: 'https://tryhackme.com/p/Omega0504',
    },
} as const;

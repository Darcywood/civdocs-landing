import type { MetadataRoute } from 'next';

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://www.civdocs.com.au';

const DISALLOW = [
  '/api/',
  '/r/',
  '/test-trial',
  '/login',
  '/sign-in',
  '/forgot-password',
  '/reset-password',
  '/billing',
  '/success',
  '/trial-success',
  '/booking-confirmed',
  '/account-deletion',
  '/capability-statement/success',
  '/capability-statement/build',
  '/free-tools/risk-assessment/build',
];

const CRAWLERS = [
  '*',
  'Googlebot',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Applebot',
  'Applebot-Extended',
  'Google-Extended',
  'GoogleOther',
  'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: DISALLOW,
    })),
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}

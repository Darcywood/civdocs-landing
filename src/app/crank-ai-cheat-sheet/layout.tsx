import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Crank AI Cheat Sheet: Civil Estimating Quick Reference | CivDocs';
const DESCRIPTION =
  'Quick reference guide for getting the most out of Crank AI, the civil construction estimating tool built into CivDocs. Prompts, tips and best practices.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/crank-ai-cheat-sheet' },
  openGraph: {
    title: TITLE,
    description: 'Prompts, tips and best practices for Crank AI civil estimating.',
    url: 'https://www.civdocs.com.au/crank-ai-cheat-sheet',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crank AI Cheat Sheet | CivDocs',
    description: 'Prompts, tips and best practices for Crank AI civil estimating.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd path="/crank-ai-cheat-sheet" name={TITLE} description={DESCRIPTION} />
      {children}
    </>
  );
}

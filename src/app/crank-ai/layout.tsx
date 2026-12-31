import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Crank AI: AI-Powered Civil Estimating Built Into CivDocs';
const DESCRIPTION =
  'Crank AI is the built-in AI estimating tool for civil contractors in CivDocs. Build accurate project estimates faster using AI trained on civil construction data. Included with CivDocs.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/crank-ai' },
  openGraph: {
    title: TITLE,
    description: 'Build accurate civil project estimates faster with Crank AI, built into CivDocs.',
    url: 'https://www.civdocs.com.au/crank-ai',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crank AI: AI Civil Estimating | CivDocs',
    description: 'Build accurate civil project estimates faster with AI. Built into CivDocs.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd path="/crank-ai" name={TITLE} description={DESCRIPTION} />
      {children}
    </>
  );
}

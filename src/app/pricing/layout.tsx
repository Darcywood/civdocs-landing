import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'CivDocs Pricing: Civil Contractor and Plant Hire Software';
const DESCRIPTION =
  'Custom CivDocs pricing for Australian civil contractors and plant hire companies, based on team and fleet size. 14 day free trial, no credit card required.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/pricing' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.civdocs.com.au/pricing',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd path="/pricing" name={TITLE} description={DESCRIPTION} />
      {children}
    </>
  );
}

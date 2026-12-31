import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Privacy Policy | CivDocs';
const DESCRIPTION =
  'CivDocs Privacy Policy: how we collect, store, use and protect your data in line with Australian privacy law.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/privacy' },
  openGraph: {
    title: TITLE,
    description: 'CivDocs Privacy Policy: data collection, use and protection.',
    url: 'https://www.civdocs.com.au/privacy',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd path="/privacy" name={TITLE} description={DESCRIPTION} />
      {children}
    </>
  );
}

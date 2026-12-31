import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Terms of Service | CivDocs';
const DESCRIPTION =
  'CivDocs Terms of Service for civil contractors and plant hire companies using the CivDocs platform.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/terms' },
  openGraph: {
    title: TITLE,
    description: 'CivDocs Terms of Service.',
    url: 'https://www.civdocs.com.au/terms',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd path="/terms" name={TITLE} description={DESCRIPTION} />
      {children}
    </>
  );
}

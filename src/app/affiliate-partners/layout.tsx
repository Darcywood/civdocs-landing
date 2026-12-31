import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Affiliate and Partner Program | CivDocs';
const DESCRIPTION =
  'Refer Australian civil contractors and plant hire companies to CivDocs and earn commission. Join the CivDocs affiliate partner program.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/affiliate-partners' },
  openGraph: {
    title: TITLE,
    description: 'Refer Australian civil contractors and plant hire companies to CivDocs and earn commission.',
    url: 'https://www.civdocs.com.au/affiliate-partners',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Refer civil contractors to CivDocs and earn commission.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd path="/affiliate-partners" name={TITLE} description={DESCRIPTION} />
      {children}
    </>
  );
}

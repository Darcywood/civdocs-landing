import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Video Tutorials | CivDocs';
const DESCRIPTION =
  'Step-by-step video tutorials for CivDocs. Learn how to manage prestarts, timesheets, plant logbooks, job costing, scheduling and invoicing.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/video-tutorials' },
  openGraph: {
    title: TITLE,
    description: 'Step-by-step video tutorials for CivDocs: prestarts, timesheets, plant logbooks and more.',
    url: 'https://www.civdocs.com.au/video-tutorials',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Step-by-step video tutorials for CivDocs.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd path="/video-tutorials" name={TITLE} description={DESCRIPTION} />
      {children}
    </>
  );
}

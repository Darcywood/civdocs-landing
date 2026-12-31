import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Getting Started Guides | CivDocs';
const DESCRIPTION =
  'Step-by-step guides to set up CivDocs for your civil contracting or plant hire business. Get your team up and running fast.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/guides' },
  openGraph: {
    title: TITLE,
    description: 'Set up CivDocs for civil contracting or plant hire with step-by-step guides.',
    url: 'https://www.civdocs.com.au/guides',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Set up CivDocs for civil contracting or plant hire with step-by-step guides.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Free Tools for Civil Contractors | CivDocs';
const DESCRIPTION =
  'Free utilities for Australian civil contractors and plant hire. Open a tool to start. Each one lives on its own page.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/free-tools' },
  openGraph: {
    title: TITLE,
    description:
      'A short list of free utilities for Australian civil contractors and plant hire. Each tool opens on its own page.',
    type: 'website',
    url: 'https://www.civdocs.com.au/free-tools',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Free utilities for Australian civil contractors and plant hire. Each tool opens on its own page.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

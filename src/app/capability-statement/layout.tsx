import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Free Capability Statement Generator | CivDocs';
const DESCRIPTION =
  'Free capability statement generator for Australian civil contractors and plant hire. Create a tender-ready PDF in minutes.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/capability-statement' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.civdocs.com.au/capability-statement',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Free capability statement generator for Australian civil contractors and plant hire.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

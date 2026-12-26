import type { Metadata } from 'next';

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
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Free capability statement generator for Australian civil contractors and plant hire.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

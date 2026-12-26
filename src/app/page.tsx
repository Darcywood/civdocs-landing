import type { Metadata } from 'next';
import HomePage from '@/components/marketing/HomePage';

const SITE = 'https://www.civdocs.com.au';
const TITLE = 'CivDocs - Construction Management Software for Civil';
const DESCRIPTION =
  'Prestarts, timesheets, plant logbooks and real-time cost tracking in one system. Built for civil contractors and plant hire companies.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE,
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
    images: [
      {
        url: '/og/homepage.png',
        width: 1200,
        height: 627,
        alt: 'CivDocs homepage on desktop and phone',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/homepage.png'],
  },
};

export default function Page() {
  return <HomePage />;
}

import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Plant Hire Company Setup Guide | CivDocs';
const DESCRIPTION =
  'How to set up CivDocs for your plant hire company. Configure machines, operators, logbooks and invoicing, then go live.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/guides/plant-hire' },
  openGraph: {
    title: TITLE,
    description: 'Configure CivDocs for plant hire: machines, operators, logbooks and invoicing.',
    url: 'https://www.civdocs.com.au/guides/plant-hire',
    type: 'article',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Configure CivDocs for plant hire and get live quickly.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd
        path="/guides/plant-hire"
        name={TITLE}
        description={DESCRIPTION}
        breadcrumbs={[
          { name: 'CivDocs', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: 'Plant hire', path: '/guides/plant-hire' },
        ]}
      />
      {children}
    </>
  );
}

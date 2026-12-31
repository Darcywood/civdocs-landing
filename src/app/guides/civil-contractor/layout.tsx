import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Civil Contractor Setup Guide | CivDocs';
const DESCRIPTION =
  'How to set up CivDocs for your civil contracting business. Configure jobs, crew, plant, cost codes and EBA payroll, then go live.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/guides/civil-contractor' },
  openGraph: {
    title: TITLE,
    description: 'Configure CivDocs for civil contracting: jobs, crew, plant, cost codes and EBA payroll.',
    url: 'https://www.civdocs.com.au/guides/civil-contractor',
    type: 'article',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Configure CivDocs for civil contracting and get live quickly.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd
        path="/guides/civil-contractor"
        name={TITLE}
        description={DESCRIPTION}
        breadcrumbs={[
          { name: 'CivDocs', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: 'Civil contractor', path: '/guides/civil-contractor' },
        ]}
      />
      {children}
    </>
  );
}

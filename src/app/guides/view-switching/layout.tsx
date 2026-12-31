import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Switching Between Civil Contractor and Plant Hire Views | CivDocs';
const DESCRIPTION =
  'How to switch your CivDocs account between civil contractor mode and plant hire company mode.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/guides/view-switching' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.civdocs.com.au/guides/view-switching',
    type: 'article',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Switching Between Views | CivDocs',
    description: 'Switch CivDocs between civil contractor and plant hire modes.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd
        path="/guides/view-switching"
        name={TITLE}
        description={DESCRIPTION}
        breadcrumbs={[
          { name: 'CivDocs', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: 'View switching', path: '/guides/view-switching' },
        ]}
      />
      {children}
    </>
  );
}

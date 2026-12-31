import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Support and Help Centre | CivDocs';
const DESCRIPTION =
  'Get help with CivDocs. Browse FAQs, contact our support team, or book a call. Australian-based support team in Melbourne.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/support' },
  openGraph: {
    title: TITLE,
    description: 'Browse FAQs, contact our Australian support team, or book a call with CivDocs.',
    url: 'https://www.civdocs.com.au/support',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Browse FAQs or contact the CivDocs support team.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MarketingJsonLd path="/support" name={TITLE} description={DESCRIPTION} />
      {children}
    </>
  );
}

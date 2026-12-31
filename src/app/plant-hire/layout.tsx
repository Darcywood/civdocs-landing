import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Plant Hire Software Australia: Docket Software from Logbook to Invoice | CivDocs';
const DESCRIPTION =
  'Plant hire docket software for Australian plant hire companies. Operators log wet hire days, supervisors sign off on site or by SMS, and signed dockets become draft invoices in Xero, MYOB or QuickBooks.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/plant-hire' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.civdocs.com.au/plant-hire',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plant Hire Software Australia | CivDocs',
    description: 'Plant hire logbooks, digital day dockets and invoicing from dockets. Built for Australian plant hire companies.',
  
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

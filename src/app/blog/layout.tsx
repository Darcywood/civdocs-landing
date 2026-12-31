import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const SITE = 'https://www.civdocs.com.au';
const TITLE = 'Blog | CivDocs: Civil construction and plant hire';
const DESCRIPTION =
  'Guides on timesheets, prestarts, logbooks, job cost tracking and construction software for civil contractors in Australia. Practical advice for earthworks and plant hire.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/blog` },
  openGraph: {
    title: 'CivDocs Blog: Civil contractors and plant hire',
    description:
      'Guides for Australian civil contractors: timesheets, prestarts, logbooks, cost tracking and software comparisons.',
    url: `${SITE}/blog`,
    siteName: 'CivDocs',
    type: 'website',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}

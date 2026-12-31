import type { Metadata } from 'next';
import { FreeToolPageView } from '@/components/free-tools/FreeToolPages';
import { articulatedDumpTruckPrestartTemplate } from '@/data/free-tools/templatesBatch2';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const page = articulatedDumpTruckPrestartTemplate;
const PAGE_URL = `https://www.civdocs.com.au${page.path}`;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: page.title,
    description: page.description,
    url: PAGE_URL,
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return <FreeToolPageView page={page} />;
}

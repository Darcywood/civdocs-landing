import type { Metadata } from 'next';
import { HubPageView } from '@/components/free-tools/FreeToolPages';
import { calculatorsHub } from '@/data/free-tools/hubs';

const page = calculatorsHub;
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
  },
};

export default function Page() {
  return <HubPageView hub={page} />;
}

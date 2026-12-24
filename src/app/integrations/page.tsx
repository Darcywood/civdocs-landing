import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { integrations } from '@/data/pages/integrations';

const pageUrl = "https://www.civdocs.com.au/integrations";

export const metadata: Metadata = {
  title: integrations.title,
  description: integrations.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: integrations.title,
    description: integrations.description,
    url: "https://www.civdocs.com.au/integrations",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: integrations.title,
    description: integrations.description,
  },
};

export default function Page() {
  return <ContentPage data={integrations} />;
}

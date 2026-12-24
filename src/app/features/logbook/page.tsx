import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbook } from '@/data/pages/features-logbook';

const pageUrl = "https://www.civdocs.com.au/features/logbook";

export const metadata: Metadata = {
  title: featuresLogbook.title,
  description: featuresLogbook.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: featuresLogbook.title,
    description: featuresLogbook.description,
    url: "https://www.civdocs.com.au/features/logbook",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: featuresLogbook.title,
    description: featuresLogbook.description,
  },
};

export default function Page() {
  return <ContentPage data={featuresLogbook} />;
}

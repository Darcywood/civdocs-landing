import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbookDayDockets } from '@/data/pages/features-logbook-day-dockets';

const pageUrl = "https://www.civdocs.com.au/features/logbook/day-dockets";

export const metadata: Metadata = {
  title: featuresLogbookDayDockets.title,
  description: featuresLogbookDayDockets.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: featuresLogbookDayDockets.title,
    description: featuresLogbookDayDockets.description,
    url: "https://www.civdocs.com.au/features/logbook/day-dockets",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: featuresLogbookDayDockets.title,
    description: featuresLogbookDayDockets.description,
  },
};

export default function Page() {
  return <ContentPage data={featuresLogbookDayDockets} />;
}

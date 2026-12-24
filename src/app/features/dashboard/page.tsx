import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { featuresDashboard } from '@/data/pages/features-dashboard';

const pageUrl = "https://www.civdocs.com.au/features/dashboard";

export const metadata: Metadata = {
  title: featuresDashboard.title,
  description: featuresDashboard.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: featuresDashboard.title,
    description: featuresDashboard.description,
    url: "https://www.civdocs.com.au/features/dashboard",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: featuresDashboard.title,
    description: featuresDashboard.description,
  },
};

export default function Page() {
  return <ContentPage data={featuresDashboard} />;
}

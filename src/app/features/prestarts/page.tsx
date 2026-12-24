import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { featuresPrestarts } from '@/data/pages/features-prestarts';

const pageUrl = "https://www.civdocs.com.au/features/prestarts";

export const metadata: Metadata = {
  title: featuresPrestarts.title,
  description: featuresPrestarts.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: featuresPrestarts.title,
    description: featuresPrestarts.description,
    url: "https://www.civdocs.com.au/features/prestarts",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: featuresPrestarts.title,
    description: featuresPrestarts.description,
  },
};

export default function Page() {
  return <ContentPage data={featuresPrestarts} />;
}

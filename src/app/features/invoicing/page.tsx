import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { featuresInvoicing } from '@/data/pages/features-invoicing';

const pageUrl = "https://www.civdocs.com.au/features/invoicing";

export const metadata: Metadata = {
  title: featuresInvoicing.title,
  description: featuresInvoicing.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: featuresInvoicing.title,
    description: featuresInvoicing.description,
    url: "https://www.civdocs.com.au/features/invoicing",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: featuresInvoicing.title,
    description: featuresInvoicing.description,
  },
};

export default function Page() {
  return <ContentPage data={featuresInvoicing} />;
}
